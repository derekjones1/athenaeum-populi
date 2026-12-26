---
title: Hydrolysis of Salts
description: >-
  Salts whose cations or anions are acidic or basic, the pH of salt
  solutions, and the acid ionization of hydrated metal ions — adapted from
  OpenStax Chemistry 2e, Section 14.4.
source_section: "14.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Predict whether a salt solution will be acidic, basic, or neutral
- Calculate the concentrations of the various species in a salt solution
- Describe the acid ionization of hydrated metal ions
{{< /callout >}}

## Salts with Acidic Ions

Salts are ionic compounds composed of cations and anions, either of which may be capable of undergoing an acid or base ionization reaction with water. Aqueous salt solutions, therefore, may be acidic, basic, or neutral, depending on the relative acid-base strengths of the salt’s constituent ions. For example, dissolving ammonium chloride in water results in its dissociation, as described by the equation

$$\ce{NH4Cl(s) <=> NH4+(aq) + Cl-(aq)}$$

The ammonium ion is the conjugate acid of the base ammonia, NH₃; its acid ionization (or acid hydrolysis) reaction is represented by

$$\ce{NH4+(aq) + H2O(l) <=> H3O+(aq) + NH3(aq)} \qquad K_\text{a} = K_\text{w}/K_\text{b}$$

Since ammonia is a weak base, $K_\text{b}$ is measurable and $K_\text{a}$ > 0 (ammonium ion is a weak acid).

The chloride ion is the conjugate base of hydrochloric acid, and so its base ionization (or *base hydrolysis*) reaction is represented by

$$\ce{Cl-(aq) + H2O(l) <=> HCl(aq) + OH-(aq)} \qquad K_\text{b} = K_\text{w}/K_\text{a}$$

Since HCl is a strong acid, $K_\text{a}$ is immeasurably large and $K_\text{b}$ ≈ 0 (chloride ions don’t undergo appreciable hydrolysis).

Thus, dissolving ammonium chloride in water yields a solution of weak acid cations (NH₄⁺) and inert anions (Cl⁻), resulting in an acidic solution.

**Example.** *Calculating the pH of an Acidic Salt Solution.* Aniline is an amine that is used to manufacture dyes. It is isolated as anilinium chloride, [C₆H₅NH₃]Cl, a salt prepared by the reaction of the weak base aniline and hydrochloric acid. What is the pH of a 0.233 *M* solution of anilinium chloride?

$$\ce{C6H5NH3+(aq) + H2O(l) <=> H3O+(aq) + C6H5NH2(aq)}$$

**Solution.** The $K_\text{a}$ for anilinium ion is derived from the $K_\text{b}$ for its conjugate base, aniline (see [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/)):

$$K_\text{a} = \frac{K_\text{w}}{K_\text{b}} = \frac{1.0 \times 10^{-14}}{4.3 \times 10^{-10}} = 2.3 \times 10^{-5}$$

Using the provided information, an ICE table for this system is prepared:

| | $\ce{C6H5NH3+}$ | $\ce{H2O}$ | $\ce{C6H5NH2}$ | $\ce{H3O+}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.233 | | 0 | ${\sim}0$ |
| Change (*M*) | $-x$ | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.233 - x$ | | $x$ | $x$ |

Substituting these equilibrium concentration terms into the $K_\text{a}$ expression gives

$$\begin{aligned}
K_\text{a} &= [\ce{C6H5NH2}][\ce{H3O+}]/[\ce{C6H5NH3+}] \\
2.326 \times 10^{-5} &= (x)(x)/(0.233 - x)
\end{aligned}$$

Assuming $x$ ≪ 0.233, the equation is simplified and solved for $x$:

$$\begin{aligned}
2.326 \times 10^{-5} &= x^2/0.233 \\
x &= 0.002328\ M
\end{aligned}$$

The ICE table defines $x$ as the hydronium ion molarity, and so the pH is computed as

$$\text{pH} = -\log[\ce{H3O+}] = -\log(0.002328) = 2.63$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same, except where a note below says otherwise.

*Source note:* the source prints this result as 2.64, from $K_\text{a}$ rounded to $2.3 \times 10^{-5}$ and $x$ rounded to 0.0023 *M* before it takes the logarithm. The values carried give 2.63, which is printed here. (Solving the equation without the assumption gives 2.64; the two agree within the accuracy of the assumption.)

{{< fillin
  question="What is the hydronium ion concentration in a 0.100-*M* solution of ammonium nitrate, NH₄NO₃, a salt composed of the ions NH₄⁺ and NO₃⁻? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Enter the hydronium ion concentration in mol/L."
  answer="7.5\times10^{-6}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$7.5 \times 10^{-6}\ \text{mol/L}$"
  hint="Derive the $K_\text{a}$ of the ammonium ion from the $K_\text{b}$ of ammonia in Appendix I, then proceed as the anilinium example above does."
>}}

{{< multiplechoice
  question="What is the hydronium ion concentration in a 0.100-*M* solution of ammonium nitrate, NH₄NO₃, a salt composed of the ions NH₄⁺ and NO₃⁻? (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/).) Which is the stronger acid, C₆H₅NH₃⁺ or NH₄⁺?"
  answer="C₆H₅NH₃⁺"
  hint="Compare the $K_\text{a}$ values of the two ions, each derived from the $K_\text{b}$ of its conjugate base."
>}}
C₆H₅NH₃⁺
NH₄⁺
{{< /multiplechoice >}}

## Salts with Basic Ions

As another example, consider dissolving sodium acetate in water:

$$\ce{NaCH3CO2(s) <=> Na+(aq) + CH3CO2-(aq)}$$

The sodium ion does not undergo appreciable acid or base ionization and has no effect on the solution pH. This may seem obvious from the ion’s formula, which indicates no hydrogen or oxygen atoms, but some dissolved metal ions function as weak acids, as addressed later in this section.

The acetate ion, CH₃CO₂⁻, is the conjugate base of acetic acid, CH₃CO₂H, and so its base ionization (or *base hydrolysis*) reaction is represented by

$$\begin{aligned}
&\ce{CH3CO2-(aq) + H2O(l) <=> CH3CO2H(aq) + OH-(aq)} \\
&K_\text{b} = K_\text{w}/K_\text{a}
\end{aligned}$$

Because acetic acid is a weak acid, its $K_\text{a}$ is measurable and $K_\text{b}$ > 0 (acetate ion is a weak base).

Dissolving sodium acetate in water yields a solution of inert cations (Na⁺) and weak base anions (CH₃CO₂⁻), resulting in a basic solution.

**Example.** *Equilibrium in a Solution of a Salt of a Weak Acid and a Strong Base.* Determine the acetic acid concentration in a solution with $[\ce{CH3CO2-}]$ = 0.050 *M* and $[\ce{OH-}]$ = $2.5 \times 10^{-6}$ *M* at equilibrium. The reaction is:

$$\ce{CH3CO2-(aq) + H2O(l) <=> CH3CO2H(aq) + OH-(aq)}$$

**Solution.** The provided equilibrium concentrations and a value for the equilibrium constant will permit calculation of the missing equilibrium concentration. The process in question is the base ionization of acetate ion, for which

$$\begin{aligned}
K_\text{b}\ (\text{for}\ \ce{CH3CO2-}) &= \frac{K_\text{w}}{K_\text{a}\ (\text{for}\ \ce{CH3CO2H})} \\[6pt]
&= \frac{1.0 \times 10^{-14}}{1.8 \times 10^{-5}} = 5.6 \times 10^{-10}
\end{aligned}$$

Substituting the available values into the $K_\text{b}$ expression gives

$$\begin{aligned}
K_\text{b} &= \frac{[\ce{CH3CO2H}][\ce{OH-}]}{[\ce{CH3CO2-}]} = 5.556 \times 10^{-10} \\[6pt]
&= \frac{[\ce{CH3CO2H}](2.5 \times 10^{-6})}{(0.050)} = 5.556 \times 10^{-10}
\end{aligned}$$

Solving the above equation for the acetic acid molarity yields $[\ce{CH3CO2H}]$ = $1.1 \times 10^{-5}$ *M*.

{{< fillin
  question="What is the pH of a 0.083-*M* solution of NaCN? (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the pH."
  answer="11.11"
  answerForm="decimal-places:2 last-digit:1"
  answerDisplay="$11.11$"
  hint="Derive the $K_\text{b}$ of the cyanide ion from the $K_\text{a}$ of HCN in Appendix H, as the example above does for the acetate ion; find the hydroxide ion concentration, then use the relation between pH and pOH at 25 °C from Section 14.2 pH and pOH."
>}}

## Salts with Acidic and Basic Ions

Some salts are composed of both acidic and basic ions, and so the pH of their solutions will depend on the relative strengths of these two species. Likewise, some salts contain a single ion that is amphiprotic, and so the relative strengths of this ion’s acid and base character will determine its effect on solution pH. For both types of salts, a comparison of the $K_\text{a}$ and $K_\text{b}$ values allows prediction of the solution’s acid-base status, as illustrated in the following example exercise.

**Example.** *Determining the Acidic or Basic Nature of Salts.* Determine whether aqueous solutions of the following salts are acidic, basic, or neutral:

(a) KBr

(b) NaHCO₃

(c) Na₂HPO₄

(d) NH₄F

**Solution.** Consider each of the ions separately in terms of its effect on the pH of the solution, as shown here:

(a) The K⁺ cation is inert and will not affect pH. The bromide ion is the conjugate base of a strong acid, and so it is of negligible base strength (no appreciable base ionization). The solution is neutral.

(b) The Na⁺ cation is inert and will not affect the pH of the solution, while the HCO₃⁻ anion is amphiprotic. The $K_\text{a}$ of HCO₃⁻ is $4.7 \times 10^{-11}$, and its $K_\text{b}$ is $(1.0 \times 10^{-14})/(4.3 \times 10^{-7}) = 2.3 \times 10^{-8}$. Since $K_\text{b} \gg K_\text{a}$, the solution is basic.

(c) The Na⁺ cation is inert and will not affect the pH of the solution, while the HPO₄²⁻ anion is amphiprotic. The $K_\text{a}$ of HPO₄²⁻ is $4.2 \times 10^{-13}$, and its $K_\text{b}$ is $(1.0 \times 10^{-14})/(6.2 \times 10^{-8}) = 1.6 \times 10^{-7}$. Because $K_\text{b} \gg K_\text{a}$, the solution is basic.

(d) The NH₄⁺ ion is acidic (see above discussion) and the F⁻ ion is basic (conjugate base of the weak acid HF). Comparing the two ionization constants: $K_\text{a}$ of NH₄⁺ is $5.6 \times 10^{-10}$ and the $K_\text{b}$ of F⁻ is $1.6 \times 10^{-11}$, so the solution is acidic, since $K_\text{a} > K_\text{b}$.

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: K₂CO₃. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="basic"
  hint="Consider each ion separately, as the example above does, and where a salt has both an acidic and a basic ion, or an amphiprotic ion, compare the $K_\text{a}$ and $K_\text{b}$ values from Appendices H and I."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: CaCl₂. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="neutral"
  hint="Consider each ion separately, as the example above does, and where a salt has both an acidic and a basic ion, or an amphiprotic ion, compare the $K_\text{a}$ and $K_\text{b}$ values from Appendices H and I."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: KH₂PO₄. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="acidic"
  hint="Consider each ion separately, as the example above does, and where a salt has both an acidic and a basic ion, or an amphiprotic ion, compare the $K_\text{a}$ and $K_\text{b}$ values from Appendices H and I."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: (NH₄)₂CO₃. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="basic"
  hint="Consider each ion separately, as the example above does, and where a salt has both an acidic and a basic ion, or an amphiprotic ion, compare the $K_\text{a}$ and $K_\text{b}$ values from Appendices H and I."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

## The Ionization of Hydrated Metal Ions

Unlike the group 1 and 2 metal ions of the preceding examples (Na⁺, Ca²⁺, etc.), some metal ions function as acids in aqueous solutions. These ions are not just loosely solvated by water molecules when dissolved; instead, they are covalently bonded to a fixed number of water molecules to yield a complex ion (see chapter on coordination chemistry, [Section 19.2 Coordination Chemistry of Transition Metals](/physical-sciences/chemistry/19-transition-metals-and-coordination-chemistry/02-coordination-chemistry-of-transition-metals/)). As an example, the dissolution of aluminum nitrate in water is typically represented as

$$\ce{Al(NO3)3(s) <=> Al^3+(aq) + 3NO3-(aq)}$$

However, the aluminum(III) ion actually reacts with six water molecules to form a stable complex ion, and so the more explicit representation of the dissolution process is

$$\ce{Al(NO3)3(s) + 6H2O(l) <=> Al(H2O)6^3+(aq) + 3NO3-(aq)}$$

As shown in the figure below, the Al(H₂O)₆³⁺ ions involve bonds between a central Al atom and the O atoms of the six water molecules. Consequently, the bonded water molecules’ O–H bonds are more polar than in nonbonded water molecules, making the bonded molecules more prone to donation of a hydrogen ion:

$$\begin{aligned}
&\ce{Al(H2O)6^3+(aq) + H2O(l) <=> H3O+(aq) + Al(H2O)5(OH)^2+(aq)} \\
&K_\text{a} = 1.4 \times 10^{-5}
\end{aligned}$$

{{< mediafigure src="chemistry/CNX_Chem_14_04_hydronium" kind="diagram" eager="true" alt="An equilibrium in ball-and-stick and space-filling models. On the left, in square brackets marked 3+, a gray aluminum atom bonded to six red oxygen atoms, one above, one below, and four around it, each oxygen carrying two white hydrogen atoms, labeled [Al(H₂O)₆]³⁺, then a plus sign and a red sphere with two white spheres, labeled H₂O. An equilibrium arrow leads to, on the right, in brackets marked 2+, the same structure with only one hydrogen atom on the top oxygen, labeled [Al(H₂O)₅OH]²⁺, then a plus sign and a red sphere with three white spheres, labeled H₃O⁺." >}}
When an aluminum ion reacts with water, the hydrated aluminum ion becomes a weak acid.
{{< /mediafigure >}}

The conjugate base produced by this process contains five other bonded water molecules capable of acting as acids, and so the sequential or step-wise transfer of protons is possible as depicted in the few equations below:

$$\begin{aligned}
&\ce{Al(H2O)6^3+(aq) + H2O(l) <=> H3O+(aq) + Al(H2O)5(OH)^2+(aq)} \\
&\ce{Al(H2O)5(OH)^2+(aq) + H2O(l) <=> H3O+(aq) + Al(H2O)4(OH)2+(aq)} \\
&\ce{Al(H2O)4(OH)2+(aq) + H2O(l) <=> H3O+(aq) + Al(H2O)3(OH)3(aq)}
\end{aligned}$$

This is an example of a polyprotic acid, the topic of discussion in a later section of this chapter ([Section 14.5 Polyprotic Acids](/physical-sciences/chemistry/14-acid-base-equilibria/05-polyprotic-acids/)).

Aside from the alkali metals (group 1) and some alkaline earth metals (group 2), most other metal ions will undergo acid ionization to some extent when dissolved in water. The acid strength of these complex ions typically increases with increasing charge and decreasing size of the metal ions. The first-step acid ionization equations for a few other acidic metal ions are shown below:

$$\begin{aligned}
&\ce{Fe(H2O)6^3+(aq) + H2O(l) <=> H3O+(aq) + Fe(H2O)5(OH)^2+(aq)} \\
&\text{p}K_\text{a} = 2.74
\end{aligned}$$

$$\begin{aligned}
&\ce{Cu(H2O)6^2+(aq) + H2O(l) <=> H3O+(aq) + Cu(H2O)5(OH)+(aq)} \\
&\text{p}K_\text{a} = {\sim}6.3
\end{aligned}$$

$$\begin{aligned}
&\ce{Zn(H2O)4^2+(aq) + H2O(l) <=> H3O+(aq) + Zn(H2O)3(OH)+(aq)} \\
&\text{p}K_\text{a} = 9.6
\end{aligned}$$

*Source note:* the three $\text{p}K_\text{a}$ values above are the source’s. The U.S. Geological Survey’s PHREEQC database lists log K for the first hydrolysis step of Fe³⁺, Cu²⁺, and Zn²⁺ as −2.19, −8, and −8.96, which are $\text{p}K_\text{a}$ values of 2.19, 8, and 8.96.

**Example.** *Hydrolysis of [Al(H₂O)₆]³⁺.* Calculate the pH of a 0.10-*M* solution of aluminum chloride, which dissolves completely to give the hydrated aluminum ion [Al(H₂O)₆]³⁺ in solution.

**Solution.** The equation for the reaction and $K_\text{a}$ are:

$$\begin{aligned}
&\ce{Al(H2O)6^3+(aq) + H2O(l) <=> H3O+(aq) + Al(H2O)5(OH)^2+(aq)} \\
&K_\text{a} = 1.4 \times 10^{-5}
\end{aligned}$$

An ICE table with the provided information is

| | $\ce{Al(H2O)6^3+}$ | $\ce{H3O+}$ | $\ce{Al(H2O)5(OH)^2+}$ |
|---|---|---|---|
| Initial concentration (*M*) | 0.10 | ${\sim}0$ | 0 |
| Change (*M*) | $-x$ | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.10 - x$ | $x$ | $x$ |

Substituting the expressions for the equilibrium concentrations into the equation for the ionization constant yields:

$$\begin{aligned}
K_\text{a} &= \frac{[\ce{H3O+}][\ce{Al(H2O)5(OH)^2+}]}{[\ce{Al(H2O)6^3+}]} \\[6pt]
&= \frac{(x)(x)}{0.10 - x} = 1.4 \times 10^{-5}
\end{aligned}$$

Assuming $x$ ≪ 0.10 and solving the simplified equation gives:

$$x = 1.183 \times 10^{-3}\ M$$

The ICE table defined $x$ as equal to the hydronium ion concentration, and so the pH is calculated to be

$$\begin{aligned}
[\ce{H3O+}] &= 0 + x = 1.183 \times 10^{-3}\ M \\
\text{pH} &= -\log[\ce{H3O+}] = 2.93\ (\text{an acidic solution})
\end{aligned}$$

*Source note:* the source prints this result as 2.92, the logarithm of the hydronium ion concentration rounded to $1.2 \times 10^{-3}$ *M*. The values carried give 2.93, which is printed here.

{{< fillin
  question="What is [Al(H₂O)₅(OH)²⁺] in a 0.15-*M* solution of Al(NO₃)₃ that contains enough of the strong acid HNO₃ to bring [H₃O⁺] to 0.10 *M*? Enter the concentration in mol/L."
  answer="2.1\times10^{-5}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$2.1 \times 10^{-5}\ \text{mol/L}$"
  hint="Write the $K_\text{a}$ expression of the hydrated aluminum ion, with the $K_\text{a}$ the example above gives."
>}}

## Summary

- The ions composing salts may possess acidic or basic character, ionizing when dissolved in water to yield acidic or basic solutions. Acidic cations are typically the conjugate partners of weak bases, and basic anions are the conjugate partners of weak acids. Many metal ions bond to water molecules when dissolved to yield complex ions that may function as acids.

## Practice

### Predict whether a salt solution will be acidic, basic, or neutral

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: FeCl₃. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="acidic"
  hint="Consider each ion separately, as the example on the acidic or basic nature of salts does, using the strong acids and bases of Section 14.3 Relative Strengths of Acids and Bases and, for a metal ion, the subsection on the ionization of hydrated metal ions."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: K₂CO₃. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="basic"
  hint="Consider each ion separately, as the example on the acidic or basic nature of salts does, using the strong acids and bases of Section 14.3 Relative Strengths of Acids and Bases and, for a metal ion, the subsection on the ionization of hydrated metal ions."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: NH₄Br. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="acidic"
  hint="Consider each ion separately, as the example on the acidic or basic nature of salts does, using the strong acids and bases of Section 14.3 Relative Strengths of Acids and Bases and, for a metal ion, the subsection on the ionization of hydrated metal ions."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether an aqueous solution of the following salt is acidic, basic, or neutral: KClO₄. (The ionization constants of weak bases are in [Appendix I](/physical-sciences/chemistry/appendices/i-ionization-constants-of-weak-bases/), and those of weak acids in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)"
  answer="neutral"
  hint="Consider each ion separately, as the example on the acidic or basic nature of salts does, using the strong acids and bases of Section 14.3 Relative Strengths of Acids and Bases and, for a metal ion, the subsection on the ionization of hydrated metal ions."
>}}
acidic
basic
neutral
{{< /multiplechoice >}}

### Calculate the concentrations of the various species in a salt solution

{{< multiplechoice
  question="The example on the pH of an acidic salt solution derives the $K_\text{a}$ for anilinium ion from the $K_\text{b}$ of which substance?"
  answer="aniline"
  hint="Reread the first sentence of that example’s solution."
>}}
anilinium chloride
aniline
hydrochloric acid
{{< /multiplechoice >}}

{{< textin question="Complete the sentence from the solution of the example on the pH of an acidic salt solution: “Using the provided information, an ________ for this system is prepared.”" answer="ICE table" hint="Reread the sentence of that example’s solution that follows its first calculation." >}}

### Describe the acid ionization of hydrated metal ions

{{< textin question="Unlike the group 1 and 2 metal ions of the preceding examples (Na⁺, Ca²⁺, etc.), some metal ions function as acids in aqueous solutions. These ions are not just loosely solvated by water molecules when dissolved; instead, they are covalently bonded to a fixed number of water molecules to yield a ________ ion." answer="complex" accept="complex ion" hint="Reread the opening paragraph of the subsection on the ionization of hydrated metal ions." >}}

{{< textin question="The Al(H₂O)₆³⁺ ions involve bonds between a central Al atom and the O atoms of the six water molecules. Consequently, the bonded water molecules’ O–H bonds are more ________ than in nonbonded water molecules, making the bonded molecules more prone to donation of a hydrogen ion." answer="polar" accept="polarized" hint="Reread the paragraph of the subsection on hydrated metal ions that the figure of the hydrated aluminum ion is named in." >}}

---

<small>This section is adapted from [Chemistry 2e, Section 14.4: Hydrolysis of Salts](https://openstax.org/books/chemistry-2e/pages/14-4-hydrolysis-of-salts) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the figure re-encoded as WebP, marked as a diagram, and its alt text written from the image; the two tables of concentrations, which the source prints as images, transcribed as Markdown tables with the columns the images print, water’s empty column included where the image has one, and the images dropped; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the ionization constant beside a reaction too long for one row set on a row of its own beneath it, the three step-wise ionizations of the hydrated aluminum ion set as aligned rows, the arrow of the sodium acetate dissolution, which the source prints as a pair of harpoons pointing the other way, written as the equilibrium arrow of the other equations, and the hydroxide ion of the acetate ionization, whose charge the source prints on the line, written with a raised charge; in the anilinium chloride example, the question mark missing from its question added and the parenthesis missing from the denominator of its $K_\text{a}$ expression restored; the sentence in the third part of the salts example that the source breaks across two paragraphs printed as one, and “as depicted in few equations below” printed “as depicted in the few equations below”; the intermediate values of the examples printed with the digits that are carried, with a Source note, and the pH results of the anilinium chloride and aluminum chloride examples, which the source works from rounded intermediate values, corrected, with a Source note for each; a Source note added after the three first-step ionizations of other acidic metal ions, which keep the source’s $\text{p}K_\text{a}$ values, giving the values the U.S. Geological Survey’s PHREEQC database lists for them; the reference to Appendix I linked to its page in this book; the reference to the figure written as “the figure below”; the reference to the chapter on coordination chemistry followed by the section meant, Section 19.2 Coordination Chemistry of Transition Metals, linked to its page, and the reference to a later section of this chapter followed by the section meant, Section 14.5 Polyprotic Acids, linked to its page; the worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text, the 4 Check Your Learning carried as 8 items: the ammonium nitrate one as a fill-in for the hydronium ion concentration, its stem ending at the first question, and a multiple-choice item for the stronger acid, offering the two ions its stem names, the sodium cyanide and aluminum nitrate ones as fill-ins, and the salts one as 4 multiple-choice items, its lead-in restated in the singular for one salt; a sentence added after each Check Your Learning fill-in’s stem naming the quantity to enter and, for a concentration, its unit, whose answer display writes the unit as mol/L where the source’s answers print *M*; a parenthesis naming Appendix I, linked to its page, added to the stems of the ammonium nitrate items, one naming Appendix H to the stem of the sodium cyanide item, and one naming Appendices I and H to the stems of the four items of the salts Check Your Learning, for the ionization constants their comparisons need, and, so that the same question reads the same on the page, to the four Practice items of the salts exercise, the source linking nothing there; the 1 end-of-section exercise the source keys adapted into the interactive Practice block as 4 multiple-choice items, its lead-in restated in the singular for one salt, its potassium carbonate part repeating the first part of the salts Check Your Learning, as the source does; the 2 exercises the source prints no answer for omitted; and, since the source keys no exercise for the second and third objectives, four items added: in the second objective’s group, a multiple-choice item asking from which substance’s constant the anilinium chloride example derives its $K_\text{a}$, offering the three substances the example’s opening names, and a text-recall item on the sentence of that example’s solution that follows its first calculation; in the third objective’s group, two text-recall items on sentences of the subsection on hydrated metal ions, one on what the bonded water molecules yield and one on how the bonded water molecules’ O–H bonds differ from those of nonbonded water molecules; the source’s missing plus signs added to the drawing of the hydrated aluminum ion’s reaction with water, and the figure placed after the first equation of that reaction; the question marks of the two ammonium nitrate items, which the source’s sentence lacks, and a comma after “the stronger acid” added; a semicolon before “while” in the second part of the salts example made a comma, the part’s last sentence joined to it, and the comma before “instead they are covalently bonded” made a semicolon; and two fractions of that example written on one line.</small>
