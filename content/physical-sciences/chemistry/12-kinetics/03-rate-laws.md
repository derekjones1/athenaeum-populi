---
title: Rate Laws
description: >-
  Rate laws and rate constants, reaction orders and the overall order, the
  method of initial rates, and the units of a rate constant for each overall
  order — adapted from OpenStax Chemistry 2e, Section 12.3.
source_section: "12.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the form and function of a rate law
- Use rate laws to calculate reaction rates
- Use rate and concentration data to identify reaction orders and derive rate laws
{{< /callout >}}

As described in the previous module, [Section 12.2 Factors Affecting Reaction Rates](/physical-sciences/chemistry/12-kinetics/02-factors-affecting-reaction-rates/), the rate of a reaction is often affected by the concentrations of reactants. **Rate laws** (sometimes called *differential rate laws*) or **rate equations** are mathematical expressions that describe the relationship between the rate of a chemical reaction and the concentration of its reactants. As an example, consider the reaction described by the chemical equation

$$aA + bB \longrightarrow \text{products}$$

where $a$ and $b$ are stoichiometric coefficients. The rate law for this reaction is written as:

$$\text{rate} = k[A]^m[B]^n$$

in which [*A*] and [*B*] represent the molar concentrations of reactants, and $k$ is the **rate constant**, which is specific for a particular reaction at a particular temperature. The exponents $m$ and $n$ are the **reaction orders** and are typically positive integers, though they can be fractions, negative, or zero. The rate constant $k$ and the reaction orders $m$ and $n$ must be determined experimentally by observing how the rate of a reaction changes as the concentrations of the reactants are changed. The rate constant $k$ is independent of the reactant concentrations, but it does vary with temperature.

The reaction orders in a rate law describe the mathematical dependence of the rate on reactant concentrations. Referring to the generic rate law above, the reaction is $m$ order with respect to *A* and $n$ order with respect to *B*. For example, if $m$ = 1 and $n$ = 2, the reaction is first order in *A* and second order in *B*. The **overall reaction order** is simply the sum of orders for each reactant. For the example rate law here, the reaction is third order overall ($1 + 2 = 3$). A few specific examples are shown below to further illustrate this concept.

The rate law:

$$\text{rate} = k[\ce{H2O2}]$$

describes a reaction that is first order in hydrogen peroxide and first order overall. The rate law:

$$\text{rate} = k[\ce{C4H6}]^2$$

describes a reaction that is second order in C₄H₆ and second order overall. The rate law:

$$\text{rate} = k[\ce{H+}][\ce{OH-}]$$

describes a reaction that is first order in H⁺, first order in OH⁻, and second order overall.

**Example.** *Writing Rate Laws from Reaction Orders.* An experiment shows that the reaction of nitrogen dioxide with carbon monoxide:

$$\ce{NO2(g) + CO(g) -> NO(g) + CO2(g)}$$

is second order in NO₂ and zero order in CO at 100 °C. What is the rate law for the reaction?

**Solution.** The reaction will have the form:

$$\text{rate} = k[\ce{NO2}]^m[\ce{CO}]^n$$

The reaction is second order in NO₂; thus $m$ = 2. The reaction is zero order in CO; thus $n$ = 0. The rate law is:

$$\text{rate} = k[\ce{NO2}]^2[\ce{CO}]^0 = k[\ce{NO2}]^2$$

Remember that a number raised to the zero power is equal to 1, thus $[\ce{CO}]^0 = 1$, which is why the CO concentration term may be omitted from the rate law: the rate of reaction is solely dependent on the concentration of NO₂. A later chapter section on reaction mechanisms ([Section 12.6 Reaction Mechanisms](/physical-sciences/chemistry/12-kinetics/06-reaction-mechanisms/)) will explain how a reactant’s concentration can have no effect on a reaction rate despite being involved in the reaction.

{{< fillin
  question="The rate law for the reaction: $\ce{H2(g) + 2NO(g) -> N2O(g) + H2O(g)}$ has been determined to be $\text{rate} = k[\ce{NO}]^2[\ce{H2}]$. What are the orders with respect to each reactant, and what is the overall order of the reaction? Enter the order with respect to NO."
  answer="2"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

{{< fillin
  question="The rate law for the reaction: $\ce{H2(g) + 2NO(g) -> N2O(g) + H2O(g)}$ has been determined to be $\text{rate} = k[\ce{NO}]^2[\ce{H2}]$. What are the orders with respect to each reactant, and what is the overall order of the reaction? Enter the order with respect to H₂."
  answer="1"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

{{< fillin
  question="The rate law for the reaction: $\ce{H2(g) + 2NO(g) -> N2O(g) + H2O(g)}$ has been determined to be $\text{rate} = k[\ce{NO}]^2[\ce{H2}]$. What are the orders with respect to each reactant, and what is the overall order of the reaction? Enter the overall order of the reaction as a number."
  answer="3"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

{{< fillin
  question="In a transesterification reaction, a triglyceride reacts with an alcohol to form an ester and glycerol. Many students learn about the reaction between methanol (CH₃OH) and ethyl acetate (CH₃CH₂OCOCH₃) as a sample reaction before studying the chemical reactions that produce biodiesel: $\ce{CH3OH + CH3CH2OCOCH3 ->}$ $\ce{CH3OCOCH3 + CH3CH2OH}$. The rate law for the reaction between methanol and ethyl acetate is, under certain conditions, determined to be: $\text{rate} = k[\ce{CH3OH}]$. What is the order of reaction with respect to methanol and ethyl acetate, and what is the overall order of reaction? Enter the order with respect to CH₃OH."
  answer="1"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

{{< fillin
  question="In a transesterification reaction, a triglyceride reacts with an alcohol to form an ester and glycerol. Many students learn about the reaction between methanol (CH₃OH) and ethyl acetate (CH₃CH₂OCOCH₃) as a sample reaction before studying the chemical reactions that produce biodiesel: $\ce{CH3OH + CH3CH2OCOCH3 ->}$ $\ce{CH3OCOCH3 + CH3CH2OH}$. The rate law for the reaction between methanol and ethyl acetate is, under certain conditions, determined to be: $\text{rate} = k[\ce{CH3OH}]$. What is the order of reaction with respect to methanol and ethyl acetate, and what is the overall order of reaction? Enter the order with respect to CH₃CH₂OCOCH₃."
  answer="0"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

{{< fillin
  question="In a transesterification reaction, a triglyceride reacts with an alcohol to form an ester and glycerol. Many students learn about the reaction between methanol (CH₃OH) and ethyl acetate (CH₃CH₂OCOCH₃) as a sample reaction before studying the chemical reactions that produce biodiesel: $\ce{CH3OH + CH3CH2OCOCH3 ->}$ $\ce{CH3OCOCH3 + CH3CH2OH}$. The rate law for the reaction between methanol and ethyl acetate is, under certain conditions, determined to be: $\text{rate} = k[\ce{CH3OH}]$. What is the order of reaction with respect to methanol and ethyl acetate, and what is the overall order of reaction? Enter the overall order of the reaction as a number."
  answer="1"
  answerForm="whole-number"
  hint="Read the exponent of each concentration in the rate law, as the solution above does, and recall how the overall reaction order is defined."
>}}

A common experimental approach to the determination of rate laws is the **method of initial rates**. This method involves measuring reaction rates for multiple experimental trials carried out using different initial reactant concentrations. Comparing the measured rates for these trials permits determination of the reaction orders and, subsequently, the rate constant, which together are used to formulate a rate law. This approach is illustrated in the next two example exercises.

**Example.** *Determining a Rate Law from Initial Rates.* Ozone in the upper atmosphere is depleted when it reacts with nitrogen oxides. The rates of the reactions of nitrogen oxides with ozone are important factors in deciding how significant these reactions are in the formation of the ozone hole over Antarctica (shown in the figure below). One such reaction is the combination of nitric oxide, NO, with ozone, O₃:

$$\ce{NO(g) + O3(g) -> NO2(g) + O2(g)}$$

{{< mediafigure src="chemistry/CNX_Chem_12_03_OzoneHole" kind="diagram" eager="true" alt="A false-color map of the globe seen from above the South Pole, crossed by grid lines that meet at the pole and by circles. A blue-violet region about half the globe’s width covers Antarctica, which shows in a lighter violet, and the ocean around it. A narrow cyan band rings it, then green, which fills most of the upper half. In the lower half, bands of yellow, orange, and red lie beyond the green, deepest red at the left and at the bottom. A scale at the lower right, Total Ozone (Dobson units), runs from 0 to 700: black, violet, blue, cyan, green, yellow, orange, red, magenta, white." >}}
A contour map showing stratospheric ozone concentration and the “ozone hole” that occurs over Antarctica during its spring months. (credit: modification of work by NASA)
{{< /mediafigure >}}

This reaction has been studied in the laboratory, and the following rate data were determined at 25 °C.

| Trial | [NO] (mol/L) | [O₃] (mol/L) | $\frac{\Delta[\ce{NO2}]}{\Delta t}$ (mol/L/s) |
|---|---|---|---|
| 1 | $1.00 \times 10^{-6}$ | $3.00 \times 10^{-6}$ | $6.60 \times 10^{-5}$ |
| 2 | $1.00 \times 10^{-6}$ | $6.00 \times 10^{-6}$ | $1.32 \times 10^{-4}$ |
| 3 | $1.00 \times 10^{-6}$ | $9.00 \times 10^{-6}$ | $1.98 \times 10^{-4}$ |
| 4 | $2.00 \times 10^{-6}$ | $9.00 \times 10^{-6}$ | $3.96 \times 10^{-4}$ |
| 5 | $3.00 \times 10^{-6}$ | $9.00 \times 10^{-6}$ | $5.94 \times 10^{-4}$ |

Determine the rate law and the rate constant for the reaction at 25 °C.

**Solution.** The rate law will have the form:

$$\text{rate} = k[\ce{NO}]^m[\ce{O3}]^n$$

Determine the values of $m$, $n$, and $k$ from the experimental data using the following three-part process:

1. *Determine the value of* $m$ *from the data in which [NO] varies and [O₃] is constant.* In the last three experiments, [NO] varies while [O₃] remains constant. When [NO] doubles from trial 3 to 4, the rate doubles, and when [NO] triples from trial 3 to 5, the rate also triples. Thus, the rate is directly proportional to [NO], and $m$ in the rate law is equal to 1.

2. *Determine the value of* $n$ *from data in which [O₃] varies and [NO] is constant.* In the first three experiments, [NO] is constant and [O₃] varies. The reaction rate changes in direct proportion to the change in [O₃]. When [O₃] doubles from trial 1 to 2, the rate doubles; when [O₃] triples from trial 1 to 3, the rate also triples. Thus, the rate is also directly proportional to [O₃], and $n$ is equal to 1. The rate law is thus:

   $$\text{rate} = k[\ce{NO}]^1[\ce{O3}]^1 = k[\ce{NO}][\ce{O3}]$$

3. *Determine the value of* $k$ *from one set of concentrations and the corresponding rate.* The data from trial 1 are used below:

   $$
   \begin{aligned}
   k &= \frac{\text{rate}}{[\ce{NO}][\ce{O3}]} \\[6pt]
   &= \frac{6.60 \times 10^{-5}\ \cancel{\text{mol L}^{-1}}\ \text{s}^{-1}}{(1.00 \times 10^{-6}\ \cancel{\text{mol L}^{-1}})(3.00 \times 10^{-6}\ \text{mol L}^{-1})} \\[6pt]
   &= 2.20 \times 10^{7}\ \text{L mol}^{-1}\ \text{s}^{-1}
   \end{aligned}
   $$

*Source note:* the rate constant these data give is about twice the value recommended for this reaction at 25 °C, $1.8 \times 10^{-14}$ cm³/molecule/s, which is $1.1 \times 10^{7}$ L/mol/s ([Atkinson and others, *Atmospheric Chemistry and Physics*, 2004](https://doi.org/10.5194/acp-4-1461-2004)).

Use this table for the next two questions.

| Trial | [CH₃CHO] (mol/L) | $-\frac{\Delta[\ce{CH3CHO}]}{\Delta t}$ (mol/L/s) |
|---|---|---|
| 1 | $1.75 \times 10^{-3}$ | $2.06 \times 10^{-11}$ |
| 2 | $3.50 \times 10^{-3}$ | $8.24 \times 10^{-11}$ |
| 3 | $7.00 \times 10^{-3}$ | $3.30 \times 10^{-10}$ |

{{< textin
  question="Acetaldehyde decomposes when heated to yield methane and carbon monoxide according to the equation: CH₃CHO(*g*) ⟶ CH₄(*g*) + CO(*g*). Determine the rate law and the rate constant for the reaction from the following experimental data, shown in the table above. Enter the rate law."
  answer="rate = k[CH₃CHO]²"
  answerForm="rate-law"
  hint="Compare the rates of two trials and how the concentration changes between them, as the solution above does for nitric oxide and ozone."
>}}

{{< fillin
  question="Acetaldehyde decomposes when heated to yield methane and carbon monoxide according to the equation: $\ce{CH3CHO(g) -> CH4(g) + CO(g)}$. Determine the rate law and the rate constant for the reaction from the following experimental data, shown in the table above. Enter the value of the rate constant for concentrations in mol/L and time in seconds."
  answer="6.73\times10^{-6}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$6.73 \times 10^{-6}\ \text{L/mol/s}$"
  hint="Solve the rate law you found for k with the data of any one trial of the table; any one trial gives the constant."
>}}

**Example.** *Determining Rate Laws from Initial Rates.* Using the initial rates method and the experimental data, determine the rate law and the value of the rate constant for this reaction:

$$\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$$

| Trial | [NO] (mol/L) | [Cl₂] (mol/L) | $-\frac{\Delta[\ce{NO}]}{\Delta t}$ (mol/L/s) |
|---|---|---|---|
| 1 | 0.10 | 0.10 | 0.00300 |
| 2 | 0.10 | 0.15 | 0.00450 |
| 3 | 0.15 | 0.10 | 0.00675 |

**Solution.** The rate law for this reaction will have the form:

$$\text{rate} = k[\ce{NO}]^m[\ce{Cl2}]^n$$

As in the example “Determining a Rate Law from Initial Rates” above, approach this problem in a stepwise fashion, determining the values of $m$ and $n$ from the experimental data and then using these values to determine the value of $k$. In this example, however, an explicit algebraic approach (vs. the implicit approach of the previous example) will be used to determine the values of $m$ and $n$:

1. *Determine the value of* $m$ *from the data in which [NO] varies and [Cl₂] is constant.* Write the ratios with the subscripts $x$ and $y$ to indicate data from two different trials:

   $$\frac{\text{rate}_x}{\text{rate}_y} = \frac{k[\ce{NO}]_x^m[\ce{Cl2}]_x^n}{k[\ce{NO}]_y^m[\ce{Cl2}]_y^n}$$

   Using the third trial and the first trial, in which [Cl₂] does not vary, gives:

   $$\frac{\text{rate}_3}{\text{rate}_1} = \frac{0.00675}{0.00300} = \frac{k(0.15)^m(0.10)^n}{k(0.10)^m(0.10)^n}$$

   Canceling equivalent terms in the numerator and denominator leaves:

   $$\frac{0.00675}{0.00300} = \frac{(0.15)^m}{(0.10)^m}$$

   which simplifies to:

   $$2.25 = (1.5)^m$$

   Use logarithms to determine the value of the exponent $m$:

   $$
   \begin{aligned}
   \ln(2.25) &= m\ln(1.5) \\[6pt]
   \frac{\ln(2.25)}{\ln(1.5)} &= m \\[6pt]
   2 &= m
   \end{aligned}
   $$

   Confirm the result

   $$1.5^2 = 2.25$$

2. *Determine the value of* $n$ *from data in which [Cl₂] varies and [NO] is constant.*

   $$\frac{\text{rate}_2}{\text{rate}_1} = \frac{0.00450}{0.00300} = \frac{k(0.10)^m(0.15)^n}{k(0.10)^m(0.10)^n}$$

   Cancelation gives:

   $$\frac{0.00450}{0.00300} = \frac{(0.15)^n}{(0.10)^n}$$

   which simplifies to:

   $$1.5 = (1.5)^n$$

   Thus $n$ must be 1, and the form of the rate law is:

   $$\text{rate} = k[\ce{NO}]^m[\ce{Cl2}]^n = k[\ce{NO}]^2[\ce{Cl2}]$$

3. *Determine the numerical value of the rate constant* $k$ *with appropriate units.* The units for the rate of a reaction are mol/L/s. The units for $k$ are whatever is needed so that substituting into the rate law expression affords the appropriate units for the rate. In this example, the concentration units are mol³/L³. The units for $k$ should be L²/mol²/s so that the rate is in terms of mol/L/s.

   To determine the value of $k$ once the rate law expression has been solved, simply plug in values from the first experimental trial and solve for $k$:

   $$
   \begin{aligned}
   0.00300\ \text{mol L}^{-1}\ \text{s}^{-1} &= k(0.10\ \text{mol L}^{-1})^2(0.10\ \text{mol L}^{-1})^1 \\
   k &= 3.0\ \text{mol}^{-2}\ \text{L}^2\ \text{s}^{-1}
   \end{aligned}
   $$

Use this table for the next four questions.

| Trial | [OCl⁻] (mol/L) | [I⁻] (mol/L) | Initial Rate (mol/L/s) |
|---|---|---|---|
| 1 | 0.0040 | 0.0020 | 0.00184 |
| 2 | 0.0020 | 0.0040 | 0.00092 |
| 3 | 0.0020 | 0.0020 | 0.00046 |

{{< textin
  question="Use the provided initial rate data, shown in the table above, to derive the rate law for the reaction whose equation is: OCl⁻(*aq*) + I⁻(*aq*) ⟶ OI⁻(*aq*) + Cl⁻(*aq*). Determine the rate law expression and the value of the rate constant *k* with appropriate units for this reaction. Enter the rate law."
  answer="rate = k[OCl⁻]²[I⁻]"
  answerForm="rate-law"
  hint="Compare two trials in which only one concentration changes, as the solution above does."
>}}

{{< multiplechoice
  question="Use the provided initial rate data, shown in the table above, to derive the rate law for the reaction whose equation is: $\ce{OCl-(aq) + I-(aq) -> OI-(aq) + Cl-(aq)}$. Determine the rate law expression and the value of the rate constant $k$ with appropriate units for this reaction. What is the unit of the rate constant?"
  answer="L²/mol²/s"
  hint="Find the overall order from the rate law, then the unit of k that makes the rate law give the rate in mol/L/s."
>}}
mol/L/s
$\text{s}^{-1}$
L/mol/s
L²/mol²/s
{{< /multiplechoice >}}

{{< fillin
  question="Use the provided initial rate data, shown in the table above, to derive the rate law for the reaction whose equation is: $\ce{OCl-(aq) + I-(aq) -> OI-(aq) + Cl-(aq)}$. Determine the rate law expression and the value of the rate constant $k$ with appropriate units for this reaction. Enter the value of the rate constant for concentrations in mol/L and time in seconds."
  answer="5.8\times10^{4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$5.8 \times 10^{4}\ \text{L}^2\text{/mol}^2\text{/s}$"
  hint="Solve the rate law you found for k with the data of any one trial of the table; any one trial gives the constant."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

{{< selfcheck question="Use the provided initial rate data, shown in the table above, to derive the rate law for the reaction whose equation is: $\ce{OCl-(aq) + I-(aq) -> OI-(aq) + Cl-(aq)}$. Determine the rate law expression and the value of the rate constant $k$ with appropriate units for this reaction." hint="Compare two trials in which only one concentration changes, as the solution above does." >}}
$$\frac{\text{rate}_2}{\text{rate}_3} = \frac{0.00092}{0.00046} = \frac{k(0.0020)^x(0.0040)^y}{k(0.0020)^x(0.0020)^y}$$

$$2.00 = 2.00^y$$

$$y = 1$$

$$\frac{\text{rate}_1}{\text{rate}_2} = \frac{0.00184}{0.00092} = \frac{k(0.0040)^x(0.0020)^y}{k(0.0020)^x(0.0040)^y}$$

$$
\begin{aligned}
2.00 &= \frac{2^x}{2^y} \\[6pt]
2.00 &= \frac{2^x}{2^1} \\[6pt]
4.00 &= 2^x \\[6pt]
x &= 2
\end{aligned}
$$

Substituting the concentration data from trial 1 and solving for $k$ yields:

$$
\begin{aligned}
\text{rate} &= k[\ce{OCl-}]^2[\ce{I-}]^1 \\
0.00184 &= k(0.0040)^2(0.0020)^1 \\
k &= 5.8 \times 10^{4}\ \text{mol}^{-2}\ \text{L}^2\ \text{s}^{-1}
\end{aligned}
$$
===CHECKS===
y = 1
x = 2
substituting the concentration data from trial 1 and solving for k
{{< /selfcheck >}}

*Source note:* the rate law these data give is not the one measured for this reaction ([Chia, Lawrence Radiation Laboratory, 1958](https://www.osti.gov/biblio/932596)). The answers graded here follow the stem as printed.

## Reaction Order and Rate Constant Units

In some of our examples, the reaction orders in the rate law happen to be the same as the coefficients in the chemical equation for the reaction. This is merely a coincidence and very often not the case.

Rate laws may exhibit fractional orders for some reactants, and negative reaction orders are sometimes observed when an increase in the concentration of one reactant causes a decrease in reaction rate. A few examples illustrating these points are provided:

$$
\begin{aligned}
&\ce{NO2 + CO -> NO + CO2} &&\text{rate} = k[\ce{NO2}]^2 \\
&\ce{CH3CHO -> CH4 + CO} &&\text{rate} = k[\ce{CH3CHO}]^2 \\
&\ce{2N2O5 -> 4NO2 + O2} &&\text{rate} = k[\ce{N2O5}] \\
&\ce{2NO2 + F2 -> 2NO2F} &&\text{rate} = k[\ce{NO2}][\ce{F2}] \\
&\ce{2NO2Cl -> 2NO2 + Cl2} &&\text{rate} = k[\ce{NO2Cl}]
\end{aligned}
$$

*Source note:* the source prints the third of these equations, the decomposition of N₂O₅, with coefficients that leave it unbalanced in nitrogen and oxygen; it is printed here balanced.

*Source note:* none of these examples has a fractional or a negative order; what they show is that a reaction order need not equal the coefficient of its reactant in the balanced equation.

It is important to note that *rate laws are determined by experiment only and are not reliably predicted by reaction stoichiometry.*

The units for a rate constant will vary as appropriate to accommodate the overall order of the reaction. The unit of the rate constant for the second-order reaction described in the example “Determining a Rate Law from Initial Rates” above was determined to be L/mol/s. For the third-order reaction described in the example “Determining Rate Laws from Initial Rates” above, the unit for $k$ was derived to be L²/mol²/s. Dimensional analysis requires the rate constant unit for a reaction whose overall order is $x$ to be $\text{L}^{x-1}\ \text{mol}^{1-x}\ \text{s}^{-1}$. The table below summarizes the rate constant units for common reaction orders.

**Rate Constant Units for Common Reaction Orders**

| Overall Reaction Order ($x$) | Rate Constant Unit ($\text{L}^{x-1}\ \text{mol}^{1-x}\ \text{s}^{-1}$) |
|---|---|
| 0 (zero) | mol/L/s |
| 1 (first) | $\text{s}^{-1}$ |
| 2 (second) | L/mol/s |
| 3 (third) | L²/mol²/s |

Note that the units in this table were derived using specific units for concentration (mol/L) and time (s), though any valid units for these two properties may be used.

## Summary

- Rate laws (*differential rate laws*) provide a mathematical description of how changes in the concentration of a substance affect the rate of a chemical reaction. Rate laws are determined experimentally and cannot be predicted by reaction stoichiometry. The order of reaction describes how much a change in the concentration of each substance affects the overall rate, and the overall order of a reaction is the sum of the orders for each substance present in the reaction. Reaction orders are typically first order, second order, or zero order, but fractional and even negative orders are possible.

## Key terms

- **method of initial rates** — common experimental approach to determining rate laws that involves measuring reaction rates at varying initial reactant concentrations.
- **overall reaction order** — sum of the reaction orders for each substance represented in the rate law.
- **rate constant ($k$)** — proportionality constant in a rate law.
- **rate law** — (also, rate equation) (also, differential rate laws) mathematical equation showing the dependence of reaction rate on the rate constant and the concentration of one or more reactants.
- **reaction order** — value of an exponent in a rate law (for example, zero order for 0, first order for 1, second order for 2, and so on).

## Practice

### Explain the form and function of a rate law

{{< fillin
  question="Doubling the concentration of a reactant increases the rate of a reaction four times. With this knowledge, answer the following question: What is the order of the reaction with respect to that reactant?"
  answer="2"
  answerForm="whole-number"
  hint="Use the definition of reaction order in the Key terms list, and ask what exponent on the concentration gives the change in rate the stem describes."
>}}

{{< fillin
  question="Doubling the concentration of a reactant increases the rate of a reaction four times. With this knowledge, answer the following question: Tripling the concentration of a different reactant increases the rate of a reaction three times. What is the order of the reaction with respect to that reactant?"
  answer="1"
  answerForm="whole-number"
  hint="Use the definition of reaction order in the Key terms list, and ask what exponent on the concentration gives the change in rate the stem describes."
>}}

{{< selfcheck question="How will the rate of reaction change for the process: $\ce{CO(g) + NO2(g) -> CO2(g) + NO(g)}$ if the rate law for the reaction is $\text{rate} = k[\ce{NO2}]^2$? Decreasing the pressure of NO₂ from 0.50 atm to 0.250 atm." hint="Compare the change with the rate law the stem prints: the concentrations it contains and their orders." >}}
The process reduces the rate by a factor of 4.
===CHECKS===
the process reduces the rate
by a factor of 4
{{< /selfcheck >}}

{{< selfcheck question="How will the rate of reaction change for the process: $\ce{CO(g) + NO2(g) -> CO2(g) + NO(g)}$ if the rate law for the reaction is $\text{rate} = k[\ce{NO2}]^2$? Increasing the concentration of CO from 0.01 *M* to 0.03 *M*." hint="Compare the change with the rate law the stem prints: the concentrations it contains and their orders." >}}
Since CO does not appear in the rate law, the rate is not affected.
===CHECKS===
since CO does not appear in the rate law
the rate is not affected
{{< /selfcheck >}}

### Use rate laws to calculate reaction rates

{{< fillin
  question="Regular flights of supersonic aircraft in the stratosphere are of concern because such aircraft produce nitric oxide, NO, as a byproduct in the exhaust of their engines. Nitric oxide reacts with ozone, and it has been suggested that this could contribute to depletion of the ozone layer. The reaction $\ce{NO + O3 -> NO2 + O2}$ is first order with respect to both NO and O₃ with a rate constant of $2.20 \times 10^{7}$ L/mol/s. What is the instantaneous rate of disappearance of NO when [NO] = $3.3 \times 10^{-6}$ *M* and [O₃] = $5.9 \times 10^{-7}$ *M*? Enter the rate in mol/L/s."
  answer="4.3\times10^{-5}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$4.3 \times 10^{-5}\ \text{mol/L/s}$"
  hint="Write the rate law the stem describes, then substitute the concentrations and the rate constant into it."
>}}

{{< fillin
  question="The rate constant for the radioactive decay of ¹⁴C is $1.21 \times 10^{-4}$ $\text{year}^{-1}$. The products of the decay are nitrogen atoms and electrons (beta particles): $\ce{^{14}_{6}C -> ^{14}_{7}N + e-}$, $\text{rate} = k[\ce{^{14}_{6}C}]$. What is the instantaneous rate of production of N atoms in a sample with a carbon-14 content of $6.5 \times 10^{-9}$ *M*? Enter the rate in mol/L/year."
  answer="7.9\times10^{-13}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$7.9 \times 10^{-13}\ \text{mol/L/year}$"
  hint="Substitute the concentration and the rate constant into the rate law the stem prints."
>}}

{{< fillin
  question="The rate constant for the first-order decomposition at 45 °C of dinitrogen pentoxide, N₂O₅, dissolved in chloroform, CHCl₃, is $6.2 \times 10^{-4}$ $\text{min}^{-1}$. The reaction is $\ce{2N2O5 -> 4NO2 + O2}$. What is the rate of the reaction when [N₂O₅] = 0.40 *M*? Enter the rate in mol/L/min."
  answer="2.5\times10^{-4}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.5 \times 10^{-4}\ \text{mol/L/min}$"
  hint="Write the rate law of a first-order reaction, then substitute the concentration and the rate constant into it."
>}}

### Use rate and concentration data to identify reaction orders and derive rate laws

Use this table for the next three questions.

| [C₂H₅OH] (*M*) | $4.4 \times 10^{-2}$ | $3.3 \times 10^{-2}$ | $2.2 \times 10^{-2}$ |
|---|---|---|---|
| Rate (mol/L/h) | $2.0 \times 10^{-2}$ | $2.0 \times 10^{-2}$ | $2.0 \times 10^{-2}$ |

{{< textin
  question="Alcohol is removed from the bloodstream by a series of metabolic reactions. The first reaction produces acetaldehyde; then other products are formed. The following data have been determined for the rate at which alcohol is removed from the blood of an average male, although individual rates can vary by 25–30%. Women metabolize alcohol a little more slowly than men: see the table above. Determine the rate law, the rate constant, and the overall order for this reaction. Enter the rate law."
  answer="rate = k"
  answerForm="rate-law"
  hint="Compare how the rate changes from one column of the table to the next with how the concentration changes, as the method of initial rates does."
>}}

{{< fillin
  question="Alcohol is removed from the bloodstream by a series of metabolic reactions. The first reaction produces acetaldehyde; then other products are formed. The following data have been determined for the rate at which alcohol is removed from the blood of an average male, although individual rates can vary by 25–30%. Women metabolize alcohol a little more slowly than men: see the table above. Determine the rate law, the rate constant, and the overall order for this reaction. Enter the value of the rate constant for concentrations in mol/L and time in hours."
  answer="2.0\times10^{-2}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$2.0 \times 10^{-2}\ \text{mol/L/h}$"
  hint="Solve the rate law you found for k with the data of any one column of the table; any one column gives the constant."
>}}

{{< fillin
  question="Alcohol is removed from the bloodstream by a series of metabolic reactions. The first reaction produces acetaldehyde; then other products are formed. The following data have been determined for the rate at which alcohol is removed from the blood of an average male, although individual rates can vary by 25–30%. Women metabolize alcohol a little more slowly than men: see the table above. Determine the rate law, the rate constant, and the overall order for this reaction. Enter the overall order of the reaction as a number."
  answer="0"
  answerForm="whole-number"
  hint="Compare how the rate changes from one column of the table to the next with how the concentration changes, as the method of initial rates does."
>}}

*Source note:* the rate of removal in this exercise’s table is several times the rates measured in people, which range from 10 to 35 mg of alcohol per 100 mL of blood per hour, and blood alcohol is measured to fall slightly faster in women than in men, not more slowly ([Jones, *Forensic Science International*, 2010](https://doi.org/10.1016/j.forsciint.2010.02.021)). The answers graded here follow the stem as printed.

Use this table for the next three questions.

| [NOCl] (*M*) | 0.10 | 0.20 | 0.30 |
|---|---|---|---|
| Rate (mol/L/h) | $8.0 \times 10^{-10}$ | $3.2 \times 10^{-9}$ | $7.2 \times 10^{-9}$ |

{{< textin
  question="Nitrosyl chloride, NOCl, decomposes to NO and Cl₂. 2NOCl(*g*) ⟶ 2NO(*g*) + Cl₂(*g*). Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above. Enter the rate law."
  answer="rate = k[NOCl]²"
  answerForm="rate-law"
  hint="Compare how the rate changes from one column of the table to the next with how the concentration changes, as the method of initial rates does."
>}}

{{< fillin
  question="Nitrosyl chloride, NOCl, decomposes to NO and Cl₂. $\ce{2NOCl(g) -> 2NO(g) + Cl2(g)}$. Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above. Enter the value of the rate constant for concentrations in mol/L and time in hours."
  answer="8.0\times10^{-8}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.0 \times 10^{-8}\ \text{L/mol/h}$"
  hint="Solve the rate law you found for k with the data of any one column of the table; any one column gives the constant."
>}}

{{< fillin
  question="Nitrosyl chloride, NOCl, decomposes to NO and Cl₂. $\ce{2NOCl(g) -> 2NO(g) + Cl2(g)}$. Determine the rate law, the rate constant, and the overall order for this reaction from the following data, shown in the table above. Enter the overall order of the reaction as a number."
  answer="2"
  answerForm="whole-number"
  hint="Compare how the rate changes from one column of the table to the next with how the concentration changes, as the method of initial rates does."
>}}

Use this table for the next four questions.

| [NO] (mol/L) | [Cl₂] (mol/L) | Rate (mol/L/h) |
|---|---|---|
| 0.50 | 0.50 | 1.14 |
| 1.00 | 0.50 | 4.56 |
| 1.00 | 1.00 | 9.12 |

{{< textin
  question="Nitrogen monoxide reacts with chlorine according to the equation: 2NO(*g*) + Cl₂(*g*) ⟶ 2NOCl(*g*). The following initial rates of reaction have been observed for certain reactant concentrations, shown in the table above. What is the rate law that describes the rate’s dependence on the concentrations of NO and Cl₂? What is the rate constant? What are the orders with respect to each reactant? Enter the rate law."
  answer="rate = k[NO]²[Cl₂]"
  answerForm="rate-law"
  hint="Compare two rows of the table in which only one concentration changes, as the method of initial rates does."
>}}

{{< fillin
  question="Nitrogen monoxide reacts with chlorine according to the equation: $\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$. The following initial rates of reaction have been observed for certain reactant concentrations, shown in the table above. What is the rate law that describes the rate’s dependence on the concentrations of NO and Cl₂? What is the rate constant? What are the orders with respect to each reactant? Enter the value of the rate constant for concentrations in mol/L and time in hours."
  answer="9.1"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$9.1\ \text{L}^2\text{/mol}^2\text{/h}$"
  hint="Solve the rate law you found for k with the data of any one row of the table; any one row gives the constant."
>}}

{{< fillin
  question="Nitrogen monoxide reacts with chlorine according to the equation: $\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$. The following initial rates of reaction have been observed for certain reactant concentrations, shown in the table above. What is the rate law that describes the rate’s dependence on the concentrations of NO and Cl₂? What is the rate constant? What are the orders with respect to each reactant? Enter the order with respect to NO."
  answer="2"
  answerForm="whole-number"
  hint="Compare two rows of the table in which only one concentration changes, as the method of initial rates does."
>}}

{{< fillin
  question="Nitrogen monoxide reacts with chlorine according to the equation: $\ce{2NO(g) + Cl2(g) -> 2NOCl(g)}$. The following initial rates of reaction have been observed for certain reactant concentrations, shown in the table above. What is the rate law that describes the rate’s dependence on the concentrations of NO and Cl₂? What is the rate constant? What are the orders with respect to each reactant? Enter the order with respect to Cl₂."
  answer="1"
  answerForm="whole-number"
  hint="Compare two rows of the table in which only one concentration changes, as the method of initial rates does."
>}}

Use this table for the next three questions.

| [A] (*M*) | 0.230 | 0.356 | 0.557 |
|---|---|---|---|
| Rate (mol/L/s) | $4.17 \times 10^{-4}$ | $9.99 \times 10^{-4}$ | $2.44 \times 10^{-3}$ |

{{< fillin
  question="For the reaction $\ce{A -> B + C}$, the following data, shown in the table above, were obtained at 30 °C: What is the order of the reaction with respect to [A], and what is the rate law? Enter the order of the reaction as a number."
  answer="2"
  answerForm="whole-number"
  hint="Compare how the rate changes between two columns of the table with how the concentration changes, using logarithms as the example “Determining Rate Laws from Initial Rates” does."
>}}

{{< textin
  question="For the reaction A ⟶ B + C, the following data, shown in the table above, were obtained at 30 °C: What is the order of the reaction with respect to [A], and what is the rate law? Enter the rate law."
  answer="rate = k[A]²"
  answerForm="rate-law"
  hint="Compare how the rate changes between two columns of the table with how the concentration changes, using logarithms as the example “Determining Rate Laws from Initial Rates” does."
>}}

{{< fillin
  question="For the reaction $\ce{A -> B + C}$, the following data, shown in the table above, were obtained at 30 °C: What is the rate constant? Enter the value of the rate constant for concentrations in mol/L and time in seconds."
  answer="7.88\times10^{-3}"
  answerForm="sig-figs:3 last-digit:2"
  answerDisplay="$7.88 \times 10^{-3}\ \text{L/mol/s}$"
  hint="Solve the rate law you found for k with the data of any one column of the table; any one column gives the constant."
>}}

Use this table for the next two questions.

| | 1 | 2 | 3 |
|---|---|---|---|
| $[\ce{I-}]_\text{initial}$ (*M*) | 0.10 | 0.20 | 0.30 |
| $[\ce{OCl-}]_\text{initial}$ (*M*) | 0.050 | 0.050 | 0.010 |
| Rate (mol/L/s) | $3.05 \times 10^{-4}$ | $6.20 \times 10^{-4}$ | $1.83 \times 10^{-4}$ |

{{< textin
  question="The following data, shown in the table above, have been determined for the reaction: I⁻ + OCl⁻ ⟶ IO⁻ + Cl⁻. Determine the rate law and the rate constant for this reaction. Enter the rate law."
  answer="rate = k[I⁻][OCl⁻]"
  answerForm="rate-law"
  hint="Compare two columns of the table in which only one concentration changes, then use that order to read the other concentration’s order from a third column."
>}}

{{< fillin
  question="The following data, shown in the table above, have been determined for the reaction: $\ce{I- + OCl- -> IO- + Cl-}$. Determine the rate law and the rate constant for this reaction. Enter the value of the rate constant for concentrations in mol/L and time in seconds."
  answer="6.1\times10^{-2}"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$6.1 \times 10^{-2}\ \text{L/mol/s}$"
  hint="Solve the rate law you found for k with the data of any one column of the table; any one column gives the constant."
>}}

---

<small>This section is adapted from [Chemistry 2e, Section 12.3: Rate Laws](https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the ozone-hole map re-encoded as WebP, marked as a diagram, and its alt text written from the image (among other differences, the source alt spells the scale’s unit “Dobsone units”, where the image prints “Dobson units”); the reference to the numbered figure replaced by “(shown in the figure below)”, and the references to numbered examples and to the numbered table by their titles and describing phrases; the reference to the previous module named as Section 12.2 and linked to its page, and the reference to a later chapter section on reaction mechanisms followed by the section meant, Section 12.6 Reaction Mechanisms, linked to its page; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the longer reaction of a stem split after its arrow, and unit cancellation set with a diagonal strike; the trial numbers after “rate” in the ratios of the example “Determining Rate Laws from Initial Rates” and of its Check Your Learning answer set as subscripts, as the source sets the subscripts x and y; in that example, the fraction after “Cancelation gives” printed with the trailing zeros the line above it prints; the word “increases” dropped from “the rate increases also triples” in the example “Determining a Rate Law from Initial Rates”; the third reaction in the list of rate laws in the Reaction Order and Rate Constant Units subsection, the decomposition of N₂O₅, which the source prints unbalanced in nitrogen and oxygen, printed balanced, with a Source note; a Source note added after that list saying what its examples do and do not show, the source’s words kept; a Source note added after the result of the example “Determining a Rate Law from Initial Rates” comparing its rate constant with the value recommended for the reaction, the data kept; a Source note added after the hypochlorite and iodide Check Your Learning saying that its data do not give the reaction’s measured rate law, the stem and keys kept; rate constant units written with slashes in running text, table headings and cells, closing sentences, and answer displays, where the source writes them with negative exponents, the general unit of the table of rate constant units keeping its exponents and display math keeping the source’s form; the worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text: the two Check Your Learning items of the example “Writing Rate Laws from Reaction Orders” as 3 fill-ins each, one per order, each with a sentence added after the stem naming the order it asks; the acetaldehyde Check Your Learning as a rate-law text-recall item and a fill-in for the rate constant; and the hypochlorite and iodide Check Your Learning as a rate-law text-recall item, a multiple-choice item for the unit of the rate constant whose options are the four units of the table of rate constant units, written as its cells are, with the question “What is the unit of the rate constant?” added after the stem, a fill-in for the rate constant, and a self-check carrying the source’s derivation as its model answer, with rubric checkpoints copied from it; every rate-constant fill-in that shares its stem with a rate law or an order closing with a sentence that names the units of concentration and time rather than the unit of the constant, which would give away the overall order; each data table of a Check Your Learning or an exercise placed once above its items, each stem naming its data with “shown in the table above”, set beside the words for the data, and the alcohol exercise’s “see the table above” after its colon; the key of the rate constant in the hypochlorite and iodide Check Your Learning, and the result its model answer prints, written to the number of significant figures its data give, which is not the number the source prints, with a Source note after the fill-in; the end-of-section exercises adapted into the interactive Practice block, with the 10 exercises the source keys carried as 22 items: 15 fill-ins — the orders of the two parts of the concentration-doubling exercise, the three rates of the rate-law exercises, each with a sentence added naming the unit, and the rate constants and orders of the five data exercises, each with a sentence added naming what it asks; 5 rate-law text-recall items, one for each data exercise; and 2 self-checks carrying the source solutions to the parts of the carbon monoxide and nitrogen dioxide exercise as model answers, with rubric checkpoints copied from them; the worked example on nitrogen monoxide and chlorine above the Practice block prints the rate law and the orders that the nitrogen monoxide and chlorine exercise asks, which remain as the source asks them; the list of rate laws in the Reaction Order and Rate Constant Units subsection prints the rate law that the acetaldehyde Check Your Learning’s text-recall item asks, which remains as the source asks it; and the step on units of the example “Determining Rate Laws from Initial Rates”, with the paragraph and the table of rate constant units, prints the unit that the hypochlorite and iodide Check Your Learning’s multiple-choice item asks, which remains as the source asks it; a Source note added after the alcohol exercise on how its data and its sentence on women compare with measured rates, the stem and keys kept; the lead-in of the concentration-doubling exercise restated in the singular for each part; in the reaction of A exercise, the order asked first, then the rate law, then the rate constant; the parenthetical estimate in grams that the source’s answer to the alcohol exercise adds not carried; the ozone-hole map set after the equation that the sentence before it introduces; in the example “Determining a Rate Law from Initial Rates”, the word “also” moved from the first proportionality found to the second; “Enter the rate law.” added after the stem of each rate-law text-recall item; “The reaction is” added before the equation of the dinitrogen pentoxide exercise; a line added above each data table of a Check Your Learning or an exercise that says which questions use it; and the 10 exercises the source prints no answer for are omitted.</small>
