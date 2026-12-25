---
title: Properties of Power Series
description: >-
  Combining, multiplying, and term-by-term differentiating and integrating power series — adapted from OpenStax Calculus Volume 2, Section 6.2.
source_section: "6.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Combine power series by addition or subtraction.
- Create a new power series by multiplication by a power of the variable or a constant, or by substitution.
- Multiply two power series together.
- Differentiate and integrate power series term-by-term.
{{< /callout >}}

In the preceding section on power series and functions we showed how to represent certain functions using power series. In this section we discuss how power series can be combined, differentiated, or integrated to create new power series. This capability is particularly useful for a couple of reasons. First, it allows us to find power series representations for certain elementary functions, by writing those functions in terms of functions with known power series. For example, given the power series representation for $f(x)=\tfrac{1}{1-x},$ we can find a power series representation for $f'(x)=\tfrac{1}{(1-x)^2}.$ Second, being able to create power series allows us to define new functions that cannot be written in terms of elementary functions. This capability is particularly useful for solving differential equations for which there is no solution in terms of elementary functions.

## Combining Power Series

If we have two power series with the same interval of convergence, we can add or subtract the two series to create a new power series that converges at least on that interval. Similarly, we can multiply a power series by a power of $x$ or evaluate a power series at $x^m$ for a positive integer $m$ to create a new power series. Being able to do this allows us to find power series representations for certain functions by using power series representations of other functions. For example, since we know the power series representation for $f(x)=\tfrac{1}{1-x},$ we can find power series representations for related functions, such as

$$y=\tfrac{3x}{1-x^2}\ \text{ and }\ y=\tfrac{1}{(x-1)(x-3)}.$$

*Source note:* the source says that the new series has “the same interval of convergence”; it can be larger. The series $\sum_{n=0}^{\infty}x^n$ and $\sum_{n=0}^{\infty}(2^{-n}-1)x^n$ both converge on $(-1,1)$ only, and their sum, $\sum_{n=0}^{\infty}\left(\tfrac{x}{2}\right)^n,$ converges on $(-2,2).$

In the theorem below we state results regarding addition or subtraction of power series, composition of a power series, and multiplication of a power series by a power of the variable. For simplicity, we state the theorem for power series centered at $x=0.$ Similar results hold for power series centered at $x=a.$

{{< callout type="info" >}}
**Combining Power Series**

Suppose that the two power series $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n$ converge to the functions $f$ and $g,$ respectively, on a common interval $I.$

i. The power series $\sum_{n=0}^{\infty}(c_nx^n\pm d_nx^n)$ converges to $f\pm g$ on $I.$

ii. For any integer $m\ge0$ and any real number $b,$ the power series $\sum_{n=0}^{\infty}bx^mc_nx^n$ converges to $bx^mf(x)$ on $I.$

iii. For any integer $m\ge0$ and any real number $b,$ the series $\sum_{n=0}^{\infty}c_n(bx^m)^n$ converges to $f(bx^m)$ for all $x$ such that $bx^m$ is in $I.$
{{< /callout >}}

**Proof**

We prove i. in the case of the series $\sum_{n=0}^{\infty}(c_nx^n+d_nx^n).$ Suppose that $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n$ converge to the functions $f$ and $g,$ respectively, on the interval $I.$ Let $x$ be a point in $I$ and let $S_N(x)$ and $T_N(x)$ denote the $N\text{th}$ partial sums of the series $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n,$ respectively. Then the sequence $\{S_N(x)\}$ converges to $f(x)$ and the sequence $\{T_N(x)\}$ converges to $g(x).$ Furthermore, the $N\text{th}$ partial sum of $\sum_{n=0}^{\infty}(c_nx^n+d_nx^n)$ is

$$
\begin{aligned}\sum_{n=0}^N(c_nx^n+d_nx^n)&=\sum_{n=0}^Nc_nx^n+\sum_{n=0}^Nd_nx^n\\[4pt]&=S_N(x)+T_N(x).\end{aligned}
$$

Because

$$
\begin{aligned}\lim_{N\to\infty}(S_N(x)+T_N(x))&=\lim_{N\to\infty}S_N(x)+\lim_{N\to\infty}T_N(x)\\[4pt]&=f(x)+g(x),\end{aligned}
$$

we conclude that the series $\sum_{n=0}^{\infty}(c_nx^n+d_nx^n)$ converges to $f(x)+g(x)$ on $I.$

□

We examine products of power series in a later theorem. First, we show several applications of the theorem on combining power series and how to find the interval of convergence of a power series given the interval of convergence of a related power series.

### Example: Combining Power Series

Suppose that $\sum_{n=0}^{\infty}a_nx^n$ is a power series whose interval of convergence is $(-1,1),$ and suppose that $\sum_{n=0}^{\infty}b_nx^n$ is a power series whose interval of convergence is $(-2,2).$

a. Find the interval of convergence of the series $\sum_{n=0}^{\infty}(a_nx^n+b_nx^n).$

b. Find the interval of convergence of the series $\sum_{n=0}^{\infty}a_n3^nx^n.$

**Solution**

a. Since the interval $(-1,1)$ is a common interval of convergence of the series $\sum_{n=0}^{\infty}a_nx^n$ and $\sum_{n=0}^{\infty}b_nx^n,$ the interval of convergence of the series $\sum_{n=0}^{\infty}(a_nx^n+b_nx^n)$ is $(-1,1).$

b. Since $\sum_{n=0}^{\infty}a_nx^n$ is a power series centered at zero with radius of convergence $1,$ it converges for all $x$ in the interval $(-1,1).$ By the theorem on combining power series, the series

$$\sum_{n=0}^{\infty}a_n3^nx^n=\sum_{n=0}^{\infty}a_n(3x)^n$$

converges if $3x$ is in the interval $(-1,1).$ Therefore, the series converges for all $x$ in the interval $\left(-\tfrac{1}{3},\tfrac{1}{3}\right).$

{{< fillin
  question="Suppose that $\sum_{n=0}^{\infty}a_nx^n$ has an interval of convergence of $(-1,1).$ Find the interval of convergence of $\sum_{n=0}^{\infty}a_n\left(\tfrac{x}{2}\right)^n.$ Enter the interval of convergence in interval notation."
  answer="(-2,2)"
  answerForm="decimal"
  answerDisplay="$(-2,2)$"
  hint="Find the values of $x$ such that $\tfrac{x}{2}$ is in the interval $(-1,1).$"
>}}

In the next example, we show how to use the theorem on combining power series and the power series for a function $f$ to construct power series for functions related to $f.$ Specifically, we consider functions related to the function $f(x)=\tfrac{1}{1-x}$ and we use the fact that

$$\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n=1+x+x^2+x^3+\cdots$$

for $|x|<1.$

### Example: Constructing Power Series from Known Power Series

Use the power series representation for $f(x)=\tfrac{1}{1-x}$ combined with the theorem on combining power series to construct a power series for each of the following functions. Find the interval of convergence of the power series.

a. $f(x)=\tfrac{3x}{1+x^2}$

b. $f(x)=\tfrac{1}{(x-1)(x-3)}$

**Solution**

a. First write $f(x)$ as

$$f(x)=3x\left(\tfrac{1}{1-(-x^2)}\right).$$

Using the power series representation for $f(x)=\tfrac{1}{1-x}$ and parts ii. and iii. of the theorem on combining power series, we find that a power series representation for $f$ is given by

$$\sum_{n=0}^{\infty}3x(-x^2)^n=\sum_{n=0}^{\infty}3(-1)^nx^{2n+1}.$$

Since the interval of convergence of the series for $\tfrac{1}{1-x}$ is $(-1,1),$ the interval of convergence for this new series is the set of real numbers $x$ such that $|x^2|<1.$ Therefore, the interval of convergence is $(-1,1).$

b. To find the power series representation, use partial fractions to write $f(x)=\tfrac{1}{(x-1)(x-3)}$ as the sum of two fractions. We have

$$
\begin{aligned}\tfrac{1}{(x-1)(x-3)}&=\cfrac{-1/2}{x-1}+\cfrac{1/2}{x-3}\\[4pt]&=\cfrac{1/2}{1-x}-\cfrac{1/2}{3-x}\\[4pt]&=\cfrac{1/2}{1-x}-\cfrac{1/6}{1-\tfrac{x}{3}}.\end{aligned}
$$

First, using part ii. of the theorem on combining power series, we obtain

$$\cfrac{1/2}{1-x}=\sum_{n=0}^{\infty}\tfrac{1}{2}x^n\ \text{ for }\ |x|<1.$$

Then, using parts ii. and iii. of the theorem on combining power series, we have

$$\cfrac{1/6}{1-x/3}=\sum_{n=0}^{\infty}\tfrac{1}{6}\left(\tfrac{x}{3}\right)^n\ \text{ for }\ |x|<3.$$

Since we are combining these two power series, the interval of convergence of the difference must be the smaller of these two intervals. Using this fact and part i. of the theorem on combining power series, we have

$$\tfrac{1}{(x-1)(x-3)}=\sum_{n=0}^{\infty}\left(\tfrac{1}{2}-\tfrac{1}{6\cdot3^n}\right)x^n$$

where the interval of convergence is $(-1,1).$

{{< fillin
  question="Use the series for $f(x)=\tfrac{1}{1-x}$ on $|x|<1$ to construct a series for $\tfrac{1}{(1-x)(x-2)}.$ Combine the terms into one series. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\left(-1+\frac{1}{2^{n+1}}\right)x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\left(-1+\tfrac{1}{2^{n+1}}\right)x^n$"
  hint="Use partial fractions to rewrite $\tfrac{1}{(1-x)(x-2)}$ as the difference of two fractions."
>}}

{{< fillin
  question="Use the series for $f(x)=\tfrac{1}{1-x}$ on $|x|<1$ to construct a series for $\tfrac{1}{(1-x)(x-2)}.$ Determine the interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-1,1)"
  answerForm="decimal"
  answerDisplay="$(-1,1)$"
  hint="Each of the two series you combine has its own interval of convergence. Find where both converge."
>}}

In the preceding example, we showed how to find power series for certain functions. In the next example we show how to do the opposite: given a power series, determine which function it represents.

### Example: Finding the Function Represented by a Given Power Series

Consider the power series $\sum_{n=0}^{\infty}2^nx^n.$ Find the function $f$ represented by this series. Determine the interval of convergence of the series.

**Solution**

Writing the given series as

$$\sum_{n=0}^{\infty}2^nx^n=\sum_{n=0}^{\infty}(2x)^n,$$

we can recognize this series as the power series for

$$f(x)=\tfrac{1}{1-2x}.$$

Since this is a geometric series, the series converges if and only if $|2x|<1.$ Therefore, the interval of convergence is $\left(-\tfrac{1}{2},\tfrac{1}{2}\right).$

{{< fillin
  question="Find the function represented by the power series $\sum_{n=0}^{\infty}\tfrac{1}{3^n}x^n.$ Enter the function as an expression in $x.$"
  answer="\frac{3}{3-x}"
  answerDisplay="$\tfrac{3}{3-x}$"
  hint="Write $\tfrac{1}{3^n}x^n=\left(\tfrac{x}{3}\right)^n.$"
>}}

{{< fillin
  question="Determine the interval of convergence of the power series $\sum_{n=0}^{\infty}\tfrac{1}{3^n}x^n.$ Enter the interval of convergence in interval notation."
  answer="(-3,3)"
  answerForm="decimal"
  answerDisplay="$(-3,3)$"
  hint="The series is geometric. Find where the absolute value of its ratio is less than $1.$"
>}}

Recall the questions posed in the chapter opener about which is the better way of receiving payouts from lottery winnings. We now revisit those questions and show how to use series to compare values of payments over time with a lump sum payment today. We will compute how much future payments are worth in terms of today’s dollars, assuming we have the ability to invest winnings and earn interest. The value of future payments in terms of today’s dollars is known as the *present value* of those payments.

### Example: Chapter Opener: Present Value of Future Winnings

Suppose you win the lottery and are given the following three options: (1) Receive 20 million dollars today; (2) receive 1.5 million dollars per year over the next 20 years; or (3) receive 1 million dollars per year indefinitely (being passed on to your heirs). Which is the best deal, assuming that the annual interest rate is 5%? We answer this by working through the following sequence of questions.

a. How much is the 1.5 million dollars received annually over the course of 20 years worth in terms of today’s dollars, assuming an annual interest rate of 5%?

b. Use the answer to part a. to find a general formula for the present value of payments of $C$ dollars received each year over the next $n$ years, assuming an average annual interest rate $r.$

c. Find a formula for the present value if annual payments of $C$ dollars continue indefinitely, assuming an average annual interest rate $r.$

d. Use the answer to part c. to determine the present value of 1 million dollars paid annually indefinitely.

e. Use your answers to parts a. and d. to determine which of the three options is best.

**Solution**

a. Consider the payment of 1.5 million dollars made at the end of the first year. If you were able to receive that payment today instead of one year from now, you could invest that money and earn 5% interest. Therefore, the present value of that money $P_1$ satisfies $P_1(1+0.05)=1.5\text{ million dollars}.$ We conclude that

$$P_1=\tfrac{1.5}{1.05}=\$1.429\text{ million dollars}.$$

Similarly, consider the payment of 1.5 million dollars made at the end of the second year. If you were able to receive that payment today, you could invest that money for two years, earning 5% interest, compounded annually. Therefore, the present value of that money $P_2$ satisfies $P_2(1+0.05)^2=1.5\text{ million dollars}.$ We conclude that

$$P_2=\tfrac{1.5}{(1.05)^2}=\$1.361\text{ million dollars}.$$

The value of the future payments today is the sum of the present values $P_1,P_2,\ldots,P_{20}$ of each of those annual payments. The present value $P_k$ satisfies

$$P_k=\tfrac{1.5}{(1.05)^k}.$$

Therefore,

$$
\begin{aligned}P&=\tfrac{1.5}{1.05}+\tfrac{1.5}{(1.05)^2}+\cdots+\tfrac{1.5}{(1.05)^{20}}\\[4pt]&=\$18.693\text{ million dollars}.\end{aligned}
$$

b. Using the result from part a. we see that the present value $P$ of $C$ dollars paid annually over the course of $n$ years, assuming an annual interest rate $r,$ is given by

$$P=\tfrac{C}{1+r}+\tfrac{C}{(1+r)^2}+\cdots+\tfrac{C}{(1+r)^n}\text{ dollars}.$$

c. Using the result from part b. we see that the present value of an annuity that continues indefinitely is given by the infinite series

$$P=\sum_{n=0}^{\infty}\tfrac{C}{(1+r)^{n+1}}.$$

We can view the present value as a power series in $\tfrac{1}{1+r},$ which converges as long as $\left|\tfrac{1}{1+r}\right|<1.$ Since $r>0,$ this series converges. Rewriting the series as

$$P=\tfrac{C}{(1+r)}\sum_{n=0}^{\infty}\left(\tfrac{1}{1+r}\right)^n,$$

we recognize this series as the power series for

$$f(r)=\cfrac{1}{1-\left(\cfrac{1}{1+r}\right)}=\cfrac{1}{\left(\cfrac{r}{1+r}\right)}=\tfrac{1+r}{r}.$$

We conclude that the present value of this annuity is

$$P=\tfrac{C}{1+r}\cdot\tfrac{1+r}{r}=\tfrac{C}{r}.$$

*Source note:* in part c., the source says “a power series in $r$”; the series has powers of $\tfrac{1}{1+r},$ not of $r.$

d. From the result to part c. we conclude that the present value $P$ of $C=1\text{ million dollars}$ paid out every year indefinitely, assuming an annual interest rate $r=0.05,$ is given by

$$P=\tfrac{1}{0.05}=20\text{ million dollars}.$$

e. From part a. we see that receiving \$1.5 million per year over the course of 20 years is worth \$18.693 million in today’s dollars. From part d. we see that receiving \$1 million per year indefinitely is worth \$20 million in today’s dollars. Therefore, receiving a lump-sum payment of \$20 million today and receiving \$1 million per year indefinitely have the same present value, and both are worth more than option (2).

*Source note:* in part e., the source leaves out “per year” after the \$1.5 million and in the last sentence, which makes the payments read as single totals.

## Multiplication of Power Series

We can also create new power series by multiplying power series. Being able to multiply two power series provides another way of finding power series representations for functions.

The way we multiply them is similar to how we multiply polynomials. For example, suppose we want to multiply

$$\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots$$

and

$$\sum_{n=0}^{\infty}d_nx^n=d_0+d_1x+d_2x^2+\cdots.$$

It appears that the product should satisfy

$$
\begin{aligned}\left(\sum_{n=0}^{\infty}c_nx^n\right)\left(\sum_{n=0}^{\infty}d_nx^n\right)&=(c_0+c_1x+c_2x^2+\cdots)\cdot(d_0+d_1x+d_2x^2+\cdots)\\[4pt]&=c_0d_0+(c_1d_0+c_0d_1)x+(c_2d_0+c_1d_1+c_0d_2)x^2+\cdots.\end{aligned}
$$

In the theorem below, we state the main result regarding multiplying power series, showing that if $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n$ converge on a common open interval $I=(-R,R),$ then we can multiply the series in this way, and the resulting series also converges on the interval $I.$

{{< callout type="info" >}}
**Multiplying Power Series**

Suppose that the power series $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n$ converge to $f$ and $g,$ respectively, on a common open interval $I=(-R,R).$ Let

$$
\begin{aligned}e_n&=c_0d_n+c_1d_{n-1}+c_2d_{n-2}+\cdots+c_{n-1}d_1+c_nd_0\\[4pt]&=\sum_{k=0}^nc_kd_{n-k}.\end{aligned}
$$

Then

$$\left(\sum_{n=0}^{\infty}c_nx^n\right)\left(\sum_{n=0}^{\infty}d_nx^n\right)=\sum_{n=0}^{\infty}e_nx^n$$

and

$$\sum_{n=0}^{\infty}e_nx^n\text{ converges to }f(x)\cdot g(x)\text{ on }I.$$

The series $\sum_{n=0}^{\infty}e_nx^n$ is known as the Cauchy product of the series $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n.$
{{< /callout >}}

*Source note:* the source states this theorem for any common interval $I.$ At an endpoint the product can diverge although both series converge there: with $c_n=d_n=\tfrac{(-1)^n}{\sqrt{n+1}},$ both series converge at $x=1,$ but $|e_n|\ge\tfrac{2(n+1)}{n+2},$ so the terms of the product do not approach zero. The interval is open here, as in the key concepts.

We omit the proof of this theorem, as it is beyond the level of this text and is typically covered in a more advanced course. We now provide an example of this theorem by finding the power series representation for

$$f(x)=\tfrac{1}{(1-x)(1-x^2)}$$

using the power series representations for

$$y=\tfrac{1}{1-x}\ \text{ and }\ y=\tfrac{1}{1-x^2}.$$

### Example: Multiplying Power Series

Multiply the power series representation

$$
\begin{aligned}\tfrac{1}{1-x}&=\sum_{n=0}^{\infty}x^n\\[4pt]&=1+x+x^2+x^3+\cdots\end{aligned}
$$

for $|x|<1$ with the power series representation

$$
\begin{aligned}\tfrac{1}{1-x^2}&=\sum_{n=0}^{\infty}(x^2)^n\\[4pt]&=1+x^2+x^4+x^6+\cdots\end{aligned}
$$

for $|x|<1$ to construct a power series for $f(x)=\tfrac{1}{(1-x)(1-x^2)}$ on the interval $(-1,1).$

**Solution**

We need to multiply

$$(1+x+x^2+x^3+\cdots)(1+x^2+x^4+x^6+\cdots).$$

Writing out the first several terms, we see that the product is given by

$$
\begin{aligned}&(1+x^2+x^4+x^6+\cdots)+(x+x^3+x^5+x^7+\cdots)\\[4pt]&\quad+(x^2+x^4+x^6+x^8+\cdots)+(x^3+x^5+x^7+x^9+\cdots)\\[4pt]&=1+x+(1+1)x^2+(1+1)x^3+(1+1+1)x^4+(1+1+1)x^5+\cdots\\[4pt]&=1+x+2x^2+2x^3+3x^4+3x^5+\cdots.\end{aligned}
$$

Since the series for $y=\tfrac{1}{1-x}$ and $y=\tfrac{1}{1-x^2}$ both converge on the interval $(-1,1),$ the series for the product also converges on the interval $(-1,1).$

{{< fillin
  question="Multiply the series $\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n$ by itself to construct a series for $\tfrac{1}{(1-x)(1-x)}.$ Enter the first four terms as a sum, without an ellipsis."
  answer="1+2x+3x^{2}+4x^{3}"
  answerDisplay="$1+2x+3x^2+4x^3$"
  hint="Multiply the first few terms of $(1+x+x^2+x^3+\cdots)(1+x+x^2+x^3+\cdots).$"
>}}

## Differentiating and Integrating Power Series

Consider a power series $\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots$ that converges on some interval $I,$ and let $f$ be the function defined by this series. Here we address two questions about $f.$

- Is $f$ differentiable, and if so, how do we determine the derivative $f'?$
- How do we evaluate the indefinite integral $\int f(x)\,dx?$

We know that, for a polynomial with a finite number of terms, we can evaluate the derivative by differentiating each term separately. Similarly, we can evaluate the indefinite integral by integrating each term separately. Here we show that we can do the same thing for convergent power series. That is, if

$$f(x)=\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots$$

converges on some interval $I,$ then

$$f'(x)=c_1+2c_2x+3c_3x^2+\cdots$$

and

$$\int f(x)\,dx=C+c_0x+c_1\tfrac{x^2}{2}+c_2\tfrac{x^3}{3}+\cdots$$

converges on $I.$ As noted below, behavior at the endpoints of the interval must be investigated individually.

Evaluating the derivative and indefinite integral in this way is called **term-by-term differentiation of a power series** and **term-by-term integration of a power series**, respectively. The ability to differentiate and integrate power series term-by-term also allows us to use known power series representations to find power series representations for other functions. For example, given the power series for $f(x)=\tfrac{1}{1-x},$ we can differentiate term-by-term to find the power series for $f'(x)=\tfrac{1}{(1-x)^2}.$ Similarly, using the power series for $g(x)=\tfrac{1}{1+x},$ we can integrate term-by-term to find the power series for $G(x)=\ln(1+x),$ an antiderivative of $g.$ We show how to do this in the next two examples. First, we state the theorem below, which provides the main result regarding differentiation and integration of power series.

{{< callout type="info" >}}
**Term-by-Term Differentiation and Integration for Power Series**

Suppose that the power series $\sum_{n=0}^{\infty}c_n(x-a)^n$ converges on the interval $(a-R,a+R)$ for some $R>0.$ Let $f$ be the function defined by the series

$$
\begin{aligned}f(x)&=\sum_{n=0}^{\infty}c_n(x-a)^n\\[4pt]&=c_0+c_1(x-a)+c_2(x-a)^2+c_3(x-a)^3+\cdots\end{aligned}
$$

for $|x-a|<R.$ Then $f$ is differentiable on the interval $(a-R,a+R)$ and we can find $f'$ by differentiating the series term-by-term:

$$
\begin{aligned}f'(x)&=\sum_{n=1}^{\infty}nc_n(x-a)^{n-1}\\[4pt]&=c_1+2c_2(x-a)+3c_3(x-a)^2+\cdots\end{aligned}
$$

for $|x-a|<R.$ Also, to find $\int f(x)\,dx,$ we can integrate the series term-by-term. The resulting series converges on $(a-R,a+R),$ and we have

$$
\begin{aligned}\int f(x)\,dx&=C+\sum_{n=0}^{\infty}c_n\tfrac{(x-a)^{n+1}}{n+1}\\[4pt]&=C+c_0(x-a)+c_1\tfrac{(x-a)^2}{2}+c_2\tfrac{(x-a)^3}{3}+\cdots\end{aligned}
$$

for $|x-a|<R.$
{{< /callout >}}

The proof of this result is beyond the scope of the text and is omitted. Note that although the theorem on term-by-term differentiation and integration guarantees the same radius of convergence when a power series is differentiated or integrated term-by-term, it says nothing about what happens at the endpoints. It is possible that the differentiated and integrated power series have different behavior at the endpoints than does the original series. We see this behavior in the next examples.

### Example: Differentiating Power Series

a. Use the power series representation

$$
\begin{aligned}f(x)&=\tfrac{1}{1-x}\\[4pt]&=\sum_{n=0}^{\infty}x^n\\[4pt]&=1+x+x^2+x^3+\cdots\end{aligned}
$$

for $|x|<1$ to find a power series representation for

$$g(x)=\tfrac{1}{(1-x)^2}$$

on the interval $(-1,1).$ Determine whether the resulting series converges at the endpoints.

b. Use the result of part a. to evaluate the sum of the series $\sum_{n=0}^{\infty}\tfrac{n+1}{4^n}.$

**Solution**

a. Since $g(x)=\tfrac{1}{(1-x)^2}$ is the derivative of $f(x)=\tfrac{1}{1-x},$ we can find a power series representation for $g$ by differentiating the power series for $f$ term-by-term. The result is

$$
\begin{aligned}g(x)&=\tfrac{1}{(1-x)^2}\\[4pt]&=\tfrac{d}{dx}\left(\tfrac{1}{1-x}\right)\\[4pt]&=\sum_{n=0}^{\infty}\tfrac{d}{dx}(x^n)\\[4pt]&=\tfrac{d}{dx}(1+x+x^2+x^3+\cdots)\\[4pt]&=0+1+2x+3x^2+4x^3+\cdots\\[4pt]&=\sum_{n=0}^{\infty}(n+1)x^n\end{aligned}
$$

for $|x|<1.$ The theorem on term-by-term differentiation and integration does not guarantee anything about the behavior of this series at the endpoints. Testing the endpoints by using the divergence test, we find that the series diverges at both endpoints $x=\pm1.$ Note that this is the same result found by multiplying the series for $\tfrac{1}{1-x}$ by itself, in the exercise that ends the discussion of products above.

*Source note:* for the same result, the source points to the example on multiplying power series, whose product is the series for a different function, $\tfrac{1}{(1-x)(1-x^2)}.$

b. From part a. we know that

$$\sum_{n=0}^{\infty}(n+1)x^n=\tfrac{1}{(1-x)^2}.$$

Therefore,

$$
\begin{aligned}\sum_{n=0}^{\infty}\tfrac{n+1}{4^n}&=\sum_{n=0}^{\infty}(n+1)\left(\tfrac{1}{4}\right)^n\\[4pt]&=\cfrac{1}{\left(1-\tfrac{1}{4}\right)^2}\\[4pt]&=\cfrac{1}{\left(\tfrac{3}{4}\right)^2}\\[4pt]&=\tfrac{16}{9}.\end{aligned}
$$

{{< fillin
  question="Differentiate the series $\tfrac{1}{(1-x)^2}=\sum_{n=0}^{\infty}(n+1)x^n$ term-by-term to find a power series representation for $\tfrac{2}{(1-x)^3}$ on the interval $(-1,1).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(n+2)(n+1)x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(n+2)(n+1)x^n$"
  hint="Write out the first several terms and apply the power rule."
>}}

### Example: Integrating Power Series

For each of the following functions $f,$ find a power series representation for $f$ by integrating the power series for $f'$ and find its interval of convergence.

a. $f(x)=\ln(1+x)$

b. $f(x)=\tan^{-1}x$

**Solution**

a. For $f(x)=\ln(1+x),$ the derivative is $f'(x)=\tfrac{1}{1+x}.$ We know that

$$
\begin{aligned}\tfrac{1}{1+x}&=\tfrac{1}{1-(-x)}\\[4pt]&=\sum_{n=0}^{\infty}(-x)^n\\[4pt]&=1-x+x^2-x^3+\cdots\end{aligned}
$$

for $|x|<1.$ To find a power series for $f(x)=\ln(1+x),$ we integrate the series term-by-term.

$$
\begin{aligned}\int f'(x)\,dx&=\int(1-x+x^2-x^3+\cdots)\,dx\\[4pt]&=C+x-\tfrac{x^2}{2}+\tfrac{x^3}{3}-\tfrac{x^4}{4}+\cdots\end{aligned}
$$

Since $f(x)=\ln(1+x)$ is an antiderivative of $\tfrac{1}{1+x},$ it remains to solve for the constant $C.$ Since $\ln(1+0)=0,$ we have $C=0.$ Therefore, a power series representation for $f(x)=\ln(1+x)$ is

$$
\begin{aligned}\ln(1+x)&=x-\tfrac{x^2}{2}+\tfrac{x^3}{3}-\tfrac{x^4}{4}+\cdots\\[4pt]&=\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{x^n}{n}\end{aligned}
$$

for $|x|<1.$ The theorem on term-by-term differentiation and integration does not guarantee anything about the behavior of this power series at the endpoints. However, checking the endpoints, we find that at $x=1$ the series is the alternating harmonic series, which converges. Also, at $x=-1,$ the series is the harmonic series, which diverges. It is important to note that, even though this series converges at $x=1,$ the theorem does not guarantee that the series actually converges to $\ln(2).$ In fact, the series does converge to $\ln(2),$ but showing this fact requires more advanced techniques. (Abel’s theorem, covered in more advanced texts, deals with this more technical point.) The interval of convergence is $(-1,1].$

b. The derivative of $f(x)=\tan^{-1}x$ is $f'(x)=\tfrac{1}{1+x^2}.$ We know that

$$
\begin{aligned}\tfrac{1}{1+x^2}&=\tfrac{1}{1-(-x^2)}\\[4pt]&=\sum_{n=0}^{\infty}(-x^2)^n\\[4pt]&=1-x^2+x^4-x^6+\cdots\end{aligned}
$$

for $|x|<1.$ To find a power series for $f(x)=\tan^{-1}x,$ we integrate this series term-by-term.

$$
\begin{aligned}\int f'(x)\,dx&=\int(1-x^2+x^4-x^6+\cdots)\,dx\\[4pt]&=C+x-\tfrac{x^3}{3}+\tfrac{x^5}{5}-\tfrac{x^7}{7}+\cdots\end{aligned}
$$

Since $\tan^{-1}(0)=0,$ we have $C=0.$ Therefore, a power series representation for $f(x)=\tan^{-1}x$ is

$$
\begin{aligned}\tan^{-1}x&=x-\tfrac{x^3}{3}+\tfrac{x^5}{5}-\tfrac{x^7}{7}+\cdots\\[4pt]&=\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n+1}}{2n+1}\end{aligned}
$$

for $|x|<1.$ Again, the theorem does not guarantee anything about the convergence of this series at the endpoints. However, checking the endpoints and using the alternating series test, we find that the series converges at $x=1$ and $x=-1.$ As discussed in part a., using Abel’s theorem, it can be shown that the series actually converges to $\tan^{-1}(1)$ and $\tan^{-1}(-1)$ at $x=1$ and $x=-1,$ respectively. Thus, the interval of convergence is $[-1,1].$

{{< fillin
  question="Integrate the power series $\ln(1+x)=\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{x^n}{n}$ term-by-term to evaluate $\int\ln(1+x)\,dx.$ Take the constant of integration to be $0.$ Enter the series in sigma notation."
  answer="\sum_{n=2}^{\infty}\frac{(-1)^{n}x^{n}}{n(n-1)}"
  answerForm="summation"
  answerDisplay="$\sum_{n=2}^{\infty}\tfrac{(-1)^nx^n}{n(n-1)}$"
  hint="Use the fact that $\tfrac{x^{n+1}}{(n+1)n}$ is an antiderivative of $\tfrac{x^n}{n}.$"
>}}

*Source note:* the source asks for the indefinite integral and prints an answer with no constant of integration; the instruction to take the constant to be $0$ is added here.

Up to this point, we have shown several techniques for finding power series representations for functions. However, how do we know that these power series are unique? That is, given a function $f$ and a power series for $f$ at $a,$ is it possible that there is a different power series for $f$ at $a$ that we could have found if we had used a different technique? The answer to this question is no. This fact should not seem surprising if we think of power series as polynomials with an infinite number of terms. Intuitively, if

$$c_0+c_1x+c_2x^2+\cdots=d_0+d_1x+d_2x^2+\cdots$$

for all values $x$ in some open interval $I$ about zero, then the coefficients $c_n$ should equal $d_n$ for $n\ge0.$ We now state this result formally in the theorem below.

{{< callout type="info" >}}
**Uniqueness of Power Series**

Let $\sum_{n=0}^{\infty}c_n(x-a)^n$ and $\sum_{n=0}^{\infty}d_n(x-a)^n$ be two convergent power series such that

$$\sum_{n=0}^{\infty}c_n(x-a)^n=\sum_{n=0}^{\infty}d_n(x-a)^n$$

for all $x$ in an open interval containing $a.$ Then $c_n=d_n$ for all $n\ge0.$
{{< /callout >}}

**Proof**

Let

$$
\begin{aligned}f(x)&=c_0+c_1(x-a)+c_2(x-a)^2+c_3(x-a)^3+\cdots\\[4pt]&=d_0+d_1(x-a)+d_2(x-a)^2+d_3(x-a)^3+\cdots.\end{aligned}
$$

Then $f(a)=c_0=d_0.$ By the theorem on term-by-term differentiation and integration, we can differentiate both series term-by-term. Therefore,

$$
\begin{aligned}f'(x)&=c_1+2c_2(x-a)+3c_3(x-a)^2+\cdots\\[4pt]&=d_1+2d_2(x-a)+3d_3(x-a)^2+\cdots,\end{aligned}
$$

and thus, $f'(a)=c_1=d_1.$ Similarly,

$$
\begin{aligned}f''(x)&=2c_2+3\cdot2c_3(x-a)+\cdots\\[4pt]&=2d_2+3\cdot2d_3(x-a)+\cdots\end{aligned}
$$

implies that $f''(a)=2c_2=2d_2,$ and therefore, $c_2=d_2.$ More generally, for any integer $n\ge0,$ $f^{(n)}(a)=n!\,c_n=n!\,d_n,$ and consequently, $c_n=d_n$ for all $n\ge0.$

□

In this section we have shown how to find power series representations for certain functions using various algebraic operations, differentiation, or integration. At this point, however, we are still limited as to the functions for which we can find power series representations. Next, we show how to find power series representations for many more functions by introducing Taylor series.

## Key concepts

- Given two power series $\sum_{n=0}^{\infty}c_nx^n$ and $\sum_{n=0}^{\infty}d_nx^n$ that converge to functions $f$ and $g$ on a common interval $I,$ the sum and difference of the two series converge to $f\pm g,$ respectively, on $I.$ In addition, for any real number $b$ and integer $m\ge0,$ the series $\sum_{n=0}^{\infty}bx^mc_nx^n$ converges to $bx^mf(x)$ and the series $\sum_{n=0}^{\infty}c_n(bx^m)^n$ converges to $f(bx^m)$ whenever $bx^m$ is in the interval $I.$
- Given two power series that converge on an interval $(-R,R),$ the Cauchy product of the two power series converges on the interval $(-R,R).$
- Given a power series that converges to a function $f$ on an interval $(-R,R),$ the series can be differentiated term-by-term and the resulting series converges to $f'$ on $(-R,R).$ The series can also be integrated term-by-term and the resulting series converges to $\int f(x)\,dx$ on $(-R,R).$

## Key terms

- **term-by-term differentiation of a power series** — a technique for evaluating the derivative of a power series $\sum_{n=0}^{\infty}c_n(x-a)^n$ by evaluating the derivative of each term separately to create the new power series $\sum_{n=1}^{\infty}nc_n(x-a)^{n-1}$
- **term-by-term integration of a power series** — a technique for integrating a power series $\sum_{n=0}^{\infty}c_n(x-a)^n$ by integrating each term separately to create the new power series $C+\sum_{n=0}^{\infty}c_n\tfrac{(x-a)^{n+1}}{n+1}$

## Practice

### Combine power series by addition or subtraction

{{< fillin
  question="If $f(x)=\sum_{n=0}^{\infty}\tfrac{x^n}{n!}$ and $g(x)=\sum_{n=0}^{\infty}(-1)^n\tfrac{x^n}{n!},$ find the power series of $\tfrac{1}{2}(f(x)+g(x)).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{2n}}{(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{2n}}{(2n)!}$"
  hint="Write out the first several terms of each series, combine like powers, and see which powers of $x$ remain."
>}}

{{< fillin
  question="If $f(x)=\sum_{n=0}^{\infty}\tfrac{x^n}{n!}$ and $g(x)=\sum_{n=0}^{\infty}(-1)^n\tfrac{x^n}{n!},$ find the power series of $\tfrac{1}{2}(f(x)-g(x)).$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{2n+1}}{(2n+1)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{2n+1}}{(2n+1)!}$"
  hint="Write out the first several terms of each series, combine like powers, and see which powers of $x$ remain."
>}}

{{< fillin
  question="Use partial fractions to find the power series of $\tfrac{4}{(x-3)(x+1)}.$ Combine the terms into one series. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\left((-1)^{n+1}-\frac{1}{3^{n+1}}\right)x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\left((-1)^{n+1}-\tfrac{1}{3^{n+1}}\right)x^n$"
  hint="Rewrite each partial fraction as a constant times $\tfrac{1}{1-u}$ for some $u,$ and expand both."
>}}

{{< fillin
  question="Use partial fractions to find the power series of $\tfrac{5}{(x^2+4)(x^2-1)}.$ Combine the terms into one series. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\left(-1+\frac{(-1)^{n+1}}{2^{2n+2}}\right)x^{2n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\left(-1+\tfrac{(-1)^{n+1}}{2^{2n+2}}\right)x^{2n}$"
  hint="Treat $x^2$ as the variable when you find the partial fractions. Check your series by multiplying out the first two terms."
>}}

*Source note:* the source’s answer to this exercise has the wrong power of $2$ in the last step of its working; the power here is the one its preceding step gives.

{{< fillin
  question="Subtract the infinite series of $\ln(1-x)$ from $\ln(1+x)$ to get a power series for $\ln\left(\tfrac{1+x}{1-x}\right).$ Enter the series in sigma notation."
  answer="2\sum_{n=1}^{\infty}\frac{x^{2n-1}}{2n-1}"
  answerForm="summation"
  answerDisplay="$2\sum_{n=1}^{\infty}\tfrac{x^{2n-1}}{2n-1}$"
  hint="Replace $x$ by $-x$ in the series for $\ln(1+x)$ to get the series for $\ln(1-x).$ Then compare the two series power by power."
>}}

### Create a new power series by multiplication by a power of the variable or a constant, or by substitution

{{< fillin
  question="Express the series $\sum_{n=1}^{\infty}\tfrac{1}{x^n}$ as a rational function."
  answer="\frac{1}{x-1}"
  answerDisplay="$\tfrac{1}{x-1}$"
  hint="Factor out the first term, and recognize a geometric series in $\tfrac{1}{x}.$"
>}}

{{< fillin
  question="Express the series $\sum_{n=1}^{\infty}\tfrac{1}{(x-3)^{2n-1}}$ as a rational function."
  answer="\frac{x-3}{(x-3)^{2}-1}"
  answerDisplay="$\tfrac{x-3}{(x-3)^2-1}$"
  hint="Write out the first three terms to find the first term and the ratio of a geometric series."
>}}

{{< fillin
  question="Express the sum of the power series $x+x^2-x^3+x^4+x^5-x^6+\cdots$ in terms of geometric series, and then express the sum as a rational function. Enter the rational function."
  answer="\frac{x+x^{2}-x^{3}}{1-x^{3}}"
  answerDisplay="$\tfrac{x+x^2-x^3}{1-x^3}$"
  hint="Group powers $x^{3k},$ $x^{3k-1},$ and $x^{3k-2}.$"
>}}

{{< fillin
  question="Express the sum of the power series $x-x^2-x^3+x^4-x^5-x^6+x^7-\cdots$ in terms of geometric series, and then express the sum as a rational function. Enter the rational function."
  answer="\frac{x-x^{2}-x^{3}}{1-x^{3}}"
  answerDisplay="$\tfrac{x-x^2-x^3}{1-x^3}$"
  hint="Group powers $x^{3k},$ $x^{3k-1},$ and $x^{3k-2}.$"
>}}

{{< fillin
  question="Express the series $\sum_{k=1}^{\infty}\tfrac{x^{3k}}{6k}$ in terms of elementary functions."
  answer="-\frac{1}{6}\ln(1-x^{3})"
  accept="-\frac{1}{6}\ln|1-x^{3}|"
  answerDisplay="$-\tfrac{1}{6}\ln(1-x^3)$"
  hint="Integrate the series for $\tfrac{1}{1-x}$ term-by-term to learn what $\sum_{k=1}^{\infty}\tfrac{x^k}{k}$ represents. Then substitute, and multiply by a constant."
>}}

{{< fillin
  question="Find the radius of convergence of $\sum_{k=1}^{\infty}\tfrac{x^{3k}}{6k}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$1$"
  hint="Use the ratio test on the terms, and solve the resulting inequality for $|x|.$"
>}}

{{< fillin
  question="Using the substitution $y=2^{-x},$ express the series $\sum_{k=1}^{\infty}2^{-kx}$ in terms of elementary functions. Enter the answer in terms of $x.$"
  answer="\frac{1}{2^{x}-1}"
  answerDisplay="$\tfrac{1}{2^x-1}$"
  hint="Write each term as a power of $y,$ and note where the sum starts."
>}}

{{< fillin
  question="For which real numbers $x$ does the series $\sum_{k=1}^{\infty}2^{-kx}$ converge? Enter the set in interval notation."
  answer="(0,\infty)"
  answerForm="decimal"
  answerDisplay="$(0,\infty)$"
  hint="Find the ratio of consecutive terms, and decide for which $x$ a geometric series with that ratio converges."
>}}

{{< fillin
  question="Calculate the present value $P$ of an annuity in which \$10,000 is to be paid out annually for a period of 20 years, assuming an interest rate of $r=0.03$ and a first payment at the end of the first year. Enter $P$ in dollars, rounded to the nearest dollar."
  answer="148775"
  answerForm="decimal"
  answerDisplay="$148{,}775$"
  hint="Write $P$ as a sum of 20 terms, one for each payment, and use the formula for a finite geometric sum."
>}}

{{< fillin
  question="Calculate the present value $P$ of an annuity in which \$10,000 is to be paid out annually for a period of 20 years, assuming an interest rate of $r=0.05$ and a first payment at the end of the first year. Enter $P$ in dollars, rounded to the nearest dollar."
  answer="124622"
  answerForm="decimal"
  answerDisplay="$124{,}622$"
  hint="Write $P$ as a sum of 20 terms, one for each payment, and use the formula for a finite geometric sum."
>}}

{{< fillin
  question="Calculate the present value $P$ of an annuity in which \$10,000 is to be paid out annually for a period of 20 years, assuming an interest rate of $r=0.07$ and a first payment at the end of the first year. Enter $P$ in dollars, rounded to the nearest dollar."
  answer="105940"
  answerForm="decimal"
  answerDisplay="$105{,}940$"
  hint="Write $P$ as a sum of 20 terms, one for each payment, and use the formula for a finite geometric sum."
>}}

{{< fillin
  question="Calculate the annual payout $C$ to be given for 20 years on an annuity having present value \$100,000, assuming an interest rate of $r=0.03$ and a first payment at the end of the first year. Enter $C$ in dollars, rounded to the nearest cent."
  answer="6721.57"
  answerForm="decimal"
  answerDisplay="$6{,}721.57$"
  hint="Write the present value of 20 payments of $C$ dollars as a finite geometric sum, and solve for $C.$"
>}}

{{< fillin
  question="Calculate the annual payout $C$ to be given for 20 years on an annuity having present value \$100,000, assuming an interest rate of $r=0.05$ and a first payment at the end of the first year. Enter $C$ in dollars, rounded to the nearest cent."
  answer="8024.26"
  answerForm="decimal"
  answerDisplay="$8{,}024.26$"
  hint="Write the present value of 20 payments of $C$ dollars as a finite geometric sum, and solve for $C.$"
>}}

{{< fillin
  question="Calculate the annual payout $C$ to be given for 20 years on an annuity having present value \$100,000, assuming an interest rate of $r=0.07$ and a first payment at the end of the first year. Enter $C$ in dollars, rounded to the nearest cent."
  answer="9439.29"
  answerForm="decimal"
  answerDisplay="$9{,}439.29$"
  hint="Write the present value of 20 payments of $C$ dollars as a finite geometric sum, and solve for $C.$"
>}}

{{< fillin
  question="Suppose that an annuity has a present value $P=1\text{ million dollars}.$ What interest rate $r$ would allow for perpetual annual payouts of \$50,000, with the first payout at the end of the first year? Enter $r$ as a decimal."
  answer="0.05"
  answerForm="decimal"
  answerDisplay="$0.05$"
  hint="Use the formula for the present value of payments that continue indefinitely, and solve it for $r.$"
>}}

### Multiply two power series together

{{< fillin
  question="Find the power series of $f(x)g(x)$ given $f(x)=2\sum_{n=0}^{\infty}x^n$ and $g(x)=\sum_{n=0}^{\infty}nx^n.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}n(n+1)x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=1}^{\infty}n(n+1)x^n$"
  hint="Write the coefficient of $x^n$ in the product as a sum over $k,$ and use the formula for the sum of the first $n$ positive integers."
>}}

{{< fillin
  question="Find the power series of $f(x)g(x)$ given $f(x)=g(x)=\sum_{n=1}^{\infty}\left(\tfrac{x}{2}\right)^n.$ Enter the series in sigma notation."
  answer="\sum_{n=2}^{\infty}(n-1)\left(\frac{x}{2}\right)^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=2}^{\infty}(n-1)\left(\tfrac{x}{2}\right)^n$"
  hint="Both series start at $n=1.$ Count the pairs of terms whose powers of $x$ add up to $n.$"
>}}

### Differentiate and integrate power series term-by-term

{{< fillin
  question="Differentiate the series expansion $f(x)=\tfrac{1}{1+x}=\sum_{n=0}^{\infty}(-1)^nx^n$ term-by-term to obtain the corresponding series expansion for the derivative of $f.$ Enter the series in sigma notation."
  answer="-\sum_{n=0}^{\infty}(-1)^{n}(n+1)x^{n}"
  answerForm="summation"
  answerDisplay="$-\sum_{n=0}^{\infty}(-1)^n(n+1)x^n$"
  hint="Apply the power rule to each term. What happens to the term with $n=0?$"
>}}

{{< fillin
  question="Integrate the series expansion $f(x)=\tfrac{2x}{(1+x^2)^2}=\sum_{n=1}^{\infty}(-1)^{n+1}(2n)x^{2n-1}$ term-by-term from zero to $x$ to obtain the corresponding series expansion for the integral of $f.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}(-1)^{n+1}x^{2n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=1}^{\infty}(-1)^{n+1}x^{2n}$"
  hint="Integrate each term with the power rule, and evaluate it at $x$ and at $0.$"
>}}

*Source note:* the source prints the series for $f$ with every sign reversed, and its answer has a sign error and does not equal $0$ at $x=0,$ as an integral from zero to $x$ must. The signs in the question are corrected here, and the answer is the integral of the corrected series.

{{< fillin
  question="Evaluate $\sum_{n=1}^{\infty}\tfrac{n}{2^n}$ by identifying it with the value of a derivative of a geometric series: use $f'\left(\tfrac{1}{2}\right),$ where $f(x)=\sum_{n=0}^{\infty}x^n.$ Enter the sum of the series $\sum_{n=1}^{\infty}\tfrac{n}{2^n}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Write $f'\left(\tfrac{1}{2}\right)$ as a series, and compare the power of $2$ in its terms with the power of $2$ in the given series."
>}}

{{< fillin
  question="Evaluate $\sum_{n=2}^{\infty}\tfrac{n(n-1)}{2^n}$ by identifying it with the value of a derivative of a geometric series: use $f''\left(\tfrac{1}{2}\right),$ where $f(x)=\sum_{n=0}^{\infty}x^n.$ Enter the sum of the series $\sum_{n=2}^{\infty}\tfrac{n(n-1)}{2^n}.$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="Write $f''\left(\tfrac{1}{2}\right)$ as a series, and compare the power of $2$ in its terms with the power of $2$ in the given series."
>}}

*Source note:* in this exercise and the one before it, the source asks for the series “as” the value of the derivative. The two are not equal: they differ by a constant factor, which the source’s answers take into account.

{{< fillin
  question="Given that $\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n,$ use term-by-term differentiation or integration to find the power series for $f(x)=\ln x$ centered at $x=1.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}(x-1)^{n+1}}{n+1}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^n(x-1)^{n+1}}{n+1}$"
  hint="$x=1-(1-x)$"
>}}

{{< fillin
  question="Given that $\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n,$ use term-by-term differentiation or integration to find the power series for $\ln(1-x^2)$ centered at $x=0.$ Enter the series in sigma notation."
  answer="-\sum_{n=1}^{\infty}\frac{x^{2n}}{n}"
  answerForm="summation"
  answerDisplay="$-\sum_{n=1}^{\infty}\tfrac{x^{2n}}{n}$"
  hint="Integrate $\tfrac{1}{1-t}$ from $0$ to $x^2,$ and watch the sign."
>}}

{{< fillin
  question="Given that $\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n,$ use term-by-term differentiation or integration to find the power series for $f(x)=\tan^{-1}(x^2)$ centered at $x=0.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}x^{4n+2}}{2n+1}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^nx^{4n+2}}{2n+1}$"
  hint="Integrate the series for $\tfrac{1}{1+t^2}$ from $0$ to $x^2.$"
>}}

{{< fillin
  question="Given the power series expansion $\ln(1+x)=\sum_{n=1}^{\infty}(-1)^{n-1}\tfrac{x^n}{n},$ determine how many terms $N$ of the sum evaluated at $x=-1/2$ are needed to approximate $\ln(2)$ accurate to within $1/1{,}000.$ Use the estimate $\sum_{n=N+1}^{\infty}\tfrac{1}{n2^n}<\sum_{n=N+1}^{\infty}\tfrac{1}{2^n}=\tfrac{1}{2^N}$ for the error, and enter the smallest whole number $N$ with $\tfrac{1}{2^N}<\tfrac{1}{1{,}000}.$"
  answer="10"
  answerForm="whole-number"
  answerDisplay="$10$"
  hint="Compare powers of $2$ with the number in the denominator of the allowed error."
>}}

{{< fillin
  question="At $x=-1/2$ the power series expansion $\ln(1+x)=\sum_{n=1}^{\infty}(-1)^{n-1}\tfrac{x^n}{n}$ gives $\ln(2)=\sum_{n=1}^{\infty}\tfrac{1}{n2^n}.$ Let $N$ be the smallest whole number with $\tfrac{1}{2^N}<\tfrac{1}{1{,}000}.$ Evaluate the corresponding partial sum $\sum_{n=1}^N\tfrac{1}{n2^n}.$ Round to five decimal places."
  answer="0.69306"
  answerForm="decimal"
  answerDisplay="$0.69306$"
  hint="Find $N$ first. Then add the terms on a calculator, and round only at the end."
>}}

{{< fillin
  question="Recall that $\tan^{-1}\left(\tfrac{1}{\sqrt{3}}\right)=\tfrac{\pi}{6}.$ Let $S_N(x)=\sum_{k=0}^N(-1)^k\tfrac{x^{2k+1}}{2k+1}$ be the partial sums of the power series expansion of $\tan^{-1}(x).$ Assuming an exact value of $\tfrac{1}{\sqrt{3}},$ estimate $\tfrac{\pi}{6}$ by evaluating partial sums $S_N\left(\tfrac{1}{\sqrt{3}}\right).$ What is the smallest number $N$ such that $6S_N\left(\tfrac{1}{\sqrt{3}}\right)$ approximates $\pi$ accurately to within $0.001?$"
  answer="5"
  answerForm="whole-number"
  answerDisplay="$5$"
  hint="Factor $2\sqrt{3}$ out of $6S_N\left(\tfrac{1}{\sqrt{3}}\right),$ and compute the sums one term at a time. The first term has $k=0.$"
>}}

{{< fillin
  question="Recall that $\tan^{-1}\left(\tfrac{1}{\sqrt{3}}\right)=\tfrac{\pi}{6}.$ Let $S_N(x)=\sum_{k=0}^N(-1)^k\tfrac{x^{2k+1}}{2k+1}$ be the partial sums of the power series expansion of $\tan^{-1}(x).$ Assuming an exact value of $\tfrac{1}{\sqrt{3}},$ estimate $\tfrac{\pi}{6}$ by evaluating partial sums $S_N\left(\tfrac{1}{\sqrt{3}}\right).$ What is the smallest number $N$ such that $6S_N\left(\tfrac{1}{\sqrt{3}}\right)$ approximates $\pi$ accurately to within $0.00001?$"
  answer="8"
  answerForm="whole-number"
  answerDisplay="$8$"
  hint="Factor $2\sqrt{3}$ out of $6S_N\left(\tfrac{1}{\sqrt{3}}\right),$ and compute the sums one term at a time. The first term has $k=0.$"
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 6.2: Properties of Power Series](https://openstax.org/books/calculus-volume-2/pages/6-2-properties-of-power-series) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The picture in the example on lottery winnings, a photograph of money by its caption, is omitted with its credit line. Cross-references to numbered theorems and examples are reworded to name the thing or point to it in place; the one that says where the series for $1/(1-x)^2$ was found before, which in the source leads to the example on multiplying power series, points to the exercise after that example, with a note. The series for the present value of a perpetual annuity is called a power series in the quantity whose powers it holds, with a note. Three statements are corrected, each with a note: the sum of two series converges at least on their common interval, where the source says it has the same interval of convergence; the theorem on multiplying power series is stated for an open interval; and in the last part of the example on lottery winnings the payments are named as yearly amounts, the last sentence compares all three options, and the word “dollars” is not repeated after a dollar sign. A stray minus sign in the lower limit of a sum, in the product of two general power series, is removed, and the long display in the example on multiplying power series is broken across lines. Each checkpoint is an interactive component; one that asks for a series or a function and for its interval of convergence is asked in two parts, the one on multiplying a series by itself asks for the first four terms, and the one on integrating the series for $\ln(1+x)$ says to take the constant of integration to be zero, with a note. Selected end-of-section exercises are adapted into interactive practice in the same way, and the set’s instruction is carried in each question. The source’s [T] technology markers are dropped. Two exercises have corrected answers, each with a note: the partial fractions exercise with $x^2+4$ in the denominator, and the exercise that integrates the series for $2x/(1+x^2)^2,$ whose question is also corrected and says “integral” for “indefinite integral.” The two exercises that evaluate a series from a derivative at $1/2$ are reworded, with a note. The annuity exercises are asked one interest rate at a time and state that the first payment is made at the end of the first year. The series in powers of $2^{-x}$ is not a power series in $x,$ so the question about its radius of convergence asks where the series converges. The exercise on approximating $\ln(2)$ at $x=-1/2$ states the error estimate that the source’s answer uses, and asks for the partial sum of the series for $\ln(2),$ which is the negative of the partial sum the source names. The exercise on approximating $\pi$ defines the partial sums by their last index, as the source’s answer does, and both of its questions ask for that index. The series for $\ln x$ is given the limits of summation that the source’s answer leaves out. In the exercise on the logarithm of a quotient, the evaluation at $x=1/3$ and the number of terms are not asked, because the number the source prints is not the smallest. The exercise on the integral of $\ln t$ from zero to $x$ is not asked, because the source’s answer is the integral from another starting point. The answer with a logarithm in the exercise on powers of $x^3$ is accepted with or without absolute value bars. Instructions on how to enter an answer and how to round are added, and most of the hints for the practice exercises were written for this page.</small>
