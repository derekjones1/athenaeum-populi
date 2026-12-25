---
title: Working with Taylor Series
description: >-
  The binomial series, the Maclaurin series of common functions, and power
  series used to solve differential equations and to evaluate nonelementary
  integrals — adapted from OpenStax Calculus Volume 2, Section 6.4.
source_section: "6.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Write the terms of the binomial series.
- Recognize the Taylor series expansions of common functions.
- Recognize and apply techniques to find the Taylor series for a function.
- Use Taylor series to solve differential equations.
- Use Taylor series to evaluate nonelementary integrals.
{{< /callout >}}

In the preceding section, we defined Taylor series and showed how to find the Taylor series for several common functions by explicitly calculating the coefficients of the Taylor polynomials. In this section we show how to use those Taylor series to derive Taylor series for other functions. We then present two common applications of power series. First, we show how power series can be used to solve differential equations. Second, we show how power series can be used to evaluate integrals when the antiderivative of the integrand cannot be expressed in terms of elementary functions. In one example, we consider $\int e^{-x^2}dx,$ an integral that arises frequently in probability theory.

## The Binomial Series

Our first goal in this section is to determine the Maclaurin series for the function $f(x)=(1+x)^r$ for all real numbers $r.$ The Maclaurin series for this function is known as the **binomial series**. We begin by considering the simplest case: $r$ is a nonnegative integer. We recall that, for $r=0,1,2,3,4,$ $f(x)=(1+x)^r$ can be written as

$$\begin{array}{l}f(x)=(1+x)^0=1,\\[4pt]f(x)=(1+x)^1=1+x,\\[4pt]f(x)=(1+x)^2=1+2x+x^2,\\[4pt]f(x)=(1+x)^3=1+3x+3x^2+x^3,\\[4pt]f(x)=(1+x)^4=1+4x+6x^2+4x^3+x^4.\end{array}$$

The expressions on the right-hand side are known as binomial expansions and the coefficients are known as binomial coefficients. More generally, for any nonnegative integer $r,$ the binomial coefficient of $x^n$ in the binomial expansion of $(1+x)^r$ is given by

$$\binom{r}{n}=\tfrac{r!}{n!(r-n)!}$$

and

$$\begin{array}{rcl}f(x)&=&(1+x)^r\\[6pt]&=&\displaystyle\binom{r}{0}1+\binom{r}{1}x+\binom{r}{2}x^2+\binom{r}{3}x^3+\cdots+\binom{r}{r-1}x^{r-1}+\binom{r}{r}x^r\\[10pt]&=&\displaystyle\sum_{n=0}^{r}\binom{r}{n}x^n.\end{array}$$

For example, using this formula for $r=5,$ we see that

$$\begin{array}{rcl}f(x)&=&(1+x)^5\\[6pt]&=&\displaystyle\binom{5}{0}1+\binom{5}{1}x+\binom{5}{2}x^2+\binom{5}{3}x^3+\binom{5}{4}x^4+\binom{5}{5}x^5\\[10pt]&=&\tfrac{5!}{0!5!}1+\tfrac{5!}{1!4!}x+\tfrac{5!}{2!3!}x^2+\tfrac{5!}{3!2!}x^3+\tfrac{5!}{4!1!}x^4+\tfrac{5!}{5!0!}x^5\\[6pt]&=&1+5x+10x^2+10x^3+5x^4+x^5.\end{array}$$

We now consider the case when the exponent $r$ is any real number, not necessarily a nonnegative integer. If $r$ is not a nonnegative integer, then $f(x)=(1+x)^r$ cannot be written as a finite polynomial. However, we can find a power series for $f.$ Specifically, we look for the Maclaurin series for $f.$ To do this, we find the derivatives of $f$ and evaluate them at $x=0.$

$$\begin{array}{rcl}f(x)&=&(1+x)^r\\[4pt]f'(x)&=&r(1+x)^{r-1}\\[4pt]f''(x)&=&r(r-1)(1+x)^{r-2}\\[4pt]f'''(x)&=&r(r-1)(r-2)(1+x)^{r-3}\\[4pt]f^{(n)}(x)&=&r(r-1)(r-2)\cdots(r-n+1)(1+x)^{r-n}\end{array}$$

$$\begin{array}{rcl}f(0)&=&1\\[4pt]f'(0)&=&r\\[4pt]f''(0)&=&r(r-1)\\[4pt]f'''(0)&=&r(r-1)(r-2)\\[4pt]f^{(n)}(0)&=&r(r-1)(r-2)\cdots(r-n+1)\end{array}$$

We conclude that the coefficients in the binomial series are given by

$$\tfrac{f^{(n)}(0)}{n!}=\tfrac{r(r-1)(r-2)\cdots(r-n+1)}{n!}.$$

We note that if $r$ is a nonnegative integer, then the $(r+1)\text{st}$ derivative $f^{(r+1)}$ is the zero function, and the series terminates. In addition, if $r$ is a nonnegative integer, then this formula for the coefficients agrees with the formula $\tbinom{r}{n}=\tfrac{r!}{n!(r-n)!}$ for the coefficients, and the formula for the binomial series agrees with the formula $\sum_{n=0}^{r}\tbinom{r}{n}x^n$ for the finite binomial expansion. More generally, to denote the binomial coefficients for any real number $r,$ we define

$$\binom{r}{n}=\tfrac{r(r-1)(r-2)\cdots(r-n+1)}{n!}.$$

With this notation, we can write the binomial series for $(1+x)^r$ as

$$\sum_{n=0}^{\infty}\binom{r}{n}x^n=1+rx+\tfrac{r(r-1)}{2!}x^2+\cdots+\tfrac{r(r-1)\cdots(r-n+1)}{n!}x^n+\cdots.$$

We now need to determine the interval of convergence for this binomial series. We apply the ratio test. Consequently, we consider

$$\begin{array}{rcl}\tfrac{|a_{n+1}|}{|a_n|}&=&\tfrac{|r(r-1)(r-2)\cdots(r-n)||x|^{n+1}}{(n+1)!}\cdot\tfrac{n!}{|r(r-1)(r-2)\cdots(r-n+1)||x|^n}\\[6pt]&=&\tfrac{|r-n||x|}{|n+1|}.\end{array}$$

Since

$$\lim_{n\to\infty}\tfrac{|a_{n+1}|}{|a_n|}=|x|<1$$

if and only if $|x|<1,$ we conclude that the interval of convergence for the binomial series is $(-1,1).$ The behavior at the endpoints depends on $r.$ It can be shown that for $r\ge0$ the series converges at both endpoints; for $-1<r<0,$ the series converges at $x=1$ and diverges at $x=-1;$ and for $r\le-1,$ the series diverges at both endpoints. The binomial series does converge to $(1+x)^r$ in $(-1,1)$ for all real numbers $r,$ but proving this fact by showing that the remainder $R_n(x)\to0$ is difficult.

*Source note:* the source’s last case is $r<-1,$ which leaves out $r=-1.$ There the series is $\sum_{n=0}^{\infty}(-1)^nx^n,$ whose terms have size $1$ at both endpoints, so it diverges there too.

{{< callout type="info" >}}
**Definition.** For any real number $r,$ the Maclaurin series for $f(x)=(1+x)^r$ is the binomial series. It converges to $f$ for $|x|<1,$ and we write

$$\begin{array}{rcl}(1+x)^r&=&\displaystyle\sum_{n=0}^{\infty}\binom{r}{n}x^n\\[10pt]&=&1+rx+\tfrac{r(r-1)}{2!}x^2+\cdots+\tfrac{r(r-1)\cdots(r-n+1)}{n!}x^n+\cdots\end{array}$$

for $|x|<1.$
{{< /callout >}}

We can use this definition to find the binomial series for $f(x)=\sqrt{1+x}$ and use the series to approximate $\sqrt{1.5}.$

### Example: Finding Binomial Series

a. Find the binomial series for $f(x)=\sqrt{1+x}.$

b. Use the third-order Maclaurin polynomial $p_3(x)$ to estimate $\sqrt{1.5}.$ Use Taylor’s theorem to bound the error. Use a graphing utility to compare the graphs of $f$ and $p_3.$

**Solution**

a. Here $r=\tfrac{1}{2}.$ Using the definition for the binomial series, we obtain

$$\begin{array}{rcl}\sqrt{1+x}&=&1+\tfrac{1}{2}x+\tfrac{(1/2)(-1/2)}{2!}x^2+\tfrac{(1/2)(-1/2)(-3/2)}{3!}x^3+\cdots\\[6pt]&=&1+\tfrac{1}{2}x-\tfrac{1}{2!}\,\tfrac{1}{2^2}x^2+\tfrac{1}{3!}\,\tfrac{1\cdot3}{2^3}x^3-\cdots+\tfrac{(-1)^{n+1}}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n-3)}{2^n}x^n+\cdots\\[6pt]&=&1+\displaystyle\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n-3)}{2^n}x^n.\end{array}$$

b. From the result in part a. the third-order Maclaurin polynomial is

$$p_3(x)=1+\tfrac{1}{2}x-\tfrac{1}{8}x^2+\tfrac{1}{16}x^3.$$

Therefore,

$$\begin{array}{rcl}\sqrt{1.5}&=&\sqrt{1+0.5}\\[4pt]&\approx&1+\tfrac{1}{2}(0.5)-\tfrac{1}{8}(0.5)^2+\tfrac{1}{16}(0.5)^3\\[4pt]&\approx&1.2266.\end{array}$$

From Taylor’s theorem, the error satisfies

$$R_3(0.5)=\tfrac{f^{(4)}(c)}{4!}(0.5)^4$$

for some $c$ between $0$ and $0.5.$ Since $f^{(4)}(x)=-\tfrac{15}{2^4(1+x)^{7/2}},$ and the maximum value of $|f^{(4)}(x)|$ on the interval $(0,0.5)$ occurs at $x=0,$ we have

$$|R_3(0.5)|\le\tfrac{15}{4!\,2^4}(0.5)^4\approx0.00244.$$

The function and the Maclaurin polynomial $p_3$ are graphed below.

{{< apfigure kind="graph" >}}
{"ariaLabel": "The graphs of f(x) = √(1 + x), from x = −0.5 to x = 3, and of the polynomial p₃(x), from x = −0.5 to x = 2. The two curves cross the y-axis together at 1 and cannot be told apart near x = 0. To the right of about x = 1 the polynomial rises above f, reaching the height 2 at x = 2, while f reaches the height 2 at x = 3.", "xMin": -0.77, "xMax": 3.75, "yMin": -0.28, "yMax": 2.2, "xUnit": 84, "yUnit": 84, "grid": false, "tickLabels": true, "xTickStep": 0.5, "yTickStep": 0.5, "xBareTicks": [-0.5], "curves": [{"kind": "sqrt", "h": -1, "from": -0.5, "to": 3, "arrows": false}], "polynomials": [{"coeffs": [1, 0.5, -0.125, 0.0625], "from": -0.5, "to": 2, "arrows": false}], "texts": [{"at": [1.05, 1.85], "text": "p₃(x)", "italic": true}, {"at": [2.15, 1.55], "text": "f(x) = √(1 + x)", "italic": true}], "yTickOffset": 8}
{{< /apfigure >}}

*The third-order Maclaurin polynomial $p_3(x)$ provides a good approximation for $f(x)=\sqrt{1+x}$ for $x$ near zero.*

{{< fillin
  question="Find the binomial series for $f(x)=\tfrac{1}{(1+x)^2}.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}(n+1)x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^n(n+1)x^n$"
  hint="Use the definition of binomial series for $r=-2.$"
>}}

## Common Functions Expressed as Taylor Series

At this point, we have derived Maclaurin series for exponential, trigonometric, and logarithmic functions, as well as functions of the form $f(x)=(1+x)^r.$ In the table below, we summarize the results of these series. We remark that the convergence of the Maclaurin series for $f(x)=\ln(1+x)$ at the endpoint $x=1$ and the Maclaurin series for $f(x)=\tan^{-1}x$ at the endpoints $x=1$ and $x=-1$ relies on a more advanced theorem than we present here. (Refer to Abel’s theorem for a discussion of this more technical point.)

| Function | Maclaurin Series | Interval of Convergence |
| :--- | :--- | :--- |
| $f(x)=\tfrac{1}{1-x}$ | $\sum_{n=0}^{\infty}x^n$ | $-1<x<1$ |
| $f(x)=e^x$ | $\sum_{n=0}^{\infty}\tfrac{x^n}{n!}$ | $-\infty<x<\infty$ |
| $f(x)=\sin x$ | $\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n+1}}{(2n+1)!}$ | $-\infty<x<\infty$ |
| $f(x)=\cos x$ | $\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n}}{(2n)!}$ | $-\infty<x<\infty$ |
| $f(x)=\ln(1+x)$ | $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{x^n}{n}$ | $-1<x\le1$ |
| $f(x)=\tan^{-1}x$ | $\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n+1}}{2n+1}$ | $-1\le x\le1$ |
| $f(x)=(1+x)^r$ | $\sum_{n=0}^{\infty}\tbinom{r}{n}x^n$ | $-1<x<1$ |

*Maclaurin Series for Common Functions*

Earlier in the chapter, we showed how you could combine power series to create new power series. Here we use these properties, combined with the Maclaurin series in the table above, to create Maclaurin series for other functions.

### Example: Deriving Maclaurin Series from Known Series

Find the Maclaurin series of each of the following functions by using one of the series listed in the table above.

a. $f(x)=\cos\sqrt{x}$

b. $f(x)=\sinh x$

**Solution**

a. Using the Maclaurin series for $\cos x$ we find that the Maclaurin series for $\cos\sqrt{x}$ is given by

$$\begin{array}{rcl}\displaystyle\sum_{n=0}^{\infty}\tfrac{(-1)^n(\sqrt{x})^{2n}}{(2n)!}&=&\displaystyle\sum_{n=0}^{\infty}\tfrac{(-1)^nx^n}{(2n)!}\\[10pt]&=&1-\tfrac{x}{2!}+\tfrac{x^2}{4!}-\tfrac{x^3}{6!}+\tfrac{x^4}{8!}-\cdots.\end{array}$$

This series converges to $\cos\sqrt{x}$ for all $x$ in the domain of $\cos\sqrt{x};$ that is, for all $x\ge0.$

b. To find the Maclaurin series for $\sinh x,$ we use the fact that

$$\sinh x=\tfrac{e^x-e^{-x}}{2}.$$

Using the Maclaurin series for $e^x,$ we see that the $n\text{th}$ term in the Maclaurin series for $\sinh x$ is given by

$$\tfrac{1}{2}\left(\tfrac{x^n}{n!}-\tfrac{(-x)^n}{n!}\right).$$

For $n$ even, this term is zero. For $n$ odd, this term is $\tfrac{x^n}{n!}.$ Therefore, the Maclaurin series for $\sinh x$ has only odd-order terms and is given by

$$\sum_{n=0}^{\infty}\tfrac{x^{2n+1}}{(2n+1)!}=x+\tfrac{x^3}{3!}+\tfrac{x^5}{5!}+\cdots.$$

*Source note:* The source leaves the factor $\tfrac{1}{2}$ out of the $n\text{th}$ term, and so prints twice the term for $n$ odd. The series it arrives at is right.

{{< fillin
  question="Find the Maclaurin series for $\sin(x^2).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}x^{4n+2}}{(2n+1)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^nx^{4n+2}}{(2n+1)!}$"
  hint="Use the Maclaurin series for $\sin x.$"
>}}

We also showed previously in this chapter how power series can be differentiated term by term to create a new power series. In the next example, we differentiate the binomial series for $\sqrt{1+x}$ term by term to find the binomial series for $\tfrac{1}{\sqrt{1+x}}.$ Note that we could construct the binomial series for $\tfrac{1}{\sqrt{1+x}}$ directly from the definition, but differentiating the binomial series for $\sqrt{1+x}$ is an easier calculation.

### Example: Differentiating a Series to Find a New Series

Use the binomial series for $\sqrt{1+x}$ to find the binomial series for $\tfrac{1}{\sqrt{1+x}}.$

**Solution**

The two functions are related by

$$\tfrac{d}{dx}\sqrt{1+x}=\tfrac{1}{2\sqrt{1+x}},$$

so the binomial series for $\tfrac{1}{\sqrt{1+x}}$ is given by

$$\begin{array}{rcl}\tfrac{1}{\sqrt{1+x}}&=&2\tfrac{d}{dx}\sqrt{1+x}\\[6pt]&=&1+\displaystyle\sum_{n=1}^{\infty}\tfrac{(-1)^n}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n-1)}{2^n}x^n.\end{array}$$

{{< multiplechoice
  question="Find the binomial series for $f(x)=\tfrac{1}{(1+x)^{3/2}}.$"
  answer="$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n+1)}{2^n}x^n$"
  hint="Differentiate the series for $\tfrac{1}{\sqrt{1+x}}.$"
>}}
$\sum_{n=0}^{\infty}\tfrac{(-1)^{n+1}}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n+1)}{2^{n+1}}x^n$
$\sum_{n=0}^{\infty}\tfrac{(-1)^{n+1}}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n+1)}{2^n}x^n$
$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n+1)}{2^n}x^n$
$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n+1)}{2^{n+1}}x^n$
{{< /multiplechoice >}}

*Source note:* The source’s printed answer repeats the sum from the example above, which belongs to $\tfrac{1}{\sqrt{1+x}},$ and not to the function asked about. The answer here comes from the source’s own hint.

In this example, we differentiated a known Taylor series to construct a Taylor series for another function. The ability to differentiate power series term by term makes them a powerful tool for solving differential equations. We now show how this is accomplished.

## Solving Differential Equations with Power Series

Consider the differential equation

$$y'(x)=y.$$

Recall that this is a first-order separable equation and its solution is $y=Ce^x.$ This equation is easily solved using techniques discussed earlier in the text. For most differential equations, however, we do not yet have analytical tools to solve them. Power series are an extremely useful tool for solving many types of differential equations. In this technique, we look for a solution of the form $y=\sum_{n=0}^{\infty}c_nx^n$ and determine what the coefficients would need to be. In the next example, we consider an initial-value problem involving $y'=y$ to illustrate the technique.

### Example: Power Series Solution of a Differential Equation

Use power series to solve the initial-value problem

$$y'=y,\quad y(0)=3.$$

**Solution**

Suppose that there exists a power series solution

$$y(x)=\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+c_3x^3+c_4x^4+\cdots.$$

Differentiating this series term by term, we obtain

$$y'=c_1+2c_2x+3c_3x^2+4c_4x^3+\cdots.$$

If $y$ satisfies the differential equation, then

$$c_0+c_1x+c_2x^2+c_3x^3+\cdots=c_1+2c_2x+3c_3x^2+4c_4x^3+\cdots.$$

*Source note:* In the last term of this equation the source prints $c_3$ where its own derivative above has $c_4.$

Using the [Uniqueness of Power Series](/math/calculus-volume-2/06-power-series/02-properties-of-power-series/) theorem on the uniqueness of power series representations, we know that these series can only be equal if their coefficients are equal. Therefore,

$$\begin{array}{l}c_0=c_1,\\[4pt]c_1=2c_2,\\[4pt]c_2=3c_3,\\[4pt]c_3=4c_4,\\[4pt]\;\vdots\end{array}$$

Using the initial condition $y(0)=3$ combined with the power series representation

$$y(x)=c_0+c_1x+c_2x^2+c_3x^3+\cdots,$$

we find that $c_0=3.$ We are now ready to solve for the rest of the coefficients. Using the fact that $c_0=3,$ we have

$$\begin{array}{l}c_1=c_0=3=\tfrac{3}{1!},\\[6pt]c_2=\tfrac{c_1}{2}=\tfrac{3}{2}=\tfrac{3}{2!},\\[6pt]c_3=\tfrac{c_2}{3}=\tfrac{3}{3\cdot2}=\tfrac{3}{3!},\\[6pt]c_4=\tfrac{c_3}{4}=\tfrac{3}{4\cdot3\cdot2}=\tfrac{3}{4!}.\end{array}$$

Therefore,

$$\begin{array}{rcl}y&=&3\left[1+\tfrac{1}{1!}x+\tfrac{1}{2!}x^2+\tfrac{1}{3!}x^3+\tfrac{1}{4!}x^4+\cdots\right]\\[6pt]&=&3\displaystyle\sum_{n=0}^{\infty}\tfrac{x^n}{n!}.\end{array}$$

You might recognize

$$\sum_{n=0}^{\infty}\tfrac{x^n}{n!}$$

as the Taylor series for $e^x.$ Therefore, the solution is $y=3e^x.$

{{< fillin
  question="Use power series to solve $y'=2y,$ $y(0)=5.$ Enter $y$ as a function of $x.$"
  answer="5e^{2x}"
  answerDisplay="$y=5e^{2x}$"
  hint="The equations for the first several coefficients $c_n$ will satisfy $c_1=2c_0,$ $2c_2=2c_1,$ $3c_3=2c_2,\ldots.$ In general, for all $n\ge0,$ $(n+1)c_{n+1}=2c_n.$"
>}}

We now consider an example involving a differential equation that we cannot solve using previously discussed methods. This differential equation

$$y''-xy=0$$

is known as **Airy’s equation**. It has many applications in mathematical physics, such as modeling the diffraction of light. Here we show how to solve it using power series.

### Example: Power Series Solution of Airy’s Equation

Use power series to solve

$$y''-xy=0$$

with the initial conditions $y(0)=a$ and $y'(0)=b.$

**Solution**

We look for a solution of the form

$$y=\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+c_3x^3+c_4x^4+\cdots.$$

Differentiating this function term by term, we obtain

$$\begin{array}{rcl}y'&=&c_1+2c_2x+3c_3x^2+4c_4x^3+\cdots,\\[4pt]y''&=&2\cdot1c_2+3\cdot2c_3x+4\cdot3c_4x^2+\cdots.\end{array}$$

If $y$ satisfies the equation $y''=xy,$ then

$$2\cdot1c_2+3\cdot2c_3x+4\cdot3c_4x^2+\cdots=x(c_0+c_1x+c_2x^2+c_3x^3+\cdots).$$

Using the [Uniqueness of Power Series](/math/calculus-volume-2/06-power-series/02-properties-of-power-series/) theorem on the uniqueness of power series representations, we know that coefficients of the same degree must be equal. Therefore,

$$\begin{array}{l}2\cdot1c_2=0,\\[4pt]3\cdot2c_3=c_0,\\[4pt]4\cdot3c_4=c_1,\\[4pt]5\cdot4c_5=c_2,\\[4pt]\;\vdots\end{array}$$

More generally, for $n\ge3,$ we have $n\cdot(n-1)c_n=c_{n-3}.$ In fact, all coefficients can be written in terms of $c_0$ and $c_1.$ To see this, first note that $c_2=0.$ Then

$$\begin{array}{l}c_3=\tfrac{c_0}{3\cdot2},\\[6pt]c_4=\tfrac{c_1}{4\cdot3}.\end{array}$$

For $c_5,c_6,c_7,$ we see that

$$\begin{array}{l}c_5=\tfrac{c_2}{5\cdot4}=0,\\[6pt]c_6=\tfrac{c_3}{6\cdot5}=\tfrac{c_0}{6\cdot5\cdot3\cdot2},\\[6pt]c_7=\tfrac{c_4}{7\cdot6}=\tfrac{c_1}{7\cdot6\cdot4\cdot3}.\end{array}$$

Therefore, the series solution of the differential equation is given by

$$y=c_0+c_1x+0\cdot x^2+\tfrac{c_0}{3\cdot2}x^3+\tfrac{c_1}{4\cdot3}x^4+0\cdot x^5+\tfrac{c_0}{6\cdot5\cdot3\cdot2}x^6+\tfrac{c_1}{7\cdot6\cdot4\cdot3}x^7+\cdots.$$

The initial condition $y(0)=a$ implies $c_0=a.$ Differentiating this series term by term and using the fact that $y'(0)=b,$ we conclude that $c_1=b.$ Therefore, the solution of this initial-value problem is

$$y=a\left(1+\tfrac{x^3}{3\cdot2}+\tfrac{x^6}{6\cdot5\cdot3\cdot2}+\cdots\right)+b\left(x+\tfrac{x^4}{4\cdot3}+\tfrac{x^7}{7\cdot6\cdot4\cdot3}+\cdots\right).$$

{{< multiplechoice
  question="Use power series to solve $y''+x^2y=0$ with the initial conditions $y(0)=a$ and $y'(0)=b.$"
  answer="$y=a\left(1-\tfrac{x^4}{3\cdot4}+\tfrac{x^8}{3\cdot4\cdot7\cdot8}-\cdots\right)+b\left(x-\tfrac{x^5}{4\cdot5}+\tfrac{x^9}{4\cdot5\cdot8\cdot9}-\cdots\right)$"
  hint="The coefficients satisfy $c_0=a,$ $c_1=b,$ $c_2=0,$ $c_3=0,$ and for $n\ge4,$ $n(n-1)c_n=-c_{n-4}.$"
>}}
$y=a\left(1+\tfrac{x^4}{3\cdot4}+\tfrac{x^8}{3\cdot4\cdot7\cdot8}+\cdots\right)+b\left(x+\tfrac{x^5}{4\cdot5}+\tfrac{x^9}{4\cdot5\cdot8\cdot9}+\cdots\right)$
$y=a\left(1-\tfrac{x^4}{3\cdot4}+\tfrac{x^8}{3\cdot4\cdot7\cdot8}-\cdots\right)+b\left(x-\tfrac{x^5}{4\cdot5}+\tfrac{x^9}{4\cdot5\cdot8\cdot9}-\cdots\right)$
$y=a\left(1-\tfrac{x^4}{4!}+\tfrac{x^8}{8!}-\cdots\right)+b\left(x-\tfrac{x^5}{5!}+\tfrac{x^9}{9!}-\cdots\right)$
$y=a\left(1+\tfrac{x^4}{4!}+\tfrac{x^8}{8!}+\cdots\right)+b\left(x+\tfrac{x^5}{5!}+\tfrac{x^9}{9!}+\cdots\right)$
{{< /multiplechoice >}}

## Evaluating Nonelementary Integrals

Solving differential equations is one common application of power series. We now turn to a second application. We show how power series can be used to evaluate integrals involving functions whose antiderivatives cannot be expressed using elementary functions.

One integral that arises often in applications in probability theory is $\int e^{-x^2}dx.$ Unfortunately, the antiderivative of the integrand $e^{-x^2}$ is not an elementary function. By elementary function, we mean a function that can be written using a finite number of algebraic combinations or compositions of exponential, logarithmic, trigonometric, or power functions. We remark that the term “elementary function” is not synonymous with noncomplicated function. For example, the function $f(x)=\sqrt{x^2-3x}+e^{x^3}-\sin(5x+4)$ is an elementary function, although not a particularly simple-looking function. Any integral of the form $\int f(x)\,dx$ where the antiderivative of $f$ cannot be written as an elementary function is considered a **nonelementary integral**.

Nonelementary integrals cannot be evaluated using the basic integration techniques discussed earlier. One way to evaluate such integrals is by expressing the integrand as a power series and integrating term by term. We demonstrate this technique by considering $\int e^{-x^2}dx.$

### Example: Using Taylor Series to Evaluate a Definite Integral

a. Express $\int e^{-x^2}dx$ as an infinite series.

b. Evaluate $\int_0^1e^{-x^2}dx$ to within an error of $0.01.$

**Solution**

a. The Maclaurin series for $e^{-x^2}$ is given by

$$\begin{array}{rcl}e^{-x^2}&=&\displaystyle\sum_{n=0}^{\infty}\tfrac{(-x^2)^n}{n!}\\[10pt]&=&1-x^2+\tfrac{x^4}{2!}-\tfrac{x^6}{3!}+\cdots+(-1)^n\tfrac{x^{2n}}{n!}+\cdots\\[6pt]&=&\displaystyle\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n}}{n!}.\end{array}$$

Therefore,

$$\begin{array}{rcl}\displaystyle\int e^{-x^2}dx&=&\displaystyle\int\left(1-x^2+\tfrac{x^4}{2!}-\tfrac{x^6}{3!}+\cdots+(-1)^n\tfrac{x^{2n}}{n!}+\cdots\right)dx\\[10pt]&=&C+x-\tfrac{x^3}{3}+\tfrac{x^5}{5\cdot2!}-\tfrac{x^7}{7\cdot3!}+\cdots+(-1)^n\tfrac{x^{2n+1}}{(2n+1)n!}+\cdots.\end{array}$$

b. Using the result from part a. we have

$$\int_0^1e^{-x^2}dx=1-\tfrac{1}{3}+\tfrac{1}{10}-\tfrac{1}{42}+\tfrac{1}{216}-\cdots.$$

The sum of the first four terms is approximately $0.74.$ By the alternating series test, this estimate is accurate to within an error of less than $\tfrac{1}{216}\approx0.0046296<0.01.$

{{< fillin
  question="Express $\int\cos\sqrt{x}\,dx$ as an infinite series. Enter the series in sigma notation, leaving out the constant of integration $C.$"
  answer="\sum_{n=1}^{\infty}(-1)^{n+1}\frac{x^{n}}{n(2n-2)!}"
  answerForm="summation"
  answerDisplay="$C+\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{x^n}{n(2n-2)!}$"
  hint="Use the series found in the example on deriving Maclaurin series from known series."
>}}

{{< fillin
  question="Evaluate $\int_0^1\cos\sqrt{x}\,dx$ to within an error of $0.01.$ Use the fewest terms of the series that guarantee this error, and round to four decimal places."
  answer="0.7639"
  answerForm="decimal"
  answerDisplay="$0.7639$"
  hint="Integrate the series for $\cos\sqrt{x}$ term by term from $0$ to $1,$ and compare the first term you leave out with the error allowed."
>}}

*Source note:* The value the source prints for this definite integral, $0.514,$ is not within $0.01$ of it. The answer here is the partial sum of the source’s own series.

As mentioned above, the integral $\int e^{-x^2}dx$ arises often in probability theory. Specifically, it is used when studying data sets that are normally distributed, meaning the data values lie under a bell-shaped curve. For example, if a set of data values is normally distributed with mean $\mu$ and standard deviation $\sigma,$ then the probability that a randomly chosen value lies between $x=a$ and $x=b$ is given by

$$\tfrac{1}{\sigma\sqrt{2\pi}}\int_a^be^{-(x-\mu)^2/(2\sigma^2)}dx.$$

(See the graph below.)

{{< apfigure kind="graph" >}}
{"ariaLabel": "A bell-shaped curve above the x-axis, highest at x = μ, where a vertical segment runs from the axis to the curve. The region under the curve is shaded between the vertical segments at x = a, to the left of μ, and x = b, farther from μ on the right.", "xMin": -0.28, "xMax": 7.95, "yMin": -0.06, "yMax": 0.68, "xUnit": 66, "yUnit": 310, "grid": false, "tickLabels": false, "xMarks": [{"at": 2.5, "label": "a"}, {"at": 3.5, "label": "μ"}, {"at": 5.5, "label": "b"}], "functions": [{"f": "(1/sqrt(2pi))e^(-(x-3.5)^2/2)", "from": -0.28, "to": 7.68, "arrows": false}], "areas": [{"top": {"function": {"f": "(1/sqrt(2pi))e^(-(x-3.5)^2/2)"}}, "from": 2.5, "to": 5.5}], "segments": [{"from": [2.5, 0], "to": [2.5, 0.24197]}, {"from": [3.5, 0], "to": [3.5, 0.39894]}, {"from": [5.5, 0], "to": [5.5, 0.05399]}], "texts": [{"at": [3.7, 0.46], "text": "normal curve"}]}
{{< /apfigure >}}

*If data values are normally distributed with mean $\mu$ and standard deviation $\sigma,$ the probability that a randomly selected data value is between $a$ and $b$ is the area under the curve $y=\tfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$ between $x=a$ and $x=b.$*

*Source note:* The source’s art labels the left end of the interval $\alpha,$ where its text and caption call it $a.$

To simplify this integral, we typically let $z=\tfrac{x-\mu}{\sigma}.$ This quantity $z$ is known as the $z$ score of a data value. With this simplification, the integral above becomes

$$\tfrac{1}{\sqrt{2\pi}}\int_{(a-\mu)/\sigma}^{(b-\mu)/\sigma}e^{-z^2/2}dz.$$

In the next example, we show how we can use this integral in calculating probabilities.

### Example: Using Maclaurin Series to Approximate a Probability

Suppose a set of standardized test scores are normally distributed with mean $\mu=100$ and standard deviation $\sigma=50.$ Use the integral in $z$ above and the first six terms in the Maclaurin series for $e^{-x^2/2}$ to approximate the probability that a randomly selected test score is between $x=100$ and $x=200.$ Use the alternating series test to determine how accurate your approximation is.

**Solution**

Since $\mu=100,\sigma=50,$ and we are trying to determine the area under the curve from $a=100$ to $b=200,$ the integral in $z$ becomes

$$\tfrac{1}{\sqrt{2\pi}}\int_0^2e^{-z^2/2}dz.$$

The Maclaurin series for $e^{-x^2/2}$ is given by

$$\begin{array}{rcl}e^{-x^2/2}&=&\displaystyle\sum_{n=0}^{\infty}\tfrac{\left(-\tfrac{x^2}{2}\right)^n}{n!}\\[12pt]&=&1-\tfrac{x^2}{2^1\cdot1!}+\tfrac{x^4}{2^2\cdot2!}-\tfrac{x^6}{2^3\cdot3!}+\cdots+(-1)^n\tfrac{x^{2n}}{2^n\cdot n!}+\cdots\\[6pt]&=&\displaystyle\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n}}{2^n\cdot n!}.\end{array}$$

Therefore,

$$\begin{array}{l}\displaystyle\tfrac{1}{\sqrt{2\pi}}\int e^{-z^2/2}dz\\[8pt]\quad=\displaystyle\tfrac{1}{\sqrt{2\pi}}\int\left(1-\tfrac{z^2}{2^1\cdot1!}+\tfrac{z^4}{2^2\cdot2!}-\tfrac{z^6}{2^3\cdot3!}+\cdots+(-1)^n\tfrac{z^{2n}}{2^n\cdot n!}+\cdots\right)dz\\[10pt]\quad=\tfrac{1}{\sqrt{2\pi}}\left(C+z-\tfrac{z^3}{3\cdot2^1\cdot1!}+\tfrac{z^5}{5\cdot2^2\cdot2!}-\tfrac{z^7}{7\cdot2^3\cdot3!}+\cdots+(-1)^n\tfrac{z^{2n+1}}{(2n+1)2^n\cdot n!}+\cdots\right)\end{array}$$

$$\tfrac{1}{\sqrt{2\pi}}\int_0^2e^{-z^2/2}dz=\tfrac{1}{\sqrt{2\pi}}\left(2-\tfrac{8}{6}+\tfrac{32}{40}-\tfrac{128}{336}+\tfrac{512}{3{,}456}-\tfrac{2^{11}}{11\cdot2^5\cdot5!}+\cdots\right).$$

Using the first six terms, we estimate that the probability is approximately $0.4729.$ By the alternating series test, we see that this estimate is accurate to within

$$\tfrac{1}{\sqrt{2\pi}}\,\tfrac{2^{13}}{13\cdot2^6\cdot6!}\approx0.00546.$$

*Source note:* The source asks for six terms, and its error bound is the one for six terms, but it prints the estimate that five terms give, $0.4922.$ The estimate here is the one for six terms.

**Analysis**

If you are familiar with probability theory, you may know that the probability that a data value is within two standard deviations of the mean is approximately $95\%.$ Here we calculated the probability that a data value is between the mean and two standard deviations above the mean, so the estimate should be around $47.5\%.$ The estimate, combined with the bound on the accuracy, falls within this range.

{{< fillin
  question="Suppose a set of standardized test scores are normally distributed with mean $\mu=100$ and standard deviation $\sigma=50.$ Use the first five terms of the Maclaurin series for $e^{-x^2/2}$ to estimate the probability that a randomly selected test score is between $100$ and $150.$ Round to four decimal places."
  answer="0.3414"
  answerForm="decimal"
  answerDisplay="$0.3414$"
  hint="Evaluate $\int_0^1e^{-z^2/2}dz$ using the first five terms of the Maclaurin series for $e^{-z^2/2}.$"
>}}

{{< fillin
  question="Suppose a set of standardized test scores are normally distributed with mean $\mu=100$ and standard deviation $\sigma=50,$ and the first five terms of the Maclaurin series for $e^{-x^2/2}$ are used to estimate the probability that a randomly selected test score is between $100$ and $150.$ Use the alternating series test to determine the accuracy of this estimate. Enter the bound on the error, rounded to two significant figures."
  answer="0.0000094"
  answerForm="sig-figs:2 last-digit:0"
  answerDisplay="$0.0000094$"
  hint="The bound is the size of the first term of the integrated series that the estimate leaves out. Keep the factor in front of the integral."
>}}

Another application in which a nonelementary integral arises involves the period of a pendulum. The integral is

$$\int_0^{\pi/2}\tfrac{d\theta}{\sqrt{1-k^2\sin^2\theta}}.$$

An integral of this form is known as an **elliptic integral** of the first kind. Elliptic integrals originally arose when trying to calculate the arc length of an ellipse. We now show how to use power series to approximate this integral.

### Example: Period of a Pendulum

The period of a pendulum is the time it takes for a pendulum to make one complete back-and-forth swing. For a pendulum with length $L$ that makes a maximum angle $\theta_{\text{max}}$ with the vertical, its period $T$ is given by

$$T=4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}\tfrac{d\theta}{\sqrt{1-k^2\sin^2\theta}}$$

where $g$ is the acceleration due to gravity and $k=\sin\left(\tfrac{\theta_{\text{max}}}{2}\right)$ (see the figure below). (We note that this formula for the period arises from a non-linearized model of a pendulum. In some cases, for simplification, a linearized model is used and $\sin\theta$ is approximated by $\theta.$) Use the binomial series

$$\tfrac{1}{\sqrt{1+x}}=1+\sum_{n=1}^{\infty}\tfrac{(-1)^n}{n!}\,\tfrac{1\cdot3\cdot5\cdots(2n-1)}{2^n}x^n$$

to estimate the period of this pendulum. Specifically, approximate the period of the pendulum if

a. you use only the first term in the binomial series, and

b. you use the first two terms in the binomial series.

{{< apfigure kind="figure" >}}
{"ariaLabel": "A pendulum hanging from a horizontal support, drawn in three positions: swung to the left at the angle θ = −θmax, hanging straight down at the equilibrium position, and swung to the right at the angle θ = θmax. A dashed arc joins the three bobs. The angle between the vertical rod and the right-hand rod is marked θ, and a brace along the right-hand rod is labeled L.", "unit": 64, "polygons": [{"points": [[-1.63, 0.08], [1.63, 0.08], [1.63, 0], [-1.63, 0]], "fill": true}], "segments": [{"from": [0.5511, -0.2296], "to": [1.3546, -1.9927]}, {"from": [1.5878, -2.5045], "to": [2.3265, -4.1254]}, {"from": [0.0659, 0], "to": [2.1961, -4.6742]}, {"from": [0.06, -0.2763], "to": [2.0869, -4.7239]}, {"from": [0.06, 0], "to": [0.06, -5.164]}, {"from": [-0.0659, 0], "to": [-2.1961, -4.6742]}, {"from": [-0.06, -0.2763], "to": [-2.0869, -4.7239]}, {"from": [-0.06, 0], "to": [-0.06, -5.164]}], "circles": [{"at": [-2.2808, -5.0048], "r": 0.336}, {"at": [0.0, -5.5], "r": 0.336}, {"at": [2.2808, -5.0048], "r": 0.336}, {"at": [0, 0], "r": 1.12, "from": -86.93, "to": -68.57}, {"at": [0, 0], "r": 5.5, "from": -111, "to": -93.5, "dashed": true}, {"at": [0, 0], "r": 5.5, "from": -86.5, "to": -69, "dashed": true}, {"at": [0.2952, -0.3463], "r": 0.28125, "from": 24.5, "to": 114.5}, {"at": [1.6105, -1.8761], "r": 0.28125, "from": 204.5, "to": 294.5}, {"at": [1.8438, -2.3879], "r": 0.28125, "from": 114.5, "to": 204.5}, {"at": [2.0706, -4.242], "r": 0.28125, "from": -65.5, "to": 24.5}], "texts": [{"at": [0.27, -1.45], "text": "θ", "anchor": "middle", "italic": true}, {"at": [1.86, -2.15], "text": "L", "anchor": "start", "italic": true}, {"at": [-1.88, -5.68], "text": "\\mathit{θ} = −\\mathit{θ}_{max}", "anchor": "end"}, {"at": [2.11, -5.68], "text": "\\mathit{θ} = \\mathit{θ}_{max}", "anchor": "start"}, {"at": [0, -6.15], "text": "Equilibrium", "anchor": "middle"}, {"at": [0, -6.48], "text": "position", "anchor": "middle"}]}
{{< /apfigure >}}

*This pendulum has length $L$ and makes a maximum angle $\theta_{\text{max}}$ with the vertical.*

**Solution**

We use the binomial series, replacing $x$ with $-k^2\sin^2\theta.$ Then we can write the period as

$$T=4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}\left(1+\tfrac{1}{2}k^2\sin^2\theta+\tfrac{1\cdot3}{2!\,2^2}k^4\sin^4\theta+\cdots\right)d\theta.$$

a. Using just the first term in the integrand, the first-order estimate is

$$T\approx4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}d\theta=2\pi\sqrt{\tfrac{L}{g}}.$$

If $\theta_{\text{max}}$ is small, then $k=\sin\left(\tfrac{\theta_{\text{max}}}{2}\right)$ is small. We claim that when $k$ is small, this is a good estimate. To justify this claim, consider

$$\int_0^{\pi/2}\left(\tfrac{1}{2}k^2\sin^2\theta+\tfrac{1\cdot3}{2!\,2^2}k^4\sin^4\theta+\cdots\right)d\theta.$$

Since $|\sin x|\le1,$ this integral is bounded by

$$\int_0^{\pi/2}\left(\tfrac{1}{2}k^2+\tfrac{1\cdot3}{2!\,2^2}k^4+\cdots\right)d\theta=\tfrac{\pi}{2}\left(\tfrac{1}{2}k^2+\tfrac{1\cdot3}{2!\,2^2}k^4+\cdots\right).$$

Furthermore, it can be shown that each coefficient on the right-hand side is less than $1$ and, therefore, that this expression is bounded by

$$\tfrac{\pi k^2}{2}(1+k^2+k^4+\cdots)=\tfrac{\pi k^2}{2}\cdot\tfrac{1}{1-k^2},$$

which is small for $k$ small.

*Source note:* In the integral to consider, the source keeps the term $1$ that the first-order estimate already counts, and with it the bound does not hold. In the line after it, the source prints $1.3$ for $1\cdot3$ and joins two equal expressions with $<.$

b. For larger values of $\theta_{\text{max}},$ we can approximate $T$ by using more terms in the integrand. By using the first two terms in the integral, we arrive at the estimate

$$\begin{array}{rcl}T&\approx&\displaystyle4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}\left(1+\tfrac{1}{2}k^2\sin^2\theta\right)d\theta\\[10pt]&=&2\pi\sqrt{\tfrac{L}{g}}\left(1+\tfrac{k^2}{4}\right).\end{array}$$

The applications of Taylor series in this section are intended to highlight their importance. In general, Taylor series are useful because they allow us to represent known functions using polynomials, thus providing us a tool for approximating function values and estimating complicated integrals. In addition, they allow us to define new functions as power series, thus providing us with a powerful tool for solving differential equations.

## Key concepts

- The binomial series is the Maclaurin series for $f(x)=(1+x)^r.$ It converges for $|x|<1.$
- Taylor series for functions can often be derived by algebraic operations with a known Taylor series or by differentiating or integrating a known Taylor series.
- Power series can be used to solve differential equations.
- Taylor series can be used to help approximate integrals that cannot be evaluated by other means.

## Key terms

- **binomial series** — the Maclaurin series for $f(x)=(1+x)^r;$ it is given by $(1+x)^r=\sum_{n=0}^{\infty}\tbinom{r}{n}x^n=1+rx+\tfrac{r(r-1)}{2!}x^2+\cdots+\tfrac{r(r-1)\cdots(r-n+1)}{n!}x^n+\cdots$ for $|x|<1$
- **nonelementary integral** — an integral for which the antiderivative of the integrand cannot be expressed as an elementary function

## Practice

### Write the terms of the binomial series

{{< multiplechoice
  question="Use appropriate substitutions to write down the Maclaurin series for the binomial $(1-2x)^{2/3}.$"
  answer="$\sum_{n=0}^{\infty}(-1)^n2^n\tbinom{2/3}{n}x^n$"
  hint="Match the binomial with $(1+u)^r,$ and raise the whole of $u$ to the power $n.$"
>}}
$\sum_{n=0}^{\infty}2^n\tbinom{2/3}{n}x^n$
$\sum_{n=0}^{\infty}(-1)^n2\tbinom{2/3}{n}x^n$
$\sum_{n=0}^{\infty}2\tbinom{2/3}{n}x^n$
$\sum_{n=0}^{\infty}(-1)^n2^n\tbinom{2/3}{n}x^n$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the substitution $(b+x)^r=(b+a)^r\left(1+\tfrac{x-a}{b+a}\right)^r$ in the binomial expansion to find the Taylor series of $\sqrt{x^2+2}$ at $a=0.$"
  answer="$\sum_{n=0}^{\infty}2^{(1/2)-n}\tbinom{1/2}{n}x^{2n}$"
  hint="Put $x^2$ in the place of $x,$ take the constant out of the root, and collect the powers of $2.$"
>}}
$\sum_{n=0}^{\infty}2^{1/2}\tbinom{1/2}{n}x^{2n}$
$\sum_{n=0}^{\infty}2^{(1/2)-n}\tbinom{1/2}{n}x^{2n}$
$\sum_{n=0}^{\infty}2^{1/2}\tbinom{1/2}{n}x^n$
$\sum_{n=0}^{\infty}2^{(1/2)-n}\tbinom{1/2}{n}x^n$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the binomial expansion to find the Taylor series of $\sqrt{2x-x^2}$ at $a=1.$"
  answer="$\sum_{n=0}^{\infty}(-1)^n\tbinom{1/2}{n}(x-1)^{2n}$"
  hint="$2x-x^2=1-(x-1)^2$"
>}}
$\sum_{n=0}^{\infty}(-1)^n\tbinom{1/2}{n}(x-1)^{2n}$
$\sum_{n=0}^{\infty}\tbinom{1/2}{n}(x-1)^{2n}$
$\sum_{n=0}^{\infty}(-1)^n\tbinom{1/2}{n}(x-1)^n$
$\sum_{n=0}^{\infty}\tbinom{1/2}{n}(x-1)^n$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the substitution $(b+x)^r=(b+a)^r\left(1+\tfrac{x-a}{b+a}\right)^r$ in the binomial expansion to find the Taylor series of $\sqrt{x}$ at $a=4.$"
  answer="$\sum_{n=0}^{\infty}2^{1-2n}\tbinom{1/2}{n}(x-4)^n$"
  hint="Here $b=0.$ Write every power of $4$ as a power of $2$ before you collect them."
>}}
$\sum_{n=0}^{\infty}2^{1+2n}\tbinom{1/2}{n}(x-4)^n$
$\sum_{n=0}^{\infty}2^{1+2n}\tbinom{-1/2}{n}(x-4)^n$
$\sum_{n=0}^{\infty}2^{1-2n}\tbinom{1/2}{n}(x-4)^n$
$\sum_{n=0}^{\infty}2^{1-2n}\tbinom{-1/2}{n}(x-4)^n$
{{< /multiplechoice >}}

{{< fillin
  question="Use the binomial theorem to estimate $(1{,}001)^{1/3}$ using $(1{,}000+x)^{1/3},$ computing enough terms to obtain an estimate accurate to an error of at most $1/1{,}000.$ Use the fewest terms that give this accuracy, and round to six decimal places."
  answer="10.003333"
  answerForm="decimal"
  answerDisplay="$10.003333$"
  hint="Take $1{,}000$ out of the cube root, expand the binomial that is left, and put in the value of $x$ that gives $1{,}001.$"
>}}

{{< fillin
  question="Use the binomial approximation $\sqrt{1-x}\approx1-\tfrac{x}{2}-\tfrac{x^2}{8}-\tfrac{x^3}{16}-\tfrac{5x^4}{128}-\tfrac{7x^5}{256}$ for $|x|<1$ to approximate $\sqrt{5}=5\times\tfrac{1}{\sqrt{5}}$ using $x=\tfrac{4}{5}$ in $(1-x)^{1/2}.$ Round to four decimal places."
  answer="2.3152"
  answerForm="decimal"
  answerDisplay="$2.3152$"
  hint="Evaluate the polynomial first. It approximates $\tfrac{1}{\sqrt{5}},$ not the number asked for."
>}}

{{< fillin
  question="Use the binomial approximation $\sqrt{1-x}\approx1-\tfrac{x}{2}-\tfrac{x^2}{8}-\tfrac{x^3}{16}-\tfrac{5x^4}{128}-\tfrac{7x^5}{256}$ for $|x|<1$ to approximate $\sqrt{6}$ using $x=\tfrac{5}{6}$ in $(1-x)^{1/2}.$ Round to three decimal places."
  answer="2.583"
  answerForm="decimal"
  answerDisplay="$2.583$"
  hint="Simplify $\left(1-\tfrac{5}{6}\right)^{1/2}$ to see which multiple of the polynomial’s value you need."
>}}

{{< fillin
  question="Recall that the graph of $\sqrt{1-x^2}$ is an upper semicircle of radius $1.$ Integrate the binomial approximation $\sqrt{1-x^2}\approx1-\tfrac{x^2}{2}-\tfrac{x^4}{8}-\tfrac{x^6}{16}-\tfrac{5x^8}{128},$ up to order $8,$ from $x=-1$ to $x=1$ to estimate $\tfrac{\pi}{2}.$ Round to three decimal places."
  answer="1.590"
  answerForm="decimal"
  answerDisplay="$1.590$"
  hint="Every term is even, so integrate each one from $0$ to $1$ and double the total."
>}}

{{< fillin
  question="Use the expansion $(1+x)^{1/3}=1+\tfrac{1}{3}x-\tfrac{1}{9}x^2+\tfrac{5}{81}x^3-\tfrac{10}{243}x^4+\cdots$ to write the first five terms of $(1+4x)^{4/3}$ at $a=0.$ Enter the five terms as a sum, without an ellipsis."
  answer="1+\frac{16}{3}x+\frac{32}{9}x^{2}-\frac{256}{81}x^{3}+\frac{1280}{243}x^{4}"
  answerDisplay="$1+\tfrac{16}{3}x+\tfrac{32}{9}x^2-\tfrac{256}{81}x^3+\tfrac{1{,}280}{243}x^4$"
  hint="Write $(1+4x)^{4/3}=(1+4x)(1+4x)^{1/3},$ and collect the products that have the same power of $x.$"
>}}

*Source note:* The source’s printed answer goes on to a sixth term. That term comes from multiplying a series that has been cut off, and it is not the next term of the expansion, so it is not asked for.

{{< fillin
  question="Use the expansion $(1+x)^{1/3}=1+\tfrac{1}{3}x-\tfrac{1}{9}x^2+\tfrac{5}{81}x^3-\tfrac{10}{243}x^4+\cdots$ to write the first five terms (not necessarily a quartic polynomial) of $(x^2+6x+10)^{1/3}$ at $a=-3.$ Enter the five terms as a sum, without an ellipsis."
  answer="1+\frac{1}{3}(x+3)^{2}-\frac{1}{9}(x+3)^{4}+\frac{5}{81}(x+3)^{6}-\frac{10}{243}(x+3)^{8}"
  answerDisplay="$1+\tfrac{1}{3}(x+3)^2-\tfrac{1}{9}(x+3)^4+\tfrac{5}{81}(x+3)^6-\tfrac{10}{243}(x+3)^8$"
  hint="Complete the square inside the parentheses, and see what stands in the place of $x$ in the expansion."
>}}

{{< fillin
  question="Use the approximation $(1-x)^{2/3}=1-\tfrac{2x}{3}-\tfrac{x^2}{9}-\tfrac{4x^3}{81}-\tfrac{7x^4}{243}-\tfrac{14x^5}{729}+\cdots$ for $|x|<1,$ with the six terms shown, to approximate $2^{1/3}=2\cdot2^{-2/3}.$ Round to four decimal places."
  answer="1.2606"
  answerForm="decimal"
  answerDisplay="$1.2606$"
  hint="Choose $x$ so that $1-x$ is the reciprocal of $2.$"
>}}

{{< fillin
  question="Find the $99\text{th}$ derivative at $x=0$ of $f(x)=(1+x^4)^{25}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$f^{(99)}(0)=0$"
  hint="The derivative is $99!$ times one coefficient of the expansion. Look at which powers of $x$ the expansion contains."
>}}

### Recognize the Taylor series expansions of common functions

{{< fillin
  question="Find the Maclaurin series of $f(x)=2^x.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(\ln(2)x)^{n}}{n!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(\ln(2)x)^n}{n!}$"
  hint="Rewrite the function as a power of $e.$"
>}}

{{< fillin
  question="Find the Maclaurin series of $f(x)=\tfrac{\sin(\sqrt{x})}{\sqrt{x}},$ $(x>0).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}\frac{x^{n}}{(2n+1)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^n\tfrac{x^n}{(2n+1)!}$"
  hint="Put $\sqrt{x}$ in the series for the sine, then divide each term by $\sqrt{x}$ and simplify the exponent."
>}}

{{< fillin
  question="Find the Maclaurin series of $f(x)=e^{x^3}.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{3n}}{n!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{3n}}{n!}$"
  hint="Find the function in the table of common series that this one is built from, and substitute."
>}}

{{< fillin
  question="Find the radius of convergence of the Maclaurin series of $\tfrac{1}{1+x^2}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=1$"
  hint="Write the series by substituting into a series from the table, then apply the ratio test."
>}}

{{< fillin
  question="Find the radius of convergence of the Maclaurin series of $\ln(1+x^2).$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=1$"
  hint="Write the series by substituting into a series from the table, then apply the ratio test."
>}}

### Recognize and apply techniques to find the Taylor series for a function

{{< fillin
  question="Find the Maclaurin series of $f(x)=\sin^2x$ using the identity $\sin^2x=\tfrac{1}{2}-\tfrac{1}{2}\cos(2x).$ Enter the series in sigma notation, as a single sum."
  answer="-\sum_{k=1}^{\infty}\frac{(-1)^{k}2^{2k-1}x^{2k}}{(2k)!}"
  answerForm="summation"
  answerDisplay="$-\sum_{k=1}^{\infty}\tfrac{(-1)^k2^{2k-1}x^{2k}}{(2k)!}$"
  hint="Expand $\cos(2x)$ first. Its constant term combines with the $\tfrac{1}{2}$ in front, so check where the sum that is left begins."
>}}

{{< multiplechoice
  question="Find the Maclaurin series of $F(x)=\sin^{-1}x$ by integrating the Maclaurin series of $f$ term by term, where $f(t)=\tfrac{1}{\sqrt{1-t^2}}=\sum_{k=0}^{\infty}(-1)^k\tbinom{-1/2}{k}t^{2k}.$"
  answer="$\sum_{n=0}^{\infty}(-1)^n\tbinom{-1/2}{n}\tfrac{x^{2n+1}}{2n+1}$"
  hint="The coefficients do not depend on $t.$ Integrate the power of $t$ from $0$ to $x.$"
>}}
$\sum_{n=0}^{\infty}(-1)^n\tbinom{-1/2}{n}x^{2n+1}$
$\sum_{n=0}^{\infty}(-1)^n\tbinom{-1/2}{n}\tfrac{x^{2n+1}}{2n+1}$
$\sum_{n=0}^{\infty}\tbinom{-1/2}{n}\tfrac{x^{2n+1}}{2n+1}$
$\sum_{n=0}^{\infty}\tbinom{-1/2}{n}x^{2n+1}$
{{< /multiplechoice >}}

*Source note:* The source writes the coefficients of $f$ with a different binomial symbol and a factorial, which do not give the series of $\tfrac{1}{\sqrt{1-t^2}},$ and its printed answer carries the same coefficients. The coefficients here come from the definition of the binomial series.

{{< fillin
  question="Find the Maclaurin series of $F(x)=\int_0^x\tfrac{\ln(1+t)}{t}dt$ by integrating the Maclaurin series of $f$ term by term, where $f(t)=\sum_{n=0}^{\infty}(-1)^n\tfrac{t^n}{n+1}.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}(-1)^{n+1}\frac{x^{n}}{n^{2}}"
  answerForm="summation"
  answerDisplay="$\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{x^n}{n^2}$"
  hint="Integrate $t^n$ from $0$ to $x$ and combine the two denominators."
>}}

{{< fillin
  question="Compute the first three nonzero terms (not necessarily a quadratic polynomial) of the Maclaurin series of $f(x)=\tan x.$ Enter the three terms as a sum, without an ellipsis."
  answer="x+\frac{x^{3}}{3}+\frac{2x^{5}}{15}"
  answerDisplay="$x+\tfrac{x^3}{3}+\tfrac{2x^5}{15}$"
  hint="Write $\tan x\cdot\cos x=\sin x$ with unknown coefficients for the tangent, and match the powers of $x.$"
>}}

{{< fillin
  question="Compute the first four nonzero terms (not necessarily a cubic polynomial) of the Maclaurin series of $f(x)=e^x\cos x.$ Enter the four terms as a sum, without an ellipsis."
  answer="1+x-\frac{x^{3}}{3}-\frac{x^{4}}{6}"
  answerDisplay="$1+x-\tfrac{x^3}{3}-\tfrac{x^4}{6}$"
  hint="Multiply the two series, and collect every product that has the same power of $x.$"
>}}

{{< fillin
  question="Compute the first four nonzero terms (not necessarily a cubic polynomial) of the Maclaurin series of $f(x)=\sec^2x.$ Enter the four terms as a sum, without an ellipsis."
  answer="1+x^{2}+\frac{2x^{4}}{3}+\frac{17x^{6}}{45}"
  answerDisplay="$1+x^2+\tfrac{2x^4}{3}+\tfrac{17x^6}{45}$"
  hint="Find a function whose derivative is $\sec^2x,$ and carry its series far enough that four terms are left after you differentiate."
>}}

{{< fillin
  question="Compute the first three nonzero terms of the Maclaurin series of $f(x)=\tfrac{\tan\sqrt{x}}{\sqrt{x}}$ (see the expansion for $\tan x$). Enter the three terms as a sum, without an ellipsis."
  answer="1+\frac{x}{3}+\frac{2x^{2}}{15}"
  answerDisplay="$1+\tfrac{x}{3}+\tfrac{2x^2}{15}$"
  hint="Substitute $\sqrt{x}$ in the expansion for the tangent, then divide each term by $\sqrt{x}.$"
>}}

{{< fillin
  question="Find the Maclaurin series of $\cosh x=\tfrac{e^x+e^{-x}}{2}.$ Enter the series in sigma notation, leaving out the terms that are zero."
  answer="\sum_{n=0}^{\infty}\frac{x^{2n}}{(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{2n}}{(2n)!}$"
  hint="Add the series of $e^x$ and $e^{-x}$ term by term, and see which powers cancel."
>}}

### Use Taylor series to solve differential equations

{{< multiplechoice
  question="If $y=\sum_{n=0}^{\infty}a_nx^n,$ find the power series expansion of $xy'.$"
  answer="$\sum_{n=1}^{\infty}na_nx^n$"
  hint="Differentiate term by term, then multiply each term by the factor in front."
>}}
$\sum_{n=1}^{\infty}na_nx^n$
$\sum_{n=1}^{\infty}na_nx^{n-1}$
$\sum_{n=1}^{\infty}(n-1)a_nx^n$
$\sum_{n=1}^{\infty}(n-1)a_nx^{n-1}$
{{< /multiplechoice >}}

{{< multiplechoice
  question="If $y=\sum_{n=0}^{\infty}a_nx^n,$ find the power series expansion of $x^2y''.$"
  answer="$\sum_{n=2}^{\infty}n(n-1)a_nx^n$"
  hint="Differentiate term by term, then multiply each term by the factor in front."
>}}
$\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$
$\sum_{n=2}^{\infty}n^2a_nx^{n-2}$
$\sum_{n=2}^{\infty}n(n-1)a_nx^n$
$\sum_{n=2}^{\infty}n^2a_nx^n$
{{< /multiplechoice >}}

{{< fillin
  question="Suppose that $\sum_{n=0}^{\infty}a_nx^n$ converges to a function $f(x)$ such that $f(0)=1,$ $f'(0)=0,$ and $f''(x)=-f(x).$ Then $a_n=0$ if $n$ is odd. Find a formula for the other coefficients. Enter $a_{2n}$ as an expression in $n.$"
  answer="\frac{(-1)^{n}}{(2n)!}"
  answerDisplay="$a_{2n}=\tfrac{(-1)^n}{(2n)!}$"
  hint="Match the coefficients of $x^n$ in $f''$ and $-f$ to relate $a_{n+2}$ to $a_n,$ and start from $a_0.$"
>}}

{{< multiplechoice
  question="Suppose that $\sum_{n=0}^{\infty}a_nx^n$ converges to a function $y$ such that $y''-y'+y=0$ where $y(0)=1$ and $y'(0)=0.$ Find a formula that relates $a_{n+2},$ $a_{n+1},$ and $a_n.$"
  answer="$(n+2)(n+1)a_{n+2}-(n+1)a_{n+1}+a_n=0$"
  hint="Write $y''$ and $y'$ as series in $x^n,$ shifting the index of each, and collect the coefficient of $x^n.$"
>}}
$(n+2)(n+1)a_{n+2}-na_{n+1}+a_n=0$
$(n+2)(n+1)a_{n+2}+(n+1)a_{n+1}+a_n=0$
$(n+2)(n+1)a_{n+2}+na_{n+1}+a_n=0$
$(n+2)(n+1)a_{n+2}-(n+1)a_{n+1}+a_n=0$
{{< /multiplechoice >}}

{{< fillin
  question="Suppose that $\sum_{n=0}^{\infty}a_nx^n$ converges to a function $y$ such that $y''-y'+y=0$ where $y(0)=1$ and $y'(0)=0.$ Compute the coefficients up to $a_5.$ Enter the exact values of $a_2,$ $a_3,$ $a_4,$ $a_5$ in order, separated by commas."
  answer="-\frac{1}{2},-\frac{1}{6},0,\frac{1}{120}"
  answerForm="decimal-or-fraction"
  answerDisplay="$a_2=-\tfrac{1}{2},$ $a_3=-\tfrac{1}{6},$ $a_4=0,$ $a_5=\tfrac{1}{120}$"
  hint="The initial conditions give $a_0$ and $a_1.$ Each later coefficient comes from the two before it."
>}}

*Source note:* The values the source prints for these coefficients do not satisfy the relation it derives. The values here are computed from that relation.

### Use Taylor series to evaluate nonelementary integrals

{{< fillin
  question="Suppose that a set of standardized test scores is normally distributed with mean $\mu=100$ and standard deviation $\sigma=10.$ Set up an integral that represents the probability that a test score will be between $90$ and $110$ and use the integral of the degree $10$ Maclaurin polynomial of $\tfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$ to estimate this probability. Round to six decimal places."
  answer="0.682688"
  answerForm="decimal"
  answerDisplay="$0.682688$"
  hint="Change both scores to $z$ scores for the limits of integration, and count the terms that a polynomial of degree $10$ in even powers has."
>}}

{{< fillin
  question="The Taylor remainder estimate is $R_n\le\tfrac{M}{(n+1)!}|t-a|^{n+1}.$ For $\int_0^{\pi}\tfrac{\sin t}{t}dt,$ take the Maclaurin polynomial $P_8=1-\tfrac{t^2}{3!}+\tfrac{t^4}{5!}-\tfrac{t^6}{7!}+\tfrac{t^8}{9!}.$ (You may assume that the absolute value of the ninth derivative of $\tfrac{\sin t}{t}$ is bounded by $0.1.$) Enter the remainder estimate for $R_8$ at $t=\pi,$ rounded to four decimal places."
  answer="0.0082"
  answerForm="decimal"
  answerDisplay="$0.0082$"
  hint="Take $M$ from the assumption about the ninth derivative, with $n=8$ and $a=0.$"
>}}

{{< fillin
  question="Evaluate the integral of the Taylor polynomial $P_8=1-\tfrac{t^2}{3!}+\tfrac{t^4}{5!}-\tfrac{t^6}{7!}+\tfrac{t^8}{9!}$ to approximate $\int_0^{\pi}\tfrac{\sin t}{t}dt.$ Round to four decimal places."
  answer="1.8526"
  answerForm="decimal"
  answerDisplay="$1.8526$"
  hint="Integrate the five terms one by one, and keep extra digits until the end."
>}}

{{< fillin
  question="The Fresnel integrals are defined by $C(x)=\int_0^x\cos(t^2)\,dt$ and $S(x)=\int_0^x\sin(t^2)\,dt.$ Compute the power series of $C(x).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}\frac{x^{4n+1}}{(4n+1)(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{4n+1}}{(4n+1)(2n)!}$"
  hint="Substitute $t^2$ in the Maclaurin series of the integrand’s trigonometric function, then integrate term by term."
>}}

{{< fillin
  question="The Fresnel integrals are defined by $C(x)=\int_0^x\cos(t^2)\,dt$ and $S(x)=\int_0^x\sin(t^2)\,dt.$ Compute the power series of $S(x).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}\frac{x^{4n+3}}{(4n+3)(2n+1)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{4n+3}}{(4n+3)(2n+1)!}$"
  hint="Substitute $t^2$ in the Maclaurin series of the integrand’s trigonometric function, then integrate term by term."
>}}

{{< fillin
  question="Estimate $\int_0^{1/4}\sqrt{x-x^2}\,dx$ by approximating $\sqrt{1-x}$ using the binomial approximation $1-\tfrac{x}{2}-\tfrac{x^2}{8}-\tfrac{x^3}{16}-\tfrac{5x^4}{128}-\tfrac{7x^5}{256}.$ Round to seven decimal places."
  answer="0.0767732"
  answerForm="decimal"
  answerDisplay="$0.0767732$"
  hint="Factor $\sqrt{x}$ out of the integrand, multiply it into each term of the polynomial, and integrate the powers of $x.$"
>}}

*Source note:* The source prints the denominator of the $x^4$ term in this exercise as $2{,}128;$ its own solution, and the same approximation earlier in the set, have $128.$

{{< fillin
  question="Use the approximation $T\approx2\pi\sqrt{\tfrac{L}{g}}\left(1+\tfrac{k^2}{4}\right)$ to approximate the period of a pendulum having length $10$ meters and maximum angle $\theta_{\text{max}}=\tfrac{\pi}{6}$ where $k=\sin\left(\tfrac{\theta_{\text{max}}}{2}\right).$ Take $g=9.8$ meters per second squared. Enter the period in seconds, rounded to three decimal places."
  answer="6.453"
  answerForm="decimal"
  answerDisplay="$6.453$ seconds"
  hint="Find $k^2$ first, with the angle in radians."
>}}

{{< fillin
  question="Use the small angle estimate $T\approx2\pi\sqrt{\tfrac{L}{g}}$ to approximate the period of a pendulum having length $10$ meters and maximum angle $\theta_{\text{max}}=\tfrac{\pi}{6}.$ Take $g=9.8$ meters per second squared. Enter the period in seconds, rounded to three decimal places."
  answer="6.347"
  answerForm="decimal"
  answerDisplay="$6.347$ seconds"
  hint="This estimate does not use the maximum angle."
>}}

*Source note:* The source’s exercise does not give a value for $g.$ The value used here is the one in its solution.

{{< fillin
  question="Evaluate $\int_0^{\pi/2}\sin^4\theta\,d\theta$ in the approximation $T=4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}\left(1+\tfrac{1}{2}k^2\sin^2\theta+\tfrac{3}{8}k^4\sin^4\theta+\cdots\right)d\theta.$ Enter the exact value of $\int_0^{\pi/2}\sin^4\theta\,d\theta.$"
  answer="\frac{3\pi}{16}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{3\pi}{16}$"
  hint="Write $\sin^4\theta$ as the square of $\tfrac{1-\cos(2\theta)}{2},$ and reduce the power once more."
>}}

{{< fillin
  question="Integrate the three terms shown in the approximation $T=4\sqrt{\tfrac{L}{g}}\int_0^{\pi/2}\left(1+\tfrac{1}{2}k^2\sin^2\theta+\tfrac{3}{8}k^4\sin^4\theta+\cdots\right)d\theta$ to obtain an improved estimate for $T,$ in the form $T\approx2\pi\sqrt{\tfrac{L}{g}}\left(1+\tfrac{k^2}{4}+ck^4\right).$ Enter the exact value of $c.$"
  answer="\frac{9}{64}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{9}{64}$"
  hint="Multiply the last term’s coefficient by the integral of $\sin^4\theta,$ and then account for the factor $2\pi$ taken out in front."
>}}

*Source note:* The coefficient of $k^4$ in the source’s printed estimate does not follow from the integral it gives. The answer here does.

---

<small>This section is adapted from [Calculus Volume 2, Section 6.4: Working with Taylor Series](https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The three source figures are recreated as apfigure specs, drawn in one color, with roots, fractions, and exponents in the labels set on one line and the normal curve’s formula left to its caption; the left end of the shaded interval under the normal curve is labeled as the text names it, with a note. Equation numbers are dropped, and cross-references to numbered equations, tables, figures, and examples are reworded to name the thing or point to it in place. The list of derivatives of $(1+x)^r$ and their values at $0$ is set as two displays, and the long display in the probability example is broken across lines. The case $r=-1$ is added to the statement on the endpoints of the binomial series, with a note, and in the checkpoint on $y''+x^2y=0$ “initial condition” is made plural. A missing factor in the $n\text{th}$ term of the series for $\sinh x,$ a wrong subscript in the first differential equation example, the estimate in the probability example, and the integral, the product, and the inequality sign in the argument about small $k$ in the pendulum example are corrected, each with a note. Each checkpoint is an interactive component. The answers to the checkpoints on $\tfrac{1}{(1+x)^{3/2}}$ and on the definite integral of $\cos\sqrt{x}$ are corrected, with notes; the second states how many terms to use and how to round, and the series for the indefinite integral is asked without its constant. The recurrence in the hint to the checkpoint on $y'=2y$ is corrected, and the hint to the checkpoint on $\cos\sqrt{x}$ names the example it cites. The hints to the second question of that checkpoint and to the accuracy question of the checkpoint on test scores were written for this page. The checkpoint on test scores carries the mean and standard deviation of the example before it, and its estimate and its accuracy are asked separately. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem, with a note on the form of the answer, a rounding instruction where the answer is rounded, and the [T] technology marker dropped. Series with binomial coefficients are asked as multiple choice. The hint the source prints inside the exercise on $\sqrt{2x-x^2}$ is that item’s hint; the other practice hints were written for this page. Comparisons with calculator values, plots of partial sums, and the comparison of the two pendulum periods are not asked. The exercises on $(1+4x)^{4/3},$ on $\sin^{-1}x,$ on the coefficients for $y''-y'+y=0,$ and on the improved pendulum estimate have corrected answers, and the exercise on $\int_0^{1/4}\sqrt{x-x^2}\,dx$ a corrected denominator, each with a note. The exercise on $(1{,}001)^{1/3}$ asks for the estimate from the fewest terms that meet its error bound, where the source’s solution works a fourth-degree one. The exercise on $\tfrac{\pi}{2}$ prints the polynomial of degree $8$ that the source’s solution derives. The exercises on $\tan x,$ $e^x\cos x,$ $\sec^2x,$ and $\tfrac{\tan\sqrt{x}}{\sqrt{x}}$ ask for exactly the number of nonzero terms that the source’s answer prints, where the source asks for at least three; the source’s remark that the terms need not make a quadratic polynomial says cubic where four terms are asked, and is left out of the last. The exercise on $2^{1/3}$ writes its product with a multiplication dot, where the source prints a decimal point. In the exercise on $\tfrac{\sin t}{t}$ the polynomial is named $P_8$ and written in $t,$ the remainder estimate is written with $|t-a|$ in place of $|x-a|,$ and its remainder and its integral are asked separately; the value of $g$ in the pendulum exercise is supplied from the source’s solution, with a note. The formula for the coefficients of $f''=-f$ is asked for the even ones, the odd ones being given. The exercises the source leaves without an answer are not included.</small>
