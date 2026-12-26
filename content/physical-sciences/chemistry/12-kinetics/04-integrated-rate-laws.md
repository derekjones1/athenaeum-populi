---
title: Integrated Rate Laws
description: >-
  The integrated rate laws of zero-, first-, and second-order reactions, the
  plots that identify a reaction's order and give its rate constant, and the
  half-life of a reaction — adapted from OpenStax Chemistry 2e, Section 12.4.
source_section: "12.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the form and function of an integrated rate law
- Perform integrated rate law calculations for zero-, first-, and second-order reactions
- Define half-life and carry out related calculations
- Identify the order of a reaction from concentration/time data
{{< /callout >}}

The rate laws discussed thus far relate the rate and the concentrations of reactants. We can also determine a second form of each rate law that relates the concentrations of reactants and time. These are called **integrated rate laws**. We can use an integrated rate law to determine the amount of reactant or product present after a period of time or to estimate the time required for a reaction to proceed to a certain extent. For example, an integrated rate law is used to determine the length of time a radioactive material must be stored for its radioactivity to decay to a safe level.

Using calculus, the differential rate law for a chemical reaction can be integrated with respect to time to give an equation that relates the amount of reactant or product present in a reaction mixture to the elapsed time of the reaction. This process can either be very straightforward or very complex, depending on the complexity of the differential rate law. For purposes of discussion, we will focus on the resulting integrated rate laws for first-, second-, and zero-order reactions.

## First-Order Reactions

Integration of the rate law for a simple first-order reaction ($\text{rate} = k[A]$) results in an equation describing how the reactant concentration varies with time:

$$[A]_t = [A]_0\, e^{-kt}$$

where $[A]_t$ is the concentration of *A* at any time $t$, $[A]_0$ is the initial concentration of *A*, and $k$ is the first-order rate constant.

For mathematical convenience, this equation may be rearranged to other formats, including direct and indirect proportionalities:

$$\ln\left(\frac{[A]_t}{[A]_0}\right) = -kt \qquad \text{or} \qquad \ln\left(\frac{[A]_0}{[A]_t}\right) = kt$$

and a format showing that the natural logarithm of the concentration depends linearly on time:

$$\ln[A]_t = \ln[A]_0 - kt$$

*Source note:* the source says that this format shows “a linear dependence of concentration in time”; it is the logarithm of the concentration, not the concentration, that is linear in time here.

**Example.** *The Integrated Rate Law for a First-Order Reaction.* The rate constant for the first-order decomposition of cyclobutane, C₄H₈ at 500 °C is $9.2 \times 10^{-3}$ $\text{s}^{-1}$:

$$\ce{C4H8 -> 2C2H4}$$

How long will it take for 80.0% of a sample of C₄H₈ to decompose?

**Solution.** Since the relative change in reactant concentration is provided, a convenient format for the integrated rate law is:

$$\ln\left(\frac{[A]_0}{[A]_t}\right) = kt$$

The initial concentration of C₄H₈, $[A]_0$, is not provided, but the provision that 80.0% of the sample has decomposed is enough information to solve this problem. Let $x$ be the initial concentration, in which case the concentration after 80.0% decomposition is 20.0% of $x$ or $0.200x$. Rearranging the rate law to isolate $t$ and substituting the provided quantities yields:

$$
\begin{aligned}
t &= \ln \frac{[x]}{[0.200x]} \times \frac{1}{k} \\[6pt]
&= \ln 5 \times \frac{1}{9.2 \times 10^{-3}\ \text{s}^{-1}} \\[6pt]
&= 1.609 \times \frac{1}{9.2 \times 10^{-3}\ \text{s}^{-1}} \\[6pt]
&= 1.7 \times 10^{2}\ \text{s}
\end{aligned}
$$

{{< fillin
  question="Iodine-131 is a radioactive isotope that is used to diagnose and treat some forms of thyroid cancer. Iodine-131 decays to xenon-131 according to the equation: $\ce{\text{I-131} -> \text{Xe-131} + \text{electron}}$. The decay is first-order with a rate constant of 0.138 $\text{d}^{-1}$. How many days will it take for 90% of the iodine-131 in a 0.500 *M* solution of this substance to decay to Xe-131?"
  answer="17"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$17\ \text{d}$"
  hint="Use the integrated rate law for a first-order reaction, with the fraction of the iodine-131 that has not decayed."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

*Source note:* the rate constant this question gives for iodine-131 does not agree with the half-life listed for that isotope in [Appendix M](/physical-sciences/chemistry/appendices/m-half-lives-for-several-radioactive-isotopes/). The answer graded here follows the stem as printed.

In the next example exercise, a linear format for the integrated rate law will be convenient:

$$
\begin{aligned}
\ln[A]_t &= (-k)(t) + \ln[A]_0 \\
y &= mx + b
\end{aligned}
$$

A plot of $\ln[A]_t$ versus $t$ for a first-order reaction is a straight line with a slope of $-k$ and a $y$-intercept of $\ln[A]_0$. If a set of rate data are plotted in this fashion but do *not* result in a straight line, the reaction is not first order in *A*.

**Example.** *Graphical Determination of Reaction Order and Rate Constant.* Show that the data in the table of the decomposition of H₂O₂ in [Section 12.1 Chemical Reaction Rates](/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates/) can be represented by a first-order rate law by graphing ln[H₂O₂] versus time. Determine the rate constant for the decomposition of H₂O₂ from these data.

**Solution.** The data from that table are tabulated below, and a plot of ln[H₂O₂] is shown in the figure below.

| Time (h) | [H₂O₂] (*M*) | ln[H₂O₂] |
|---|---|---|
| 0.00 | 1.000 | 0.000 |
| 6.00 | 0.500 | −0.693 |
| 12.00 | 0.250 | −1.386 |
| 18.00 | 0.125 | −2.079 |
| 24.00 | 0.0625 | −2.773 |

*Source note:* the source prints the natural logarithm of 0.0625 as −2.772, in this table and in the calculation of the slope below; it is −2.773 to three decimal places. The rate constant the example finds is the same.

{{< mediafigure src="chemistry/CNX_Chem_12_04_FrstOKin" kind="diagram" eager="true" alt="A graph of ln[H₂O₂], from −3 to 0, against time in hours, from 0 to 24. Five dots at 0, 6, 12, 18, and 24 h fall from 0 to just above −3 and lie on one straight line drawn through them." >}}
A linear relationship between ln[H₂O₂] and time suggests the decomposition of hydrogen peroxide is a first-order reaction.
{{< /mediafigure >}}

The plot of ln[H₂O₂] versus time is linear, indicating that the reaction may be described by a first-order rate law.

According to the linear format of the first-order integrated rate law, the rate constant is given by the negative of this plot’s slope.

$$\text{slope} = \frac{\text{change in}\ y}{\text{change in}\ x} = \frac{\Delta y}{\Delta x} = \frac{\Delta \ln[\ce{H2O2}]}{\Delta t}$$

The slope of this line may be derived from two values of ln[H₂O₂] at different values of $t$ (one near each end of the line is preferable). For example, the value of ln[H₂O₂] when $t$ is 0.00 h is 0.000; the value when $t$ = 24.00 h is −2.773.

$$
\begin{aligned}
\text{slope} &= \frac{-2.773 - 0.000}{24.00 - 0.00\ \text{h}} \\[6pt]
&= \frac{-2.773}{24.00\ \text{h}} \\[6pt]
&= -0.116\ \text{h}^{-1} \\[6pt]
k &= -\text{slope} = -\left(-0.116\ \text{h}^{-1}\right) = 0.116\ \text{h}^{-1}
\end{aligned}
$$

Use this table for the next two questions.

| Time (s) | [A] |
|---|---|
| 4.0 | 0.220 |
| 8.0 | 0.144 |
| 12.0 | 0.110 |
| 16.0 | 0.088 |
| 20.0 | 0.074 |

{{< multiplechoice
  question="Graph the following data, shown in the table above, to determine whether the reaction $\ce{A -> B + C}$ is first order."
  answer="no"
  hint="Plot ln[A] against time and ask whether the points fall on a straight line."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Graph the following data, shown in the table above, to determine whether the reaction $\ce{A -> B + C}$ is first order. Give the reason for your answer." hint="Plot ln[A] against time and ask whether the points fall on a straight line." >}}
The plot of ln[A]ₜ vs. *t* is not linear, indicating the reaction is not first order:

{{< mediafigure src="chemistry/CNX_Chem_12_04_CYL1_img" kind="diagram" alt="A graph titled ln[A] vs. Time, of ln[A], from −3 to 0, against time in seconds, marked from 5 to 25. Five dots at 4, 8, 12, 16, and 20 s fall from about −1.5 to about −2.6, joined by a line that bends, each step down smaller than the one before." >}}
{{< /mediafigure >}}
===CHECKS===
the plot of ln[A]ₜ vs. t is not linear
indicating the reaction is not first order
{{< /selfcheck >}}

## Second-Order Reactions

The equations that relate the concentrations of reactants and the rate constant of second-order reactions can be fairly complicated. To illustrate the point with minimal complexity, only the simplest second-order reactions will be described here, namely, those whose rates depend on the concentration of just one reactant. For these types of reactions, the differential rate law is written as:

$$\text{rate} = k[A]^2$$

For these second-order reactions, the integrated rate law is:

$$\frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$$

where the terms in the equation have their usual meanings as defined earlier.

**Example.** *The Integrated Rate Law for a Second-Order Reaction.* The reaction of butadiene gas (C₄H₆) to yield C₈H₁₂ gas is described by the equation:

$$\ce{2C4H6(g) -> C8H12(g)}$$

This “dimerization” reaction is second order with a rate constant equal to $5.76 \times 10^{-2}$ L/mol/min under certain conditions. If the initial concentration of butadiene is 0.200 *M*, what is the concentration after 10.0 min?

**Solution.** For a second-order reaction, the integrated rate law is written

$$\frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$$

We know three variables in this equation: $[A]_0$ = 0.200 mol/L, $k$ = $5.76 \times 10^{-2}$ L/mol/min, and $t$ = 10.0 min. Therefore, we can solve for $[A]$, the fourth variable:

$$
\begin{aligned}
\frac{1}{[A]_t} &= \left(5.76 \times 10^{-2}\ \text{L mol}^{-1}\ \text{min}^{-1}\right)(10\ \text{min}) \\[6pt]
&\qquad + \frac{1}{0.200\ \text{mol L}^{-1}} \\[6pt]
\frac{1}{[A]_t} &= \left(5.76 \times 10^{-1}\ \text{L mol}^{-1}\right) + 5.00\ \text{L mol}^{-1} \\[6pt]
\frac{1}{[A]_t} &= 5.576\ \text{L mol}^{-1} \\[6pt]
[A]_t &= 1.79 \times 10^{-1}\ \text{mol L}^{-1}
\end{aligned}
$$

*Source note:* the source rounds the intermediate values of this section’s rate calculations before it divides or subtracts them. Here each intermediate value is printed with the digits that are carried, and only the result is rounded; the results are the same.

Therefore 0.179 mol/L of butadiene remain at the end of 10.0 min, compared to the 0.200 mol/L that was originally present.

{{< fillin
  question="If the initial concentration of butadiene is 0.0200 *M*, what is the concentration remaining after 20.0 min? (The rate constant is the one the example “The Integrated Rate Law for a Second-Order Reaction” above gives, $5.76 \times 10^{-2}$ L/mol/min.) Enter the concentration in mol/L."
  answer="0.0195"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$0.0195\ \text{mol/L}$"
  hint="Use the integrated rate law for a second-order reaction."
>}}

The integrated rate law for second-order reactions has the form of the equation of a straight line:

$$
\begin{aligned}
\frac{1}{[A]_t} &= kt + \frac{1}{[A]_0} \\[6pt]
y &= mx + b
\end{aligned}
$$

A plot of $\frac{1}{[A]_t}$ versus $t$ for a second-order reaction is a straight line with a slope of $k$ and a $y$-intercept of $\frac{1}{[A]_0}$. If the plot is not a straight line, then the reaction is not second order.

**Example.** *Graphical Determination of Reaction Order and Rate Constant.* The data below are for the same reaction described in the example “The Integrated Rate Law for a Second-Order Reaction” above. Prepare and compare two appropriate data plots to identify the reaction as being either first or second order. After identifying the reaction order, estimate a value for the rate constant.

| Time (s) | [C₄H₆] (*M*) |
|---|---|
| 0 | $1.00 \times 10^{-2}$ |
| 1600 | $5.04 \times 10^{-3}$ |
| 3200 | $3.37 \times 10^{-3}$ |
| 4800 | $2.53 \times 10^{-3}$ |
| 6200 | $2.08 \times 10^{-3}$ |

**Solution.** In order to distinguish a first-order reaction from a second-order reaction, prepare a plot of $\ln[\ce{C4H6}]_t$ versus $t$ and compare it to a plot of $\frac{1}{[\ce{C4H6}]_t}$ versus $t$. The values needed for these plots follow.

| Time (s) | $\frac{1}{[\ce{C4H6}]}$ (L/mol) | ln[C₄H₆] |
|---|---|---|
| 0 | 100 | −4.605 |
| 1600 | 198 | −5.290 |
| 3200 | 297 | −5.693 |
| 4800 | 395 | −5.980 |
| 6200 | 481 | −6.175 |

*Source note:* the source prints 1/[C₄H₆] at 3200 s as 296, and ln[C₄H₆] at 1600 s, 3200 s, and 4800 s as −5.289, −5.692, and −5.978. The values here are computed from the concentrations in the table above, rounded as the source rounds the other rows.

The plots are shown in the figure below, which clearly shows the plot of $\ln[\ce{C4H6}]_t$ versus $t$ is not linear, therefore the reaction is not first order. The plot of $\frac{1}{[\ce{C4H6}]_t}$ versus $t$ is linear, indicating that the reaction is second order.

{{< mediafigure src="chemistry/CNX_Chem_12_04_2OrdKin" kind="diagram" alt="Two graphs against time in seconds, marked at 3000 and 6000. Left: ln[C₄H₆], with gridlines at −4, −5, and −6; five dots from 0 s to past 6000 s fall from near −4.6 to near −6.2 along a curve that flattens as it goes. Right: 1/[C₄H₆], with gridlines at 100, 300, and 500; five dots at the same times rise from 100 to near 480 and lie on a straight line drawn through them." >}}
These two graphs show first- and second-order plots for the dimerization of C₄H₆. The linear trend in the second-order plot (right) indicates that the reaction follows second-order kinetics.
{{< /mediafigure >}}

According to the second-order integrated rate law, the rate constant is equal to the slope of the $\frac{1}{[A]_t}$ versus $t$ plot. Using the data for $t$ = 0 s and $t$ = 6200 s, the rate constant is estimated as follows:

$$
\begin{aligned}
k = \text{slope} &= \frac{\left(480.8\ M^{-1} - 100.0\ M^{-1}\right)}{\left(6{,}200\ \text{s} - 0\ \text{s}\right)} \\[6pt]
&= 0.0614\ M^{-1}\ \text{s}^{-1}
\end{aligned}
$$

*Source note:* the rate constant found here, 0.0614 L/mol/s, is 3.68 L/mol/min, about 64 times the $5.76 \times 10^{-2}$ L/mol/min that the example “The Integrated Rate Law for a Second-Order Reaction” above gives for the same reaction; the source does not say that the two examples’ conditions differ.

Use this table for the next two questions.

| Time (s) | [A] (*M*) |
|---|---|
| 5 | 0.952 |
| 10 | 0.625 |
| 15 | 0.465 |
| 20 | 0.370 |
| 25 | 0.308 |
| 35 | 0.230 |

{{< multiplechoice
  question="Do the following data, shown in the table above, fit a second-order rate law?"
  answer="yes"
  hint="Plot 1/[A] against time and ask whether the points fall on a straight line."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Do the following data, shown in the table above, fit a second-order rate law? Give the reason for your answer." hint="Plot 1/[A] against time and ask whether the points fall on a straight line." >}}
Yes. The plot of $\frac{1}{[A]_t}$ vs. *t* is linear:

{{< mediafigure src="chemistry/CNX_Chem_12_04_CYL2_img" kind="diagram" alt="A graph titled 1/[A] vs. Time, of 1/[A] in inverse molar, from 0 to 5, against time in seconds, from 0 to 40. Six dots at 5, 10, 15, 20, 25, and 35 s rise from about 1.0 to about 4.3 and lie on a straight line drawn through them." >}}
{{< /mediafigure >}}
===CHECKS===
yes
the plot of 1/[A]ₜ vs. t is linear
{{< /selfcheck >}}

## Zero-Order Reactions

For zero-order reactions, the differential rate law is:

$$\text{rate} = k$$

A zero-order reaction thus exhibits a constant reaction rate, regardless of the concentration of its reactant(s). This may seem counterintuitive, since the reaction rate certainly can’t be nonzero when the reactant concentration is zero. For purposes of this introductory text, it will suffice to note that zero-order kinetics are observed for some reactions only under certain specific conditions. These same reactions exhibit different kinetic behaviors when the specific conditions aren’t met, and for this reason the more prudent term *pseudo-zero-order* is sometimes used.

*Source note:* the source says here that the rate “certainly can’t be finite”; a rate of zero is finite, and the sentence is printed with “nonzero”.

The integrated rate law for a zero-order reaction is a linear function:

$$
\begin{aligned}
[A]_t &= -kt + [A]_0 \\
y &= mx + b
\end{aligned}
$$

A plot of $[A]$ versus $t$ for a zero-order reaction is a straight line with a slope of $-k$ and a $y$-intercept of $[A]_0$. The figure below shows a plot of [NH₃] versus $t$ for the thermal decomposition of ammonia at the surface of two different heated solids. The decomposition reaction exhibits first-order behavior at a quartz (SiO₂) surface, as suggested by the exponentially decaying plot of concentration versus time. On a tungsten surface, however, the plot is linear, indicating zero-order kinetics.

{{< mediafigure src="chemistry/CNX_Chem_12_04_AmDecomK" kind="diagram" alt="A graph of [NH₃] in M, with gridlines at 1.0 × 10⁻³, 2.0 × 10⁻³, and 3.0 × 10⁻³, against time in seconds, marked only at 1000. Two plots start from one dot a little below the 3.0 × 10⁻³ gridline at 0 s. The upper, labeled Decomposition on W, is a straight line through five more evenly spaced dots, ending near 1.5 × 10⁻³ at 1000 s. The lower, labeled Decomposition on SiO₂, is a curve through seven more dots that falls steeply at first and then more gently, ending near 0.7 × 10⁻³ at 1000 s." >}}
The decomposition of NH₃ on a tungsten (W) surface is a zero-order reaction, whereas on a quartz (SiO₂) surface, the reaction is first order.
{{< /mediafigure >}}

**Example.** *Graphical Determination of Zero-Order Rate Constant.* Use the data plot in the figure above to graphically estimate the zero-order rate constant for ammonia decomposition at a tungsten surface.

**Solution.** The integrated rate law for zero-order kinetics describes a linear plot of reactant concentration, $[A]_t$, versus time, $t$, with a slope equal to the negative of the rate constant, $-k$. Following the mathematical approach of previous examples, the slope of the linear data plot (for decomposition on W) is estimated from the graph. Using the ammonia concentrations at $t$ = 0 and $t$ = 1000 s:

$$
\begin{aligned}
k = -\text{slope} &= -\frac{\left(0.0015\ \text{mol L}^{-1} - 0.0028\ \text{mol L}^{-1}\right)}{\left(1{,}000\ \text{s} - 0\ \text{s}\right)} \\[6pt]
&= 1.3 \times 10^{-6}\ \text{mol L}^{-1}\ \text{s}^{-1}
\end{aligned}
$$

{{< fillin
  question="The zero-order plot in the figure of the decomposition of NH₃ on tungsten and on quartz above shows an initial ammonia concentration of 0.0028 mol/L decreasing linearly with time for 1000 s. Assuming no change in this zero-order behavior, at what time (min) will the concentration reach 0.0001 mol/L?"
  answer="35"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$35\ \text{min}$"
  hint="Use the integrated rate law for a zero-order reaction with the rate constant the example above estimates from the plot."
>}}

## The Half-Life of a Reaction

The **half-life of a reaction ($t_{1/2}$)** is the time required for one-half of a given amount of reactant to be consumed. In each succeeding half-life, half of the remaining concentration of the reactant is consumed. Using the decomposition of hydrogen peroxide (the table of the decomposition of H₂O₂ in [Section 12.1 Chemical Reaction Rates](/physical-sciences/chemistry/12-kinetics/01-chemical-reaction-rates/)) as an example, we find that during the first half-life (from 0.00 hours to 6.00 hours), the concentration of H₂O₂ decreases from 1.000 *M* to 0.500 *M*. During the second half-life (from 6.00 hours to 12.00 hours), it decreases from 0.500 *M* to 0.250 *M*; during the third half-life, it decreases from 0.250 *M* to 0.125 *M*. The concentration of H₂O₂ decreases by half during each successive period of 6.00 hours. The decomposition of hydrogen peroxide is a first-order reaction, and, as can be shown, the half-life of a first-order reaction is independent of the concentration of the reactant. However, half-lives of reactions with other orders depend on the concentrations of the reactants.

### First-Order Reactions

An equation relating the half-life of a first-order reaction to its rate constant may be derived from the integrated rate law as follows:

$$
\begin{aligned}
\ln \frac{[A]_0}{[A]_t} &= kt \\[6pt]
t &= \ln \frac{[A]_0}{[A]_t} \times \frac{1}{k}
\end{aligned}
$$

Invoking the definition of half-life, symbolized $t_{1/2}$, requires that the concentration of *A* at this point is one-half its initial concentration: $t = t_{1/2}$, $[A]_t = \frac{1}{2}[A]_0$.

Substituting these terms into the rearranged integrated rate law and simplifying yields the equation for half-life:

$$
\begin{aligned}
t_{1/2} &= \ln \frac{[A]_0}{[A]_0/2} \times \frac{1}{k} \\[6pt]
&= \ln 2 \times \frac{1}{k} = 0.693 \times \frac{1}{k} \\[6pt]
t_{1/2} &= \frac{0.693}{k}
\end{aligned}
$$

This equation describes an expected inverse relation between the half-life of the reaction and its rate constant, $k$. Faster reactions exhibit larger rate constants and correspondingly shorter half-lives. Slower reactions exhibit smaller rate constants and longer half-lives.

**Example.** *Calculation of a First-order Rate Constant using Half-Life.* Calculate the rate constant for the first-order decomposition of hydrogen peroxide in water at 40 °C, using the data given in the figure below.

{{< mediafigure src="chemistry/CNX_Chem_12_04_HPerDcmp" kind="diagram" alt="Five beakers in a row, each about two-thirds full of a liquid that is bright green in the first and paler in each one after, the last a very pale yellow-green. Under each beaker, three lines: 1.000 M, 0 s, (0 h); 0.500 M, 2.16 × 10⁴ s, (6 h); 0.250 M, 4.32 × 10⁴ s, (12 h); 0.125 M, 6.48 × 10⁴ s, (18 h); and 0.0625 M, 8.64 × 10⁴ s, (24 h)." >}}
The decomposition of H₂O₂ ($\ce{2H2O2 -> 2H2O + O2}$) at 40 °C is illustrated. The intensity of the color symbolizes the concentration of H₂O₂ at the indicated times; H₂O₂ is actually colorless.
{{< /mediafigure >}}

**Solution.** Inspecting the concentration/time data in the figure above shows the half-life for the decomposition of H₂O₂ is $2.16 \times 10^{4}$ s:

$$
\begin{aligned}
t_{1/2} &= \frac{0.693}{k} \\[6pt]
k &= \frac{0.693}{t_{1/2}} = \frac{0.693}{2.16 \times 10^{4}\ \text{s}} = 3.21 \times 10^{-5}\ \text{s}^{-1}
\end{aligned}
$$

{{< fillin
  question="The first-order radioactive decay of iodine-131 exhibits a rate constant of 0.138 $\text{d}^{-1}$. What is the half-life for this decay? Enter the half-life in days."
  answer="5.02"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$5.02\ \text{d}$"
  hint="Use the half-life equation for a first-order reaction."
>}}

*Source note:* the rate constant this question gives for iodine-131 does not agree with the half-life listed for that isotope in [Appendix M](/physical-sciences/chemistry/appendices/m-half-lives-for-several-radioactive-isotopes/). The answer graded here follows the stem as printed.

### Second-Order Reactions

Following the same approach as used for first-order reactions, an equation relating the half-life of a second-order reaction to its rate constant and initial concentration may be derived from its integrated rate law:

$$\frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$$

or

$$\frac{1}{[A]} - \frac{1}{[A]_0} = kt$$

Restrict $t$ to $t_{1/2}$

$$t = t_{1/2}$$

define $[A]_t$ as one-half $[A]_0$

$$[A]_t = \frac{1}{2}[A]_0$$

and then substitute into the integrated rate law and simplify:

$$
\begin{aligned}
\frac{1}{[A]_0/2} - \frac{1}{[A]_0} &= kt_{1/2} \\[6pt]
\frac{2}{[A]_0} - \frac{1}{[A]_0} &= kt_{1/2} \\[6pt]
\frac{1}{[A]_0} &= kt_{1/2} \\[6pt]
t_{1/2} &= \frac{1}{k[A]_0}
\end{aligned}
$$

For a second-order reaction, $t_{1/2}$ is inversely proportional to the concentration of the reactant, and the half-life increases as the reaction proceeds because the concentration of reactant decreases. Unlike with first-order reactions, the rate constant of a second-order reaction cannot be calculated directly from the half-life unless the initial concentration is known.

### Zero-Order Reactions

As for other reaction orders, an equation for zero-order half-life may be derived from the integrated rate law:

$$[A] = -kt + [A]_0$$

Restricting the time and concentrations to those defined by half-life: $t = t_{1/2}$ and $[A] = \frac{[A]_0}{2}$. Substituting these terms into the zero-order integrated rate law yields:

$$
\begin{aligned}
\frac{[A]_0}{2} &= -kt_{1/2} + [A]_0 \\[6pt]
kt_{1/2} &= \frac{[A]_0}{2} \\[6pt]
t_{1/2} &= \frac{[A]_0}{2k}
\end{aligned}
$$

As for all reaction orders, the half-life for a zero-order reaction is inversely proportional to its rate constant. However, the half-life of a zero-order reaction increases as the initial concentration increases.

Equations for both differential and integrated rate laws and the corresponding half-lives for zero-, first-, and second-order reactions are summarized in the table below.

**Summary of Rate Laws for Zero-, First-, and Second-Order Reactions**

| | Zero-Order | First-Order | Second-Order |
|---|---|---|---|
| rate law | $\text{rate} = k$ | $\text{rate} = k[A]$ | $\text{rate} = k[A]^2$ |
| units of rate constant | mol/L/s | $\text{s}^{-1}$ | L/mol/s |
| integrated rate law | $[A] = -kt + [A]_0$ | $\ln[A] = -kt + \ln[A]_0$ | $\frac{1}{[A]} = kt + \left(\frac{1}{[A]_0}\right)$ |
| plot needed for linear fit of rate data | $[A]$ vs. $t$ | $\ln[A]$ vs. $t$ | $\frac{1}{[A]}$ vs. $t$ |
| relationship between slope of linear plot and rate constant | $k = -\text{slope}$ | $k = -\text{slope}$ | $k = \text{slope}$ |
| half-life | $t_{1/2} = \frac{[A]_0}{2k}$ | $t_{1/2} = \frac{0.693}{k}$ | $t_{1/2} = \frac{1}{[A]_0 k}$ |

**Example.** *Half-Life for Zero-Order and Second-Order Reactions.* What is the half-life for the butadiene dimerization reaction described in the example “The Integrated Rate Law for a Second-Order Reaction” above?

**Solution.** The reaction in question is second order, is initiated with a 0.200 mol/L reactant solution, and exhibits a rate constant of 0.0576 L/mol/min. Substituting these quantities into the second-order half-life equation:

$$
\begin{aligned}
t_{1/2} &= \frac{1}{\left[\left(0.0576\ \text{L mol}^{-1}\ \text{min}^{-1}\right)\left(0.200\ \text{mol L}^{-1}\right)\right]} \\[6pt]
&= 86.8\ \text{min}
\end{aligned}
$$

{{< fillin
  question="What is the half-life (min) for the thermal decomposition of ammonia on tungsten (see the example “Graphical Determination of Zero-Order Rate Constant” above)? (The initial ammonia concentration is 0.0028 mol/L.)"
  answer="18"
  answerForm="sig-figs:2 last-digit:1"
  answerDisplay="$18\ \text{min}$"
  hint="Use the half-life equation for a zero-order reaction with the rate constant that example finds."
>}}

## Summary

- Integrated rate laws are mathematically derived from differential rate laws, and they describe the time dependence of reactant and product concentrations.
- The half-life of a reaction is the time required to decrease the amount of a given reactant by one-half. A reaction’s half-life varies with rate constant and, for some reaction orders, reactant concentration. The half-life of a zero-order reaction decreases as the initial concentration of the reactant in the reaction decreases. The half-life of a first-order reaction is independent of concentration, and the half-life of a second-order reaction decreases as the concentration increases.

## Key equations

- integrated rate law for zero-order reactions: $\displaystyle [A]_t = -kt + [A]_0$
- half-life for a zero-order reaction: $\displaystyle t_{1/2} = \frac{[A]_0}{2k}$
- integrated rate law for first-order reactions: $\displaystyle \ln[A]_t = -kt + \ln[A]_0$
- half-life for a first-order reaction: $\displaystyle t_{1/2} = \frac{0.693}{k}$
- integrated rate law for second-order reactions: $\displaystyle \frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$
- half-life for a second-order reaction: $\displaystyle t_{1/2} = \frac{1}{[A]_0 k}$

## Key terms

- **half-life of a reaction ($t_{1/2}$)** — time required for half of a given amount of reactant to be consumed.
- **integrated rate law** — equation that relates the concentration of a reactant to elapsed time of reaction.

## Practice

### Explain the form and function of an integrated rate law

{{< textin
  question="Integrated rate laws are ________ derived from differential rate laws, and they describe the time dependence of reactant and product concentrations."
  answer="mathematically"
  hint="Reread the first sentence of the Summary."
>}}

{{< textin
  question="An integrated rate law is an equation that relates the concentration of a reactant to ________ time of reaction."
  answer="elapsed"
  hint="Reread the definition in the Key terms list."
>}}

### Perform integrated rate law calculations for zero-, first-, and second-order reactions

Use this table for the next eight questions.

| Initial [C₃H₅N₃O₉] (*M*) | 4.88 | 3.52 | 2.29 | 1.81 | 5.33 | 4.05 | 2.95 | 1.72 |
|---|---|---|---|---|---|---|---|---|
| $t$ (s) | 300 | 300 | 300 | 300 | 180 | 180 | 180 | 180 |
| % Decomposed | 52.0 | 52.9 | 53.2 | 53.9 | 34.6 | 35.9 | 36.0 | 35.4 |

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 4.88 *M*, in $\text{s}^{-1}$."
  answer="2.45\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.45 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 3.52 *M*, in $\text{s}^{-1}$."
  answer="2.51\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.51 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 2.29 *M*, in $\text{s}^{-1}$."
  answer="2.53\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.53 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 1.81 *M*, in $\text{s}^{-1}$."
  answer="2.58\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.58 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 5.33 *M*, in $\text{s}^{-1}$."
  answer="2.36\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.36 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Carry extra digits until the last step. Enter the rate constant for the experiment with an initial concentration of 4.05 *M*, in $\text{s}^{-1}$."
  answer="2.47\times10^{-3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.47 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Carry extra digits until the last step. Enter the rate constant for the experiment with an initial concentration of 2.95 *M*, in $\text{s}^{-1}$."
  answer="2.48\times10^{-3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$2.48 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

{{< fillin
  question="Nitroglycerine is an extremely sensitive explosive. In a series of carefully controlled experiments, samples of the explosive were heated to 160 °C and their first-order decomposition studied. Determine the average rate constants for each experiment using the following data, shown in the table above. Enter the rate constant for the experiment with an initial concentration of 1.72 *M*, in $\text{s}^{-1}$."
  answer="2.43\times10^{-3}"
  answerForm="sig-figs:3 last-digit:1"
  answerDisplay="$2.43 \times 10^{-3}\ \text{s}^{-1}$"
  hint="Use the integrated rate law for a first-order reaction, in the format that relates the ratio of the initial concentration to the concentration at time t."
>}}

### Define half-life and carry out related calculations

{{< fillin
  question="What is the half-life for the first-order decay of phosphorus-32? ($\ce{^{32}_{15}P -> ^{32}_{16}S + e-}$) The rate constant for the decay is $4.85 \times 10^{-2}$ $\text{day}^{-1}$. Enter the half-life in days."
  answer="14.3"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$14.3\ \text{d}$"
  hint="Use the half-life equation for a first-order reaction."
>}}

{{< fillin
  question="What is the half-life for the decomposition of NOCl when the concentration of NOCl is 0.15 *M*? The rate constant for this second-order reaction is $8.0 \times 10^{-8}$ L/mol/s. Enter the half-life in seconds."
  answer="8.3\times10^{7}"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$8.3 \times 10^{7}\ \text{s}$"
  hint="Use the half-life equation for a second-order reaction."
>}}

*Source note:* the rate constant this question gives does not agree with the data of the nitrosyl chloride exercise in [Section 12.3 Rate Laws](/physical-sciences/chemistry/12-kinetics/03-rate-laws/), which are in hours. The answer graded here follows the stem as printed.

{{< fillin
  question="The reaction of compound A to give compounds C and D was found to be second-order in A. The rate constant for the reaction was determined to be 2.42 L/mol/s. If the initial concentration is 0.500 mol/L, what is the value of $t_{1/2}$? Enter the half-life in seconds."
  answer="0.826"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$0.826\ \text{s}$"
  hint="Use the half-life equation for a second-order reaction."
>}}

Use this structure for the next two questions.

{{< mediafigure src="chemistry/CNX_Chem_12_04_Cycloprop_img" kind="diagram" alt="A structural formula of cyclopropane: three CH₂ groups at the corners of a triangle, each joined to the other two by a single line." >}}
{{< /mediafigure >}}

{{< fillin
  question="There are two molecules with the formula C₃H₆. Propene, CH₃CH=CH₂, is the monomer of the polymer polypropylene, which is used for indoor-outdoor carpets. Cyclopropane, shown in the figure above, was once used as an anesthetic. When heated to 499 °C, cyclopropane rearranges (isomerizes) and forms propene with a rate constant of $5.95 \times 10^{-4}$ $\text{s}^{-1}$. What is the half-life of this reaction? What fraction of the cyclopropane remains after 0.75 h at 499 °C? Enter the half-life in seconds."
  answer="1.16\times10^{3}"
  answerForm="sig-figs:3 last-digit:0"
  answerDisplay="$1.16 \times 10^{3}\ \text{s}$"
  hint="Use the half-life equation for a first-order reaction."
>}}

{{< fillin
  question="There are two molecules with the formula C₃H₆. Propene, CH₃CH=CH₂, is the monomer of the polymer polypropylene, which is used for indoor-outdoor carpets. Cyclopropane, shown in the figure above, was once used as an anesthetic. When heated to 499 °C, cyclopropane rearranges (isomerizes) and forms propene with a rate constant of $5.95 \times 10^{-4}$ $\text{s}^{-1}$. What is the half-life of this reaction? What fraction of the cyclopropane remains after 0.75 h at 499 °C? Enter the percent of the cyclopropane that remains, as a number, without the percent sign."
  answer="20"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$20\%$"
  hint="Use the integrated rate law for a first-order reaction, with the time in the same unit as the rate constant."
>}}

*Source note:* the source says in the two questions above that cyclopropane “is used as an anesthetic”; it was replaced after more than forty years of clinical use ([Bokoch and Gelb, 2014](https://pubmed.ncbi.nlm.nih.gov/24421247/)), and the questions are printed with “was once used”, as [Section 9.3 Stoichiometry of Gaseous Substances, Mixtures, and Reactions](/physical-sciences/chemistry/09-gases/03-stoichiometry-of-gaseous-substances-mixtures-and-reactions/) says it.

{{< fillin
  question="Suppose that the half-life of steroids taken by an athlete is 42 days. Assuming that the steroids biodegrade by a first-order process, how long would it take for $\frac{1}{64}$ of the initial dose to remain in the athlete’s body? Enter the time in days."
  answer="250"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$250\ \text{d}$"
  hint="Ask how many half-lives it takes for that fraction of the dose to remain."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

### Identify the order of a reaction from concentration/time data

Use this table for the next two questions.

| Time (s) | [SO₂Cl₂] (*M*) |
|---|---|
| 0 | 0.100 |
| $5.00 \times 10^{3}$ | 0.0896 |
| $1.00 \times 10^{4}$ | 0.0802 |
| $1.50 \times 10^{4}$ | 0.0719 |
| $2.50 \times 10^{4}$ | 0.0577 |
| $3.00 \times 10^{4}$ | 0.0517 |
| $4.00 \times 10^{4}$ | 0.0415 |

{{< fillin
  question="Use the data provided, shown in the table above, to graphically determine the order and rate constant of the following reaction: $\ce{SO2Cl2 -> SO2 + Cl2}$. Enter the order of the reaction as a number."
  answer="1"
  answerForm="whole-number"
  hint="Plot [SO₂Cl₂], ln[SO₂Cl₂], and 1/[SO₂Cl₂] against time and ask which is a straight line."
>}}

{{< selfcheck question="Use the data provided, shown in the table above, to graphically determine the order and rate constant of the following reaction: $\ce{SO2Cl2 -> SO2 + Cl2}$. Give the graph and the rate constant." hint="Plot [SO₂Cl₂], ln[SO₂Cl₂], and 1/[SO₂Cl₂] against time and ask which is a straight line." >}}
Plotting a graph of ln[SO₂Cl₂] versus *t* reveals a linear trend; therefore we know this is a first-order reaction:

{{< mediafigure src="chemistry/CNX_Chem_12_04_Exercise02_img" kind="diagram" alt="A graph of ln[SO₂Cl₂], with gridlines every 0.1 from −3.2 to −2.3, against time in seconds, marked every 1.0 × 10⁴ from 0 to 4.0 × 10⁴. Seven dots, at 0, 1.0, 1.5, 2.5, 3.0, 3.5, and 4.0 × 10⁴ s, lie on one straight line that falls from −2.3 at 0 s to −3.2 at 4.0 × 10⁴ s." >}}
{{< /mediafigure >}}

The rate constant of the reaction is $k$ = $2.20 \times 10^{-5}$ $\text{s}^{-1}$.

The graph is drawn inexactly: it adds a point at $3.5 \times 10^{4}$ s that the table does not list, leaves out the point at $5.00 \times 10^{3}$ s, and draws its line down to −3.20 at $4.00 \times 10^{4}$ s, where the data give −3.18, so the rate constant above is the one the table’s data give, not the slope of the line as drawn.
===CHECKS===
plotting a graph of ln[SO₂Cl₂] versus t reveals a linear trend
this is a first-order reaction
the rate constant of the reaction is k = 2.20 × 10⁻⁵ s⁻¹
{{< /selfcheck >}}

*Source note:* the graph in the source’s answer to this exercise is drawn inexactly: one of the table’s points is missing, one point is added, and the line and its last points stand below the values the data give.

Use this table for the next two questions.

| Time (h) | [O₃] (*M*) |
|---|---|
| 0 | $1.00 \times 10^{-5}$ |
| $2.0 \times 10^{3}$ | $4.98 \times 10^{-6}$ |
| $7.6 \times 10^{3}$ | $2.07 \times 10^{-6}$ |
| $1.00 \times 10^{4}$ | $1.66 \times 10^{-6}$ |
| $1.23 \times 10^{4}$ | $1.39 \times 10^{-6}$ |
| $1.43 \times 10^{4}$ | $1.22 \times 10^{-6}$ |
| $1.70 \times 10^{4}$ | $1.05 \times 10^{-6}$ |

{{< fillin
  question="Pure ozone decomposes slowly to oxygen, $\ce{2O3(g) -> 3O2(g)}$. Use the data provided, shown in the table above, in a graphical method and determine the order and rate constant of the reaction. Enter the order of the reaction as a number."
  answer="2"
  answerForm="whole-number"
  hint="Plot [O₃], ln[O₃], and 1/[O₃] against time and ask which is a straight line."
>}}

{{< selfcheck question="Pure ozone decomposes slowly to oxygen, $\ce{2O3(g) -> 3O2(g)}$. Use the data provided, shown in the table above, in a graphical method and determine the order and rate constant of the reaction. Give the graph and the rate constant." hint="Plot [O₃], ln[O₃], and 1/[O₃] against time and ask which is a straight line." >}}
{{< mediafigure src="chemistry/CNX_Chem_12_04_Exercise04_img_new" kind="diagram" alt="A graph of 1/[O₃] in units of 10⁵ per molar, from 0 to 10, against t in hours, marked at 0, 2, 6, 10, 14, and 18 × 10³. Seven dots rise from 1 at 0 h to about 9.5 near 17.7 × 10³ h and lie on one straight line. A horizontal leg labeled Δt runs from the first dot to below the last, and a vertical leg labeled Δ1/[O₃] rises from there to the last dot." >}}
{{< /mediafigure >}}

The plot is nicely linear, so the reaction is second order. The rate constant of the reaction is $k$ = 50.1 L/mol/h.

The graph is drawn inexactly: its last five points stand 300 h to 700 h later than the times in the table, so its line is less steep than the data’s, and the rate constant above is the one the table’s data give, not the slope of the line as drawn.
===CHECKS===
the plot is nicely linear
so the reaction is second order
the rate constant of the reaction is k = 50.1 L/mol/h
{{< /selfcheck >}}

*Source note:* the graph in the source’s answer to this exercise is drawn inexactly: its last five points stand at later times than the table gives.

Use this table for the next two questions.

| [Penicillin] (*M*) | Rate (mol/L/min) |
|---|---|
| $2.0 \times 10^{-6}$ | $1.0 \times 10^{-10}$ |
| $3.0 \times 10^{-6}$ | $1.5 \times 10^{-10}$ |
| $4.0 \times 10^{-6}$ | $2.0 \times 10^{-10}$ |

{{< fillin
  question="Some bacteria are resistant to the antibiotic penicillin because they produce penicillinase, an enzyme with a molecular weight of $3 \times 10^{4}$ g/mol that converts penicillin into inactive molecules. Although the kinetics of enzyme-catalyzed reactions can be complex, at low concentrations this reaction can be described by a rate law that is first order in the catalyst (penicillinase) and that also involves the concentration of penicillin. From the following data, shown in the table above: 1.0 L of a solution containing 0.15 µg ($0.15 \times 10^{-6}$ g) of penicillinase, determine the order of the reaction with respect to penicillin and the value of the rate constant. Enter the order with respect to penicillin."
  answer="1"
  answerForm="whole-number"
  hint="Compare how the rate changes as the concentration of penicillin changes."
>}}

{{< fillin
  question="Some bacteria are resistant to the antibiotic penicillin because they produce penicillinase, an enzyme with a molecular weight of $3 \times 10^{4}$ g/mol that converts penicillin into inactive molecules. Although the kinetics of enzyme-catalyzed reactions can be complex, at low concentrations this reaction can be described by a rate law that is first order in the catalyst (penicillinase) and that also involves the concentration of penicillin. From the following data, shown in the table above: 1.0 L of a solution containing 0.15 µg ($0.15 \times 10^{-6}$ g) of penicillinase, determine the order of the reaction with respect to penicillin and the value of the rate constant. Enter the value of the rate constant for concentrations in mol/L and time in minutes."
  answer="1\times10^{7}"
  answerForm="sig-figs:1 last-digit:0"
  answerDisplay="$1 \times 10^{7}\ \text{L/mol/min}$"
  hint="Convert the mass of penicillinase in the liter of solution to a molar concentration with its molecular weight, then solve the rate law you found for k with the data of any one row of the table; any one row gives the constant."
>}}

*Source note:* the answer graded for this exercise is written to the number of significant figures its data give, which is not the number the source prints.

---

<small>This section is adapted from [Chemistry 2e, Section 12.4: Integrated Rate Laws](https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the nine images re-encoded as WebP, every one marked as a diagram, and every alt text written from the image (among other differences, the source alt of the first Check Your Learning graph marks its time axis in hours where the drawing marks seconds, and the source alts of both Check Your Learning graphs give coordinates the drawings do not show; the source alt of the sulfuryl chloride answer graph gives points and an axis range the drawing does not show; and the source alt of the ozone answer graph gives one height twice); references to numbered figures and tables replaced by describing phrases, and references to numbered examples by the example’s title and “above”; the three references to the hydrogen peroxide data of Section 12.1, which that page prints as a table, written as the table of the decomposition of H₂O₂ in Section 12.1, the second as “that table”, each reference to another section of this book linked to that section’s page; the source’s two-block data tables of the sulfuryl chloride and ozone exercises set as two columns; the source’s equations typeset as KaTeX math and its reactions as chemical equations, the longer lines broken into aligned rows to fit the column, the units of the rate constant in the table of rate laws written as the rest of the chapter writes them, with slashes; the subscript t restored where the source prints [A]t on the line, and the iodine-131 equation of a Check Your Learning set with its names upright; the units of rates, rate constants, and concentrations written with slashes, the module’s own prose form, in the body’s prose, table headings, stems, closing sentences, model answers, and answer displays where the source prints negative exponents and the source’s $M^{-1}$ in the heading of the second butadiene table written L/mol; the Key equations entries each given a colon after its label, their trailing commas dropped; the Key terms headword’s subscript, which the source’s glossary prints with the letter l for the digit 1, printed as one-half; in the paragraph on zero-order reactions, the source’s statement that the rate can’t be finite at zero concentration printed with “nonzero”, with a Source note; after the example that graphs the butadiene data, a Source note that its rate constant differs from the one the earlier butadiene example gives for the same reaction; in the example that graphs the hydrogen peroxide data, the natural logarithm of the last concentration corrected in the table and in the slope calculation, with a Source note; in the example that graphs the butadiene data, the four values of its second table that do not follow from the concentrations corrected, with a Source note; in the butadiene examples, the intermediate values the source rounds before dividing or subtracting printed with their carried digits, with a Source note, and the unit of the initial concentration in the first butadiene calculation, which the source prints as $\text{mol}^{-1}$, written $\text{mol L}^{-1}$; the worked examples set as prose, each followed by its Check Your Learning as interactive items, the printed answers serving as their keys rather than appearing as text: 7 Check Your Learning units carried as 9 items, 5 fill-ins, two of them with a sentence added after the stem naming the unit, and, for the two that ask whether a data set fits an order, a multiple-choice item followed by a self-check carrying the source’s answer and graph; the ammonia Check Your Learning items refer to the ammonia plot as the figure above and to its example by title, the second with the initial concentration it needs restated in parentheses; in the iodine-131 Check Your Learning that asks for the time to decay, the source’s minus sign in “iodine−131” printed as a hyphen; the butadiene Check Your Learning given a parenthesis that restates the rate constant of the example it relies on; the two iodine-131 Check Your Learning items each followed by a Source note that the rate constant they give does not agree with the half-life in Appendix M, linked; the end-of-section exercises adapted into the interactive Practice block, with the 9 exercises the source keys carried as 20 items: 18 fill-ins and 2 self-checks — for the sulfuryl chloride and ozone exercises, the order as a fill-in followed by a self-check carrying the source’s answer and graph, each self-check’s model answer naming the rate constant in the question’s words before its value, with one sentence added that says where the source’s graph is drawn inexactly, and a Source note after the block; for the penicillinase exercise, the order with respect to penicillin and the rate constant, whose closing names the units of concentration and time rather than the unit of the constant; for the cyclopropane exercise, the half-life and the amount remaining, whose closing asks a percent because the source answers in percent; for the nitroglycerine exercise, one fill-in per experiment, named by its initial concentration, the source’s table of answers not printed; the nitrosyl chloride exercise followed by a Source note that its rate constant does not agree with the data of the nitrosyl chloride exercise in Section 12.3, linked; and one fill-in each for the other four exercises — each with a sentence added after the stem naming the quantity and its unit; each exercise’s data table placed once above its items, each stem saying “shown in the table above” after the words that name the data; in the cyclopropane stems, “shown in the figure above” placed after the name cyclopropane, and “is used as an anesthetic” printed “was once used as an anesthetic”, as Section 9.3 says it, with a Source note, the source’s sentence otherwise unchanged; capitals and periods added to the model answers; the keys of the iodine-131 Check Your Learning that asks for the time to decay, of the penicillinase rate constant, and of the steroid exercise written to the number of significant figures their data give, which is not the number the source prints, each with a Source note after its item; two filler text-recall items added to the group on the form and function of an integrated rate law, which no keyed exercise or Check Your Learning reaches: a cloze on the first sentence of the Summary and a cloze on the Key terms definition of an integrated rate law, written as a sentence; Appendix M, which two Source notes link, prints in its phosphorus-32 row the answer to the phosphorus-32 half-life exercise, the links standing as this book’s appendix references do, which remains as the source asks it; the sentence that introduces the logarithmic form of the first-order integrated rate law corrected, with a Source note, where the source calls the concentration itself linear in time; a period added to the sentence before the slope calculation of the hydrogen peroxide example; in the example that graphs the butadiene data, the data table set before the solution, not inside it; the ammonia plot set before the example that reads it; one-half of the initial concentration in a denominator written with a slash; a sentence added to the stem of each self-check that shares its stem with the item before it, saying what the self-check asks; “Carry extra digits until the last step.” added to the stems of two of the nitroglycerine fill-ins; a line added above each data table of a Check Your Learning or an exercise, and above the cyclopropane structure, that says which questions use it; in the drawing of cyclopropane, the bonds drawn clear of the subscripts; and the 9 exercises the source prints no answer for are omitted.</small>
