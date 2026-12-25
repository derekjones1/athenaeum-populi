---
title: Series Solutions of Differential Equations
description: >-
  Power series solutions of first-order and second-order differential equations — adapted from OpenStax Calculus Volume 3, Section 7.4.
source_section: "7.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use power series to solve first-order and second-order differential equations.
{{< /callout >}}

In [Power Series](/math/calculus-volume-2/06-power-series/), we studied how functions can be represented as power series, $y(x)=\sum_{n=0}^{\infty}a_nx^n.$ We also saw that we can find series representations of the derivatives of such functions by differentiating the **power series** term by term. This gives $y'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}$ and $y''(x)=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}.$ In some cases, these power series representations can be used to find solutions to differential equations.

Be aware that this subject is given only a very brief treatment in this text. Most introductory differential equations textbooks include an entire chapter on power series solutions. This text has only a single section on the topic, so several important issues are not addressed here, particularly issues related to existence of solutions. The examples and exercises in this section were chosen as ones for which power series solutions exist. However, it is not always the case that power series solutions exist. Those of you interested in a more rigorous treatment of this topic should consult a differential equations text.

{{< callout type="info" >}}
**Problem-Solving Strategy: Finding Power Series Solutions to Differential Equations**

1. Assume the differential equation has a solution of the form $y(x)=\sum_{n=0}^{\infty}a_nx^n.$
2. Differentiate the power series term by term to get $y'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}$ and $y''(x)=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}.$
3. Substitute the power series expressions into the differential equation.
4. Re-index sums as necessary to combine terms and simplify the expression.
5. Equate coefficients of like powers of $x$ to determine values for the coefficients $a_n$ in the power series.
6. Substitute the coefficients back into the power series and write the solution.
{{< /callout >}}

## Finding Power Series Solutions

### Example: Series Solutions to Differential Equations

Find a power series solution for the following differential equations.

a. $y''-y=0$

b. $(x^2-1)y''+6xy'+4y=-4$

**Solution**

a. Assume $y(x)=\sum_{n=0}^{\infty}a_nx^n$ (step 1). Then, $y'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}$ and $y''(x)=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$ (step 2). We want to find values for the coefficients $a_n$ such that

$$
\begin{aligned}y''-y&=0\\[8pt]\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}-\displaystyle\sum_{n=0}^{\infty}a_nx^n&=0\ \text{(step 3).}\end{aligned}
$$

We want the indices on our sums to match so that we can express them using a single summation. That is, we want to rewrite the first summation so that it starts with $n=0.$

To re-index the first term, replace $n$ with $n+2$ inside the sum, and change the lower summation limit to $n=0.$ We get

$$
\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}=\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n.
$$

This gives

$$
\begin{aligned}\displaystyle\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n-\displaystyle\sum_{n=0}^{\infty}a_nx^n&=0\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[(n+2)(n+1)a_{n+2}-a_n\right]x^n&=0\ \text{(step 4).}\end{aligned}
$$

Because power series expansions of functions are unique, this equation can be true only if the coefficients of each power of $x$ are zero. So we have

$$
(n+2)(n+1)a_{n+2}-a_n=0\ \text{for}\ n=0,1,2,\ldots.
$$

This recurrence relationship allows us to express each coefficient $a_n$ in terms of the coefficient two terms earlier. This yields one expression for even values of $n$ and another expression for odd values of $n.$ Looking first at the equations involving even values of $n,$ we see that

$$
\begin{aligned}a_2&=\frac{a_0}{2}\\[10pt]a_4&=\frac{a_2}{4\cdot3}=\frac{a_0}{4!}\\[10pt]a_6&=\frac{a_4}{6\cdot5}=\frac{a_0}{6!}\\[10pt]&\ \,\vdots\end{aligned}
$$

Thus, in general, when $n$ is even, $a_n=\tfrac{a_0}{n!}$ (step 5).

For the equations involving odd values of $n,$ we see that

$$
\begin{aligned}a_3&=\frac{a_1}{3\cdot2}=\frac{a_1}{3!}\\[10pt]a_5&=\frac{a_3}{5\cdot4}=\frac{a_1}{5!}\\[10pt]a_7&=\frac{a_5}{7\cdot6}=\frac{a_1}{7!}\\[10pt]&\ \,\vdots\end{aligned}
$$

Therefore, in general, when $n$ is odd, $a_n=\tfrac{a_1}{n!}$ (step 5 continued).

Putting this together, we have

$$
\begin{aligned}y(x)&=\displaystyle\sum_{n=0}^{\infty}a_nx^n\\[14pt]&=a_0+a_1x+\tfrac{a_0}{2}x^2+\tfrac{a_1}{3!}x^3+\tfrac{a_0}{4!}x^4+\tfrac{a_1}{5!}x^5+\cdots.\end{aligned}
$$

Re-indexing the sums to account for the even and odd values of $n$ separately, we obtain

$$
y(x)=a_0\sum_{k=0}^{\infty}\frac{1}{(2k)!}x^{2k}+a_1\sum_{k=0}^{\infty}\frac{1}{(2k+1)!}x^{2k+1}\ \text{(step 6).}
$$

**Analysis for part a.**

As expected for a second-order differential equation, this solution depends on two arbitrary constants. However, note that our differential equation is a constant-coefficient differential equation, yet the power series solution does not appear to have the familiar form (containing exponential functions) that we are used to seeing. Furthermore, since $y(x)=c_1e^x+c_2e^{-x}$ is the general solution to this equation, we must be able to write any solution in this form, and it is not clear whether the power series solution we just found can, in fact, be written in that form.

Fortunately, after writing the power series representations of $e^x$ and $e^{-x},$ and doing some algebra, we find that if we choose

$$
c_0=\frac{(a_0+a_1)}{2},\quad c_1=\frac{(a_0-a_1)}{2},
$$

we then have $a_0=c_0+c_1$ and $a_1=c_0-c_1,$ and

$$
\begin{aligned}y(x)&=a_0+a_1x+\tfrac{a_0}{2}x^2+\tfrac{a_1}{3!}x^3+\tfrac{a_0}{4!}x^4+\tfrac{a_1}{5!}x^5+\cdots\\[6pt]&=(c_0+c_1)+(c_0-c_1)x+\tfrac{(c_0+c_1)}{2}x^2+\tfrac{(c_0-c_1)}{3!}x^3+\tfrac{(c_0+c_1)}{4!}x^4+\tfrac{(c_0-c_1)}{5!}x^5+\cdots\\[8pt]&=c_0\displaystyle\sum_{n=0}^{\infty}\tfrac{x^n}{n!}+c_1\displaystyle\sum_{n=0}^{\infty}\tfrac{(-x)^n}{n!}\\[14pt]&=c_0e^x+c_1e^{-x}.\end{aligned}
$$

So we have, in fact, found the same general solution. Note that this choice of $c_0$ and $c_1$ is not obvious. This is a case when we know what the answer should be, and have essentially “reverse-engineered” our choice of coefficients.

*Source note:* The source names the constants in this remark $c_1$ and $c_2.$ The constants chosen above are $c_0$ and $c_1.$

b. Assume $y(x)=\sum_{n=0}^{\infty}a_nx^n$ (step 1). Then, $y'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}$ and $y''(x)=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$ (step 2). We want to find values for the coefficients $a_n$ such that

$$
\begin{aligned}(x^2-1)y''+6xy'+4y&=-4\\[8pt](x^2-1)\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+6x\displaystyle\sum_{n=1}^{\infty}na_nx^{n-1}+4\displaystyle\sum_{n=0}^{\infty}a_nx^n&=-4\\[14pt]x^2\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}-\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}\qquad&\\[14pt]{}+6x\displaystyle\sum_{n=1}^{\infty}na_nx^{n-1}+4\displaystyle\sum_{n=0}^{\infty}a_nx^n&=-4.\end{aligned}
$$

Taking the external factors inside the summations, we get

$$
\sum_{n=2}^{\infty}n(n-1)a_nx^n-\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+\sum_{n=1}^{\infty}6na_nx^n+\sum_{n=0}^{\infty}4a_nx^n=-4\ \text{(step 3).}
$$

Now, in the first summation, we see that when $n=0$ or $n=1,$ the term evaluates to zero, so we can add these terms back into our sum to get

$$
\sum_{n=2}^{\infty}n(n-1)a_nx^n=\sum_{n=0}^{\infty}n(n-1)a_nx^n.
$$

Similarly, in the third term, we see that when $n=0,$ the expression evaluates to zero, so we can add that term back in as well. We have

$$
\sum_{n=1}^{\infty}6na_nx^n=\sum_{n=0}^{\infty}6na_nx^n.
$$

Then, we need only shift the indices in our second term. We get

$$
\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}=\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n.
$$

Thus, we have

$$
\begin{aligned}\displaystyle\sum_{n=0}^{\infty}n(n-1)a_nx^n-\displaystyle\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n\qquad&\\[14pt]{}+\displaystyle\sum_{n=0}^{\infty}6na_nx^n+\displaystyle\sum_{n=0}^{\infty}4a_nx^n&=-4\ \text{(step 4).}\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[n(n-1)a_n-(n+2)(n+1)a_{n+2}+6na_n+4a_n\right]x^n&=-4\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[(n^2-n)a_n+6na_n+4a_n-(n+2)(n+1)a_{n+2}\right]x^n&=-4\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[n^2a_n+5na_n+4a_n-(n+2)(n+1)a_{n+2}\right]x^n&=-4\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[(n^2+5n+4)a_n-(n+2)(n+1)a_{n+2}\right]x^n&=-4\\[14pt]\displaystyle\sum_{n=0}^{\infty}\left[(n+4)(n+1)a_n-(n+2)(n+1)a_{n+2}\right]x^n&=-4\end{aligned}
$$

Looking at the coefficients of each power of $x,$ we see that the constant term must be equal to $-4,$ and the coefficients of all other powers of $x$ must be zero. Then, looking first at the constant term,

$$
\begin{aligned}4a_0-2a_2&=-4\\[4pt]a_2&=2a_0+2\ \text{(step 5).}\end{aligned}
$$

*Source note:* The source labels this equation step 3. Finding the values of the coefficients is step 5 of the strategy, so the source’s step 5 label on the even coefficients below reads “step 5 continued” here.

For $n\ge1,$ we have

$$
\begin{aligned}(n+4)(n+1)a_n-(n+2)(n+1)a_{n+2}&=0\\[4pt](n+1)\left[(n+4)a_n-(n+2)a_{n+2}\right]&=0.\end{aligned}
$$

Since $n\ge1,$ we have $n+1\ne0,$ so we see that

$$
(n+4)a_n-(n+2)a_{n+2}=0
$$

and thus

$$
a_{n+2}=\frac{n+4}{n+2}\,a_n.
$$

For even values of $n,$ we have

$$
\begin{aligned}a_4&=\tfrac{6}{4}(2a_0+2)=3a_0+3\\[4pt]a_6&=\tfrac{8}{6}(3a_0+3)=4a_0+4\\[4pt]&\ \,\vdots\end{aligned}
$$

In general, for $k\ge1,$ $a_{2k}=(k+1)(a_0+1)$ (step 5 continued).

For odd values of $n,$ we have

$$
\begin{aligned}a_3&=\tfrac{5}{3}\,a_1\\[4pt]a_5&=\tfrac{7}{5}\,a_3=\tfrac{7}{3}\,a_1\\[4pt]a_7&=\tfrac{9}{7}\,a_5=\tfrac{9}{3}\,a_1=3a_1\\[4pt]&\ \,\vdots\end{aligned}
$$

In general, $a_{2k+1}=\tfrac{2k+3}{3}\,a_1$ (step 5 continued).

Putting this together, we have

$$
y(x)=a_0+\sum_{k=1}^{\infty}(k+1)(a_0+1)x^{2k}+\sum_{k=0}^{\infty}\left(\frac{2k+3}{3}\right)a_1x^{2k+1}\ \text{(step 6).}
$$

*Source note:* The source states the formula for $a_{2k}$ without the condition $k\ge1$ and begins its first sum at $k=0,$ which makes the constant term $a_0+1$ in place of $a_0.$ With that constant term, the left-hand side of the equation equals $0,$ not $-4.$

{{< fillin
  question="Find a power series solution $\sum_{n=0}^{\infty}a_nx^n$ for the differential equation $y'+2xy=0.$ Take $a_0=1$ and enter the solution as a power series in summation notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}x^{2n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{n!}x^{2n}$"
  hint="Follow the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a power series solution for the differential equation $y'+2xy=0.$ Enter the general solution in closed form, as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{-x^{2}}"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{-x^2}$"
  hint="Follow the problem-solving strategy, and compare the series with the power series representation of $e^x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a power series solution for the differential equation $(x+1)y'=3y.$ Enter the general solution in closed form, as an expression in $x$ with the arbitrary constant $C.$"
  answer="C(x+1)^{3}"
  answerForm="general-solution"
  answerDisplay="$y=C(x+1)^3$"
  hint="Follow the problem-solving strategy. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

We close this section with a brief introduction to **Bessel functions**. Complete treatment of Bessel functions is well beyond the scope of this course, but we get a little taste of the topic here so we can see how series solutions to differential equations are used in real-world applications. The Bessel equation of order $n$ is given by

$$
x^2y''+xy'+(x^2-n^2)y=0.
$$

This equation arises in many physical applications, particularly those involving cylindrical coordinates, such as the vibration of a circular drum head and transient heating or cooling of a cylinder. In the next example, we find a power series solution to the Bessel equation of order 0.

### Example: Power Series Solution to the Bessel Equation

Find a power series solution to the Bessel equation of order 0 and graph the solution.

**Solution**

The Bessel equation of order 0 is given by

$$
x^2y''+xy'+x^2y=0.
$$

We assume a solution of the form $y=\sum_{n=0}^{\infty}a_nx^n.$ Then $y'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}$ and $y''(x)=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}.$ Substituting this into the differential equation, we get

$$
\begin{aligned}&x^2\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+x\displaystyle\sum_{n=1}^{\infty}na_nx^{n-1}+x^2\displaystyle\sum_{n=0}^{\infty}a_nx^n=0\\[0pt]&\qquad \text{Substitution.}\\[20pt]&\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^n+\displaystyle\sum_{n=1}^{\infty}na_nx^n+\displaystyle\sum_{n=0}^{\infty}a_nx^{n+2}=0\\[0pt]&\qquad \text{Bring external factors within sums.}\\[20pt]&\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^n+\displaystyle\sum_{n=1}^{\infty}na_nx^n+\displaystyle\sum_{n=2}^{\infty}a_{n-2}x^n=0\\[0pt]&\qquad \text{Re-index third sum.}\\[20pt]&\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^n+a_1x+\displaystyle\sum_{n=2}^{\infty}na_nx^n+\displaystyle\sum_{n=2}^{\infty}a_{n-2}x^n=0\\[0pt]&\qquad \text{Separate }n=1\text{ term from second sum.}\\[20pt]&a_1x+\displaystyle\sum_{n=2}^{\infty}\left[n(n-1)a_n+na_n+a_{n-2}\right]x^n=0\\[0pt]&\qquad \text{Collect summation terms.}\\[20pt]&a_1x+\displaystyle\sum_{n=2}^{\infty}\left[(n^2-n)a_n+na_n+a_{n-2}\right]x^n=0\\[0pt]&\qquad \text{Multiply through in first term.}\\[20pt]&a_1x+\displaystyle\sum_{n=2}^{\infty}\left[n^2a_n+a_{n-2}\right]x^n=0.\\[0pt]&\qquad \text{Simplify.}\end{aligned}
$$

Then, $a_1=0,$ and for $n\ge2,$

$$
\begin{aligned}n^2a_n+a_{n-2}&=0\\[10pt]a_n&=-\frac{1}{n^2}\,a_{n-2}.\end{aligned}
$$

Because $a_1=0,$ all odd terms are zero. Then, for even values of $n,$ we have

$$
\begin{aligned}a_2&=-\frac{1}{2^2}\,a_0\\[10pt]a_4&=-\frac{1}{4^2}\,a_2=\frac{1}{4^2\cdot2^2}\,a_0\\[10pt]a_6&=-\frac{1}{6^2}\,a_4=-\frac{1}{6^2\cdot4^2\cdot2^2}\,a_0.\end{aligned}
$$

In general,

$$
a_{2k}=\frac{(-1)^k}{(2)^{2k}(k!)^2}\,a_0.
$$

Thus, we have

$$
y(x)=a_0\sum_{k=0}^{\infty}\frac{(-1)^k}{(2)^{2k}(k!)^2}x^{2k}.
$$

The graph appears below for $a_0=1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph symmetric about the y-axis, drawn for x from −12.5 to 12.5. It has its highest point at (0, 1). On each side it falls through the x-axis near x = 2.4 to a low point of about −0.40 near x = 3.8, rises to about 0.30 near x = 7.0, falls to about −0.25 near x = 10.2, and rises again to end near (12.5, 0.15). The waves grow smaller away from the y-axis.","xMin":-14,"xMax":14,"yMin":-0.5,"yMax":1.18,"xUnit":20,"yUnit":200,"grid":false,"tickLabels":true,"xTickStep":2.5,"yTickStep":0.2,"yBareTicks":[0.4,0.6,0.8],"yTickSides":[{"at":1,"side":"ne"}],"xBareTicks":[-12.5,-7.5,-2.5,2.5,7.5,12.5],"polynomials":[{"coeffs":[1.0,0,-0.25,0,0.015625,0,-0.00043402777777777775,0,6.781684027777777e-06,0,-6.781684027777778e-08,0,4.709502797067901e-10,0,-2.4028075495244395e-12,0,9.385966990329842e-15,0,-2.896903392077112e-17,0,7.242258480192779e-20,0,-1.4963343967340453e-22,0,2.5978027721077174e-25,0,-3.842903509035085e-28,0,4.9016626390753635e-31,0,-5.4462918211948485e-34,0,5.318644356635594e-37,0,-4.60090342269515e-40,0,3.5500798014623073e-43,0,-2.458504017633177e-46,0,1.5365650110207356e-49,0,-8.71068600351891e-53,0,4.499321282809354e-56,0,-2.1263333094562166e-59,0,9.228877211181495e-63,0,-3.691550884472598e-66,0,1.3652185223641266e-69],"from":-12.5,"to":12.5,"arrows":false}],"texts":[{"at":[-0.85,-0.075],"text":"0"}]}
{{< /apfigure >}}

{{< fillin
  question="Verify that the expression found in the previous example, $y(x)=a_0\sum_{k=0}^{\infty}\tfrac{(-1)^k}{(2)^{2k}(k!)^2}x^{2k},$ is a solution to the Bessel equation of order 0. Take $a_0=1.$ Enter the derivative $y'$ that you substitute, as a power series in summation notation."
  answer="\sum_{k=1}^{\infty}\frac{(-1)^{k}2k}{2^{2k}(k!)^{2}}x^{2k-1}"
  answerForm="summation"
  answerDisplay="$y'=\sum_{k=1}^{\infty}\tfrac{(-1)^k2k}{2^{2k}(k!)^2}x^{2k-1}$"
  hint="Differentiate the power series term by term and substitute it into the differential equation. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Key concepts

- Power series representations of functions can sometimes be used to find solutions to differential equations.
- Differentiate the power series term by term and substitute into the differential equation to find relationships between the power series coefficients.

## Practice

### Use power series to solve first-order and second-order differential equations

{{< fillin
  question="Find a power series solution $\sum_{n=0}^{\infty}a_nx^n$ for the differential equation $5y''+y'=0.$ Take $a_0=0$ and $a_1=1$ and enter the solution as a power series in summation notation."
  answer="-5\sum_{n=1}^{\infty}\frac{(-x/5)^{n}}{n!}"
  answerForm="summation"
  answerDisplay="$-5\sum_{n=1}^{\infty}\tfrac{(-x/5)^n}{n!}$"
  hint="Substitute the series for $y'$ and $y'',$ re-index so that the sums share one power of $x,$ and solve for each coefficient in terms of the one before it. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

*Source note:* The series in the source’s answer does not have $a_1$ as its coefficient of $x;$ the series graded here does.

{{< fillin
  question="Find a power series solution for the differential equation $5y''+y'=0.$ Enter the general solution in closed form, as an expression in $x$ with the arbitrary constants $c_0$ and $c_1.$"
  answer="c_{0}+c_{1}e^{-x/5}"
  answerForm="general-solution"
  answerDisplay="$y=c_0+c_1e^{-x/5}$"
  hint="Find the series first, then compare it with the power series representation of $e^x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a power series solution $\sum_{n=0}^{\infty}a_nx^n$ for the differential equation $y'-2xy=0.$ Take $a_0=1$ and enter the solution as a power series in summation notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{2n}}{n!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{2n}}{n!}$"
  hint="Substitute the series for $y$ and $y',$ re-index so that the sums share one power of $x,$ and solve for each coefficient in terms of an earlier one. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a power series solution for the differential equation $y'-2xy=0.$ Enter the general solution in closed form, as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{x^{2}}"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{x^2}$"
  hint="Find the series first, then compare it with the power series representation of $e^x.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="Find a power series solution $\sum_{n=0}^{\infty}a_nx^n$ for the differential equation $y''-xy'-y=0.$ Take $a_0=1$ and $a_1=0$ and enter the solution as a power series in summation notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{2n}}{2^{n}n!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{2n}}{2^nn!}$"
  hint="Substitute the series for $y,$ $y',$ and $y'',$ re-index so that the sums share one power of $x,$ and solve for each coefficient in terms of an earlier one. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="Find a power series solution $\sum_{n=0}^{\infty}a_nx^n$ for the differential equation $y''-xy'-y=0.$ Which series is the solution with $a_0=0$ and $a_1=1?$"
  answer="$\sum_{n=0}^{\infty}\tfrac{x^{2n+1}}{1\cdot3\cdot5\cdot7\cdots(2n+1)}$"
  hint="Use the relation between coefficients that the differential equation gives, start from $a_1,$ and write out the first few nonzero terms."
>}}
$\sum_{n=0}^{\infty}\tfrac{(-1)^nx^{2n+1}}{1\cdot3\cdot5\cdot7\cdots(2n+1)}$
$\sum_{n=0}^{\infty}\tfrac{x^{2n+1}}{1\cdot3\cdot5\cdot7\cdots(2n+1)}$
$\sum_{n=0}^{\infty}\tfrac{(-1)^nx^{2n+1}}{(2n+1)!}$
$\sum_{n=0}^{\infty}\tfrac{x^{2n+1}}{(2n+1)!}$
{{< /multiplechoice >}}

{{< fillin
  question="Find a power series solution for the differential equation $x^2y''-xy'-3y=0.$ Enter every power series solution $\sum a_nx^n$ as an expression in $x$ with the arbitrary constant $C.$"
  answer="Cx^{3}"
  answerForm="general-solution"
  answerDisplay="$y=Cx^3$"
  hint="Substitute the series for $y,$ $y',$ and $y'',$ collect the coefficient of $x^n,$ and find the values of $n$ for which $a_n$ need not be zero. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

*Source note:* The source’s answer also holds a solution that is not a power series in $x.$ Only the power series solutions are asked for here.

{{< fillin
  question="Find a power series solution for the differential equation $y''-2xy=0,$ $y(0)=1,$ $y'(0)=-3.$ Enter the first six nonzero terms as a sum, without an ellipsis."
  answer="1-3x+\frac{2x^{3}}{3!}-\frac{12x^{4}}{4!}+\frac{16x^{6}}{6!}-\frac{120x^{7}}{7!}"
  answerDisplay="$y=1-3x+\tfrac{2x^3}{3!}-\tfrac{12x^4}{4!}+\tfrac{16x^6}{6!}-\tfrac{120x^7}{7!}+\cdots$"
  hint="The initial conditions give $a_0$ and $a_1.$ Substitute the series for $y$ and $y'',$ re-index so that the sums share one power of $x,$ and solve for each later coefficient in terms of an earlier one. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 7.4: Series Solutions of Differential Equations](https://openstax.org/books/calculus-volume-3/pages/7-4-series-solutions-of-differential-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figure is recreated as an apfigure spec in one color, computed from the series itself, so its two ends stand slightly lower than in the source’s drawing. The cross-reference to a numbered example is reworded to name the example, whose series is stated in the question. “Power solutions” is written out as “power series solutions,” and the sentence that says how the examples and exercises were chosen is reworded. In part b of the example on series solutions, the constant term of the solution is corrected, and the steps at which $a_2$ and the even coefficients are found are numbered as in the strategy, both corrections with a note in place; in the analysis of part a, the names of the constants are made to agree, with a note in place. The heading above the first example is added, and a sentence that joined two clauses with a comma alone is mended. Two long equations are broken over more lines, and in the example on the Bessel equation the reason for each step stands under its equation; a period in the list of coefficients there is moved to the end of the list, and the period after the vertical dots that end four other lists is dropped. Each checkpoint is split into interactive components with one answer each; the one on the Bessel equation asks for the derivative in place of a demonstration. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The first coefficients of a series are set to numbers where the source leaves them arbitrary, a series and its closed form are asked for separately, and so are the two series of one general solution, the second as a choice among four. The arbitrary constant of a solution with one constant is named $C.$ The answer to the series question on $5y''+y'=0$ is corrected, and the exercise on $x^2y''-xy'-3y=0$ asks only for the solutions that are power series, each with a note in place. The exercise on $y''-y=0$ is left out because the example solves the same equation, and exercises for which the source prints no answer are not included; the chapter review exercises are omitted. Instructions on the form of an answer, hints for the practice exercises, an addition to one checkpoint’s hint, and two sentences on typing an answer are added.</small>
