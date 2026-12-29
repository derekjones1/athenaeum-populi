---
title: Relative Strengths of Acids and Bases
description: >-
  Acid and base ionization constants, the relative strengths of conjugate
  acid-base pairs, equilibrium calculations for weak acids and bases, and the
  effect of molecular structure on acid-base strength — adapted from OpenStax
  Chemistry 2e, Section 14.3.
source_section: "14.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Assess the relative strengths of acids and bases according to their ionization constants
- Rationalize trends in acid–base strength in relation to molecular structure
- Carry out equilibrium calculations for weak acid–base systems
{{< /callout >}}

## Acid and Base Ionization Constants

The relative strength of an acid or base is the extent to which it ionizes when dissolved in water. If the ionization reaction is essentially complete, the acid or base is termed *strong*; if relatively little ionization occurs, the acid or base is weak. As will be evident throughout the remainder of this chapter, there are many more weak acids and bases than strong ones. The most common strong acids and bases are listed in the figure below.

{{< mediafigure src="chemistry/CNX_Chem_14_03_strong" kind="diagram" eager="true" alt="A table with two columns. 6 Strong Acids: HClO₄ perchloric acid, HCl hydrochloric acid, HBr hydrobromic acid, HI hydroiodic acid, HNO₃ nitric acid, and H₂SO₄ sulfuric acid. 6 Strong Bases: LiOH lithium hydroxide, NaOH sodium hydroxide, KOH potassium hydroxide, Ca(OH)₂ calcium hydroxide, Sr(OH)₂ strontium hydroxide, and Ba(OH)₂ barium hydroxide." >}}
Some of the common strong acids and bases are listed here.
{{< /mediafigure >}}

The relative strengths of acids may be quantified by measuring their equilibrium constants in aqueous solutions. In solutions of the same concentration, stronger acids ionize to a greater extent, and so yield higher concentrations of hydronium ions than do weaker acids. The equilibrium constant for an acid is called the **acid-ionization constant, $K_\text{a}$**. For the reaction of an acid HA:

$$HA(\text{aq}) + \ce{H2O(l) <=> H3O+(aq)} + A^-(\text{aq})$$

the acid ionization constant is written

$$K_\text{a} = \frac{[\ce{H3O+}][A^-]}{[HA]}$$

where the concentrations are those at equilibrium. Although water is a reactant in the reaction, it is the solvent as well, so we do not include [H₂O] in the equation. The larger the $K_\text{a}$ of an acid, the larger the concentration of H₃O⁺ and A⁻ relative to the concentration of the nonionized acid, HA, in an equilibrium mixture, and the stronger the acid. An acid is classified as “strong” when it undergoes complete ionization, in which case the concentration of HA is zero and the acid ionization constant is immeasurably large ($K_\text{a}$ ≈ ∞). Acids that are partially ionized are called “weak,” and their acid ionization constants may be experimentally measured. A table of ionization constants for weak acids is provided in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).

To illustrate this idea, three acid ionization equations and $K_\text{a}$ values are shown below. The ionization constants increase from first to last of the listed equations, indicating the relative acid strength increases in the order CH₃CO₂H < HNO₂ < HSO₄⁻:

$$\begin{aligned}
&\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)} \\
&\qquad K_\text{a} = 1.8 \times 10^{-5} \\
&\ce{HNO2(aq) + H2O(l) <=> H3O+(aq) + NO2-(aq)} \\
&\qquad K_\text{a} = 4.6 \times 10^{-4} \\
&\ce{HSO4-(aq) + H2O(l) <=> H3O+(aq) + SO4^2-(aq)} \\
&\qquad K_\text{a} = 1.2 \times 10^{-2}
\end{aligned}$$

Another measure of the strength of an acid is its percent ionization. The **percent ionization** of a weak acid is defined in terms of the composition of an equilibrium mixture:

$$\%\ \text{ionization} = \frac{[\ce{H3O+}]_\text{eq}}{[HA]_0} \times 100$$

where the numerator is equivalent to the concentration of the acid’s conjugate base (per stoichiometry, $[A^-] = [\ce{H3O+}]$). Unlike the $K_\text{a}$ value, the percent ionization of a weak acid varies with the initial concentration of acid, typically decreasing as concentration increases. Equilibrium calculations of the sort described later in this chapter (later in this section) can be used to confirm this behavior.

**Example.** *Calculation of Percent Ionization from pH.* Calculate the percent ionization of a 0.125-*M* solution of nitrous acid (a weak acid), with a pH of 2.09.

**Solution.** The percent ionization for an acid is:

$$\frac{[\ce{H3O+}]_\text{eq}}{[\ce{HNO2}]_0} \times 100$$

Converting the provided pH to hydronium ion molarity yields

$$[\ce{H3O+}] = 10^{-2.09} = 8.128 \times 10^{-3}\ M$$

Substituting this value and the provided initial acid concentration into the percent ionization equation gives

$$\frac{8.128 \times 10^{-3}}{0.125} \times 100 = 6.5\%$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

(Recall the provided pH value of 2.09 is logarithmic, and so it contains just two significant digits, limiting the certainty of the computed percent ionization.)

{{< fillin
  question="Calculate the percent ionization of a 0.10-*M* solution of acetic acid with a pH of 2.89. Enter the percent ionization as a number, without the percent sign."
  answer="1.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.3\%$"
  hint="Find the hydronium ion concentration from the pH, then use the definition of percent ionization, as the example above does."
>}}

{{< callout type="info" >}}
**Link to Learning**

View the [simulation of strong and weak acids and bases at the molecular level](http://openstax.org/l/16AcidBase).
{{< /callout >}}

Just as for acids, the relative strength of a base is reflected in the magnitude of its **base-ionization constant ($K_\text{b}$)** in aqueous solutions. In solutions of the same concentration, stronger bases ionize to a greater extent, and so yield higher hydroxide ion concentrations than do weaker bases. A stronger base has a larger ionization constant than does a weaker base. For the reaction of a base, B:

$$B(\text{aq}) + \ce{H2O(l)} \mathrel{\ce{<=>}} HB^+(\text{aq}) + \ce{OH-(aq)}$$

the ionization constant is written as

$$K_\text{b} = \frac{[HB^+][\ce{OH-}]}{[B]}$$

Inspection of the data for three weak bases presented below shows the base strength increases in the order NO₂⁻ < CH₃CO₂⁻ < NH₃.

$$\begin{aligned}
&\ce{NO2-(aq) + H2O(l) <=> HNO2(aq) + OH-(aq)} \\
&\qquad K_\text{b} = 2.17 \times 10^{-11} \\
&\ce{CH3CO2-(aq) + H2O(l) <=> CH3CO2H(aq) + OH-(aq)} \\
&\qquad K_\text{b} = 5.6 \times 10^{-10} \\
&\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)} \\
&\qquad K_\text{b} = 1.8 \times 10^{-5}
\end{aligned}$$

A table of ionization constants for weak bases appears in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/). As for acids, the relative strength of a base is also reflected in its percent ionization, computed as

$$\%\ \text{ionization} = [\ce{OH-}]_\text{eq}/[B]_0 \times 100\%$$

but will vary depending on the base ionization constant and the initial concentration of the solution.

## Relative Strengths of Conjugate Acid-Base Pairs

Brønsted-Lowry acid-base chemistry is the transfer of protons; thus, logic suggests a relation between the relative strengths of conjugate acid-base pairs. The strength of an acid or base is quantified in its ionization constant, $K_\text{a}$ or $K_\text{b}$, which represents the extent of the acid or base ionization reaction. For the conjugate acid-base pair HA / A⁻, ionization equilibrium equations and ionization constant expressions are

$$\begin{aligned}
&HA(\text{aq}) + \ce{H2O(l) <=> H3O+(aq)} + A^-(\text{aq}) & K_\text{a} &= \frac{[\ce{H3O+}][A^-]}{[HA]} \\[6pt]
&A^-(\text{aq}) + \ce{H2O(l) <=> OH-(aq)} + HA(\text{aq}) & K_\text{b} &= \frac{[HA][\ce{OH-}]}{[A^-]}
\end{aligned}$$

Adding these two chemical equations yields the equation for the autoionization for water:

$$\begin{aligned}
&\cancel{HA(\text{aq})} + \ce{H2O(l)} + \cancel{A^-(\text{aq})} + \ce{H2O(l)} \mathrel{\ce{<=>}} \\
&\qquad \ce{H3O+(aq)} + \cancel{A^-(\text{aq})} + \ce{OH-(aq)} + \cancel{HA(\text{aq})} \\
&\ce{2H2O(l) <=> H3O+(aq) + OH-(aq)}
\end{aligned}$$

As discussed in another chapter on equilibrium (the coupled equilibria of [Section 13.2 Equilibrium Constants](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/02-equilibrium-constants/)), the equilibrium constant for a summed reaction is equal to the mathematical product of the equilibrium constants for the added reactions, and so

$$K_\text{a} \times K_\text{b} = \frac{[\ce{H3O+}][A^-]}{[HA]} \times \frac{[HA][\ce{OH-}]}{[A^-]} = [\ce{H3O+}][\ce{OH-}] = K_\text{w}$$

This equation states the relation between ionization constants for any conjugate acid-base pair, namely, their mathematical product is equal to the ion product of water, $K_\text{w}$. By rearranging this equation, a reciprocal relation between the strengths of a conjugate acid-base pair becomes evident:

$$K_\text{a} = K_\text{w}/K_\text{b} \quad \text{or} \quad K_\text{b} = K_\text{w}/K_\text{a}$$

The inverse proportional relation between $K_\text{a}$ and $K_\text{b}$ means *the stronger the acid or base, the weaker its conjugate partner*. The figure below illustrates this relation for several conjugate acid-base pairs.

{{< mediafigure src="chemistry/CNX_Chem_14_03_strengths" kind="diagram" alt="Two horizontal bars. The upper, titled Relative acid strength, shades from red-orange at the left to mauve at the right, with Stronger acids at its left end and Weaker acids at its right; eight acids are printed inside it, each over a tick of a Ka scale from 1.0 at the left to 10⁻¹⁴ at the right. The lower, titled Relative conjugate base strength, shades from mauve to blue, with Weaker bases at its left end and Stronger bases at its right; the eight conjugate bases are printed inside it, each over a tick of a Kb scale from 10⁻¹⁴ at the left to 1.0 at the right." longdesc="Upper bar, Relative acid strength, left to right, each acid with the Ka value of the tick below it: H₃O⁺, 1.0; HClO₂, 10⁻²; HF, 10⁻⁴; H₂CO₃, 10⁻⁶; HClO, 10⁻⁸; NH₄⁺, 10⁻¹⁰; HPO₄²⁻, 10⁻¹²; H₂O, 10⁻¹⁴. Lower bar, Relative conjugate base strength, left to right, each base with the Kb value of the tick below it: H₂O, 10⁻¹⁴; ClO₂⁻, 10⁻¹²; F⁻, 10⁻¹⁰; HCO₃⁻, 10⁻⁸; ClO⁻, 10⁻⁶; NH₃, 10⁻⁴; PO₄³⁻, 10⁻²; OH⁻, 1.0. Each base stands directly below the acid it is the conjugate of; water appears in both bars, as the weakest acid at the upper right and the weakest base at the lower left." >}}
Relative strengths of several conjugate acid-base pairs are shown.
{{< /mediafigure >}}

{{< mediafigure src="chemistry/CNX_Chem_14_03_corresp" kind="diagram" alt="A table with an Acid column and a Base column, each listing 23 species by name and formula, every acid beside its conjugate base. A red arrow up the left side is labeled Increasing acid strength, and a blue arrow down the right side Increasing base strength. Water’s row is shaded in each column; hydronium ion is printed in red and hydroxide ion in blue. Braces mark the six strongest acids, which undergo complete acid ionization in water, the five weakest, which do not undergo acid ionization, and the matching bases at each end." longdesc="Acid column, top to bottom, name then formula: perchloric acid, HClO₄; sulfuric acid, H₂SO₄; hydrogen iodide, HI; hydrogen bromide, HBr; hydrogen chloride, HCl; nitric acid, HNO₃ (these six bracketed: Undergo complete acid ionization in water); hydronium ion, H₃O⁺, in red; hydrogen sulfate ion, HSO₄⁻; phosphoric acid, H₃PO₄; hydrogen fluoride, HF; nitrous acid, HNO₂; acetic acid, CH₃CO₂H; carbonic acid, H₂CO₃; hydrogen sulfide, H₂S; ammonium ion, NH₄⁺; hydrogen cyanide, HCN; hydrogen carbonate ion, HCO₃⁻; water, H₂O, shaded; hydrogen sulfide ion, HS⁻; ethanol, C₂H₅OH; ammonia, NH₃; hydrogen, H₂; methane, CH₄ (these last five bracketed: Do not undergo acid ionization in water). Base column, in the same rows, formula then name: ClO₄⁻, perchlorate ion; HSO₄⁻, hydrogen sulfate ion; I⁻, iodide ion; Br⁻, bromide ion; Cl⁻, chloride ion; NO₃⁻, nitrate ion (these six bracketed: Do not undergo base ionization in water); H₂O, water, shaded; SO₄²⁻, sulfate ion; H₂PO₄⁻, dihydrogen phosphate ion; F⁻, fluoride ion; NO₂⁻, nitrite ion; CH₃CO₂⁻, acetate ion; HCO₃⁻, hydrogen carbonate ion; HS⁻, hydrogen sulfide ion; NH₃, ammonia; CN⁻, cyanide ion; CO₃²⁻, carbonate ion; OH⁻, hydroxide ion, in blue; S²⁻, sulfide ion; C₂H₅O⁻, ethoxide ion; NH₂⁻, amide ion; H⁻, hydride ion; CH₃⁻, methide ion (these last five bracketed: Undergo complete base ionization in water). The red arrow on the left points up, Increasing acid strength; the blue arrow on the right points down, Increasing base strength." >}}
This figure shows strengths of conjugate acid-base pairs relative to the strength of water as the reference substance.
{{< /mediafigure >}}

The listing of conjugate acid–base pairs shown in the table of acids and bases above is arranged to show the relative strength of each species as compared with water, whose entries are highlighted in each of the table’s columns. In the acid column, those species listed below water are weaker acids than water. These species do not undergo acid ionization in water; they are not Brønsted-Lowry acids. All the species listed above water are stronger acids, transferring protons to water to some extent when dissolved in an aqueous solution to generate hydronium ions. Species above water but below hydronium ion are *weak acids*, undergoing partial acid ionization, whereas those above hydronium ion are *strong acids* that are completely ionized in aqueous solution.

If all these strong acids are completely ionized in water, why does the column indicate they vary in strength, with nitric acid being the weakest and perchloric acid the strongest? Notice that the sole acid species present in an aqueous solution of any strong acid is H₃O⁺(*aq*), meaning that hydronium ion is the strongest acid that may exist in water; any stronger acid will react completely with water to generate hydronium ions. This limit on the acid strength of solutes in a solution is called a **leveling effect**. To measure the differences in acid strength for “strong” acids, the acids must be dissolved in a solvent that is *less basic* than water. In such solvents, the acids will be “weak,” and so any differences in the extent of their ionization can be determined. For example, the binary hydrogen halides HCl, HBr, and HI are strong acids in water but weak acids in ethanol (strength increasing HCl < HBr < HI).

The right column of the table of acids and bases above lists a number of substances in order of increasing base strength from top to bottom. Following the same logic as for the left column, species listed above water are weaker bases and so they don’t undergo base ionization when dissolved in water. Species listed between water and its conjugate base, hydroxide ion, are weak bases that partially ionize. Species listed below hydroxide ion are strong bases that completely ionize in water to yield hydroxide ions (i.e., they are *leveled* to hydroxide). A comparison of the acid and base columns in this table supports the reciprocal relation between the strengths of conjugate acid-base pairs. For example, the conjugate bases of the strong acids (top of table) are all of negligible strength. A strong acid exhibits an immeasurably large $K_\text{a}$, and so its conjugate base will exhibit a $K_\text{b}$ that is essentially zero:

$$\begin{aligned}
\text{strong acid}&: K_\text{a} \approx \infty \\
\text{conjugate base}&: K_\text{b} = K_\text{w}/K_\text{a} = K_\text{w}/\infty \approx 0
\end{aligned}$$

A similar approach can be used to support the observation that conjugate acids of strong bases ($K_\text{b}$ ≈ ∞) are of negligible strength ($K_\text{a}$ ≈ 0).

**Example.** *Calculating Ionization Constants for Conjugate Acid-Base Pairs.* Use the $K_\text{b}$ for the nitrite ion, NO₂⁻, to calculate the $K_\text{a}$ for its conjugate acid.

**Solution.** $K_\text{b}$ for NO₂⁻ is given in this section as $2.17 \times 10^{-11}$. The conjugate acid of NO₂⁻ is HNO₂; $K_\text{a}$ for HNO₂ can be calculated using the relationship:

$$K_\text{a} \times K_\text{b} = 1.0 \times 10^{-14} = K_\text{w}$$

Solving for $K_\text{a}$ yields

$$K_\text{a} = \frac{K_\text{w}}{K_\text{b}} = \frac{1.0 \times 10^{-14}}{2.17 \times 10^{-11}} = 4.6 \times 10^{-4}$$

This answer can be verified by finding the $K_\text{a}$ for HNO₂ in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).

{{< fillin
  question="Determine the relative acid strengths of NH₄⁺ and HCN by comparing their ionization constants. The ionization constant of HCN is given in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/) as $4.9 \times 10^{-10}$. The ionization constant of NH₄⁺ is not listed, but the ionization constant of its conjugate base, NH₃, is listed as $1.8 \times 10^{-5}$. Enter the value of $K_\text{a}$ for NH₄⁺."
  answer="5.6\times10^{-10}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.6 \times 10^{-10}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, as the example above does."
>}}

{{< multiplechoice
  question="Determine the relative acid strengths of NH₄⁺ and HCN by comparing their ionization constants. The ionization constant of HCN is given in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/) as $4.9 \times 10^{-10}$. The ionization constant of NH₄⁺ is not listed, but the ionization constant of its conjugate base, NH₃, is listed as $1.8 \times 10^{-5}$. Which is the stronger acid?"
  answer="NH₄⁺"
  hint="Compare the two acid ionization constants, recalling how the size of an acid’s ionization constant reflects its strength."
>}}
NH₄⁺
HCN
{{< /multiplechoice >}}

## Acid-Base Equilibrium Calculations

The chapter on chemical equilibria ([Section 13.4 Equilibrium Calculations](/physical-sciences/chemistry/13-fundamental-equilibrium-concepts/04-equilibrium-calculations/)) introduced several types of equilibrium calculations and the various mathematical strategies that are helpful in performing them. These strategies are generally useful for equilibrium systems regardless of chemical reaction class, and so they may be effectively applied to acid-base equilibrium problems. This section presents several example exercises involving equilibrium calculations for acid-base systems.

In each of the two photographs below, strips of pH paper compare two solutions that look alike, and the calculations of this section predict such differences.

{{< mediafigure src="chemistry/CNX_Chem_14_03_acetate_img" kind="photo" alt="Two capped glass bottles of clear, colorless liquid, each holding a strip of pH paper: red in the left bottle, orange in the right. A matching strip lies on a white filter-paper circle in front of each bottle. Between the bottles stands a card of pHydrion Papers, 1 to 12, with a row of colored squares for pH 1 to 6, red through orange, and a row for pH 7 to 12, yellow through green and blue to purple." >}}
pH paper in two solutions. Matched against the colors on the card, the red strips on the left show a lower pH, and so a more acidic solution, than the orange strips on the right. The source does not name the solutions.
{{< /mediafigure >}}

{{< mediafigure src="chemistry/CNX_Chem_14_03_ammonia" kind="photo" alt="Two glasses of clear, colorless liquid with a card of colorpHast indicator strips for pH 0 to 14 standing between them, the card printing four rows of colored squares under the numbers 7 to 14. In front of each glass lies a test strip with four colored squares: yellow-orange, dark blue, red, and orange in front of the left glass; orange, dark blue, red, and dark maroon in front of the right." >}}
Test strips with four colored squares, matched against the rows of the card for pH 7 to 14. The strip on the right, with its dark maroon square, shows a higher pH, and so a more basic solution, than the strip on the left. The source does not name the solutions.
{{< /mediafigure >}}

**Example.** *Determination of $K_\text{a}$ from Equilibrium Concentrations.* Acetic acid is the principal ingredient in vinegar (shown in the photograph below) that provides its sour taste. At equilibrium, a solution contains [CH₃CO₂H] = 0.0787 *M* and $[\ce{H3O+}] = [\ce{CH3CO2-}]$ = 0.00118 *M*. What is the value of $K_\text{a}$ for acetic acid?

{{< mediafigure src="chemistry/CNX_Chem_14_03_Vinegar" kind="photo" alt="The label of a plastic jug of vinegar: a red oval store-brand logo, a blue banner reading Distilled White Vinegar, the line “Reduced with water to 5% acidity”, a photograph of a salad of lettuce, tomato, cucumber, and croutons in a wooden bowl, and the line “Net 1 gal. (3.78 L)”." >}}
Vinegar contains acetic acid, a weak acid. (credit: modification of work by “HomeSpot HQ”/Flickr)
{{< /mediafigure >}}

**Solution.** The relevant equilibrium equation and its equilibrium constant expression are shown below. Substitution of the provided equilibrium concentrations permits a straightforward calculation of the $K_\text{a}$ for acetic acid.

$$\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)}$$

$$K_\text{a} = \frac{[\ce{H3O+}][\ce{CH3CO2-}]}{[\ce{CH3CO2H}]} = \frac{(0.00118)(0.00118)}{0.0787} = 1.77 \times 10^{-5}$$

{{< fillin
  question="The HSO₄⁻ ion is a weak acid used in some household cleansers: $\ce{HSO4-(aq) + H2O(l) <=> H3O+(aq) + SO4^2-(aq)}$. What is the acid ionization constant for this weak acid if an equilibrium mixture has the following composition: [H₃O⁺] = 0.027 *M*; [HSO₄⁻] = 0.29 *M*; and [SO₄²⁻] = 0.13 *M*? Enter the value of $K_\text{a}$."
  answer="1.2\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.2 \times 10^{-2}$"
  hint="Write the acid ionization constant expression for this equilibrium, as the example above does for acetic acid."
>}}

**Example.** *Determination of $K_\text{b}$ from Equilibrium Concentrations.* Caffeine, C₈H₁₀N₄O₂, is a weak base. What is the value of $K_\text{b}$ for caffeine if a solution at equilibrium has [C₈H₁₀N₄O₂] = 0.050 *M*, [C₈H₁₀N₄O₂H⁺] = $5.0 \times 10^{-3}$ *M*, and [OH⁻] = $2.5 \times 10^{-3}$ *M*?

**Solution.** The relevant equilibrium equation and its equilibrium constant expression are shown below. Substitution of the provided equilibrium concentrations permits a straightforward calculation of the $K_\text{b}$ for caffeine.

$$\begin{aligned}
&\ce{C8H10N4O2(aq) + H2O(l) <=>} \\
&\qquad \ce{C8H10N4O2H+(aq) + OH-(aq)}
\end{aligned}$$

$$\begin{aligned}
K_\text{b} &= \frac{[\ce{C8H10N4O2H+}][\ce{OH-}]}{[\ce{C8H10N4O2}]} \\[6pt]
&= \frac{(5.0 \times 10^{-3})(2.5 \times 10^{-3})}{0.050} = 2.5 \times 10^{-4}
\end{aligned}$$

*Source note:* the data of this example are the source’s. PubChem’s record for caffeine lists “pKa = 0.7 (caffeine cation)”, which makes caffeine a far weaker base than these data do.

{{< fillin
  question="What is the equilibrium constant for the ionization of the HPO₄²⁻ ion, a weak base, $\ce{HPO4^2-(aq) + H2O(l) <=> H2PO4-(aq) + OH-(aq)}$, if the composition of an equilibrium mixture is as follows: [OH⁻] = $1.3 \times 10^{-6}$ *M*; [H₂PO₄⁻] = 0.042 *M*; and [HPO₄²⁻] = 0.341 *M*? Enter the value of $K_\text{b}$."
  answer="1.6\times10^{-7}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.6 \times 10^{-7}$"
  hint="Write the base ionization constant expression for this equilibrium, as the example above does for caffeine."
>}}

**Example.** *Determination of $K_\text{a}$ or $K_\text{b}$ from pH.* The pH of a 0.0516-*M* solution of nitrous acid, HNO₂, is 2.34. What is its $K_\text{a}$?

$$\ce{HNO2(aq) + H2O(l) <=> H3O+(aq) + NO2-(aq)}$$

**Solution.** The nitrous acid concentration provided is a *formal* concentration, one that does not account for any chemical equilibria that may be established in solution. Such concentrations are treated as “initial” values for equilibrium calculations using the ICE table approach. Notice the initial value of hydronium ion is listed as *approximately* zero because a small concentration of H₃O⁺ is present ($1 \times 10^{-7}$ *M*) due to the autoionization of water. In many cases, such as all the ones presented in this chapter, this concentration is much less than that generated by ionization of the acid (or base) in question and may be neglected.

The pH provided is a logarithmic measure of the hydronium ion concentration resulting from the acid ionization of the nitrous acid, and so it represents an “equilibrium” value for the ICE table:

$$[\ce{H3O+}] = 10^{-2.34} = 0.0046\ M$$

The ICE table for this system is then

| | $\ce{HNO2}$ | $\ce{H2O}$ | $\ce{H3O+}$ | $\ce{NO2-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.0516 | | ${\sim}0$ | 0 |
| Change (*M*) | −0.0046 | | +0.0046 | +0.0046 |
| Equilibrium concentration (*M*) | 0.0470 | | 0.0046 | 0.0046 |

Finally, calculate the value of the equilibrium constant using the data in the table:

$$K_\text{a} = \frac{[\ce{H3O+}][\ce{NO2-}]}{[\ce{HNO2}]} = \frac{(0.004571)(0.004571)}{(0.04703)} = 4.4 \times 10^{-4}$$

*Source note:* the source prints this result as $4.6 \times 10^{-4}$, the value Appendix H lists for nitrous acid, which neither the rounded values of the table nor the values carried give. The values carried give $4.4 \times 10^{-4}$, which is printed here.

{{< fillin
  question="The pH of a solution of household ammonia, a 0.950-*M* solution of NH₃, is 11.612. What is $K_\text{b}$ for NH₃? Enter the value of $K_\text{b}$."
  answer="1.8\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.8 \times 10^{-5}$"
  hint="Find the pOH from the pH and then the hydroxide ion concentration, and set up an ICE table for the base as the example above does for an acid."
>}}

**Example.** *Calculating Equilibrium Concentrations in a Weak Acid Solution.* Formic acid, HCO₂H, is one irritant that causes the body’s reaction to some ant bites and stings (shown in the photograph below).

{{< mediafigure src="chemistry/CNX_Chem_14_03_AntSting" kind="photo" alt="A large black ant clinging to the tip of a person’s finger beside the fingernail, its long legs and antennae spread, above a pale, sandy stone surface." >}}
The pain of some ant bites and stings is caused by formic acid. (credit: John Tann)
{{< /mediafigure >}}

What is the concentration of hydronium ion and the pH of a 0.534-*M* solution of formic acid?

$$\begin{aligned}
&\ce{HCO2H(aq) + H2O(l) <=> H3O+(aq) + HCO2-(aq)} \\
&\qquad K_\text{a} = 1.8 \times 10^{-4}
\end{aligned}$$

**Solution.** The ICE table for this system is

| | $\ce{HCO2H}$ | $\ce{H2O}$ | $\ce{H3O+}$ | $\ce{HCO2-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.534 | | ${\sim}0$ | 0 |
| Change (*M*) | $-x$ | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.534 - x$ | | $x$ | $x$ |

*Source note:* the source’s table leaves the change in the formic acid concentration blank; $-x$ is printed here, as the table’s equilibrium row requires.

Substituting the equilibrium concentration terms into the $K_\text{a}$ expression gives

$$\begin{aligned}
K_\text{a} = 1.8 \times 10^{-4} &= \frac{[\ce{H3O+}][\ce{HCO2-}]}{[\ce{HCO2H}]} \\[6pt]
&= \frac{(x)(x)}{0.534 - x} = 1.8 \times 10^{-4}
\end{aligned}$$

The relatively large initial concentration and small equilibrium constant permits the simplifying assumption that $x$ will be much less than 0.534, and so the equation becomes

$$K_\text{a} = 1.8 \times 10^{-4} = \frac{x^2}{0.534}$$

Solving the equation for $x$ yields

$$\begin{aligned}
x^2 &= 0.534 \times (1.8 \times 10^{-4}) = 9.6 \times 10^{-5} \\
x &= \sqrt{9.612 \times 10^{-5}} \\
&= 9.8 \times 10^{-3}\ M
\end{aligned}$$

To check the assumption that $x$ is small compared to 0.534, its relative magnitude can be estimated:

$$\frac{x}{0.534} = \frac{9.804 \times 10^{-3}}{0.534} = 1.8 \times 10^{-2}\ (1.8\%\ \text{of } 0.534)$$

Because $x$ is less than 5% of the initial concentration, the assumption is valid.

As defined in the ICE table, $x$ is equal to the equilibrium concentration of hydronium ion:

$$x = [\ce{H3O+}] = 0.0098\ M$$

Finally, the pH is calculated to be

$$\text{pH} = -\log[\ce{H3O+}] = -\log(0.009804) = 2.01$$

{{< fillin
  question="Only a small fraction of a weak acid ionizes in aqueous solution. What is the percent ionization of a 0.100-*M* solution of acetic acid, CH₃CO₂H? $\ce{CH3CO2H(aq) + H2O(l) <=> H3O+(aq) + CH3CO2-(aq)}$, with $K_\text{a}$ = $1.8 \times 10^{-5}$. Enter the percent ionization as a number, without the percent sign."
  answer="1.3"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.3\%$"
  hint="Set up an ICE table and assume the change is small compared with the initial concentration, as the example above does; then use the definition of percent ionization."
>}}

**Example.** *Calculating Equilibrium Concentrations in a Weak Base Solution.* Find the concentration of hydroxide ion, the pOH, and the pH of a 0.25-*M* solution of trimethylamine, a weak base:

$$\begin{aligned}
&\ce{(CH3)3N(aq) + H2O(l) <=> (CH3)3NH+(aq) + OH-(aq)} \\
&\qquad K_\text{b} = 6.3 \times 10^{-5}
\end{aligned}$$

**Solution.** The ICE table for this system is

| | $\ce{(CH3)3N}$ | $\ce{H2O}$ | $\ce{(CH3)3NH+}$ | $\ce{OH-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.25 | | 0 | ${\sim}0$ |
| Change (*M*) | $-x$ | | $x$ | $x$ |
| Equilibrium concentration (*M*) | $0.25 + (-x)$ | | $0 + x$ | ${\sim}0 + x$ |

Substituting the equilibrium concentration terms into the $K_\text{b}$ expression gives

$$K_\text{b} = \frac{[\ce{(CH3)3NH+}][\ce{OH-}]}{[\ce{(CH3)3N}]} = \frac{(x)(x)}{0.25 - x} = 6.3 \times 10^{-5}$$

Assuming $x$ ≪ 0.25 and solving for $x$ yields

$$x = 4.0 \times 10^{-3}\ M$$

This value is less than 5% of the initial concentration (0.25), so the assumption is justified.

As defined in the ICE table, $x$ is equal to the equilibrium concentration of hydroxide ion:

$$\begin{aligned}
[\ce{OH-}] &= {\sim}0 + x = x = 3.969 \times 10^{-3}\ M \\
&= 4.0 \times 10^{-3}\ M
\end{aligned}$$

The pOH is calculated to be

$$\text{pOH} = -\log(3.969 \times 10^{-3}) = 2.40$$

Using the relation introduced in the previous section of this chapter ([Section 14.2 pH and pOH](/physical-sciences/chemistry/14-acid-base-equilibria/02-ph-and-poh/)):

$$\text{pH} + \text{pOH} = \text{p}K_\text{w} = 14.00$$

permits the computation of pH:

$$\text{pH} = 14.00 - \text{pOH} = 14.00 - 2.401 = 11.60$$

{{< fillin
  question="Calculate the hydroxide ion concentration and the percent ionization of a 0.0325-*M* solution of ammonia, a weak base with a $K_\text{b}$ of $1.76 \times 10^{-5}$. Assume that the change in concentration is small compared with 0.0325 *M*. Enter the hydroxide ion concentration in mol/L."
  answer="7.56\times10^{-4}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$7.56 \times 10^{-4}\ \text{mol/L}$"
  hint="Set up an ICE table as the example above does, then use the definition of percent ionization for a base."
>}}

{{< fillin
  question="Calculate the hydroxide ion concentration and the percent ionization of a 0.0325-*M* solution of ammonia, a weak base with a $K_\text{b}$ of $1.76 \times 10^{-5}$. Assume that the change in concentration is small compared with 0.0325 *M*. Enter the percent ionization as a number, without the percent sign."
  answer="2.33"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.33\%$"
  hint="Set up an ICE table as the example above does, then use the definition of percent ionization for a base."
>}}

In some cases, the strength of the weak acid or base and its formal (initial) concentration result in an appreciable ionization. Though the ICE strategy remains effective for these systems, the algebra is a bit more involved because the simplifying assumption that $x$ is negligible cannot be made. Calculations of this sort are demonstrated in the example below.

**Example.** *Calculating Equilibrium Concentrations without Simplifying Assumptions.* Sodium bisulfate, NaHSO₄, is used in some household cleansers as a source of the HSO₄⁻ ion, a weak acid. What is the pH of a 0.50-*M* solution of HSO₄⁻?

$$\begin{aligned}
&\ce{HSO4-(aq) + H2O(l) <=> H3O+(aq) + SO4^2-(aq)} \\
&\qquad K_\text{a} = 1.2 \times 10^{-2}
\end{aligned}$$

**Solution.** The ICE table for this system is

| | $\ce{HSO4-}$ | $\ce{H2O}$ | $\ce{H3O+}$ | $\ce{SO4^2-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.50 | | ${\sim}0$ | 0 |
| Change (*M*) | $-x$ | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.50 - x$ | | $x$ | $x$ |

Substituting the equilibrium concentration terms into the $K_\text{a}$ expression gives

$$K_\text{a} = 1.2 \times 10^{-2} = \frac{[\ce{H3O+}][\ce{SO4^2-}]}{[\ce{HSO4-}]} = \frac{(x)(x)}{0.50 - x}$$

If the assumption that $x$ ≪ 0.5 is made, simplifying and solving the above equation yields

$$x = 0.077\ M$$

This value of $x$ is clearly not significantly less than 0.50 *M*; rather, it is approximately 15% of the initial concentration:

When we check the assumption, we calculate:

$$\frac{x}{[\ce{HSO4-}]_\text{i}}$$

$$\frac{x}{0.50} = \frac{7.746 \times 10^{-2}}{0.50} = 0.15\ (15\%)$$

Because the simplifying assumption is not valid for this system, the equilibrium constant expression is solved as follows:

$$K_\text{a} = 1.2 \times 10^{-2} = \frac{(x)(x)}{0.50 - x}$$

Rearranging this equation yields

$$6.0 \times 10^{-3} - 1.2 \times 10^{-2}x = x^2$$

Writing the equation in quadratic form gives

$$x^2 + 1.2 \times 10^{-2}x - 6.0 \times 10^{-3} = 0$$

Solving for the two roots of this quadratic equation results in a negative value that may be discarded as physically irrelevant and a positive value equal to $x$. As defined in the ICE table, $x$ is equal to the hydronium concentration.

$$\begin{aligned}
x &= [\ce{H3O+}] = 0.072\ M \\
\text{pH} &= -\log[\ce{H3O+}] = -\log(0.07169) = 1.14
\end{aligned}$$

{{< fillin
  question="Calculate the pH in a 0.010-*M* solution of caffeine, a weak base: $\ce{C8H10N4O2(aq) + H2O(l) <=>}$ $\ce{C8H10N4O2H+(aq) + OH-(aq)}$, with $K_\text{b}$ = $2.5 \times 10^{-4}$. Enter the pH."
  answer="11.16"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$11.16$"
  hint="Set up an ICE table and solve the quadratic equation without the simplifying assumption, as the example above does; then find the pOH and use the relation between pH and pOH."
>}}

*Source note:* caffeine is a far weaker base than this stem’s data make it (the note after the example “Determination of $K_\text{b}$ from Equilibrium Concentrations” above gives a measured value). The answer graded here follows the stem as printed.

## Effect of Molecular Structure on Acid-Base Strength

### Binary Acids and Bases

In the absence of any leveling effect, the acid strength of binary compounds of hydrogen with nonmetals (A) increases as the H–A bond strength decreases down a group in the periodic table. For group 17, the order of increasing acidity is HF < HCl < HBr < HI. Likewise, for group 16, the order of increasing acid strength is H₂O < H₂S < H₂Se < H₂Te.

Across a row in the periodic table, the acid strength of binary hydrogen compounds increases with increasing electronegativity of the nonmetal atom because the polarity of the H–A bond increases. Thus, the order of increasing acidity (for removal of one proton) across the second row is CH₄ < NH₃ < H₂O < HF; across the third row, it is SiH₄ < PH₃ < H₂S < HCl (shown in the figure below).

{{< mediafigure src="chemistry/CNX_Chem_14_03_AcidpH" kind="diagram" alt="Eight square tiles in two rows under the group numbers 14, 15, 16, and 17, each tile giving an atomic number, a formula, and a label: CH₄ and SiH₄, Neither acid nor base; NH₃, Weak base, and PH₃, Very weak base, each with its Kb; H₂O, Neutral; H₂S and HF, Weak acid, each with its Ka; HCl, Strong acid. A red arrow points right along the bottom and another down the right side, both labeled Increasing acid strength; a blue arrow points left along the bottom and another up the right side, labeled Increasing base strength." longdesc="Top row, period 2, left to right: atomic number 6, CH₄, Neither acid nor base, a white tile; 7, NH₃, Weak base, Kb = 1.8 × 10⁻⁵, a blue tile; 8, H₂O, Neutral, a pale yellow tile; 9, HF, Weak acid, Ka = 6.8 × 10⁻⁴, a pink tile. Bottom row, period 3: 14, SiH₄, Neither acid nor base, white; 15, PH₃, Very weak base, Kb = 4 × 10⁻²⁸, pale blue; 16, H₂S, Weak acid, Ka = 9.5 × 10⁻⁸, pink; 17, HCl, Strong acid, a deeper pink tile. Above the columns, the group numbers 14, 15, 16, 17. To the right of the tiles, a red arrow pointing down labeled Increasing acid strength and a blue arrow pointing up labeled Increasing base strength. Below the tiles, a red arrow pointing right labeled Increasing acid strength and, under it, a blue arrow pointing left labeled Increasing base strength." >}}
The figure shows trends in the strengths of binary acids and bases.
{{< /mediafigure >}}

*Source note:* the figure prints $K_\text{a}$ = $6.8 \times 10^{-4}$ for HF and $9.5 \times 10^{-8}$ for H₂S; [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/), which this book’s calculations use, lists $6.4 \times 10^{-4}$ and $8.9 \times 10^{-8}$.

## Ternary Acids and Bases

Ternary compounds composed of hydrogen, oxygen, and some third element (“E”) may be structured as depicted in the image below. In these compounds, the central E atom is bonded to one or more O atoms, and at least one of the O atoms is also bonded to an H atom, corresponding to the general molecular formula OₘE(OH)ₙ. These compounds may be acidic, basic, or amphoteric depending on the properties of the central E atom. Examples of such compounds include sulfuric acid, O₂S(OH)₂, sulfurous acid, OS(OH)₂, nitric acid, O₂NOH, perchloric acid, O₃ClOH, aluminum hydroxide, Al(OH)₃, calcium hydroxide, Ca(OH)₂, and potassium hydroxide, KOH:

{{< mediafigure src="chemistry/CNX_Chem_14_03_OHbonds_img" kind="diagram" alt="An atom E with single bonds drawn up, down, to the left, and to the right. The bond to the right joins E to an O atom, which is single-bonded on its right to an H atom. One arrow points to the E–O bond, labeled Bond a, and another to the O–H bond, labeled Bond b." >}}
{{< /mediafigure >}}

If the central atom, E, has a low electronegativity, its attraction for electrons is low. Little tendency exists for the central atom to form a strong covalent bond with the oxygen atom, and bond *a* between the element and oxygen is more readily broken than bond *b* between oxygen and hydrogen. Hence bond *a* is ionic, hydroxide ions are released to the solution, and the material behaves as a base—this is the case with Ca(OH)₂ and KOH. Lower electronegativity is characteristic of the more metallic elements; hence, the metallic elements form ionic hydroxides that are by definition basic compounds.

If, on the other hand, the atom E has a relatively high electronegativity, it strongly attracts the electrons it shares with the oxygen atom, making bond *a* relatively strongly covalent. The oxygen-hydrogen bond, bond *b*, is thereby weakened because electrons are displaced toward E. Bond *b* is polar and readily releases hydrogen ions to the solution, so the material behaves as an acid. High electronegativities are characteristic of the more nonmetallic elements. Thus, nonmetallic elements form covalent compounds containing acidic –OH groups that are called **oxyacids**.

Increasing the oxidation number of the central atom E also increases the acidity of an oxyacid because this increases the attraction of E for the electrons it shares with oxygen and thereby weakens the O–H bond. Sulfuric acid, H₂SO₄, or O₂S(OH)₂ (with a sulfur oxidation number of +6), is more acidic than sulfurous acid, H₂SO₃, or OS(OH)₂ (with a sulfur oxidation number of +4). Likewise nitric acid, HNO₃, or O₂NOH (N oxidation number = +5), is more acidic than nitrous acid, HNO₂, or ONOH (N oxidation number = +3). In each of these pairs, the oxidation number of the central atom is larger for the stronger acid (shown in the figure below).

{{< mediafigure src="chemistry/CNX_Chem_14_03_Oxyacid" kind="diagram" alt="Lewis structures of four acids above a red arrow pointing right, labeled Increasing acid strength, each central atom marked in red with its oxidation number: nitrous acid, N +3; nitric acid, N +5; sulfurous acid, S +4; and sulfuric acid, S +6." longdesc="Top left, nitrous acid: an H atom single-bonded to an O atom with two lone pairs, which is single-bonded to an N atom, marked +3, with one lone pair, which is double-bonded to an O atom with two lone pairs. Top right, nitric acid: an H atom single-bonded to an O atom with two lone pairs, which is single-bonded to an N atom, marked +5, with no lone pair; the N atom is double-bonded to an O atom with two lone pairs above it and single-bonded to an O atom with three lone pairs below it. Bottom left, sulfurous acid: an S atom, marked +4, with one lone pair, double-bonded to an O atom with two lone pairs on its left, and single-bonded to an O atom with two lone pairs above it, which is bonded to an H atom above, and to an O atom with two lone pairs on its right, which is bonded to an H atom. Bottom right, sulfuric acid: an S atom, marked +6, with no lone pair, double-bonded to an O atom with two lone pairs above it and to another below it, and single-bonded to an O atom with two lone pairs on each side, each of which is bonded to an H atom. Below the four structures, a red arrow pointing right, labeled Increasing acid strength." >}}
As the oxidation number of the central atom E increases, the acidity also increases.
{{< /mediafigure >}}

Hydroxy compounds of elements with intermediate electronegativities and relatively high oxidation numbers (for example, elements near the diagonal line separating the metals from the nonmetals in the periodic table) are usually amphoteric. This means that the hydroxy compounds act as acids when they react with strong bases and as bases when they react with strong acids. The amphoterism of aluminum hydroxide, which commonly exists as the hydrate Al(H₂O)₃(OH)₃, is reflected in its solubility in both strong acids and strong bases. In strong bases, the relatively insoluble hydrated aluminum hydroxide, Al(H₂O)₃(OH)₃, is converted into the soluble ion, $\ce{[Al(H2O)2(OH)4]-}$, by reaction with hydroxide ion:

$$\begin{aligned}
&\ce{Al(H2O)3(OH)3(s) + OH-(aq) <=>} \\
&\qquad \ce{H2O(l) + [Al(H2O)2(OH)4]-(aq)}
\end{aligned}$$

In this reaction, a proton is transferred from one of the aluminum-bound H₂O molecules to a hydroxide ion in solution. The Al(H₂O)₃(OH)₃ compound thus acts as an acid under these conditions. On the other hand, when dissolved in strong acids, it is converted to the soluble ion [Al(H₂O)₆]³⁺ by reaction with hydronium ion:

$$\begin{aligned}
&\ce{3H3O+(aq) + Al(H2O)3(OH)3(s) <=>} \\
&\qquad \ce{Al(H2O)6^3+(aq) + 3H2O(l)}
\end{aligned}$$

In this case, protons are transferred from hydronium ions in solution to Al(H₂O)₃(OH)₃, and the compound functions as a base.

*Source note:* the source writes Al(H₂O)₃(OH)₃ as aqueous, (*aq*), in both equations above. The text calls it relatively insoluble, and it is the solid that dissolves, so (*s*) is printed here.

## Summary

- The relative strengths of acids and bases are reflected in the magnitudes of their ionization constants; the stronger the acid or base, the larger its ionization constant. A reciprocal relation exists between the strengths of a conjugate acid-base pair: the stronger the acid, the weaker its conjugate base. Water exerts a leveling effect on dissolved acids or bases, reacting completely to generate its characteristic hydronium and hydroxide ions (the strongest acid and base that may exist in water). The strengths of the binary acids increase from left to right across a period of the periodic table (CH₄ < NH₃ < H₂O < HF), and they increase down a group (HF < HCl < HBr < HI). The strengths of oxyacids that contain the same central element increase as the oxidation number of the element increases (H₂SO₃ < H₂SO₄). The strengths of oxyacids also increase as the electronegativity of the central element increases [H₂SeO₄ < H₂SO₄].

## Key equations

- $$K_\text{a} = \frac{[\ce{H3O+}][A^-]}{[HA]}$$
- $$K_\text{b} = \frac{[HB^+][\ce{OH-}]}{[B]}$$
- $K_\text{a} \times K_\text{b} = 1.0 \times 10^{-14} = K_\text{w}$
- $$\%\ \text{ionization} = \frac{[\ce{H3O+}]_\text{eq}}{[HA]_0} \times 100$$

## Key terms

- **acid ionization constant ($K_\text{a}$)** — equilibrium constant for an acid ionization reaction.
- **base ionization constant ($K_\text{b}$)** — equilibrium constant for a base ionization reaction.
- **leveling effect** — observation that acid-base strength of solutes in a given solvent is limited to that of the solvent’s characteristic acid and base species (in water, hydronium and hydroxide ions, respectively).
- **oxyacid** — ternary compound with acidic properties, molecules of which contain a central nonmetallic atom bonded to one or more O atoms, at least one of which is bonded to an ionizable H atom.
- **percent ionization** — ratio of the concentration of ionized acid to initial acid concentration expressed as a percentage.

## Practice

### Assess the relative strengths of acids and bases according to their ionization constants

{{< selfcheck question="Explain why the neutralization reaction of a weak acid and a strong base gives a weakly basic solution." hint="Recall the reciprocal relation between the strengths of a conjugate acid-base pair, and ask what the salt’s ions do in water." >}}
The salt ionizes in solution, but the anion slightly reacts with water to form the weak acid. This reaction also forms OH⁻, which causes the solution to be basic.
===CHECKS===
the anion slightly reacts with water to form the weak acid
this reaction also forms OH⁻, which causes the solution to be basic
{{< /selfcheck >}}

{{< selfcheck question="The odor of vinegar is due to the presence of acetic acid, CH₃CO₂H, a weak acid. List, in order of descending concentration, all of the ionic and molecular species present in a 1-*M* aqueous solution of this acid." hint="Recall how small a fraction of a weak acid ionizes, which species its ionization forms, and that water is the solvent." >}}
$[\ce{H2O}] > [\ce{CH3CO2H}] > [\ce{H3O+}] \approx [\ce{CH3CO2-}] > [\ce{OH-}]$.
===CHECKS===
[H₂O] > [CH₃CO₂H]
[CH₃CO₂H] > [H₃O⁺] ≈ [CH₃CO₂⁻]
[CH₃CO₂⁻] > [OH⁻]
{{< /selfcheck >}}

{{< textin
  question="Gastric juice, the digestive fluid produced in the stomach, contains hydrochloric acid, HCl. Milk of Magnesia, a suspension of solid Mg(OH)₂ in an aqueous medium, is sometimes used to neutralize excess stomach acid. Write a complete balanced equation for the neutralization reaction, and identify the conjugate acid-base pairs. Enter the balanced equation, writing the acid as HCl(*aq*) and each dissolved ionic product as its separate ions."
  answer="Mg(OH)₂(s) + 2HCl(aq) ⟶ Mg²⁺(aq) + 2Cl⁻(aq) + 2H₂O(l)"
  answerForm="equation"
  hint="Write the neutralization of the hydroxide by the acid with its ions in solution, then balance the atoms and the charges."
>}}

{{< followup >}}

{{< multiplechoice
  question="Gastric juice, the digestive fluid produced in the stomach, contains hydrochloric acid, HCl. Milk of Magnesia, a suspension of solid Mg(OH)₂ in an aqueous medium, is sometimes used to neutralize excess stomach acid. Write a complete balanced equation for the neutralization reaction, and identify the conjugate acid-base pairs. In $\ce{Mg(OH)2(s) + 2HCl(aq) -> Mg^2+(aq) + 2Cl-(aq) + 2H2O(l)}$, which reactant is the Brønsted-Lowry acid?"
  answer="HCl"
  hint="Find the reactant that gives up a proton, then the product it becomes once the proton is gone."
>}}
Mg(OH)₂
HCl
{{< /multiplechoice >}}

{{< multiplechoice
  question="Gastric juice, the digestive fluid produced in the stomach, contains hydrochloric acid, HCl. Milk of Magnesia, a suspension of solid Mg(OH)₂ in an aqueous medium, is sometimes used to neutralize excess stomach acid. Write a complete balanced equation for the neutralization reaction, and identify the conjugate acid-base pairs. In $\ce{Mg(OH)2(s) + 2HCl(aq) -> Mg^2+(aq) + 2Cl-(aq) + 2H2O(l)}$, which product is its conjugate base?"
  answer="Cl⁻"
  hint="Find the reactant that gives up a proton, then the product it becomes once the proton is gone."
>}}
Mg²⁺
Cl⁻
H₂O
{{< /multiplechoice >}}

{{< /followup >}}

{{< fillin
  question="What is the ionization constant at 25 °C for the weak acid CH₃NH₃⁺, the conjugate acid of the weak base CH₃NH₂, $K_\text{b}$ = $4.4 \times 10^{-4}$? Enter the value of $K_\text{a}$."
  answer="2.3\times10^{-11}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.3 \times 10^{-11}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair."
>}}

{{< multiplechoice
  question="Which base, CH₃NH₂ or (CH₃)₂NH, is the stronger base? Which conjugate acid, (CH₃)₂NH₂⁺ or CH₃NH₃⁺, is the stronger acid? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Which base is the stronger base?"
  answer="(CH₃)₂NH"
  hint="Compare the base ionization constants of the two amines, and recall how the strengths of the members of a conjugate acid-base pair are related."
>}}
CH₃NH₂
(CH₃)₂NH
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which base, CH₃NH₂ or (CH₃)₂NH, is the stronger base? Which conjugate acid, (CH₃)₂NH₂⁺ or CH₃NH₃⁺, is the stronger acid? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Which conjugate acid is the stronger acid?"
  answer="CH₃NH₃⁺"
  hint="Compare the base ionization constants of the two amines, and recall how the strengths of the members of a conjugate acid-base pair are related."
>}}
(CH₃)₂NH₂⁺
CH₃NH₃⁺
{{< /multiplechoice >}}

{{< selfcheck question="Which base, CH₃NH₂ or (CH₃)₂NH, is the stronger base? Which conjugate acid, (CH₃)₂NH₂⁺ or CH₃NH₃⁺, is the stronger acid? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Give the reason for your answer." hint="Compare the base ionization constants of the two amines, and recall how the strengths of the members of a conjugate acid-base pair are related." >}}
The stronger base or stronger acid is the one with the larger $K_\text{b}$ or $K_\text{a}$, respectively. In these two examples, they are (CH₃)₂NH and CH₃NH₃⁺.
===CHECKS===
the stronger base or stronger acid is the one with the larger Kb or Ka, respectively
they are (CH₃)₂NH and CH₃NH₃⁺
{{< /selfcheck >}}

{{< multiplechoice
  question="Which is the stronger base, (CH₃)₃N or H₂BO₃⁻? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="(CH₃)₃N"
  hint="Compare the two base ionization constants, finding the one for the borate ion from the acid ionization constant of its conjugate acid, boric acid."
>}}
(CH₃)₃N
H₂BO₃⁻
{{< /multiplechoice >}}

*Source note:* the source’s answer to this exercise names a compound that is neither of the two the question compares.

{{< selfcheck question="The active ingredient formed by aspirin in the body is salicylic acid, C₆H₄OH(CO₂H). The carboxyl group (–CO₂H) acts as a weak acid. The phenol group (an OH group bonded to an aromatic ring) also acts as an acid but a much weaker acid. List, in order of descending concentration, all of the ionic and molecular species present in a 0.001-*M* aqueous solution of C₆H₄OH(CO₂H)." hint="Recall how far a weak acid ionizes, that the phenol group is a much weaker acid than the carboxyl group, and that water is the solvent." >}}
$[\ce{H2O}] > [\ce{C6H4OH(CO2H)}] > [\ce{H+}] > [\ce{C6H4OH(CO2)-}] \gg [\ce{C6H4O(CO2H)-}] > [\ce{OH-}]$.
===CHECKS===
[H₂O] > [C₆H₄OH(CO₂H)]
[C₆H₄OH(CO₂)⁻] ≫ [C₆H₄O(CO₂H)⁻]
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one character: the source’s answer prints a stray character after [H⁺]. PubChem’s record for salicylic acid quotes the CRC Handbook of Chemistry and Physics: “pKa1 = 2.98 at 20 °C (carboxylic acid)”. An acid of that strength is mostly ionized at 0.001 *M*, so in a measured solution [H⁺] and [C₆H₄OH(CO₂)⁻] exceed [C₆H₄OH(CO₂H)]; this answer follows the stem’s “weak acid” as this section treats one.

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: HTe⁻ (as a base). (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{b}$."
  answer="4.3\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$4.3 \times 10^{-12}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: (CH₃)₃NH⁺. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the value of $K_\text{a}$."
  answer="1.6\times10^{-10}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-10}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: HAsO₄²⁻ (as a base). (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{b}$."
  answer="5.9\times10^{-8}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.9 \times 10^{-8}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: HO₂⁻ (as a base). (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{b}$."
  answer="4.2\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$4.2 \times 10^{-3}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: C₆H₅NH₃⁺. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the value of $K_\text{a}$."
  answer="2.3\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.3 \times 10^{-5}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

*Source note:* the source’s answer labels this value $K_\text{b}$; C₆H₅NH₃⁺ is the acid of its conjugate pair, and the value is its $K_\text{a}$.

{{< fillin
  question="Calculate the ionization constant for the following acid or base from the ionization constant of its conjugate base or conjugate acid: HSO₃⁻ (as a base). (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{b}$."
  answer="6.2\times10^{-13}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.2 \times 10^{-13}$"
  hint="Use the relation between the ionization constants of a conjugate acid-base pair, with the constant of the conjugate partner from the appendix tables."
>}}

*Source note:* the answer graded here is not the one the source prints for the base constant of HSO₃⁻; the source’s printed answer is not rounded by the significant-figure rules of [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/).

### Rationalize trends in acid–base strength in relation to molecular structure

{{< selfcheck question="Explain why the ionization constant, $K_\text{a}$, for H₂SO₄ is larger than the ionization constant for H₂SO₃." hint="Recall the properties of the central atom that this section says change the acidity of an oxyacid, and ask which of them differs between these two acids." >}}
The oxidation state of the sulfur in H₂SO₄ is greater than the oxidation state of the sulfur in H₂SO₃.
===CHECKS===
the oxidation state of the sulfur in H₂SO₄
is greater than the oxidation state of the sulfur in H₂SO₃
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict which compound in the following pair of compounds is more acidic: HSO₄⁻ or HSeO₄⁻. Which is more acidic?"
  answer="HSO₄⁻"
  hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table."
>}}
HSO₄⁻
HSeO₄⁻
{{< /multiplechoice >}}

{{< selfcheck question="Predict which compound in the following pair of compounds is more acidic: HSO₄⁻ or HSeO₄⁻. Give the reason for your answer." hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table." >}}
HSO₄⁻; higher electronegativity of the central atom.
===CHECKS===
HSO₄⁻
higher electronegativity of the central atom
{{< /selfcheck >}}

*Source note:* the answers to the two items above follow this section’s electronegativity trend. The measured constants of the two ions are close together and do not follow it ([a table of dissociation constants at 25 °C](https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s31-appendix-c-dissociation-consta.html), with data from the *CRC Handbook of Chemistry and Physics*).

{{< multiplechoice
  question="Predict which compound in the following pair of compounds is more acidic: NH₃ or H₂O. Which is more acidic?"
  answer="H₂O"
  hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table."
>}}
NH₃
H₂O
{{< /multiplechoice >}}

{{< selfcheck question="Predict which compound in the following pair of compounds is more acidic: NH₃ or H₂O. Give the reason for your answer." hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table." >}}
H₂O; NH₃ is a base and water is neutral, or decide on the basis of $K_\text{a}$ values.
===CHECKS===
H₂O
NH₃ is a base and water is neutral, or decide on the basis of Ka values
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict which compound in the following pair of compounds is more acidic: PH₃ or HI. Which is more acidic?"
  answer="HI"
  hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table."
>}}
PH₃
HI
{{< /multiplechoice >}}

{{< selfcheck question="Predict which compound in the following pair of compounds is more acidic: PH₃ or HI. Give the reason for your answer." hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table." >}}
HI; PH₃ is weaker than HCl; HCl is weaker than HI. Thus, PH₃ is weaker than HI.
===CHECKS===
PH₃ is weaker than HCl
HCl is weaker than HI
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict which compound in the following pair of compounds is more acidic: NH₃ or PH₃. Which is more acidic?"
  answer="PH₃"
  hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table."
>}}
NH₃
PH₃
{{< /multiplechoice >}}

{{< selfcheck question="Predict which compound in the following pair of compounds is more acidic: NH₃ or PH₃. Give the reason for your answer." hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table." >}}
PH₃; in binary compounds of hydrogen with nonmetals, the acidity increases for the element lower in a group.
===CHECKS===
PH₃
the acidity increases for the element lower in a group
{{< /selfcheck >}}

{{< multiplechoice
  question="Predict which compound in the following pair of compounds is more acidic: H₂S or HBr. Which is more acidic?"
  answer="HBr"
  hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table."
>}}
H₂S
HBr
{{< /multiplechoice >}}

{{< selfcheck question="Predict which compound in the following pair of compounds is more acidic: H₂S or HBr. Give the reason for your answer." hint="Place both compounds in the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, using their positions in the periodic table." >}}
HBr; in a period, the acidity increases from left to right; in a group, it increases from top to bottom. Br is to the right and below S, so HBr is the stronger acid.
===CHECKS===
in a period, the acidity increases from left to right
in a group, it increases from top to bottom
Br is to the right and below S
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one word: the source’s answer misstates where bromine stands in the periodic table relative to sulfur.

#### Orders of increasing acidity or basicity

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: NaHSO₃, NaHSeO₃, NaHSO₄. Type the symbols in the order you rank them, separated by <."
  answer="NaHSeO₃ < NaHSO₃ < NaHSO₄"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: BrO₂⁻, ClO₂⁻, IO₂⁻. Type the symbols in the order you rank them, separated by <."
  answer="ClO₂⁻ < BrO₂⁻ < IO₂⁻"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: HOBr, HOCl, HOI. Type the symbols in the order you rank them, separated by <."
  answer="HOI < HOBr < HOCl"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: HOClO, HOCl, HOClO₂, HOClO₃. Type the symbols in the order you rank them, separated by <."
  answer="HOCl < HOClO < HOClO₂ < HOClO₃"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: NH₂⁻, HS⁻, HTe⁻, PH₂⁻. Type the symbols in the order you rank them, separated by <."
  answer="HTe⁻ < HS⁻ < PH₂⁻ < NH₂⁻"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< textin
  question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: BrO₂⁻, BrO⁻, BrO₃⁻, BrO₄⁻. Type the symbols in the order you rank them, separated by <."
  answer="BrO₄⁻ < BrO₃⁻ < BrO₂⁻ < BrO⁻"
  answerForm="ordering"
  hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base."
>}}

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: NaHSO₃, NaHSeO₃, NaHSO₄." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
NaHSeO₃ < NaHSO₃ < NaHSO₄; in polyoxy acids, the more electronegative central element—S, in this case—forms the stronger acid. The larger number of oxygen atoms on the central atom (giving it a higher oxidation state) also creates a greater release of hydrogen ions, resulting in a stronger acid. As a salt, the acidity increases in the same manner.
===CHECKS===
the more electronegative central element—S, in this case—forms the stronger acid
the larger number of oxygen atoms on the central atom (giving it a higher oxidation state) also creates a greater release of hydrogen ions
as a salt, the acidity increases in the same manner
{{< /selfcheck >}}

*Source note:* the model answer above is not the source’s in one word: the source’s answer has an acid release atoms, where an acid releases ions.

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: BrO₂⁻, ClO₂⁻, IO₂⁻." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
ClO₂⁻ < BrO₂⁻ < IO₂⁻; the basicity of the anions in a series of acids will be the opposite of the acidity in their oxyacids. The acidity increases as the electronegativity of the central atom increases. Cl is more electronegative than Br, and I is the least electronegative of the three.
===CHECKS===
the basicity of the anions in a series of acids will be the opposite of the acidity in their oxyacids
the acidity increases as the electronegativity of the central atom increases
{{< /selfcheck >}}

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: HOBr, HOCl, HOI." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
HOI < HOBr < HOCl; in a series of the same form of oxyacids, the acidity increases as the electronegativity of the central atom increases. Cl is more electronegative than Br, and I is the least electronegative of the three.
===CHECKS===
the acidity increases as the electronegativity of the central atom increases
Cl is more electronegative than Br
{{< /selfcheck >}}

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: acidity: HOClO, HOCl, HOClO₂, HOClO₃." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
HOCl < HOClO < HOClO₂ < HOClO₃; in a series of oxyacids of the same central element, the acidity increases as the number of oxygen atoms increases (or as the oxidation state of the central atom increases).
===CHECKS===
in a series of oxyacids of the same central element, the acidity increases as the number of oxygen atoms increases (or as the oxidation state of the central atom increases)
{{< /selfcheck >}}

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: NH₂⁻, HS⁻, HTe⁻, PH₂⁻." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
HTe⁻ < HS⁻ ≪ PH₂⁻ < NH₂⁻; PH₂⁻ and NH₂⁻ are anions of weak bases, so they act as strong bases toward H⁺. HTe⁻ and HS⁻ are anions of weak acids, so they have less basic character. In a periodic group, the more electronegative element has the more basic anion.
===CHECKS===
PH₂⁻ and NH₂⁻ are anions of weak bases, so they act as strong bases toward H⁺
HTe⁻ and HS⁻ are anions of weak acids, so they have less basic character
the more electronegative element has the more basic anion
{{< /selfcheck >}}

{{< selfcheck question="Rank the compounds in the following group in order of increasing acidity or basicity, as indicated, and explain the order you assign: basicity: BrO₂⁻, BrO⁻, BrO₃⁻, BrO₄⁻." hint="Use the trends of the Binary Acids and Bases and Ternary Acids and Bases subsections, and recall that the stronger an acid, the weaker its conjugate base." >}}
BrO₄⁻ < BrO₃⁻ < BrO₂⁻ < BrO⁻; with a larger number of oxygen atoms (that is, as the oxidation state of the central atom increases), the corresponding acid becomes more acidic and the anion consequently less basic.
===CHECKS===
with a larger number of oxygen atoms (that is, as the oxidation state of the central atom increases), the corresponding acid becomes more acidic
the anion consequently less basic
{{< /selfcheck >}}

### Carry out equilibrium calculations for weak acid–base systems

{{< selfcheck question="What two common assumptions can simplify calculation of equilibrium concentrations in a solution of a weak acid or base?" hint="Reread the worked examples of the Acid-Base Equilibrium Calculations subsection for the approximations their solutions make." >}}
1. Assume that the change in initial concentration of the acid as the equilibrium is established can be neglected, so this concentration can be assumed constant and equal to the initial value of the total acid concentration.
2. Assume we can neglect the contribution of water to the equilibrium concentration of H₃O⁺.
===CHECKS===
the change in initial concentration of the acid as the equilibrium is established can be neglected
we can neglect the contribution of water to the equilibrium concentration of H₃O⁺
{{< /selfcheck >}}

{{< multiplechoice
  question="Will the following increase the percent of NH₃ that is converted to the ammonium ion in water? Addition of NaOH."
  answer="no"
  hint="For each added substance, ask which species of the ionization equilibrium of NH₃ in water it adds or removes, then use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Will the following increase the percent of NH₃ that is converted to the ammonium ion in water? Addition of HCl."
  answer="yes"
  hint="For each added substance, ask which species of the ionization equilibrium of NH₃ in water it adds or removes, then use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Will the following increase the percent of NH₃ that is converted to the ammonium ion in water? Addition of NH₄Cl."
  answer="no"
  hint="For each added substance, ask which species of the ionization equilibrium of NH₃ in water it adds or removes, then use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: HCl. For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: HNO₂. For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: NaOH. For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?"
  answer="left"
  hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: NaCl. For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?"
  answer="no shift"
  hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: KNO₂. For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?"
  answer="right"
  hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle."
>}}
left
right
no shift
{{< /multiplechoice >}}

{{< selfcheck question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: HCl." hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle." >}}
Adding HCl will add H₃O⁺ ions, which will then react with the OH⁻ ions, lowering their concentration. The equilibrium will shift to the right, increasing the concentration of HNO₂, and decreasing the concentration of NO₂⁻ ions.
===CHECKS===
adding HCl will add H₃O⁺ ions, which will then react with the OH⁻ ions
increasing the concentration of HNO₂
decreasing the concentration of NO₂⁻ ions
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: HNO₂." hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle." >}}
Adding HNO₂ increases the concentration of HNO₂ and shifts the equilibrium to the left, increasing the concentration of NO₂⁻ ions and decreasing the concentration of OH⁻ ions.
===CHECKS===
increasing the concentration of NO₂⁻ ions
decreasing the concentration of OH⁻ ions
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: NaOH." hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle." >}}
Adding NaOH adds OH⁻ ions, which shifts the equilibrium to the left, increasing the concentration of NO₂⁻ ions and decreasing the concentration of HNO₂.
===CHECKS===
adding NaOH adds OH⁻ ions
increasing the concentration of NO₂⁻ ions and decreasing the concentration of HNO₂
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: NaCl." hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle." >}}
Adding NaCl has no effect on the concentrations of the ions.
===CHECKS===
adding NaCl
has no effect on the concentrations of the ions
{{< /selfcheck >}}

{{< selfcheck question="What is the effect on the concentrations of NO₂⁻, HNO₂, and OH⁻ when the following is added to a solution of KNO₂ in water: KNO₂." hint="Write the equation for the reaction of NO₂⁻ with water, ask which of its species each added substance adds or removes, and use Le Châtelier’s principle from Section 13.3 Shifting Equilibria: Le Châtelier’s Principle." >}}
Adding KNO₂ adds NO₂⁻ ions and shifts the equilibrium to the right, increasing the HNO₂ and OH⁻ ion concentrations.
===CHECKS===
adding KNO₂ adds NO₂⁻ ions
increasing the HNO₂ and OH⁻ ion concentrations
{{< /selfcheck >}}

{{< selfcheck question="Why is the hydronium ion concentration in a solution that is 0.10 *M* in HCl and 0.10 *M* in HCOOH determined by the concentration of HCl?" hint="Recall how much each of the two acids ionizes, and how the hydronium ion from one affects the ionization equilibrium of the other." >}}
This is a case in which the solution contains a mixture of acids of different ionization strengths. In solution, the HCO₂H exists primarily as HCO₂H molecules because the ionization of the weak acid is suppressed by the strong acid. Therefore, the HCO₂H contributes a negligible amount of hydronium ions to the solution. The stronger acid, HCl, is the dominant producer of hydronium ions because it is completely ionized. In such a solution, the stronger acid determines the concentration of hydronium ions, and the ionization of the weaker acid is fixed by the [H₃O⁺] produced by the stronger acid.
===CHECKS===
the ionization of the weak acid is suppressed by the strong acid
the HCO₂H contributes a negligible amount of hydronium ions to the solution
the stronger acid, HCl, is the dominant producer of hydronium ions because it is completely ionized
{{< /selfcheck >}}

#### Ionization constants from equilibrium concentrations

{{< fillin
  question="From the equilibrium concentrations given, calculate $K_\text{a}$ for the weak acid or $K_\text{b}$ for the weak base: NH₃: [OH⁻] = $3.1 \times 10^{-3}$ *M*; [NH₄⁺] = $3.1 \times 10^{-3}$ *M*; [NH₃] = 0.533 *M*. Enter the value of $K_\text{b}$."
  answer="1.8\times10^{-5}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.8 \times 10^{-5}$"
  hint="Write the ionization constant expression for the acid or the base, and use the equilibrium concentrations given."
>}}

{{< fillin
  question="From the equilibrium concentrations given, calculate $K_\text{a}$ for the weak acid or $K_\text{b}$ for the weak base: HNO₂: [H₃O⁺] = 0.011 *M*; [NO₂⁻] = 0.0438 *M*; [HNO₂] = 1.07 *M*. Enter the value of $K_\text{a}$."
  answer="4.5\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.5 \times 10^{-4}$"
  hint="Write the ionization constant expression for the acid or the base, and use the equilibrium concentrations given."
>}}

{{< fillin
  question="From the equilibrium concentrations given, calculate $K_\text{a}$ for the weak acid or $K_\text{b}$ for the weak base: (CH₃)₃N: [(CH₃)₃N] = 0.25 *M*; [(CH₃)₃NH⁺] = $4.3 \times 10^{-3}$ *M*; [OH⁻] = $3.7 \times 10^{-3}$ *M*. Enter the value of $K_\text{b}$."
  answer="6.4\times10^{-5}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$6.4 \times 10^{-5}$"
  hint="Write the ionization constant expression for the acid or the base, and use the equilibrium concentrations given."
>}}

{{< fillin
  question="From the equilibrium concentrations given, calculate $K_\text{a}$ for the weak acid or $K_\text{b}$ for the weak base: NH₄⁺: [NH₄⁺] = 0.100 *M*; [NH₃] = $7.5 \times 10^{-6}$ *M*; [H₃O⁺] = $7.5 \times 10^{-6}$ *M*. Enter the value of $K_\text{a}$."
  answer="5.6\times10^{-10}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.6 \times 10^{-10}$"
  hint="Write the ionization constant expression for the acid or the base, and use the equilibrium concentrations given."
>}}

{{< fillin
  question="Determine $K_\text{a}$ for hydrogen sulfate ion, HSO₄⁻. In a 0.10-*M* solution the acid is 29% ionized. Enter the value of $K_\text{a}$."
  answer="1.2\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.2 \times 10^{-2}$"
  hint="Use the definition of percent ionization to find the equilibrium concentrations, then write the acid ionization constant expression."
>}}

#### Equilibrium concentrations in weak acid and base solutions

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="1.6\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-5}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of ClO⁻ in mol/L."
  answer="1.6\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-5}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of HClO in mol/L."
  answer="0.0092"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0092\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

*Source note:* the source’s answer labels this concentration with the formula of an ion, a misprint for HClO.

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="6.1\times10^{-10}"
  answerForm="sig-figs:2 last-digit:2"
  answerDisplay="$6.1 \times 10^{-10}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< selfcheck question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0092 *M* HClO, a weak acid." hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion." >}}
$$\frac{[\ce{H3O+}][\ce{ClO-}]}{[\ce{HClO}]} = \frac{(x)(x)}{(0.0092 - x)} \approx \frac{(x)(x)}{0.0092} = 2.9 \times 10^{-8}$$

Solving for $x$ gives $1.63 \times 10^{-5}$ *M*. This value is less than 5% of 0.0092, so the assumption that it can be neglected is valid. Thus, the concentrations of solute species at equilibrium are:

[H₃O⁺] = [ClO⁻] = $1.6 \times 10^{-5}$ *M*

[HClO] = 0.0092 *M*

[OH⁻] = $6.1 \times 10^{-10}$ *M*
===CHECKS===
this value is less than 5% of 0.0092
the assumption that it can be neglected is valid
{{< /selfcheck >}}

*Source note:* the model answer above prints [HClO] where the source’s answer misprints the formula as an ion.

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of C₆H₅NH₃⁺ in mol/L."
  answer="5.8\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.8 \times 10^{-6}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="5.8\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$5.8 \times 10^{-6}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of C₆H₅NH₂ in mol/L."
  answer="0.0784"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.0784\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="1.7\times10^{-9}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.7 \times 10^{-9}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< selfcheck question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0784 *M* C₆H₅NH₂, a weak base." hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion." >}}
$$\frac{[\ce{C6H5NH3+}][\ce{OH-}]}{[\ce{C6H5NH2}]} = \frac{(x)(x)}{(0.0784 - x)} \approx \frac{(x)(x)}{0.0784} = 4.3 \times 10^{-10}$$

Solving for $x$ gives $5.81 \times 10^{-6}$ *M*. This value is less than 5% of 0.0784, so the assumption that it can be neglected is valid. Thus, the concentrations of solute species at equilibrium are:

[C₆H₅NH₃⁺] = [OH⁻] = $5.8 \times 10^{-6}$ *M*

[C₆H₅NH₂] = 0.0784 *M*

[H₃O⁺] = $1.7 \times 10^{-9}$ *M*
===CHECKS===
this value is less than 5% of 0.0784
the assumption that it can be neglected is valid
{{< /selfcheck >}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="6.3\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.3 \times 10^{-6}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of CN⁻ in mol/L."
  answer="6.3\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.3 \times 10^{-6}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of HCN in mol/L."
  answer="0.0810"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.0810\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="1.6\times10^{-9}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-9}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< selfcheck question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.0810 *M* HCN, a weak acid." hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion." >}}
$$\frac{[\ce{H3O+}][\ce{CN-}]}{[\ce{HCN}]} = \frac{(x)(x)}{(0.0810 - x)} \approx \frac{(x)(x)}{0.0810} = 4.9 \times 10^{-10}$$

Solving for $x$ gives $6.30 \times 10^{-6}$ *M*. This value is less than 5% of 0.0810, so the assumption that it can be neglected is valid. Thus, the concentrations of solute species at equilibrium are:

[H₃O⁺] = [CN⁻] = $6.3 \times 10^{-6}$ *M*

[HCN] = 0.0810 *M*

[OH⁻] = $1.6 \times 10^{-9}$ *M*
===CHECKS===
this value is less than 5% of 0.0810
the assumption that it can be neglected is valid
{{< /selfcheck >}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of (CH₃)₃NH⁺ in mol/L."
  answer="2.6\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.6 \times 10^{-3}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="2.6\times10^{-3}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.6 \times 10^{-3}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of (CH₃)₃N in mol/L."
  answer="0.11"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.11\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="3.8\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.8 \times 10^{-12}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< selfcheck question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.11 *M* (CH₃)₃N, a weak base." hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion." >}}
$$\frac{[\ce{(CH3)3NH+}][\ce{OH-}]}{[\ce{(CH3)3N}]} = \frac{(x)(x)}{(0.11 - x)} \approx \frac{(x)(x)}{0.11} = 6.3 \times 10^{-5}$$

Solving for $x$ gives $2.63 \times 10^{-3}$ *M*. This value is less than 5% of 0.11, so the assumption that it can be neglected is valid. Thus, the concentrations of solute species at equilibrium are:

[(CH₃)₃NH⁺] = [OH⁻] = $2.6 \times 10^{-3}$ *M*

[(CH₃)₃N] = 0.11 *M*

[H₃O⁺] = $3.8 \times 10^{-12}$ *M*
===CHECKS===
this value is less than 5% of 0.11
the assumption that it can be neglected is valid
{{< /selfcheck >}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\text{a}$ = $1.6 \times 10^{-7}$. Enter the equilibrium concentration of Fe(H₂O)₅(OH)⁺ in mol/L."
  answer="1.4\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.4 \times 10^{-4}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\text{a}$ = $1.6 \times 10^{-7}$. Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="1.4\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.4 \times 10^{-4}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\text{a}$ = $1.6 \times 10^{-7}$. Enter the equilibrium concentration of Fe(H₂O)₆²⁺ in mol/L."
  answer="0.120"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.120\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< fillin
  question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\text{a}$ = $1.6 \times 10^{-7}$. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="7.2\times10^{-11}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$7.2 \times 10^{-11}\ \text{mol/L}$"
  hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion."
>}}

{{< selfcheck question="Calculate the concentration of all solute species in the following solution of an acid or base. Assume that the ionization of water can be neglected, and show that the change in the initial concentrations can be neglected. 0.120 *M* Fe(H₂O)₆²⁺, a weak acid, $K_\text{a}$ = $1.6 \times 10^{-7}$." hint="Set up an ICE table for the ionization, assume the change is small compared with the initial concentration and check it against 5%, then use the ion product of water for the remaining ion." >}}
$$\begin{aligned} \frac{[\ce{Fe(H2O)5(OH)+}][\ce{H3O+}]}{[\ce{Fe(H2O)6^2+}]} &= \frac{(x)(x)}{(0.120 - x)} \\[6pt] &\approx \frac{(x)(x)}{0.120} = 1.6 \times 10^{-7} \end{aligned}$$

Solving for $x$ gives $1.39 \times 10^{-4}$ *M*. This value is less than 5% of 0.120, so the assumption that it can be neglected is valid. Thus, the concentrations of solute species at equilibrium are:

[Fe(H₂O)₅(OH)⁺] = [H₃O⁺] = $1.4 \times 10^{-4}$ *M*

[Fe(H₂O)₆²⁺] = 0.120 *M*

[OH⁻] = $7.2 \times 10^{-11}$ *M*
===CHECKS===
this value is less than 5% of 0.120
the assumption that it can be neglected is valid
{{< /selfcheck >}}

{{< fillin
  question="White vinegar is a 5.0% by mass solution of acetic acid in water. If the density of white vinegar is 1.007 g/cm³, what is the pH? (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH."
  answer="2.41"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$2.41$"
  hint="Find the molarity of the acetic acid from the mass percent and the density, then set up an ICE table with the acid’s ionization constant."
>}}

{{< fillin
  question="Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\text{b1}$ = $7 \times 10^{-7}$, $K_\text{b2}$ = $1.4 \times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of C₁₀H₁₄N₂ in mol/L."
  answer="0.050"
  accept="0.049"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.050\ \text{mol/L}$"
  hint="Treat the first ionization alone with an ICE table, then use the second ionization constant expression for the doubly protonated ion and the ion product of water for hydronium ion."
>}}

*Source note:* the answer graded here is not the one the source prints for the concentration of C₁₀H₁₄N₂; the source’s value does not follow from the stem’s data.

{{< fillin
  question="Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\text{b1}$ = $7 \times 10^{-7}$, $K_\text{b2}$ = $1.4 \times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of C₁₀H₁₄N₂H⁺ in mol/L."
  answer="2\times10^{-4}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$2 \times 10^{-4}\ \text{mol/L}$"
  hint="Treat the first ionization alone with an ICE table, then use the second ionization constant expression for the doubly protonated ion and the ion product of water for hydronium ion."
>}}

{{< fillin
  question="Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\text{b1}$ = $7 \times 10^{-7}$, $K_\text{b2}$ = $1.4 \times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of C₁₀H₁₄N₂H₂²⁺ in mol/L."
  answer="1.4\times10^{-11}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.4 \times 10^{-11}\ \text{mol/L}$"
  hint="Treat the first ionization alone with an ICE table, then use the second ionization constant expression for the doubly protonated ion and the ion product of water for hydronium ion."
>}}

{{< fillin
  question="Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\text{b1}$ = $7 \times 10^{-7}$, $K_\text{b2}$ = $1.4 \times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="2\times10^{-4}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$2 \times 10^{-4}\ \text{mol/L}$"
  hint="Treat the first ionization alone with an ICE table, then use the second ionization constant expression for the doubly protonated ion and the ion product of water for hydronium ion."
>}}

{{< fillin
  question="Nicotine, C₁₀H₁₄N₂, is a base that will accept two protons ($K_\text{b1}$ = $7 \times 10^{-7}$, $K_\text{b2}$ = $1.4 \times 10^{-11}$). What is the concentration of each species present in a 0.050-*M* solution of nicotine? Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="5\times10^{-11}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$5 \times 10^{-11}\ \text{mol/L}$"
  hint="Treat the first ionization alone with an ICE table, then use the second ionization constant expression for the doubly protonated ion and the ion product of water for hydronium ion."
>}}

*Source note:* the answers graded for the concentrations of C₁₀H₁₄N₂H⁺, OH⁻, and H₃O⁺ above are written to the number of significant figures their data give, which is not the number the source prints.

#### Ionization constants from pH

{{< fillin
  question="The pH of a 0.15-*M* solution of HSO₄⁻ is 1.43. Determine $K_\text{a}$ for HSO₄⁻ from these data. Enter the value of $K_\text{a}$."
  answer="1.2\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.2 \times 10^{-2}$"
  hint="Find the hydronium ion concentration from the pH, set up an ICE table, and write the acid ionization constant expression."
>}}

{{< fillin
  question="The pH of a solution of household ammonia, a 0.950 *M* solution of NH₃, is 11.612. Determine $K_\text{b}$ for NH₃ from these data. Enter the value of $K_\text{b}$."
  answer="1.8\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.8 \times 10^{-5}$"
  hint="Find the pOH from the pH and then the hydroxide ion concentration, set up an ICE table, and write the base ionization constant expression."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

---

<small>This section is adapted from [Chemistry 2e, Section 14.3: Relative Strengths of Acids and Bases](https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the ten images other than the ICE tables re-encoded as WebP, the table of strong acids and bases, the bars of conjugate acid-base strengths, the table of acids and bases, the figure of binary acids and bases, the structures of the oxyacids, and the drawing of the E–O–H bonds marked as diagrams and the two pH-paper photographs, the vinegar label, and the ant marked as photos, the E–O–H drawing placed without a caption, as the source prints none, a sentence added before the two pH-paper photographs and a caption added to each, since the source prints neither, and every alt text written from the image (among other differences, the source alt of the bars of conjugate acid-base strengths names CH₃COOH and CH₃COO⁻ at the fifth ticks where the bars print HClO and ClO⁻, and sets the formulas above the bars where they are printed inside them; the source alt of the figure of binary acids and bases gives the period-3 tile of group 14 the formula CH₄ where the tile prints SiH₄, and has the red arrow along the bottom point left where it points right; and the source alt of the second pH-paper photograph reads the strips as pH 10 or 11 and pH 13 or 14, which the photograph does not print), with extended descriptions added to the bars of conjugate acid-base strengths, the table of acids and bases, the figure of binary acids and bases, and the structures of the oxyacids; the four ICE tables that the source prints as images transcribed as Markdown tables and the images dropped, the blank change cell of the formic acid table filled, with a Source note; references to numbered figures and to the last example replaced by describing phrases (“the figure below”, “the photograph below”, “the table of acids and bases above”, “the example below”); each reference to another section of this book linked to that section’s page, the reference to another chapter on equilibrium followed by the coupled equilibria of Section 13.2 Equilibrium Constants, the chapter on chemical equilibria by Section 13.4 Equilibrium Calculations, the previous section of this chapter by Section 14.2 pH and pOH, and “later in this chapter” by “later in this section”; the references to Appendices H and I linked to their pages in this book; the source’s reactions typeset as chemical equations and its equations as KaTeX math, the ionization constants set as math with upright subscripts, the relations between concentrations set as math, the two lists of ionization equations and the reactions of three examples set with each constant on a row below its equation, the longest reactions broken after their arrows, the species that cancel in the summed equation set with a diagonal strike where the source strikes them through, and the trailing commas of two display equations dropped; the Link to Learning box set as a callout and its link extended from the word “simulation” over the source’s following words that describe its destination; “CH₂CO₂⁻” corrected to CH₃CO₂⁻ in the order of base strengths, the state of water in the hydrogen sulfate ionization corrected from aqueous to liquid, and “wheres” corrected to “whereas”; “Ternary Acids and Bases” kept a top-level heading, as the source sets it, while “Binary Acids and Bases” stands under “Effect of Molecular Structure on Acid-Base Strength”; the generic species HA, A⁻, B, and HB⁺ set in italics in the equations and the Key equations; the percent-ionization Key equation written in the body’s form, “% ionization”, where the source’s key-equations table writes “Percent ionization”; the repeated rounded row of the trimethylamine example’s hydroxide concentration printed with the carried value first; the bonds H–A and O–H and the –OH and –CO₂H groups written with en dashes; the worked examples’ intermediate values printed with the digits that are carried, with a Source note, and the result of the example that finds the ionization constant of nitrous acid from pH corrected, with a Source note; the eight worked examples set as prose, each followed by its Check Your Learning as interactive items (ten in all: nine fill-ins and one multiple-choice item, the nitrite example’s exercise asked as a fill-in for the ionization constant of NH₄⁺ and then a choice of the stronger of its two acids, and the ammonia example’s as one fill-in per quantity), the printed answers serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and, for a concentration, its unit, written as mol/L in the answer display where the source’s answers print *M*, and, for a percent, saying to enter it as a number without the percent sign, the reactions of their stems set inline as math and the caffeine reaction split after its arrow; the 22 end-of-section exercises the source keys adapted into the interactive Practice block as 93 items: 40 fill-ins, one per quantity or species the printed answer gives, with a sentence added after each fill-in stem saying what to enter and, for a concentration, its unit, written as mol/L in the answer display; 18 multiple-choice items — the acid and its conjugate base of the neutralization exercise, chosen among the equation’s reactants and products as 14.1’s labeling exercise asks them, the two appearing once the equation item is answered correctly, since their stems print its equation; the two choices of the amines exercise, each closing with its own question; the stronger base of its exercise; the more acidic compound of each pair of the five-pair exercise, with “Which is more acidic?” added; the three yes-or-no choices of the ammonia exercise, its lead-in turned into a question about one addition; and the five directions of the nitrite exercise, with “For the reaction of NO₂⁻ with water, written from left to right, in which direction will the system proceed to reach equilibrium?” added and the options left, right, and no shift, the third standing on every part because one part’s answer is no effect; 1 equation text-recall item for the neutralization equation, with “Enter the balanced equation, writing the acid as HCl(*aq*) and each dissolved ionic product as its separate ions.” added, since the source keys the ionic equation; 6 ordering text-recall items, one per part of the ranking exercise, each with the sentence on typing an ordering added, the members of three parts re-listed since the source lists them in the order of the answer or its reverse, and the ordering that the source’s answer writes with “≪” between two members keyed with “<”, the self-check keeping the source’s sign; and 28 self-checks carrying the source solutions as model answers with rubric checkpoints, capitals and periods added, the two-assumption answer set as a numbered list and the relations of the two concentration-order answers set as math; the lead-ins of the multipart exercises restated in the singular for one pair, group, species, or solution, and “for each” dropped where it addressed the parts together; the five self-checks of the nitrite exercise placed after all five of its direction choices, since each model answer names the direction of another part, and the six self-checks of the ranking exercise placed after all six of its orderings, since a model answer states the rule that decides a later ordering; the amines, stronger-base, conjugate-constant, and solute-species exercises, and the white-vinegar exercise, given a closing parenthesis that links the words “Appendix H” or “Appendix I” to the table of ionization constants each needs, the source linking nothing there; the household-ammonia exercise kept although it repeats the data of a Check Your Learning, since the source keys both; six keys corrected, with a Source note for each exercise: the base constant of the hydrogen sulfite ion, rounded by the significant-figure rules of Section 1.5 where the source’s answer is not; four concentrations of the nicotine exercise, three written to the number of significant figures their data give and nicotine’s own to the value the stem’s data give, each reason with its own note; and the base constant of household ammonia, written to the number of significant figures its data give; the anilinium ion’s constant asked and keyed as the acid ionization constant the source’s answer labels as a base constant, with a Source note; the hypochlorous acid concentration keyed, and printed in the model answer, as HClO where the source’s answer misprints its formula as an ion, with a Source note after the fill-in and after the self-check; a Source note after the stronger-base exercise, whose source answer names a compound that is neither of the two compared; a stray character after [H⁺] in the salicylic acid answer removed, and “Br is to the left and below S” in the answer on H₂S and HBr corrected to “to the right and below”, each with a Source note, the salicylic acid note adding that the acid’s measured strength puts its ions above the un-ionized acid; the caffeine data of the example that finds $K_\text{b}$ from equilibrium concentrations and of the caffeine Check Your Learning after the hydrogen sulfate example kept as printed, with a Source note after the example citing caffeine’s measured acid constant and one after the Check Your Learning pointing to it; the figure of binary acids and bases kept as printed, with a Source note giving the two acid ionization constants Appendix H lists where the figure prints others; the list of acid ionization equations and the hydrogen sulfate example print the acid ionization constant of the hydrogen sulfate ion that the Check Your Learning after the acetic acid example and the two Practice fill-ins on the hydrogen sulfate ion ask for, and the list of base ionization equations and the figure of binary acids and bases and the stem of the Check Your Learning after the nitrite example print the base ionization constant of ammonia that the household-ammonia Check Your Learning and Practice fill-in and the first part of the exercise on ionization constants from equilibrium concentrations ask for, and Appendix H, which the body links, prints in its hydrogen sulfate ion row the answer to the three hydrogen sulfate items, and Appendix I, which the body links, prints in its ammonia row the answer to the household-ammonia Check Your Learning and Practice fill-in, the links standing as this book’s appendix references do, all of which remain as the source asks them; and the 21 exercises the source prints no answer for are omitted; “The HSO₄⁻ ion, weak acid used” completed to “is a weak acid used”, “much lesser than” to “much less than”, “autoprotolysis” written “autoionization”, the name Section 14.1 defines, commas added after the formula of caffeine, around the reaction of the hydrogen phosphate ion, and after the formula of the hydrated iron(II) ion, and two questions that the source ends with a period given question marks; the state of the hydrated aluminum hydroxide corrected from aqueous to solid in its two equations, with a Source note; in the model answers, “central ion” corrected to “central atom” twice, “hydrogen atoms” to “hydrogen ions”, with a Source note, and “concentrations of HNO₂” to “concentration of HNO₂”; a Source note on the measured constants of the first pair of the more-acidic-compound exercise; “Give the reason for your answer.” added to the self-checks that repeat the words of a choice or an ordering; “with” added between a reaction and its constant in two stems; and the lettering in the tiles of the figure of binary acids and bases set smaller, clear of the frames.</small>
