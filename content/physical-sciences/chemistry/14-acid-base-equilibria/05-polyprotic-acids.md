---
title: Polyprotic Acids
description: >-
  Monoprotic, diprotic, and triprotic acids, their stepwise ionization and
  decreasing ionization constants, equilibrium calculations that treat each
  step separately, and polyprotic bases — adapted from OpenStax Chemistry 2e,
  Section 14.5.
source_section: "14.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Extend previously introduced equilibrium concepts to acids and bases that may donate or accept more than one proton
{{< /callout >}}

Acids are classified by the number of protons per molecule that they can give up in a reaction. Acids such as HCl, HNO₃, and HCN that contain one ionizable hydrogen atom in each molecule are called **monoprotic acids**. Their reactions with water are:

$$\begin{aligned}
&\ce{HCl(aq) + H2O(l) -> H3O+(aq) + Cl-(aq)} \\
&\ce{HNO3(aq) + H2O(l) -> H3O+(aq) + NO3-(aq)} \\
&\ce{HCN(aq) + H2O(l) <=> H3O+(aq) + CN-(aq)}
\end{aligned}$$

Even though it contains four hydrogen atoms, acetic acid, CH₃CO₂H, is also monoprotic because only the hydrogen atom from the carboxyl group (COOH) reacts with bases:

{{< mediafigure src="chemistry/CNX_Chem_14_05_acetic_img" kind="diagram" eager="true" alt="Two equations for acetic acid and water, one above the other. Top, in structural formulas: a carbon atom bonded to three hydrogen atoms and to a second carbon atom, which is double-bonded to an oxygen atom and single-bonded to an oxygen atom that is bonded to a hydrogen atom; plus H₂O; an equilibrium arrow; H₃O⁺ plus the same structure without the hydrogen atom on the single-bonded oxygen, in square brackets with a minus sign outside at the upper right. Bottom, in formulas: CH₃COOH(aq) + H₂O(l) ⇌ H₃O⁺(aq) + CH₃COO⁻(aq)." >}}
{{< /mediafigure >}}

Similarly, monoprotic bases are bases that will accept a single proton.

**Diprotic acids** contain two ionizable hydrogen atoms per molecule; ionization of such acids occurs in two steps. The first ionization always takes place to a greater extent than the second ionization. For example, sulfuric acid, a strong acid, ionizes as follows:

$$\begin{aligned}
&\text{First ionization:} \\
&\ce{H2SO4(aq) + H2O(l) <=> H3O+(aq) + HSO4-(aq)} \\
&\qquad K_\text{a1} = \text{more than } 10^{2}\text{; complete dissociation} \\
&\text{Second ionization:} \\
&\ce{HSO4-(aq) + H2O(l) <=> H3O+(aq) + SO4^2-(aq)} \\
&\qquad K_\text{a2} = 1.2 \times 10^{-2}
\end{aligned}$$

This **stepwise ionization** process occurs for all polyprotic acids. Carbonic acid, H₂CO₃, is an example of a weak diprotic acid. The first ionization of carbonic acid yields hydronium ions and bicarbonate ions in small amounts.

$$\begin{aligned}
&\text{First ionization:} \\
&\ce{H2CO3(aq) + H2O(l) <=> H3O+(aq) + HCO3-(aq)} \\[6pt]
&K_{\ce{H2CO3}} = \frac{[\ce{H3O+}][\ce{HCO3-}]}{[\ce{H2CO3}]} = 4.3 \times 10^{-7}
\end{aligned}$$

The bicarbonate ion can also act as an acid. It ionizes and forms hydronium ions and carbonate ions in even smaller quantities.

$$\begin{aligned}
&\text{Second ionization:} \\
&\ce{HCO3-(aq) + H2O(l) <=> H3O+(aq) + CO3^2-(aq)} \\[6pt]
&K_{\ce{HCO3-}} = \frac{[\ce{H3O+}][\ce{CO3^2-}]}{[\ce{HCO3-}]} = 4.7 \times 10^{-11}
\end{aligned}$$

$K_{\ce{H2CO3}}$ is larger than $K_{\ce{HCO3-}}$ by a factor of $10^{4}$, so H₂CO₃ is the dominant producer of hydronium ion in the solution. This means that little of the HCO₃⁻ formed by the ionization of H₂CO₃ ionizes to give hydronium ions (and carbonate ions), and the concentrations of H₃O⁺ and HCO₃⁻ are practically equal in a pure aqueous solution of H₂CO₃.

If the first ionization constant of a weak diprotic acid is larger than the second by a factor of at least 20, it is appropriate to treat the first ionization separately and calculate concentrations resulting from it before calculating concentrations of species resulting from subsequent ionization. This approach is demonstrated in the following example exercise.

**Example.** *Ionization of a Diprotic Acid.* “Carbonated water” contains a palatable amount of dissolved carbon dioxide. The solution is acidic because CO₂ reacts with water to form carbonic acid, H₂CO₃. What are $[\ce{H3O+}]$, $[\ce{HCO3-}]$, and $[\ce{CO3^2-}]$ in a saturated solution of CO₂ with an initial $[\ce{H2CO3}]$ = 0.033 *M*?

$$\begin{aligned}
&\ce{H2CO3(aq) + H2O(l) <=> H3O+(aq) + HCO3-(aq)} \\
&\qquad K_\text{a1} = 4.3 \times 10^{-7}
\end{aligned}$$

$$\begin{aligned}
&\ce{HCO3-(aq) + H2O(l) <=> H3O+(aq) + CO3^2-(aq)} \\
&\qquad K_\text{a2} = 4.7 \times 10^{-11}
\end{aligned}$$

**Solution.** As indicated by the ionization constants, H₂CO₃ is a much stronger acid than HCO₃⁻, so the stepwise ionization reactions may be treated separately.

The first ionization reaction is

$$\begin{aligned}
&\ce{H2CO3(aq) + H2O(l) <=> H3O+(aq) + HCO3-(aq)} \\
&\qquad K_\text{a1} = 4.3 \times 10^{-7}
\end{aligned}$$

Using provided information, an ICE table for this first step is prepared:

| | $\ce{H2CO3}$ | $\ce{H2O}$ | $\ce{H3O+}$ | $\ce{HCO3-}$ |
|---|---|---|---|---|
| Initial concentration (*M*) | 0.033 | | ${\sim}0$ | 0 |
| Change (*M*) | $-x$ | | $+x$ | $+x$ |
| Equilibrium concentration (*M*) | $0.033 - x$ | | $x$ | $x$ |

Substituting the equilibrium concentrations into the equilibrium equation gives

$$K_{\ce{H2CO3}} = \frac{[\ce{H3O+}][\ce{HCO3-}]}{[\ce{H2CO3}]} = \frac{(x)(x)}{0.033 - x} = 4.3 \times 10^{-7}$$

Assuming $x$ ≪ 0.033 and solving the simplified equation yields

$$x = 1.2 \times 10^{-4}$$

The ICE table defined $x$ as equal to the bicarbonate ion molarity and the hydronium ion molarity:

$$[\ce{H3O+}] = [\ce{HCO3-}] = 1.2 \times 10^{-4}\ M$$

Using the bicarbonate ion concentration computed above, the second ionization is subjected to a similar equilibrium calculation:

$$\ce{HCO3-(aq) + H2O(l) <=> H3O+(aq) + CO3^2-(aq)}$$

$$K_{\ce{HCO3-}} = \frac{[\ce{H3O+}][\ce{CO3^2-}]}{[\ce{HCO3-}]} = \frac{(1.191 \times 10^{-4})[\ce{CO3^2-}]}{1.191 \times 10^{-4}}$$

$$[\ce{CO3^2-}] = \frac{(4.7 \times 10^{-11})(1.191 \times 10^{-4})}{1.191 \times 10^{-4}} = 4.7 \times 10^{-11}\ M$$

*Source note:* the source rounds the intermediate values of this section’s calculations before it uses them again. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same.

To summarize: at equilibrium $[\ce{H2CO3}]$ = 0.033 *M*; $[\ce{H3O+}]$ = $1.2 \times 10^{-4}$ *M*; $[\ce{HCO3-}]$ = $1.2 \times 10^{-4}$ *M*; $[\ce{CO3^2-}]$ = $4.7 \times 10^{-11}$ *M*.

{{< fillin
  question="The concentration of H₂S in a saturated aqueous solution at room temperature is approximately 0.1 *M*. Calculate [H₃O⁺], [HS⁻], and [S²⁻] in the solution: $\ce{H2S(aq) + H2O(l) <=> H3O+(aq) + HS-(aq)}$ $K_\text{a1}$ = $8.9 \times 10^{-8}$; $\ce{HS-(aq) + H2O(l) <=> H3O+(aq) + S^2-(aq)}$ $K_\text{a2}$ = $1.0 \times 10^{-19}$. Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="9\times10^{-5}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$9 \times 10^{-5}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does: the first ionization sets [H₃O⁺] and [HS⁻], and the second sets [S²⁻]."
>}}

{{< fillin
  question="The concentration of H₂S in a saturated aqueous solution at room temperature is approximately 0.1 *M*. Calculate [H₃O⁺], [HS⁻], and [S²⁻] in the solution: $\ce{H2S(aq) + H2O(l) <=> H3O+(aq) + HS-(aq)}$ $K_\text{a1}$ = $8.9 \times 10^{-8}$; $\ce{HS-(aq) + H2O(l) <=> H3O+(aq) + S^2-(aq)}$ $K_\text{a2}$ = $1.0 \times 10^{-19}$. Enter the equilibrium concentration of HS⁻ in mol/L."
  answer="9\times10^{-5}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$9 \times 10^{-5}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does: the first ionization sets [H₃O⁺] and [HS⁻], and the second sets [S²⁻]."
>}}

{{< fillin
  question="The concentration of H₂S in a saturated aqueous solution at room temperature is approximately 0.1 *M*. Calculate [H₃O⁺], [HS⁻], and [S²⁻] in the solution: $\ce{H2S(aq) + H2O(l) <=> H3O+(aq) + HS-(aq)}$ $K_\text{a1}$ = $8.9 \times 10^{-8}$; $\ce{HS-(aq) + H2O(l) <=> H3O+(aq) + S^2-(aq)}$ $K_\text{a2}$ = $1.0 \times 10^{-19}$. Enter the equilibrium concentration of S²⁻ in mol/L."
  answer="1.0\times10^{-19}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$1.0 \times 10^{-19}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does: the first ionization sets [H₃O⁺] and [HS⁻], and the second sets [S²⁻]."
>}}

*Source note:* the answers graded for the three concentrations above are written to the number of significant figures their data give, which is not the number the source prints.

A **triprotic acid** is an acid that has three ionizable H atoms. Phosphoric acid is one example:

$$\begin{aligned}
&\text{First ionization:} \\
&\ce{H3PO4(aq) + H2O(l) <=> H3O+(aq) + H2PO4-(aq)} \\
&\qquad K_\text{a1} = 7.5 \times 10^{-3} \\
&\text{Second ionization:} \\
&\ce{H2PO4-(aq) + H2O(l) <=> H3O+(aq) + HPO4^2-(aq)} \\
&\qquad K_\text{a2} = 6.2 \times 10^{-8} \\
&\text{Third ionization:} \\
&\ce{HPO4^2-(aq) + H2O(l) <=> H3O+(aq) + PO4^3-(aq)} \\
&\qquad K_\text{a3} = 4.2 \times 10^{-13}
\end{aligned}$$

As for the diprotic acid examples, each successive ionization reaction is less extensive than the former, reflected in decreasing values for the stepwise acid ionization constants. This is a general characteristic of polyprotic acids and successive ionization constants often differ by a factor of about $10^{5}$ to $10^{6}$.

This set of three dissociation reactions may appear to make calculations of equilibrium concentrations in a solution of H₃PO₄ complicated. However, because the successive ionization constants differ by a factor of $10^{5}$ to $10^{6}$, large differences exist in the small changes in concentration accompanying the ionization reactions. This allows the use of math-simplifying assumptions and processes, as demonstrated in the examples above.

Polyprotic bases are capable of accepting more than one hydrogen ion. The carbonate ion is an example of a **diprotic base**, because it can accept two protons, as shown below. Similar to the case for polyprotic acids, note the ionization constants decrease with ionization step. Likewise, equilibrium calculations involving polyprotic bases follow the same approaches as those for polyprotic acids.

$$\begin{aligned}
&\ce{H2O(l) + CO3^2-(aq) <=> HCO3-(aq) + OH-(aq)} \\
&\qquad K_\text{b1} = 2.1 \times 10^{-4} \\
&\ce{H2O(l) + HCO3-(aq) <=> H2CO3(aq) + OH-(aq)} \\
&\qquad K_\text{b2} = 2.3 \times 10^{-8}
\end{aligned}$$

## Summary

- An acid that contains more than one ionizable proton is a polyprotic acid. These acids undergo stepwise ionization reactions involving the transfer of single protons. The ionization constants for polyprotic acids decrease with each subsequent step; these decreases typically are large enough to permit simple equilibrium calculations that treat each step separately.

## Key terms

- **diprotic acid** — acid containing two ionizable hydrogen atoms per molecule.
- **diprotic base** — base capable of accepting two protons.
- **monoprotic acid** — acid containing one ionizable hydrogen atom per molecule.
- **stepwise ionization** — process in which a polyprotic acid is ionized by losing protons sequentially.
- **triprotic acid** — acid that contains three ionizable hydrogen atoms per molecule.

## Practice

### Extend previously introduced equilibrium concepts to acids and bases that may donate or accept more than one proton

{{< multiplechoice
  question="Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them? [H₃O⁺]."
  answer="yes"
  hint="Compare the sizes of carbonic acid’s two ionization constants, and ask which ionization produces most of each species."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them? [OH⁻]."
  answer="no"
  hint="Compare the sizes of carbonic acid’s two ionization constants, and ask which ionization produces most of each species."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them? [H₂CO₃]."
  answer="no"
  hint="Compare the sizes of carbonic acid’s two ionization constants, and ask which ionization produces most of each species."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them? [HCO₃⁻]."
  answer="yes"
  hint="Compare the sizes of carbonic acid’s two ionization constants, and ask which ionization produces most of each species."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which of the following concentrations would be practically equal in a calculation of the equilibrium concentrations in a 0.134-*M* solution of H₂CO₃, a diprotic acid: [H₃O⁺], [OH⁻], [H₂CO₃], [HCO₃⁻], [CO₃²⁻]? No calculations are needed to answer this question. Is the following concentration one of them? [CO₃²⁻]."
  answer="no"
  hint="Compare the sizes of carbonic acid’s two ionization constants, and ask which ionization produces most of each species."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\text{a}$ = $1.1 \times 10^{-3}$; $\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\text{a}$ = $3.9 \times 10^{-6}$. Enter the equilibrium concentration of C₆H₄(CO₂H)₂ in mol/L."
  answer="7\times10^{-3}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$7 \times 10^{-3}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does, solving the first ionization’s equilibrium equation as a quadratic, since its change is not small compared with 0.010 *M*; then use the second ionization constant and the ion product of water from Section 14.1 Brønsted-Lowry Acids and Bases."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< fillin
  question="Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\text{a}$ = $1.1 \times 10^{-3}$; $\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\text{a}$ = $3.9 \times 10^{-6}$. Enter the equilibrium concentration of C₆H₄(CO₂H)(CO₂)⁻ in mol/L."
  answer="2.8\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.8 \times 10^{-3}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does, solving the first ionization’s equilibrium equation as a quadratic, since its change is not small compared with 0.010 *M*; then use the second ionization constant and the ion product of water from Section 14.1 Brønsted-Lowry Acids and Bases."
>}}

{{< fillin
  question="Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\text{a}$ = $1.1 \times 10^{-3}$; $\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\text{a}$ = $3.9 \times 10^{-6}$. Enter the equilibrium concentration of H₃O⁺ in mol/L."
  answer="2.8\times10^{-3}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.8 \times 10^{-3}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does, solving the first ionization’s equilibrium equation as a quadratic, since its change is not small compared with 0.010 *M*; then use the second ionization constant and the ion product of water from Section 14.1 Brønsted-Lowry Acids and Bases."
>}}

{{< fillin
  question="Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\text{a}$ = $1.1 \times 10^{-3}$; $\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\text{a}$ = $3.9 \times 10^{-6}$. Enter the equilibrium concentration of C₆H₄(CO₂)₂²⁻ in mol/L."
  answer="3.9\times10^{-6}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$3.9 \times 10^{-6}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does, solving the first ionization’s equilibrium equation as a quadratic, since its change is not small compared with 0.010 *M*; then use the second ionization constant and the ion product of water from Section 14.1 Brønsted-Lowry Acids and Bases."
>}}

{{< fillin
  question="Calculate the concentration of each species present in a 0.010-*M* solution of phthalic acid, C₆H₄(CO₂H)₂. $\ce{C6H4(CO2H)2(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2H)(CO2)-(aq)}$ $K_\text{a}$ = $1.1 \times 10^{-3}$; $\ce{C6H4(CO2H)(CO2)-(aq) + H2O(l) <=>}$ $\ce{H3O+(aq) + C6H4(CO2)2^2-(aq)}$ $K_\text{a}$ = $3.9 \times 10^{-6}$. Enter the equilibrium concentration of OH⁻ in mol/L."
  answer="3.6\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$3.6 \times 10^{-12}\ \text{mol/L}$"
  hint="Treat the two ionizations separately, as the carbonated-water example above does, solving the first ionization’s equilibrium equation as a quadratic, since its change is not small compared with 0.010 *M*; then use the second ionization constant and the ion product of water from Section 14.1 Brønsted-Lowry Acids and Bases."
>}}

{{< fillin
  question="The ion HTe⁻ is an amphiprotic species; it can act as either an acid or a base. What is $K_\text{a}$ for the acid reaction of HTe⁻ with H₂O? (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{a}$."
  answer="1.6\times10^{-11}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$1.6 \times 10^{-11}$"
  hint="Use hydrogen telluride’s two ionization constants in Appendix H: the constants of a conjugate acid-base pair are related through the ion product of water (Section 14.3 Relative Strengths of Acids and Bases), and the first ionization of H₂Te, solved as a quadratic, gives the concentrations the second ionization starts from."
>}}

*Source note:* the answer graded for this exercise is worked with this book’s value of $K_\text{a}$; the source’s answer was worked with another value.

{{< fillin
  question="The ion HTe⁻ is an amphiprotic species; it can act as either an acid or a base. What is $K_\text{b}$ for the reaction in which HTe⁻ functions as a base in water? (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).) Enter the value of $K_\text{b}$."
  answer="4.3\times10^{-12}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$4.3 \times 10^{-12}$"
  hint="Use hydrogen telluride’s two ionization constants in Appendix H: the constants of a conjugate acid-base pair are related through the ion product of water (Section 14.3 Relative Strengths of Acids and Bases), and the first ionization of H₂Te, solved as a quadratic, gives the concentrations the second ionization starts from."
>}}

{{< selfcheck question="The ion HTe⁻ is an amphiprotic species; it can act as either an acid or a base. Demonstrate whether or not the second ionization of H₂Te can be neglected in the calculation of [HTe⁻] in a 0.10 *M* solution of H₂Te. (The ionization constants of weak acids are in [Appendix H](/physical-sciences/chemistry/appendices/h-ionization-constants-of-weak-acids/).)" hint="Use hydrogen telluride’s two ionization constants in Appendix H: the constants of a conjugate acid-base pair are related through the ion product of water (Section 14.3 Relative Strengths of Acids and Bases), and the first ionization of H₂Te, solved as a quadratic, gives the concentrations the second ionization starts from." >}}
$\frac{[\ce{Te^2-}][\ce{H3O+}]}{[\ce{HTe-}]} = \frac{(x)(0.0141 + x)}{(0.0141 - x)} \approx \frac{(x)(0.0141)}{0.0141} = 1.6 \times 10^{-11}$ Solving for $x$ gives $1.6 \times 10^{-11}$ *M*. Therefore, compared with 0.014 *M*, this value is negligible ($1.1 \times 10^{-7}$%).
===CHECKS===
solving for x gives 1.6 × 10⁻¹¹ M
compared with 0.014 M, this value is negligible
{{< /selfcheck >}}

*Source note:* the model answer above is worked with this book’s value of $K_\text{a}$; the source’s answer was worked with another value.

---

<small>This section is adapted from [Chemistry 2e, Section 14.5: Polyprotic Acids](https://openstax.org/books/chemistry-2e/pages/14-5-polyprotic-acids) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the image of acetic acid’s reaction with water re-encoded as WebP, marked as a diagram, and given an alt text written from the image (the source alt leaves the charge off H₃O⁺ in the lower equation, which the image prints); the source’s equations typeset as KaTeX math, the ionization constants and quantity symbols set as math, and each ionization constant set on its own row below its reaction where the source prints it beside the reaction; the reactions and ionization constants that the Check Your Learning and the phthalic-acid exercise print as display equations set inline in their stems, joined by semicolons, and the two phthalic-acid reactions split after their arrows; the ICE table of the worked example, printed as an image, transcribed as a Markdown table and the image dropped; the example’s intermediate values printed with the digits that are carried, with a Source note; the unit *M* added after the hydronium ion concentration in the example’s closing summary, where the source leaves it off; the worked example set as prose and followed by its Check Your Learning as three fill-ins, one per concentration the stem asks for (the printed answer also gives the concentration of H₂S, which the stem states, and no fill-in asks it), the printed answer serving as their keys rather than appearing as text, with a sentence added after each stem naming the quantity to enter and its unit, whose answer display writes the unit as mol/L where the source’s answer prints *M*; all three keys, the concentrations of H₃O⁺, HS⁻, and S²⁻, written to the number of significant figures their data give, which is not the number the source prints, with a Source note; the 3 end-of-section exercises the source keys adapted into the interactive Practice block as 13 items: 5 multiple-choice items, 7 fill-ins, and 1 self-check carrying the source solution as its model answer with rubric checkpoints; the carbonic-acid exercise carried as one yes-or-no multiple-choice item per concentration its stem lists, its stem kept whole and closed by the added question “Is the following concentration one of them?” and that concentration; the phthalic-acid exercise carried as one fill-in per species its printed answer gives; the lead-in of the HTe⁻ exercise followed by each of its three parts, the part letters dropped, and a parenthesis added to each stem linking Appendix H, which holds the ionization constants the parts need, the source linking nothing there; a sentence added after each Practice fill-in stem saying what to enter, whose answer display writes the unit as mol/L where the source’s answers print *M*; the source’s key for the concentration of un-ionized phthalic acid, C₆H₄(CO₂H)₂, written to the number of significant figures its data give, which is not the number the source prints, with a Source note; the source’s key for the acid ionization constant of HTe⁻ replaced by this book’s Appendix H value, with a Source note, and the model answer of the demonstration that follows worked with the same value, with a Source note; the body’s paragraph on the two ionizations of carbonic acid states the keys of the carbonic-acid exercise’s yes-or-no items, which remain as the source asks them; and the 2 exercises the source prints no answer for are omitted; and a closing period added to the stems of the carbonic-acid exercise’s five yes-or-no items.</small>
