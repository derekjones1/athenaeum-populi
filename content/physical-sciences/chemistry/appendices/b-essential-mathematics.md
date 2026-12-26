---
title: "Appendix B: Essential Mathematics"
description: >-
  A review of the mathematics the book uses: arithmetic in exponential
  notation, significant figures, common and natural logarithms, the quadratic
  formula, and two-dimensional graphing — adapted from OpenStax Chemistry 2e,
  Appendix B.
source_appendix: "B"
weight: 2
---

## Exponential Arithmetic

Exponential notation is used to express very large and very small numbers as a product of two numbers. The first number of the product, the *digit term*, is usually a number not less than 1 and not equal to or greater than 10. The second number of the product, the *exponential term*, is written as 10 with an exponent. Some examples of exponential notation are:

$$\begin{aligned} 1{,}000 &= 1 \times 10^{3} \\ 100 &= 1 \times 10^{2} \\ 10 &= 1 \times 10^{1} \\ 1 &= 1 \times 10^{0} \\ 0.1 &= 1 \times 10^{-1} \\ 0.001 &= 1 \times 10^{-3} \\ 2{,}386 &= 2.386 \times 1{,}000 = 2.386 \times 10^{3} \\ 0.123 &= 1.23 \times 0.1 = 1.23 \times 10^{-1} \end{aligned}$$

The power (exponent) of 10 is equal to the number of places the decimal is shifted to give the digit number. The exponential method is particularly useful notation for very large and very small numbers. For example, 1,230,000,000 = $1.23 \times 10^{9}$, and 0.00000000036 = $3.6 \times 10^{-10}$.

## Addition of Exponentials

Convert all numbers to the same power of 10, add the digit terms of the numbers, and if appropriate, convert the digit term back to a number between 1 and 10 by adjusting the exponential term.

**Example.** *Adding Exponentials.* Add $5.00 \times 10^{-5}$ and $3.00 \times 10^{-3}$.

**Solution.**

$$\begin{aligned} 3.00 \times 10^{-3} &= 300 \times 10^{-5} \\ (5.00 \times 10^{-5}) + (300 \times 10^{-5}) &= 305 \times 10^{-5} = 3.05 \times 10^{-3} \end{aligned}$$

## Subtraction of Exponentials

Convert all numbers to the same power of 10, take the difference of the digit terms, and if appropriate, convert the digit term back to a number between 1 and 10 by adjusting the exponential term.

**Example.** *Subtracting Exponentials.* Subtract $4.0 \times 10^{-7}$ from $5.0 \times 10^{-6}$.

**Solution.**

$$\begin{aligned} 4.0 \times 10^{-7} &= 0.40 \times 10^{-6} \\ (5.0 \times 10^{-6}) - (0.40 \times 10^{-6}) &= 4.6 \times 10^{-6} \end{aligned}$$

## Multiplication of Exponentials

Multiply the digit terms in the usual way and add the exponents of the exponential terms.

**Example.** *Multiplying Exponentials.* Multiply $4.2 \times 10^{-8}$ by $2.0 \times 10^{3}$.

**Solution.**

$$(4.2 \times 10^{-8}) \times (2.0 \times 10^{3}) = (4.2 \times 2.0) \times 10^{(-8)+(+3)} = 8.4 \times 10^{-5}$$

## Division of Exponentials

Divide the digit term of the numerator by the digit term of the denominator and subtract the exponents of the exponential terms.

**Example.** *Dividing Exponentials.* Divide $3.6 \times 10^{-5}$ by $6.0 \times 10^{-4}$.

**Solution.**

$$\frac{3.6 \times 10^{-5}}{6.0 \times 10^{-4}} = \left(\frac{3.6}{6.0}\right) \times 10^{(-5)-(-4)} = 0.60 \times 10^{-1} = 6.0 \times 10^{-2}$$

## Squaring of Exponentials

Square the digit term in the usual way and multiply the exponent of the exponential term by 2.

**Example.** *Squaring Exponentials.* Square the number $4.0 \times 10^{-6}$.

**Solution.**

$$(4.0 \times 10^{-6})^{2} = 4 \times 4 \times 10^{2 \times (-6)} = 16 \times 10^{-12} = 1.6 \times 10^{-11}$$

## Cubing of Exponentials

Cube the digit term in the usual way and multiply the exponent of the exponential term by 3.

**Example.** *Cubing Exponentials.* Cube the number $2 \times 10^{4}$.

**Solution.**

$$(2 \times 10^{4})^{3} = 2 \times 2 \times 2 \times 10^{3 \times 4} = 8 \times 10^{12}$$

## Taking Square Roots of Exponentials

If necessary, decrease or increase the exponential term so that the power of 10 is evenly divisible by 2. Extract the square root of the digit term and divide the exponential term by 2.

**Example.** *Finding the Square Root of Exponentials.* Find the square root of $1.6 \times 10^{-7}$.

**Solution.**

$$\begin{aligned} 1.6 \times 10^{-7} &= 16 \times 10^{-8} \\ \sqrt{16 \times 10^{-8}} = \sqrt{16} \times \sqrt{10^{-8}} &= \sqrt{16} \times 10^{-\frac{8}{2}} = 4.0 \times 10^{-4} \end{aligned}$$

## Significant Figures

A beekeeper reports that he has 525,341 bees. The last three figures of the number are obviously inaccurate, for during the time the keeper was counting the bees, some of them died and others hatched; this makes it quite difficult to determine the exact number of bees. It would have been more reasonable if the beekeeper had reported the number 525,000. In other words, the last three figures are not significant, except to set the position of the decimal point. Their exact values have no useful meaning in this situation. When reporting quantities, use only as many significant figures as the accuracy of the measurement warrants.

The importance of significant figures lies in their application to fundamental computation. In addition and subtraction, the sum or difference should contain as many digits to the right of the decimal as that in the least certain of the numbers used in the computation (indicated by underscoring in the following example).

**Example.** *Addition and Subtraction with Significant Figures.* Add 4.383 g and 0.0023 g.

**Solution.**

$$\begin{array}{rll} & 4.38\underline{3} & \text{g} \\ + & 0.002\underline{3} & \text{g} \\ \hline & 4.38\underline{5} & \text{g} \end{array}$$

In multiplication and division, the product or quotient should contain no more digits than that in the factor containing the least number of significant figures.

**Example.** *Multiplication and Division with Significant Figures.* Multiply 0.6238 by 6.6.

**Solution.**

$$0.623\underline{8} \times 6.\underline{6} = 4.\underline{1}$$

When rounding numbers, increase the retained digit by 1 if it is followed by a number larger than 5 (“round up”). Do not change the retained digit if the digits that follow are less than 5 (“round down”). If the retained digit is followed by 5 and nothing but zeros, round up if the retained digit is odd, or round down if it is even (after rounding, the retained digit will thus always be even). If any nonzero digit follows that 5, round up.

*Source note:* the source’s last sentence reads “If the retained digit is followed by 5, round up if the retained digit is odd, or round down if it is even,” which leaves out a 5 followed by other digits and, read as printed, rounds 6.8652 to three figures as 6.86. A 5 with any nonzero digit after it is more than halfway, so the number rounds up, to 6.87, as the rounding rules of [Section 1.5 Measurement Uncertainty, Accuracy, and Precision](/physical-sciences/chemistry/01-essential-ideas/05-measurement-uncertainty-accuracy-and-precision/) say.

## The Use of Logarithms and Exponential Numbers

The common logarithm of a number (log) is the power to which 10 must be raised to equal that number. For example, the common logarithm of 100 is 2, because 10 must be raised to the second power to equal 100. Additional examples follow.

**Logarithms and Exponential Numbers**

| Number | Number Expressed Exponentially | Common Logarithm |
|---|---|---|
| 1000 | $10^{3}$ | 3 |
| 10 | $10^{1}$ | 1 |
| 1 | $10^{0}$ | 0 |
| 0.1 | $10^{-1}$ | −1 |
| 0.001 | $10^{-3}$ | −3 |

What is the common logarithm of 60? Because 60 lies between 10 and 100, which have logarithms of 1 and 2, respectively, the logarithm of 60 is 1.7782; that is,

$$60 = 10^{1.7782}$$

The common logarithm of a number less than 1 has a negative value. The logarithm of 0.03918 is −1.4069, or

$$0.03918 = 10^{-1.4069} = \frac{1}{10^{1.4069}}$$

To obtain the common logarithm of a number, use the *log* button on your calculator. To calculate a number from its logarithm, take the inverse log of the logarithm, or calculate $10^{x}$ (where $x$ is the logarithm of the number).

The natural logarithm of a number (ln) is the power to which $e$ must be raised to equal the number; $e$ is the constant 2.7182818. For example, the natural logarithm of 10 is 2.303; that is,

$$10 = e^{2.303} = 2.7182818^{2.303}$$

To obtain the natural logarithm of a number, use the *ln* button on your calculator. To calculate a number from its natural logarithm, enter the natural logarithm and take the inverse ln of the natural logarithm, or calculate $e^{x}$ (where $x$ is the natural logarithm of the number).

Logarithms are exponents; thus, operations involving logarithms follow the same rules as operations involving exponents.

1. The logarithm of a product of two numbers is the sum of the logarithms of the two numbers.

   $$\log xy = \log x + \log y, \text{ and } \ln xy = \ln x + \ln y$$

2. The logarithm of the number resulting from the division of two numbers is the difference between the logarithms of the two numbers.

   $$\log \frac{x}{y} = \log x - \log y, \text{ and } \ln \frac{x}{y} = \ln x - \ln y$$

3. The logarithm of a number raised to an exponent is the product of the exponent and the logarithm of the number.

   $$\log x^{n} = n \log x \text{ and } \ln x^{n} = n \ln x$$

## The Solution of Quadratic Equations

Mathematical functions of this form are known as second-order polynomials or, more commonly, quadratic functions.

$$ax^{2} + bx + c = 0$$

The solution or roots for any quadratic equation can be calculated using the following formula:

$$x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}$$

**Example.** *Solving Quadratic Equations.* Solve the quadratic equation $3x^{2} + 13x - 10 = 0$.

**Solution.** Substituting the values $a$ = 3, $b$ = 13, $c$ = −10 in the formula, we obtain

$$x = \frac{-13 \pm \sqrt{(13)^{2} - 4 \times 3 \times (-10)}}{2 \times 3}$$

$$x = \frac{-13 \pm \sqrt{169 + 120}}{6} = \frac{-13 \pm \sqrt{289}}{6} = \frac{-13 \pm 17}{6}$$

The two roots are therefore

$$x = \frac{-13 + 17}{6} = \frac{2}{3} \text{ and } x = \frac{-13 - 17}{6} = -5$$

Quadratic equations constructed on physical data always have real roots, and of these real roots, often only those having positive values are of any significance.

## Two-Dimensional ($x$-$y$) Graphing

The relationship between any two properties of a system can be represented graphically by a two-dimensional data plot. Such a graph has two axes: a horizontal one corresponding to the independent variable, or the variable whose value is being controlled ($x$), and a vertical axis corresponding to the dependent variable, or the variable whose value is being observed or measured ($y$).

When the value of $y$ is changing as a function of $x$ (that is, different values of $x$ correspond to different values of $y$), a graph of this change can be plotted or sketched. The graph can be produced by using specific values for ($x$,$y$) data pairs.

**Example.** *Graphing the Dependence of $y$ on $x$.*

| $x$ | $y$ |
|---|---|
| 1 | 5 |
| 2 | 10 |
| 3 | 7 |
| 4 | 14 |

This table contains the following points: (1,5), (2,10), (3,7), and (4,14). Each of these points can be plotted on a graph and connected to produce a graphical representation of the dependence of $y$ on $x$.

{{< mediafigure src="chemistry/CNX_Chem_00_BB_Dependence_img" kind="diagram" alt="A line graph titled Dependence of y on x. The horizontal axis, x, runs from 0 to 4.5 and the vertical axis, y, from 0 to 16. Four points are joined by straight segments: (1, 5), (2, 10), (3, 7), and (4, 14)." >}}
{{< /mediafigure >}}

If the function that describes the dependence of $y$ on $x$ is known, it may be used to compute $x$,$y$ data pairs that may subsequently be plotted.

**Example.** *Plotting Data Pairs.* If we know that $y = x^{2} + 2$, we can produce a table of a few ($x$,$y$) values and then plot the line based on the data shown here.

| $x$ | $y = x^{2} + 2$ |
|---|---|
| 1 | 3 |
| 2 | 6 |
| 3 | 11 |
| 4 | 18 |

{{< mediafigure src="chemistry/CNX_Chem_00_BB_Function_img" kind="diagram" alt="A line graph titled y = x² + 2. The horizontal axis, x, runs from 0 to 4.5 and the vertical axis, y, from 0 to 20. Four points are joined by straight segments, each steeper than the last: (1, 3), (2, 6), (3, 11), and (4, 18)." >}}
{{< /mediafigure >}}

---

<small>This appendix is adapted from [Chemistry 2e, Appendix B: Essential Mathematics](https://openstax.org/books/chemistry-2e/pages/b-essential-mathematics) by Paul Flowers, Klaus Theopold, Richard Langley, William R. Robinson, and OpenStax, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/chemistry-2e). Changes: the source’s equations and powers of ten typeset as KaTeX math and the symbols of variables set in italics; the twelve worked examples set as prose, each opening with “Example” and its title; the three tables transcribed as Markdown tables, the first with its title as a bold line above it; the underscored digits of the significant-figure examples set with underlines, and the addition example given a plus sign and its units a column of their own; the two graphs are the source’s images, re-encoded for the web, their alt text written from the images; and the rule for rounding a retained digit followed by 5 completed for a 5 with nonzero digits after it, with a Source note.</small>
