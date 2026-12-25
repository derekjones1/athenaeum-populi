---
title: Ratio and Root Tests
description: >-
  The ratio test, the root test, and a strategy for testing series — adapted from OpenStax Calculus Volume 2, Section 5.6.
source_section: "5.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the ratio test to determine absolute convergence of a series.
- Use the root test to determine absolute convergence of a series.
- Describe a strategy for testing the convergence of a given series.
{{< /callout >}}

In this section, we present the last two series convergence tests: the ratio test and the root test. These tests are particularly nice because they do not require us to find a comparable series. The ratio test will be especially useful in the discussion of power series in the next chapter.

Throughout this chapter, we have seen that no single convergence test works for all series. Therefore, at the end of this section we discuss a strategy for choosing which convergence test to use for a given series.

## Ratio Test

Consider a series $\sum_{n=1}^{\infty}a_n.$ From our earlier discussion and examples, we know that $\lim_{n\to\infty}a_n=0$ is not a sufficient condition for the series to converge. Not only do we need $a_n\to0,$ but we need $a_n\to0$ quickly enough. For example, consider the series $\sum_{n=1}^{\infty}1/n$ and the series $\sum_{n=1}^{\infty}1/n^2.$ We know that $1/n\to0$ and $1/n^2\to0.$ However, only the series $\sum_{n=1}^{\infty}1/n^2$ converges. The series $\sum_{n=1}^{\infty}1/n$ diverges because the terms in the sequence $\{1/n\}$ do not approach zero fast enough as $n\to\infty.$ Here we introduce the **ratio test**, which provides a way of measuring how fast the terms of a series approach zero.

{{< callout type="info" >}}
**Ratio Test**

Let $\sum_{n=1}^{\infty}a_n$ be a series with nonzero terms. Let

$$\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$$

i. If $0\le\rho<1,$ then $\sum_{n=1}^{\infty}a_n$ converges absolutely.

ii. If $\rho>1$ or $\rho=\infty,$ then $\sum_{n=1}^{\infty}a_n$ diverges.

iii. If $\rho=1,$ the test does not provide any information.
{{< /callout >}}

**Proof**

Let $\sum_{n=1}^{\infty}a_n$ be a series with nonzero terms.

We begin with the proof of part i. In this case, $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|<1.$ Since $0\le\rho<1,$ there exists $R$ such that $0\le\rho<R<1.$ Let $\varepsilon=R-\rho>0.$ By the definition of limit of a sequence, there exists some integer $N$ such that

$$\left|\left|\tfrac{a_{n+1}}{a_n}\right|-\rho\right|<\varepsilon\text{ for all }n\ge N.$$

Therefore,

$$\left|\tfrac{a_{n+1}}{a_n}\right|<\rho+\varepsilon=R\text{ for all }n\ge N$$

and, thus,

$$
\begin{aligned}&|a_{N+1}|<R|a_N|\\[4pt]&|a_{N+2}|<R|a_{N+1}|<R^2|a_N|\\[4pt]&|a_{N+3}|<R|a_{N+2}|<R^2|a_{N+1}|<R^3|a_N|\\[4pt]&|a_{N+4}|<R|a_{N+3}|<R^2|a_{N+2}|<R^3|a_{N+1}|<R^4|a_N|\\[4pt]&\vdots\end{aligned}
$$

Since $R<1,$ the geometric series

$$R|a_N|+R^2|a_N|+R^3|a_N|+\cdots$$

converges. Given the inequalities above, we can apply the comparison test and conclude that the series

$$|a_{N+1}|+|a_{N+2}|+|a_{N+3}|+|a_{N+4}|+\cdots$$

converges. Therefore, since

$$\sum_{n=1}^{\infty}|a_n|=\sum_{n=1}^N|a_n|+\sum_{n=N+1}^{\infty}|a_n|$$

where $\sum_{n=1}^N|a_n|$ is a finite sum and $\sum_{n=N+1}^{\infty}|a_n|$ converges, we conclude that $\sum_{n=1}^{\infty}|a_n|$ converges.

For part ii.

Now suppose $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|>1.$

There exists some $N$ such that $\left|\tfrac{a_{n+1}}{a_n}\right|>1$ for all $n\ge N.$

Then $|a_{n+1}|>|a_n|.$

Now because $|a_{n+1}|>|a_n|$ for all $n\ge N,$ we know that $\lim_{n\to\infty}|a_n|\ne0.$

It follows that $\lim_{n\to\infty}a_n\ne0.$

By the divergence test, the series $\sum_{n=1}^{\infty}a_n$ diverges. In the same way, the series

$$|a_{N+1}|+|a_{N+2}|+|a_{N+3}|+\cdots$$

diverges, and therefore the series $\sum_{n=1}^{\infty}|a_n|$ diverges.

*Source note:* in the proof of part ii., the source leaves out the three limit signs, prints the subscript $n+1$ as “$n-$” in the two inequalities between terms, keeps the absolute value bars in the line that begins “It follows that,” so that it repeats the line before it, and begins its last sentence at the displayed series; the limits, the subscripts, and the opening words “In the same way, the series” are supplied here, and those bars are removed.

For part iii. we show that the test does not provide any information if $\rho=1$ by considering the *p*-series $\sum_{n=1}^{\infty}1/n^p.$ For any real number $p,$

$$\rho=\lim_{n\to\infty}\cfrac{1/(n+1)^p}{1/n^p}=\lim_{n\to\infty}\tfrac{n^p}{(n+1)^p}=1.$$

However, we know that if $p\le1,$ the *p*-series $\sum_{n=1}^{\infty}1/n^p$ diverges, whereas $\sum_{n=1}^{\infty}1/n^p$ converges if $p>1.$

□

The ratio test is particularly useful for series whose terms contain factorials or exponentials, where the ratio of terms simplifies the expression. The ratio test is convenient because it does not require us to find a comparative series. The drawback is that the test sometimes does not provide any information regarding convergence.

### Example: Using the Ratio Test

For each of the following series, use the ratio test to determine whether the series converges or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{2^n}{n!}$

b. $\sum_{n=1}^{\infty}\tfrac{n^n}{n!}$

c. $\sum_{n=1}^{\infty}\tfrac{(-1)^n(n!)^2}{(2n)!}$

**Solution**

a. From the ratio test, we can see that

$$\rho=\lim_{n\to\infty}\cfrac{2^{n+1}/(n+1)!}{2^n/n!}=\lim_{n\to\infty}\tfrac{2^{n+1}}{(n+1)!}\cdot\tfrac{n!}{2^n}.$$

Since $(n+1)!=(n+1)\cdot n!,$

$$\rho=\lim_{n\to\infty}\tfrac{2}{n+1}=0.$$

Since $\rho<1,$ the series converges.

b. We can see that

$$
\begin{aligned}\rho&=\lim_{n\to\infty}\cfrac{(n+1)^{n+1}/(n+1)!}{n^n/n!}\\[4pt]&=\lim_{n\to\infty}\tfrac{(n+1)^{n+1}}{(n+1)!}\cdot\tfrac{n!}{n^n}\\[4pt]&=\lim_{n\to\infty}\left(\tfrac{n+1}{n}\right)^n=\lim_{n\to\infty}\left(1+\tfrac{1}{n}\right)^n=e.\end{aligned}
$$

Since $\rho>1,$ the series diverges.

c. Since

$$
\begin{aligned}\left|\cfrac{(-1)^{n+1}((n+1)!)^2/(2(n+1))!}{(-1)^n(n!)^2/(2n)!}\right|&=\tfrac{(n+1)!(n+1)!}{(2n+2)!}\cdot\tfrac{(2n)!}{n!\,n!}\\[4pt]&=\tfrac{(n+1)(n+1)}{(2n+2)(2n+1)}\end{aligned}
$$

we see that

$$\rho=\lim_{n\to\infty}\tfrac{(n+1)(n+1)}{(2n+2)(2n+1)}=\tfrac{1}{4}.$$

Since $\rho<1,$ the series converges.

{{< fillin
  question="Use the ratio test to determine whether the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{n^3}{3^n}$ converges or diverges. Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{3}$"
  hint="Evaluate $\lim_{n\to\infty}\tfrac{(n+1)^3}{3^{n+1}}\cdot\tfrac{3^n}{n^3}.$"
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{n^3}{3^n}$ converges or diverges."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

## Root Test

The approach of the **root test** is similar to that of the ratio test. Consider a series $\sum_{n=1}^{\infty}a_n$ such that $\lim_{n\to\infty}\sqrt[n]{|a_n|}=\rho$ for some real number $\rho.$ Then for $N$ sufficiently large, $|a_N|\approx\rho^N.$ Therefore, we can approximate $\sum_{n=N}^{\infty}|a_n|$ by writing

$$|a_N|+|a_{N+1}|+|a_{N+2}|+\cdots\approx\rho^N+\rho^{N+1}+\rho^{N+2}+\cdots.$$

The expression on the right-hand side is a geometric series. As in the ratio test, the series $\sum_{n=1}^{\infty}a_n$ converges absolutely if $0\le\rho<1$ and the series diverges if $\rho>1.$ If $\rho=1,$ the test does not provide any information. For example, for any *p*-series, $\sum_{n=1}^{\infty}1/n^p,$ we see that

$$\rho=\lim_{n\to\infty}\sqrt[n]{\left|\tfrac{1}{n^p}\right|}=\lim_{n\to\infty}\tfrac{1}{n^{p/n}}.$$

*Source note:* in the paragraph above this equation, the source prints $\rho\ge1$ as the condition for divergence, which contradicts its next sentence and the theorem below.

To evaluate this limit, we use the natural logarithm function. Doing so, we see that

$$\ln\rho=\ln\left(\lim_{n\to\infty}\tfrac{1}{n^{p/n}}\right)=\lim_{n\to\infty}\ln\left(\tfrac{1}{n}\right)^{p/n}=\lim_{n\to\infty}\tfrac{p}{n}\cdot\ln\left(\tfrac{1}{n}\right)=\lim_{n\to\infty}\tfrac{p\ln(1/n)}{n}.$$

Using L’Hôpital’s rule, it follows that $\ln\rho=0,$ and therefore $\rho=1$ for all $p.$ However, we know that the *p*-series only converges if $p>1$ and diverges if $p\le1.$

*Source note:* the source leaves $p=1,$ the harmonic series, out of the values for which the series diverges.

{{< callout type="info" >}}
**Root Test**

Consider the series $\sum_{n=1}^{\infty}a_n.$ Let

$$\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$$

i. If $0\le\rho<1,$ then $\sum_{n=1}^{\infty}a_n$ converges absolutely.

ii. If $\rho>1$ or $\rho=\infty,$ then $\sum_{n=1}^{\infty}a_n$ diverges.

iii. If $\rho=1,$ the test does not provide any information.
{{< /callout >}}

The root test is useful for series whose terms involve exponentials. In particular, for a series whose terms $a_n$ satisfy $|a_n|=b_n^n,$ then $\sqrt[n]{|a_n|}=b_n$ and we need only evaluate $\lim_{n\to\infty}b_n.$

### Example: Using the Root Test

For each of the following series, use the root test to determine whether the series converges or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{(n^2+3n)^n}{(4n^2+5)^n}$

b. $\sum_{n=2}^{\infty}\tfrac{n^n}{(\ln(n))^n}$

**Solution**

a. To apply the root test, we compute

$$\rho=\lim_{n\to\infty}\sqrt[n]{(n^2+3n)^n/(4n^2+5)^n}=\lim_{n\to\infty}\tfrac{n^2+3n}{4n^2+5}=\tfrac{1}{4}.$$

Since $\rho<1,$ the series converges absolutely.

b. We have

$$\rho=\lim_{n\to\infty}\sqrt[n]{n^n/(\ln n)^n}=\lim_{n\to\infty}\tfrac{n}{\ln n}=\infty\text{ by L’Hôpital’s rule}.$$

Since $\rho=\infty,$ the series diverges.

{{< fillin
  question="Use the root test to determine whether the series $\sum_{n=1}^{\infty}a_n$ with $a_n=1/n^n$ converges or diverges. Enter the exact value of $\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Evaluate $\lim_{n\to\infty}\sqrt[n]{1/n^n}.$"
>}}

{{< multiplechoice
  question="Use the root test to determine whether the series $\sum_{n=1}^{\infty}1/n^n$ converges or diverges."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

## Choosing a Convergence Test

At this point, we have a long list of convergence tests. However, not all tests can be used for all series. When given a series, we must determine which test is the best to use. Here is a strategy for finding the best test to apply.

{{< callout type="info" >}}
**Problem-Solving Strategy: Choosing a Convergence Test for a Series**

Consider a series $\sum_{n=1}^{\infty}a_n.$ In the steps below, we outline a strategy for determining whether the series converges.

1. Is $\sum_{n=1}^{\infty}a_n$ a familiar series? For example, is it the harmonic series (which diverges) or the alternating harmonic series (which converges)? Is it a *p*-series or geometric series? If so, check the power $p$ or the ratio $r$ to determine if the series converges.
2. Is it an alternating series? Are we interested in absolute convergence or just convergence? If we are just interested in whether the series converges, apply the alternating series test. If we are interested in absolute convergence, proceed to step 3, considering the series of absolute values $\sum_{n=1}^{\infty}|a_n|.$
3. Is the series similar to a *p*-series or geometric series? If so, try the comparison test or limit comparison test.
4. Do the terms in the series contain a factorial or power? If the terms are powers such that $a_n=b_n^n,$ try the root test first. Otherwise, try the ratio test first.
5. Use the divergence test. If this test does not provide any information, try the integral test.
{{< /callout >}}

Visit this [website](http://www.openstax.org/l/20_series2) for more information on testing series for convergence, plus general information on sequences and series.

### Example: Using Convergence Tests

For each of the following series, determine which convergence test is the best to use and explain why. Then determine if the series converges or diverges. If the series is an alternating series, determine whether it converges absolutely, converges conditionally, or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{n^2+2n}{n^3+3n^2+1}$

b. $\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}(3n+1)}{n!}$

c. $\sum_{n=1}^{\infty}\tfrac{e^n}{n^3}$

d. $\sum_{n=1}^{\infty}\tfrac{3^n}{(n+1)^n}$

**Solution**

a. Step 1. The series is not a *p*-series or geometric series.

Step 2. The series is not alternating.

Step 3. For large values of $n,$ we approximate the series by the expression

$$\tfrac{n^2+2n}{n^3+3n^2+1}\approx\tfrac{n^2}{n^3}=\tfrac{1}{n}.$$

Therefore, it seems reasonable to apply the comparison test or limit comparison test using the series $\sum_{n=1}^{\infty}1/n.$ Using the limit comparison test, we see that

$$\lim_{n\to\infty}\cfrac{(n^2+2n)/(n^3+3n^2+1)}{1/n}=\lim_{n\to\infty}\tfrac{n^3+2n^2}{n^3+3n^2+1}=1.$$

Since the series $\sum_{n=1}^{\infty}1/n$ diverges, this series diverges as well.

b. Step 1. The series is not a familiar series.

Step 2. The series is alternating. Since we are interested in absolute convergence, consider the series

$$\sum_{n=1}^{\infty}\tfrac{3n+1}{n!}.$$

*Source note:* the source prints a different series here, with terms $\tfrac{3n}{(n+1)!};$ the absolute values of the given terms, which step 4 uses, are the ones shown.

Step 3. The series is not similar to a *p*-series or geometric series.

Step 4. Since each term contains a factorial, apply the ratio test. We see that

$$\lim_{n\to\infty}\cfrac{(3(n+1)+1)/(n+1)!}{(3n+1)/n!}=\lim_{n\to\infty}\tfrac{3n+4}{(n+1)!}\cdot\tfrac{n!}{3n+1}=\lim_{n\to\infty}\tfrac{3n+4}{(n+1)(3n+1)}=0.$$

Therefore, this series converges, and we conclude that the original series converges absolutely, and thus converges.

*Source note:* the source writes the numerator of the $(n+1)\text{st}$ term as $3(n+1),$ which becomes $3n+3;$ replacing $n$ by $n+1$ in $3n+1$ gives $3n+4.$ The limit is the same.

c. Step 1. The series is not a familiar series.

Step 2. It is not an alternating series.

Step 3. There is no obvious series with which to compare this series.

Step 4. There is no factorial. There is a power, but it is not an ideal situation for the root test.

Step 5. To apply the divergence test, we calculate that

$$\lim_{n\to\infty}\tfrac{e^n}{n^3}=\infty.$$

Therefore, by the divergence test, the series diverges.

d. Step 1. This series is not a familiar series.

Step 2. It is not an alternating series.

Step 3. There is no obvious series with which to compare this series.

Step 4. Since each term is an $n\text{th}$ power, we can apply the root test. Since

$$\lim_{n\to\infty}\sqrt[n]{\left(\tfrac{3}{n+1}\right)^n}=\lim_{n\to\infty}\tfrac{3}{n+1}=0,$$

by the root test, we conclude that the series converges.

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}\tfrac{2^n}{3^n+n},$ determine which convergence test is the best to use and explain why."
  answer="the comparison test, because $2^n/(3^n+n)<2^n/3^n$ for all positive integers $n$"
  hint="Decide what the terms approach, and which part of the denominator controls its size when $n$ is large. Then ask what each test could conclude."
>}}
the divergence test, because $2^n/(3^n+n)$ does not approach $0$
the divergence test, because $2^n/(3^n+n)$ approaches $0$
the comparison test, because $2^n/(3^n+n)<2^n/3^n$ for all positive integers $n$
the comparison test, because $2^n/(3^n+n)<2^n/n$ for all positive integers $n$
{{< /multiplechoice >}}

In the table below, we summarize the convergence tests and when each can be applied. Note that while the comparison test, limit comparison test, and integral test require the series $\sum_{n=1}^{\infty}a_n$ to have nonnegative terms, if $\sum_{n=1}^{\infty}a_n$ has negative terms, these tests can be applied to $\sum_{n=1}^{\infty}|a_n|$ to test for absolute convergence.

| Series or Test | Conclusions | Comments |
| :--- | :--- | :--- |
| **Divergence Test.** For any series $\sum_{n=1}^{\infty}a_n,$ evaluate $\lim_{n\to\infty}a_n.$ | If $\lim_{n\to\infty}a_n=0,$ the test is inconclusive. If $\lim_{n\to\infty}a_n\ne0,$ the series diverges. | This test cannot prove convergence of a series. |
| **Geometric Series** $\sum_{n=1}^{\infty}ar^{n-1}$ | If $\lvert r\rvert<1,$ the series converges to $a/(1-r).$ If $\lvert r\rvert\ge1,$ the series diverges. | Any geometric series can be reindexed to be written in the form $a+ar+ar^2+\cdots,$ where $a$ is the initial term and $r$ is the ratio. |
| ***p*-Series** $\sum_{n=1}^{\infty}\tfrac{1}{n^p}$ | If $p>1,$ the series converges. If $p\le1,$ the series diverges. | For $p=1,$ we have the harmonic series $\sum_{n=1}^{\infty}1/n.$ |
| **Comparison Test.** For $\sum_{n=1}^{\infty}a_n$ with nonnegative terms, compare with a known series $\sum_{n=1}^{\infty}b_n$ with nonnegative terms. | If $a_n\le b_n$ for all $n\ge N$ and $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges. If $a_n\ge b_n$ for all $n\ge N$ and $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges. | Typically used for a series similar to a geometric or *p*-series. It can sometimes be difficult to find an appropriate series. |
| **Limit Comparison Test.** For $\sum_{n=1}^{\infty}a_n$ with positive terms, compare with a series $\sum_{n=1}^{\infty}b_n$ by evaluating $L=\lim_{n\to\infty}\tfrac{a_n}{b_n}.$ | If $L$ is a real number and $L\ne0,$ then $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ both converge or both diverge. If $L=0$ and $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges. If $L=\infty$ and $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges. | Typically used for a series similar to a geometric or *p*-series. Often easier to apply than the comparison test. |
| **Integral Test.** If there exists a positive, continuous, decreasing function $f$ such that $a_n=f(n)$ for all $n\ge N,$ evaluate $\int_N^{\infty}f(x)\,dx.$ | $\int_N^{\infty}f(x)\,dx$ and $\sum_{n=1}^{\infty}a_n$ both converge or both diverge. | Limited to those series for which the corresponding function $f$ can be easily integrated. |
| **Alternating Series** $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ or $\sum_{n=1}^{\infty}(-1)^nb_n$ | If $b_{n+1}\le b_n$ for all $n\ge1$ and $b_n\to0,$ then the series converges. | Only applies to alternating series. |
| **Ratio Test.** For any series $\sum_{n=1}^{\infty}a_n$ with nonzero terms, let $\rho=\lim_{n\to\infty}\left\lvert\tfrac{a_{n+1}}{a_n}\right\rvert.$ | If $0\le\rho<1,$ the series converges absolutely. If $\rho>1$ or $\rho=\infty,$ the series diverges. If $\rho=1,$ the test is inconclusive. | Often used for series involving factorials or exponentials. |
| **Root Test.** For any series $\sum_{n=1}^{\infty}a_n,$ let $\rho=\lim_{n\to\infty}\sqrt[n]{\lvert a_n\rvert}.$ | If $0\le\rho<1,$ the series converges absolutely. If $\rho>1$ or $\rho=\infty,$ the series diverges. If $\rho=1,$ the test is inconclusive. | Often used for series where $\lvert a_n\rvert=b_n^n.$ |

*Summary of Convergence Tests*

*Source note:* in the row for the comparison test the source does not say that the terms $b_n$ are nonnegative, a condition of the theorem.

### Student Project: Series Converging to $\pi$ and $1/\pi$

Dozens of series exist that converge to $\pi$ or an algebraic expression containing $\pi.$ Here we look at several examples and compare their rates of convergence. By rate of convergence, we mean the number of terms necessary for a partial sum to be within a certain amount of the actual value. The series representations of $\pi$ in the first two examples can be explained using Maclaurin series, which are discussed in the next chapter. The third example relies on material beyond the scope of this text.

1. The series

   $$\pi=4\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{2n-1}=4-\tfrac{4}{3}+\tfrac{4}{5}-\tfrac{4}{7}+\tfrac{4}{9}-\cdots$$

   was discovered by Gregory and Leibniz in the late 1600s. This result follows from the Maclaurin series for $f(x)=\tan^{-1}x.$ We will discuss this series in the next chapter.

   a. Prove that this series converges.

   b. Evaluate the partial sums $S_n$ for $n=10,20,50,100.$

   c. Use the remainder estimate for alternating series to get a bound on the error $R_n.$

   d. What is the smallest value of $N$ that guarantees $|R_N|<0.01?$ Evaluate $S_N.$

2. The series

   $$
   \begin{aligned}\pi&=6\sum_{n=0}^{\infty}\tfrac{(2n)!}{2^{4n+1}(n!)^2(2n+1)}\\[4pt]&=6\left(\tfrac{1}{2}+\tfrac{1}{2\cdot3}\left(\tfrac{1}{2}\right)^3+\tfrac{1\cdot3}{2\cdot4\cdot5}\left(\tfrac{1}{2}\right)^5+\tfrac{1\cdot3\cdot5}{2\cdot4\cdot6\cdot7}\left(\tfrac{1}{2}\right)^7+\cdots\right)\end{aligned}
   $$

   has been attributed to Newton in the late 1600s. The proof of this result uses the Maclaurin series for $f(x)=\sin^{-1}x.$

   a. Prove that the series converges.

   b. Evaluate the partial sums $S_n$ for $n=5,10,20.$

   c. Compare $S_n$ to $\pi$ for $n=5,10,20$ and discuss the number of correct decimal places.

3. The series

   $$\tfrac{1}{\pi}=\tfrac{\sqrt{8}}{9{,}801}\sum_{n=0}^{\infty}\tfrac{(4n)!(1{,}103+26{,}390n)}{(n!)^4\,396^{4n}}$$

   was discovered by Ramanujan in the early 1900s. William Gosper, Jr., used this series to calculate $\pi$ to an accuracy of more than 17 million digits in the mid-1980s. At the time, that was a world record. Since that time, this series and others by Ramanujan have led mathematicians to find many other series representations for $\pi$ and $1/\pi.$

   a. Prove that this series converges.

   b. Use the first term of this series to approximate $1/\pi,$ and take the reciprocal. Compare this number with the value of $\pi$ from a calculating utility. To how many decimal places do these two numbers agree? What if we add the first two terms in the series?

   *Source note:* the source compares the first term itself with $\pi,$ but the series is for $1/\pi.$

   c. Investigate the life of Srinivasa Ramanujan (1887–1920) and write a brief summary. Ramanujan is one of the most fascinating stories in the history of mathematics. He was basically self-taught, with no formal training in mathematics, yet he contributed in highly original ways to many advanced areas of mathematics.

## Key concepts

- For the ratio test, we consider

  $$\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$$

  If $\rho<1,$ the series $\sum_{n=1}^{\infty}a_n$ converges absolutely. If $\rho>1,$ the series diverges. If $\rho=1,$ the test does not provide any information. This test is useful for series whose terms involve factorials.
- For the root test, we consider

  $$\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$$

  If $\rho<1,$ the series $\sum_{n=1}^{\infty}a_n$ converges absolutely. If $\rho>1,$ the series diverges. If $\rho=1,$ the test does not provide any information. The root test is useful for series whose terms involve powers.
- For a series that is similar to a geometric series or *p*-series, consider one of the comparison tests.

## Key terms

- **ratio test** — for a series $\sum_{n=1}^{\infty}a_n$ with nonzero terms, let $\rho=\lim_{n\to\infty}|a_{n+1}/a_n|;$ if $0\le\rho<1,$ the series converges absolutely; if $\rho>1,$ the series diverges; if $\rho=1,$ the test is inconclusive
- **root test** — for a series $\sum_{n=1}^{\infty}a_n,$ let $\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|};$ if $0\le\rho<1,$ the series converges absolutely; if $\rho>1,$ the series diverges; if $\rho=1,$ the test is inconclusive

## Practice

### Use the ratio test to determine absolute convergence of a series

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=1/n!.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Write $(n+1)!$ as $(n+1)\cdot n!$ and cancel before taking the limit."
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=1/n!.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=n^2/2^n.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Group the powers of $n$ into one fraction raised to a power, and the powers of the base into another."
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=n^2/2^n.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(n!)^3}{(3n)!}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{1}{27}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{27}$"
  hint="Going from $n$ to $n+1$ adds three factors to $(3n)!.$ Write them out, and compare the leading terms."
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(n!)^3}{(3n)!}.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2n)!}{3^n(n!)^2}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{4}{3}$"
  hint="Going from $n$ to $n+1$ adds two factors to $(2n)!$ and one factor to each $n!.$ Write them out, and compare the leading terms."
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2n)!}{3^n(n!)^2}.$ State if the ratio test is inconclusive."
  answer="diverges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2n)!}{n^{2n}}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{4}{e^{2}}"
  answerForm="exact"
  answerDisplay="$\tfrac{4}{e^2}$"
  hint="Separate the new factorial factors from the powers, and write what is left as a power of $\tfrac{n}{n+1}.$ Recall the limit of $\left(1+\tfrac{1}{n}\right)^n.$"
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2n)!}{n^{2n}}.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{n!}{(n/e)^n}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Write $(n/e)^n$ as $n^n/e^n$ first, and recall the limit of $\left(1+\tfrac{1}{n}\right)^n.$"
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{n!}{(n/e)^n}.$ State if the ratio test is inconclusive."
  answer="the test is inconclusive"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2^nn!)^2}{(2n)^{2n}}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="\frac{1}{e^{2}}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{e^2}$"
  hint="Simplify $a_n$ first by canceling the powers of $2,$ and recall the limit of $\left(1+\tfrac{1}{n}\right)^n.$"
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{(2^nn!)^2}{(2n)^{2n}}.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{3^{n^2}}{2^{n^3}}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Subtract exponents: work out $(n+1)^2-n^2$ and $(n+1)^3-n^3.$"
>}}

{{< multiplechoice
  question="Use the ratio test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\tfrac{3^{n^2}}{2^{n^3}}.$ State if the ratio test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="The $k\text{th}$ term of the series $\sum_{k=1}^{\infty}\tfrac{x^{2k}}{k^2}$ has a factor $x^k.$ Find the range of $x$ for which the ratio test implies that the series converges. Enter the set of $x$ where the ratio test gives $\rho<1,$ in interval notation."
  answer="(-1,1)"
  answerForm="decimal"
  answerDisplay="$(-1,1)$"
  hint="Find $\rho$ in terms of $x,$ and solve the inequality."
>}}

*Source note:* the source’s answer also takes in values of $x$ where the ratio test is inconclusive; the answer here holds only those where the test itself gives convergence, which is what the question asks.

{{< fillin
  question="The $k\text{th}$ term of the series $\sum_{k=1}^{\infty}\tfrac{x^k}{k!}$ has a factor $x^k.$ Find the range of $x$ for which the ratio test implies that the series converges. Enter the set of $x$ where the ratio test gives $\rho<1,$ in interval notation."
  answer="(-\infty,\infty)"
  answerDisplay="$(-\infty,\infty)$"
  hint="Find $\rho$ for a fixed $x,$ and solve the inequality."
>}}

{{< multiplechoice
  question="Let $0<r<1.$ For which real numbers $p$ does $\sum_{n=1}^{\infty}n^pr^n$ converge?"
  answer="every real number $p$"
  hint="Apply the ratio test, and see how the limit depends on $p.$"
>}}
only $p<-1$
only $p<0$
every real number $p$
no real number $p$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that $\lim_{n\to\infty}\left|\tfrac{a_{n+1}}{a_n}\right|=p,$ where $p>0.$ For which values of $r>0$ is $\sum_{n=1}^{\infty}r^na_n$ guaranteed to converge?"
  answer="$r<\tfrac{1}{p}$"
  hint="Apply the ratio test to the series whose terms are $r^na_n.$"
>}}
$r<p$
$r<\tfrac{1}{p}$
$r\le\tfrac{1}{p}$
$r>\tfrac{1}{p}$
{{< /multiplechoice >}}

### Use the root test to determine absolute convergence of a series

{{< fillin
  question="Use the root test to determine whether $\sum_{k=1}^{\infty}a_k$ converges, where $a_k=\left(\tfrac{2k^2-1}{k^2+3}\right)^k.$ Enter the exact value of $\rho=\lim_{k\to\infty}\sqrt[k]{|a_k|}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="The root undoes the outer power. Compare the leading terms of what is left."
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{k=1}^{\infty}a_k$ converges, where $a_k=\left(\tfrac{2k^2-1}{k^2+3}\right)^k.$ State if the root test is inconclusive."
  answer="diverges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the root test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=n/2^n.$ Enter the exact value of $\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="You need the limit of $n^{1/n}.$ Take its natural logarithm and use L’Hôpital’s rule."
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=n/2^n.$ State if the root test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the root test to determine whether $\sum_{k=1}^{\infty}a_k$ converges, where $a_k=\tfrac{k^e}{e^k}.$ Enter the exact value of $\rho=\lim_{k\to\infty}\sqrt[k]{|a_k|}.$"
  answer="\frac{1}{e}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{e}$"
  hint="You need the limit of $k^{e/k}.$ Take its natural logarithm and use L’Hôpital’s rule."
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{k=1}^{\infty}a_k$ converges, where $a_k=\tfrac{k^e}{e^k}.$ State if the root test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the root test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\left(\tfrac{1}{e}+\tfrac{1}{n}\right)^n.$ Enter the exact value of $\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$"
  answer="\frac{1}{e}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{e}$"
  hint="The root undoes the outer power. Decide what each term inside approaches."
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=\left(\tfrac{1}{e}+\tfrac{1}{n}\right)^n.$ State if the root test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="Use the root test to determine whether $\sum_{n=2}^{\infty}a_n$ converges, where $a_n=\tfrac{(\ln(1+\ln n))^n}{(\ln n)^n}.$ Enter the exact value of $\rho=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="The root leaves a quotient of logarithms. Use L’Hôpital’s rule, perhaps with $u=\ln n.$"
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{n=2}^{\infty}a_n$ converges, where $a_n=\tfrac{(\ln(1+\ln n))^n}{(\ln n)^n}.$ State if the root test is inconclusive."
  answer="converges"
  hint="Find $\rho,$ compare it with $1,$ and read off the part of the theorem that applies."
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< fillin
  question="The series $\sum_{n=1}^{\infty}a_n$ has $a_n=1/x_n^n$ where $x_{n+1}=\tfrac{1}{2}x_n+\tfrac{1}{x_n},$ $x_1=1.$ Find the limit of $\{x_n\}.$ Enter the exact value."
  answer="\sqrt{2}"
  answerForm="exact-radical"
  answerDisplay="$\sqrt{2}$"
  hint="If $x_n$ approaches a number $L,$ then so does $x_{n+1}.$ Replace both by $L$ in the rule and solve."
>}}

{{< multiplechoice
  question="Use the root test to determine whether $\sum_{n=1}^{\infty}a_n$ converges, where $a_n=1/x_n^n$ and $x_{n+1}=\tfrac{1}{2}x_n+\tfrac{1}{x_n},$ $x_1=1.$ State if the root test is inconclusive."
  answer="converges"
  hint="Find the limit of $\{x_n\},$ use it to find $\rho,$ and compare $\rho$ with $1.$"
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

### Describe a strategy for testing the convergence of a given series

{{< multiplechoice
  question="Use either the ratio test or the root test as appropriate to determine whether the series $\sum_{k=1}^{\infty}a_k$ with $a_k=\tfrac{2\cdot4\cdot6\cdots2k}{(2k)!}$ converges, or state if the test is inconclusive."
  answer="converges"
  hint="Decide which test suits a product of this kind, and list the factors that are new when $k$ becomes $k+1.$"
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use either the ratio test or the root test as appropriate to determine whether the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\left(1-\tfrac{1}{n}\right)^{n^2}$ converges, or state if the test is inconclusive."
  answer="converges"
  hint="Decide which test simplifies an exponent of $n^2,$ and recall the limit that defines a power of $e.$"
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use either the ratio test or the root test as appropriate to determine whether the series $\sum_{k=1}^{\infty}a_k$ with $a_k=\left(\tfrac{1}{k+1}+\tfrac{1}{k+2}+\cdots+\tfrac{1}{3k}\right)^k$ converges, or state if the test is inconclusive."
  answer="diverges"
  hint="After taking the root, compare the sum that is left to an integral of $\tfrac{1}{t}.$"
>}}
converges
diverges
the test is inconclusive
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an appropriate test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}(n+1)}{n^3+3n^2+3n+1}$ converges."
  answer="converges"
  hint="Follow the steps of the Problem-Solving Strategy, starting with the question about alternating series. The denominator factors."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an appropriate test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{(n-1)^n}{(n+1)^n}$ converges."
  answer="diverges"
  hint="Follow the steps of the Problem-Solving Strategy. Ask what the terms approach and what familiar series they resemble when the index is large."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an appropriate test to determine whether the series $\sum_{k=1}^{\infty}a_k$ with $a_k=1/2^{\sin^2k}$ converges."
  answer="diverges"
  hint="Follow the steps of the Problem-Solving Strategy. Ask what the terms approach and what familiar series they resemble when the index is large."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an appropriate test to determine whether the series $\sum_{k=1}^{\infty}a_k$ converges, where $a_k=2^k/\tbinom{3k}{k}$ and $\tbinom{n}{k}=\tfrac{n!}{k!(n-k)!}.$"
  answer="converges"
  hint="Follow the steps of the Problem-Solving Strategy. Ask what the terms approach and what familiar series they resemble when the index is large."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use an appropriate test to determine whether the series $\sum_{k=1}^{\infty}a_k$ with $a_k=\left(\tfrac{k}{k+\ln k}\right)^{2k}$ converges."
  answer="converges"
  hint="$a_k=\left(1+\tfrac{\ln k}{k}\right)^{-(k/\ln k)\ln k^2}.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="For which values of $r>0,$ if any, does $\sum_{n=1}^{\infty}r^{\sqrt{n}}$ converge?"
  answer="$0<r<1$"
  hint="$\sum_{n=1}^{\infty}a_n=\sum_{k=1}^{\infty}\sum_{n=k^2}^{(k+1)^2-1}a_n.$"
>}}
$0<r<1$
$0<r\le1$
every $r>0$
no $r>0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $a_n=2^{-[n/2]}$ where $[x]$ is the greatest integer less than or equal to $x.$ Determine whether $\sum_{n=1}^{\infty}a_n$ converges."
  answer="converges"
  hint="Write out the first seven or eight terms, and look for a familiar series among them."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="A generalized ratio test, for series whose terms are positive and decreasing, states that if $\lim_{n\to\infty}\tfrac{a_{2n}}{a_n}<1/2,$ then $\sum a_n$ converges, while if $\lim_{n\to\infty}\tfrac{a_{2n+1}}{a_n}>1/2,$ then $\sum a_n$ diverges. Let $a_n=\tfrac{1}{1+x}\,\tfrac{2}{2+x}\cdots\tfrac{n}{n+x}\,\tfrac{1}{n}=\tfrac{(n-1)!}{(1+x)(2+x)\cdots(n+x)}.$ For which $x>0$ does the generalized ratio test imply convergence of $\sum_{n=1}^{\infty}a_n?$"
  answer="every $x>0$"
  hint="Write $2a_{2n}/a_n$ as a product of $n$ factors, each no larger than $1/(1+x/(2n)).$"
>}}
every $x>0$
only $x>1$
only $x>2\ln2$
no $x>0$
{{< /multiplechoice >}}

*Source note:* the source states this test without requiring positive, decreasing terms, and it can fail without them; the source also asks for a proof of an upper bound on $a_{2n}/a_n$ that does not hold for every $n,$ and that request is left out here.

The following series converge by the ratio test. Use summation by parts, $\sum_{k=1}^na_k(b_{k+1}-b_k)=[a_{n+1}b_{n+1}-a_1b_1]-\sum_{k=1}^nb_{k+1}(a_{k+1}-a_k),$ to find the sum of the given series.

{{< fillin
  question="Find the sum of $\sum_{k=1}^{\infty}\tfrac{k}{c^k},$ where $c>1.$ Enter the sum as an expression in $c.$"
  answer="\frac{c}{(c-1)^{2}}"
  answerDisplay="$\tfrac{c}{(c-1)^2}$"
  hint="Take $a_k=k$ and $b_k=c^{1-k}/(c-1).$ Then $b_{k+1}-b_k=-1/c^k,$ so the formula gives the negative of the sum."
>}}

{{< fillin
  question="Find the sum of $\sum_{n=1}^{\infty}\tfrac{(n+1)^2}{2^n}.$"
  answer="11"
  answerForm="decimal"
  answerDisplay="$11$"
  hint="Take $a_n=(n+1)^2$ and $b_n=2^{1-n}.$ Here $b_{n+1}-b_n=-1/2^n.$ The series that remains can be summed the same way."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.6: Ratio and Root Tests](https://openstax.org/books/calculus-volume-2/pages/5-6-ratio-and-root-tests) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Cross-references to the numbered table are reworded to point to it in place, and each test in the summary table has one row, its conclusions set together. In the proof of the ratio test, the limit signs and subscripts missing from part ii. and the opening words of its last sentence are supplied, and the absolute value bars in the line that begins “It follows that” are removed. In the paragraph that introduces the root test, the condition for divergence is corrected. In part b. of the example on choosing a test, the series of absolute values and the ratio formed from it are corrected, and a missing space after “Step 1.” is added. Each checkpoint is an interactive component; the ratio-test and root-test checkpoints each ask for the limit and then for the verdict, the root-test hint no longer calls for L’Hôpital’s rule, which that limit does not need, and the checkpoint on choosing a test is asked as a choice among tests with reasons, with a new hint, since the source’s names the series to compare with; its answer’s remark that a second test also works is left out. The student project is not graded. Selected end-of-section exercises are adapted into interactive practice. Each ratio-test and root-test exercise asks for the limit and then for the verdict, and the index of a sum is matched to the index of its terms; where the source prints the series as a sum, in these exercises and in the limit questions of the ratio-test and root-test checkpoints, the terms are given as a formula for $a_n;$ the root-test exercises add the instruction to state if the test is inconclusive, which the source gives only for the ratio test and for the exercises that offer either test; one of the ratio-test exercises is written for this page, and the source’s answer to another prints its ratio upside down. The exercises on a range of $x$ ask for an interval; the answer to the first of them is corrected. The exercise on $r^na_n$ states that $p$ is positive. The exercise with terms defined by a recursive sequence asks for the limit of that sequence and then for the root test’s verdict; the limit comparison test is not asked. The exercises that offer either test, and those that ask for an appropriate test, ask for the verdict and not the test used or the reason; whether the alternating series among them converges absolutely, which the source’s answer also states, is not asked. The exercise whose terms are $2^k$ over a binomial coefficient carries the definition of that coefficient from an earlier exercise of its set. The justification in the exercise on the greatest integer function is not asked. In the exercise on the generalized ratio test, the source’s introduction to its set of advanced exercises is shortened to the statement of the test, the condition that the terms are positive and decreasing is added, since the test can fail without it; the inequality the source asks to show, which does not hold for every $n,$ is left out; and the hint says “no larger than” where the source says “smaller than.” Questions about which values of a number make a series converge are asked as choices. The values of $p$ for which a $p$-series diverges, in the discussion of the root test, the terms of the known series in the summary table, and the comparison with $\pi$ in the student project are corrected, each with a note; the hints on summation by parts say what sign the formula gives; the opening paragraph says that the two tests are presented, since only the first is proved; and in part d. of the example on choosing a test “a power of $n$” is “an $n\text{th}$ power.”</small>
