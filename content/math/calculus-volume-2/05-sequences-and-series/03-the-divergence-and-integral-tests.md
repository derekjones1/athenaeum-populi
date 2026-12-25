---
title: The Divergence and Integral Tests
description: >-
  The divergence test, the integral test, and remainder estimates — adapted from OpenStax Calculus Volume 2, Section 5.3.
source_section: "5.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the divergence test to demonstrate that a series diverges.
- Use the integral test to determine the convergence of a series.
- Estimate the value of a series by finding bounds on its remainder term.
{{< /callout >}}

In the previous section, we determined the convergence or divergence of several series by explicitly calculating the limit of the sequence of partial sums $\{S_k\}.$ In practice, explicitly calculating this limit can be difficult or impossible. Luckily, several tests exist that allow us to determine convergence or divergence for many types of series. In this section, we discuss two of these tests: the divergence test and the integral test. We will examine several other tests in the rest of this chapter and then summarize how and when to use them.

## Divergence Test

For a series $\sum_{n=1}^{\infty}a_n$ to converge, the $n\text{th}$ term $a_n$ must satisfy $a_n\to0$ as $n\to\infty.$

To verify this, suppose that the sequence of partial sums $\{S_k\}$ converges to $S.$ Since $a_k=S_k-S_{k-1}$ for $k\ge2,$ the algebraic limit laws for sequences give

$$\lim_{k\to\infty}a_k=\lim_{k\to\infty}(S_k-S_{k-1})=\lim_{k\to\infty}S_k-\lim_{k\to\infty}S_{k-1}=S-S=0.$$

*Source note:* the source opens with the statement that a series converges exactly when its sequence of partial sums does, which is the definition of convergence and not what this calculation shows; the statement the calculation proves is put in its place, and the meaning of $S$ is given.

Therefore, if $\sum_{n=1}^{\infty}a_n$ converges, the $n\text{th}$ term $a_n\to0$ as $n\to\infty.$ An important consequence of this fact is the following statement:

$$\text{If }a_n\nrightarrow0\text{ as }n\to\infty,\ \sum_{n=1}^{\infty}a_n\text{ diverges}.$$

This test is known as the **divergence test** because it provides a way of proving that a series diverges.

{{< callout type="info" >}}
**Divergence Test**

If $\lim_{n\to\infty}a_n=c\ne0$ or $\lim_{n\to\infty}a_n$ does not exist, then the series $\sum_{n=1}^{\infty}a_n$ diverges.
{{< /callout >}}

It is important to note that the converse of this theorem is not true. That is, if $\lim_{n\to\infty}a_n=0,$ we cannot make any conclusion about the convergence of $\sum_{n=1}^{\infty}a_n.$ For example, $\lim_{n\to\infty}(1/n)=0,$ but the harmonic series $\sum_{n=1}^{\infty}1/n$ diverges. In this section and the remaining sections of this chapter, we show many more examples of such series. Consequently, although we can use the divergence test to show that a series diverges, we cannot use it to prove that a series converges. Specifically, if $a_n\to0,$ the divergence test is inconclusive.

### Example: Using the divergence test

For each of the following series, apply the divergence test. If the divergence test proves that the series diverges, state so. Otherwise, indicate that the divergence test is inconclusive.

a. $\sum_{n=1}^{\infty}\tfrac{n}{3n-1}$

b. $\sum_{n=1}^{\infty}\tfrac{1}{n^3}$

c. $\sum_{n=1}^{\infty}e^{1/n^2}$

**Solution**

a. Since $n/(3n-1)\to1/3\ne0,$ by the divergence test, we can conclude that

$$\sum_{n=1}^{\infty}\tfrac{n}{3n-1}$$

diverges.

b. Since $1/n^3\to0,$ the divergence test is inconclusive.

c. Since $e^{1/n^2}\to1\ne0,$ by the divergence test, the series

$$\sum_{n=1}^{\infty}e^{1/n^2}$$

diverges.

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}\cos(1/n^2)$?"
  answer="The series diverges."
  hint="Look at $\lim_{n\to\infty}\cos(1/n^2).$"
>}}
The series converges.
The series diverges.
Nothing, because the test is inconclusive.
{{< /multiplechoice >}}

## Integral Test

In the previous section, we proved that the harmonic series diverges by looking at the sequence of partial sums $\{S_k\}$ and showing that $S_{2^k}>1+k/2$ for all integers $k>1.$ In this section we use a different technique to prove the divergence of the harmonic series. This technique is important because it is used to prove the divergence or convergence of many other series. This test, called the **integral test**, compares an infinite sum to an improper integral. It is important to note that this test can only be applied when we are considering a series whose terms are all positive.

*Source note:* the source states the inequality for all positive integers $k,$ but at $k=1$ its two sides are equal.

To illustrate how the integral test works, use the harmonic series as an example. In the first graph below, we depict the harmonic series by sketching a sequence of rectangles with areas $1,1/2,1/3,1/4,\ldots$ along with the function $f(x)=1/x.$ From the graph, we see that

$$\sum_{n=1}^k\tfrac{1}{n}=1+\tfrac{1}{2}+\tfrac{1}{3}+\cdots+\tfrac{1}{k}>\int_1^{k+1}\tfrac{1}{x}\,dx.$$

Therefore, for each $k,$ the $k\text{th}$ partial sum $S_k$ satisfies

$$S_k=\sum_{n=1}^k\tfrac{1}{n}>\int_1^{k+1}\tfrac{1}{x}\,dx=\ln x\,\Big|_1^{k+1}=\ln(k+1)-\ln(1)=\ln(k+1).$$

Since $\lim_{k\to\infty}\ln(k+1)=\infty,$ we see that the sequence of partial sums $\{S_k\}$ is unbounded. Therefore, $\{S_k\}$ diverges, and, consequently, the series $\sum_{n=1}^{\infty}\tfrac{1}{n}$ also diverges.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x, a curve that falls steeply from (0.5, 2) and levels off toward the x-axis, drawn to x = 7. Five shaded rectangles of width 1 stand on the x-axis from x = 1 to x = 6, with heights 1, 1/2, 1/3, 1/4, and 1/5. The upper left corner of each rectangle is on the curve, and the rest of its top is above the curve. The rectangles are labeled with their areas: 1, 1/2, 1/3, 1/4, 1/5.","xMin":-0.6,"xMax":7.5,"yMin":-0.3,"yMax":2.2,"xUnit":52,"yUnit":104,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false}],"yMarks":[{"at":1,"label":"1","italic":false}],"areas":[{"top":1.0,"from":1,"to":2},{"top":0.5,"from":2,"to":3},{"top":0.3333,"from":3,"to":4},{"top":0.25,"from":4,"to":5},{"top":0.2,"from":5,"to":6}],"rationals":[{"num":[1],"den":[0,1],"from":0.5,"to":7,"arrows":false}],"polylines":[{"through":[[1,0],[1,1.0],[2,1.0],[2,0]]},{"through":[[2,0],[2,0.5],[3,0.5],[3,0]]},{"through":[[3,0],[3,0.3333],[4,0.3333],[4,0]]},{"through":[[4,0],[4,0.25],[5,0.25],[5,0]]},{"through":[[5,0],[5,0.2],[6,0.2],[6,0]]}],"segments":[{"from":[2.9,0.76],"to":[2.5,0.27]},{"from":[3.84,0.57],"to":[3.44,0.16]},{"from":[4.85,0.49],"to":[4.48,0.13]},{"from":[5.87,0.44],"to":[5.49,0.09]}],"texts":[{"at":[0.85,1.55],"text":"f(x) = 1/x","italic":true},{"at":[1.5,0.35],"text":"1","anchor":"middle"},{"at":[2.95,0.82],"text":"1/2","anchor":"middle"},{"at":[3.9,0.63],"text":"1/3","anchor":"middle"},{"at":[4.92,0.55],"text":"1/4","anchor":"middle"},{"at":[5.94,0.5],"text":"1/5","anchor":"middle"}]}
{{< /apfigure >}}

*The sum of the areas of the rectangles is greater than the area between the curve $f(x)=1/x$ and the $x$-axis for $x\ge1.$ Since the area bounded by the curve is infinite (as calculated by an improper integral), the sum of the areas of the rectangles is also infinite.*

Now consider the series $\sum_{n=1}^{\infty}1/n^2.$ We show how an integral can be used to prove that this series converges. In the next graph, we sketch a sequence of rectangles with areas $1,1/2^2,1/3^2,\ldots$ along with the function $f(x)=1/x^2.$ From the graph we see that

$$\sum_{n=1}^k\tfrac{1}{n^2}=1+\tfrac{1}{2^2}+\tfrac{1}{3^2}+\cdots+\tfrac{1}{k^2}<1+\int_1^k\tfrac{1}{x^2}\,dx.$$

Therefore, for each $k\ge2,$ the $k\text{th}$ partial sum $S_k$ satisfies

$$S_k=\sum_{n=1}^k\tfrac{1}{n^2}<1+\int_1^k\tfrac{1}{x^2}\,dx=1-\tfrac{1}{x}\Big|_1^k=1-\tfrac{1}{k}+1=2-\tfrac{1}{k}<2.$$

We conclude that the sequence of partial sums $\{S_k\}$ is bounded. We also see that $\{S_k\}$ is an increasing sequence:

$$S_k=S_{k-1}+\tfrac{1}{k^2}\text{ for }k\ge2.$$

*Source note:* the source states the bound on $S_k$ for each $k,$ here and in the general case below; at $k=1$ the sum and its first bound are equal, so both are stated for $k\ge2.$

Since $\{S_k\}$ is increasing and bounded, by the Monotone Convergence Theorem, it converges. Therefore, the series $\sum_{n=1}^{\infty}1/n^2$ converges.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x², a curve that falls steeply past (1, 1) and levels off toward the x-axis, drawn to x = 6. Five shaded rectangles of width 1 stand on the x-axis from x = 0 to x = 5, with heights 1, 1/2², 1/3², 1/4², and 1/5². The upper right corner of each rectangle is on the curve, and the rest of its top is below the curve. Arrows join each rectangle to its area: 1, 1/2², 1/3², 1/4², 1/5².","xMin":-0.5,"xMax":6.5,"yMin":-0.1,"yMax":1.3,"xUnit":52,"yUnit":250,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"yMarks":[{"at":1,"label":"1","italic":false}],"areas":[{"top":1.0,"from":0,"to":1},{"top":0.25,"from":1,"to":2},{"top":0.1111,"from":2,"to":3},{"top":0.0625,"from":3,"to":4},{"top":0.04,"from":4,"to":5}],"rationals":[{"num":[1],"den":[0,0,1],"from":0.913,"to":6,"arrows":false}],"polylines":[{"through":[[0,0],[0,1.0],[1,1.0],[1,0]]},{"through":[[1,0],[1,0.25],[2,0.25],[2,0]]},{"through":[[2,0],[2,0.1111],[3,0.1111],[3,0]]},{"through":[[3,0],[3,0.0625],[4,0.0625],[4,0]]},{"through":[[4,0],[4,0.04],[5,0.04],[5,0]]}],"segments":[{"from":[1.47,0.725],"to":[0.56,0.495],"arrows":"end"},{"from":[2.37,0.43],"to":[1.52,0.197],"arrows":"end"},{"from":[3.39,0.31],"to":[2.51,0.085],"arrows":"end"},{"from":[4.29,0.235],"to":[3.49,0.043],"arrows":"end"},{"from":[5.12,0.18],"to":[4.56,0.027],"arrows":"end"}],"texts":[{"at":[1.2,1.12],"text":"f(x) = 1/x²","italic":true},{"at":[1.52,0.745],"text":"1"},{"at":[2.42,0.445],"text":"1/2²"},{"at":[3.42,0.325],"text":"1/3²"},{"at":[4.3,0.25],"text":"1/4²"},{"at":[5.14,0.195],"text":"1/5²"}]}
{{< /apfigure >}}

*The sum of the areas of the rectangles is less than the sum of the area of the first rectangle and the area between the curve $f(x)=1/x^2$ and the $x$-axis for $x\ge1.$ Since the area bounded by the curve is finite, the sum of the areas of the rectangles is also finite.*

We can extend this idea to prove convergence or divergence for many different series. Suppose $\sum_{n=1}^{\infty}a_n$ is a series with positive terms $a_n$ such that there exists a continuous, positive, decreasing function $f$ where $f(n)=a_n$ for all positive integers. Then, as in graph (a) below, for any integer $k\ge2,$ the $k\text{th}$ partial sum $S_k$ satisfies

$$S_k=a_1+a_2+a_3+\cdots+a_k<a_1+\int_1^kf(x)\,dx<a_1+\int_1^{\infty}f(x)\,dx.$$

Therefore, if $\int_1^{\infty}f(x)\,dx$ converges, then the sequence of partial sums $\{S_k\}$ is bounded. Since $\{S_k\}$ is an increasing sequence, if it is also a bounded sequence, then by the Monotone Convergence Theorem, it converges. We conclude that if $\int_1^{\infty}f(x)\,dx$ converges, then the series $\sum_{n=1}^{\infty}a_n$ also converges. On the other hand, from graph (b) below, for any integer $k,$ the $k\text{th}$ partial sum $S_k$ satisfies

$$S_k=a_1+a_2+a_3+\cdots+a_k>\int_1^{k+1}f(x)\,dx.$$

If $\lim_{k\to\infty}\int_1^{k+1}f(x)\,dx=\infty,$ then $\{S_k\}$ is an unbounded sequence and therefore diverges. As a result, the series $\sum_{n=1}^{\infty}a_n$ also diverges. We conclude that if $\int_1^{\infty}f(x)\,dx$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a): a curve labeled y = f(x) falls steeply near the y-axis and levels off toward the x-axis. Six shaded rectangles of width 1, labeled a₁ to a₆, stand on the x-axis from x = 0 to x = 6. The upper right corner of each rectangle is on the curve, and the rest of its top is below the curve.","caption":"(a)","xMin":-0.5,"xMax":7.4,"yMin":-0.5,"yMax":6.3,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false}],"areas":[{"top":3.0,"from":0,"to":1},{"top":1.5,"from":1,"to":2},{"top":1.0,"from":2,"to":3},{"top":0.75,"from":3,"to":4},{"top":0.6,"from":4,"to":5},{"top":0.5,"from":5,"to":6}],"rationals":[{"num":[3],"den":[0,1],"from":0.5,"to":7,"arrows":false}],"polylines":[{"through":[[0,0],[0,3.0],[1,3.0],[1,0]]},{"through":[[1,0],[1,1.5],[2,1.5],[2,0]]},{"through":[[2,0],[2,1.0],[3,1.0],[3,0]]},{"through":[[3,0],[3,0.75],[4,0.75],[4,0]]},{"through":[[4,0],[4,0.6],[5,0.6],[5,0]]},{"through":[[5,0],[5,0.5],[6,0.5],[6,0]]}],"texts":[{"at":[0.95,4.2],"text":"y = f(x)","italic":true},{"at":[0.5,1.5],"text":"a₁","anchor":"middle","italic":true},{"at":[1.5,0.72],"text":"a₂","anchor":"middle","italic":true},{"at":[2.5,0.42],"text":"a₃","anchor":"middle","italic":true},{"at":[3.5,0.28],"text":"a₄","anchor":"middle","italic":true},{"at":[4.5,0.18],"text":"a₅","anchor":"middle","italic":true},{"at":[5.5,0.14],"text":"a₆","anchor":"middle","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b): the same curve labeled y = f(x). Five shaded rectangles of width 1, labeled a₁ to a₅, stand on the x-axis from x = 1 to x = 6. The upper left corner of each rectangle is on the curve, and the rest of its top is above the curve.","caption":"(b)","xMin":-0.5,"xMax":7.4,"yMin":-0.5,"yMax":6.3,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false}],"areas":[{"top":3.0,"from":1,"to":2},{"top":1.5,"from":2,"to":3},{"top":1.0,"from":3,"to":4},{"top":0.75,"from":4,"to":5},{"top":0.6,"from":5,"to":6}],"rationals":[{"num":[3],"den":[0,1],"from":0.5,"to":7,"arrows":false}],"polylines":[{"through":[[1,0],[1,3.0],[2,3.0],[2,0]]},{"through":[[2,0],[2,1.5],[3,1.5],[3,0]]},{"through":[[3,0],[3,1.0],[4,1.0],[4,0]]},{"through":[[4,0],[4,0.75],[5,0.75],[5,0]]},{"through":[[5,0],[5,0.6],[6,0.6],[6,0]]}],"texts":[{"at":[0.95,4.2],"text":"y = f(x)","italic":true},{"at":[1.5,1.3],"text":"a₁","anchor":"middle","italic":true},{"at":[2.5,0.68],"text":"a₂","anchor":"middle","italic":true},{"at":[3.5,0.42],"text":"a₃","anchor":"middle","italic":true},{"at":[4.5,0.26],"text":"a₄","anchor":"middle","italic":true},{"at":[5.5,0.15],"text":"a₅","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*(a) If we can inscribe rectangles inside a region bounded by a curve $y=f(x)$ and the $x$-axis, and the area bounded by those curves for $x\ge1$ is finite, then the sum of the areas of the rectangles is also finite. (b) If a set of rectangles circumscribes the region bounded by $y=f(x)$ and the $x$-axis for $x\ge1$ and the region has infinite area, then the sum of the areas of the rectangles is also infinite.*

{{< callout type="info" >}}
**Integral Test**

Suppose $\sum_{n=1}^{\infty}a_n$ is a series with positive terms $a_n.$ Suppose there exists a function $f$ and a positive integer $N$ such that the following three conditions are satisfied:

1. $f$ is continuous,
2. $f$ is decreasing, and
3. $f(n)=a_n$ for all integers $n\ge N.$

Then

$$\sum_{n=1}^{\infty}a_n\text{ and }\int_N^{\infty}f(x)\,dx$$

both converge or both diverge (see graphs (a) and (b) above).
{{< /callout >}}

Although convergence of $\int_N^{\infty}f(x)\,dx$ implies convergence of the related series $\sum_{n=1}^{\infty}a_n,$ it does not imply that the value of the integral and the series are the same. They may be different, and often are. For example,

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{e}\right)^n=\tfrac{1}{e}+\left(\tfrac{1}{e}\right)^2+\left(\tfrac{1}{e}\right)^3+\cdots$$

is a geometric series with initial term $a=1/e$ and ratio $r=1/e,$ which converges to

$$\cfrac{1/e}{1-(1/e)}=\cfrac{1/e}{(e-1)/e}=\tfrac{1}{e-1}.$$

However, the related integral $\int_1^{\infty}(1/e)^x\,dx$ satisfies

$$\int_1^{\infty}\left(\tfrac{1}{e}\right)^x\,dx=\int_1^{\infty}e^{-x}\,dx=\lim_{b\to\infty}\int_1^be^{-x}\,dx=\lim_{b\to\infty}-e^{-x}\Big|_1^b=\lim_{b\to\infty}\left[-e^{-b}+e^{-1}\right]=\tfrac{1}{e}.$$

### Example: Using the Integral Test

For each of the following series, use the integral test to determine whether the series converges or diverges. Assume that all conditions for the integral test are met.

a. $\sum_{n=1}^{\infty}1/n^3$

b. $\sum_{n=1}^{\infty}1/\sqrt{2n-1}$

**Solution**

a. Compare

$$\sum_{n=1}^{\infty}\tfrac{1}{n^3}\text{ and }\int_1^{\infty}\tfrac{1}{x^3}\,dx.$$

We have

$$\int_1^{\infty}\tfrac{1}{x^3}\,dx=\lim_{b\to\infty}\int_1^b\tfrac{1}{x^3}\,dx=\lim_{b\to\infty}\left[-\tfrac{1}{2x^2}\Big|_1^b\right]=\lim_{b\to\infty}\left[-\tfrac{1}{2b^2}+\tfrac{1}{2}\right]=\tfrac{1}{2}.$$

Thus the integral $\int_1^{\infty}1/x^3\,dx$ converges, and therefore so does the series

$$\sum_{n=1}^{\infty}\tfrac{1}{n^3}.$$

b. Compare

$$\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{2n-1}}\text{ and }\int_1^{\infty}\tfrac{1}{\sqrt{2x-1}}\,dx.$$

Since

$$
\begin{aligned}\int_1^{\infty}\tfrac{1}{\sqrt{2x-1}}\,dx&=\lim_{b\to\infty}\int_1^b\tfrac{1}{\sqrt{2x-1}}\,dx=\lim_{b\to\infty}\sqrt{2x-1}\,\Big|_1^b\\[4pt]&=\lim_{b\to\infty}\left[\sqrt{2b-1}-1\right]=\infty,\end{aligned}
$$

the integral $\int_1^{\infty}1/\sqrt{2x-1}\,dx$ diverges, and therefore

$$\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{2n-1}}$$

diverges.

{{< multiplechoice
  question="Use the integral test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{n}{3n^2+1}$ converges or diverges."
  answer="diverges"
  hint="Compare to the integral $\int_1^{\infty}\tfrac{x}{3x^2+1}\,dx.$"
>}}
converges
diverges
{{< /multiplechoice >}}

## The *p*-Series

The harmonic series $\sum_{n=1}^{\infty}1/n$ and the series $\sum_{n=1}^{\infty}1/n^2$ are both examples of a type of series called a *p*-series.

{{< callout type="info" >}}
**Definition.** For any real number $p,$ the series

$$\sum_{n=1}^{\infty}\tfrac{1}{n^p}$$

is called a ***p*-series**.
{{< /callout >}}

We know the *p*-series converges if $p=2$ and diverges if $p=1.$ What about other values of $p?$ In general, it is difficult, if not impossible, to compute the exact value of most $p$-series. However, we can use the tests presented thus far to prove whether a $p$-series converges or diverges.

If $p<0,$ then $1/n^p\to\infty,$ and if $p=0,$ then $1/n^p\to1.$ Therefore, by the divergence test,

$$\sum_{n=1}^{\infty}1/n^p\text{ diverges if }p\le0.$$

If $p>0,$ then $f(x)=1/x^p$ is a positive, continuous, decreasing function. Therefore, for $p>0,$ we use the integral test, comparing

$$\sum_{n=1}^{\infty}\tfrac{1}{n^p}\text{ and }\int_1^{\infty}\tfrac{1}{x^p}\,dx.$$

We have already considered the case when $p=1.$ Here we consider the case when $p>0,p\ne1.$ For this case,

$$\int_1^{\infty}\tfrac{1}{x^p}\,dx=\lim_{b\to\infty}\int_1^b\tfrac{1}{x^p}\,dx=\lim_{b\to\infty}\tfrac{1}{1-p}x^{1-p}\Big|_1^b=\lim_{b\to\infty}\tfrac{1}{1-p}\left[b^{1-p}-1\right].$$

Because

$$b^{1-p}\to0\text{ if }p>1\text{ and }b^{1-p}\to\infty\text{ if }p<1,$$

we conclude that

$$\int_1^{\infty}\tfrac{1}{x^p}\,dx=\begin{cases}\tfrac{1}{p-1}&\text{if }p>1\\[4pt]\infty&\text{if }p\le1.\end{cases}$$

Therefore, $\sum_{n=1}^{\infty}1/n^p$ converges if $p>1$ and diverges if $0<p<1.$

In summary,

$$\sum_{n=1}^{\infty}\tfrac{1}{n^p}\begin{cases}\text{converges if }p>1\\[4pt]\text{diverges if }p\le1.\end{cases}$$

### Example: Testing for Convergence of *p*-series

For each of the following series, determine whether it converges or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{1}{n^4}$

b. $\sum_{n=1}^{\infty}\tfrac{1}{n^{2/3}}$

**Solution**

a. This is a *p*-series with $p=4>1,$ so the series converges.

b. Since $p=2/3<1,$ the series diverges.

{{< multiplechoice
  question="Does the series $\sum_{n=1}^{\infty}\tfrac{1}{n^{5/4}}$ converge or diverge?"
  answer="converges"
  hint="$p=5/4$"
>}}
converges
diverges
{{< /multiplechoice >}}

## Estimating the Value of a Series

Suppose we know that a series $\sum_{n=1}^{\infty}a_n$ converges and we want to estimate the sum of that series. Certainly we can approximate that sum using any finite sum $\sum_{n=1}^Na_n$ where $N$ is any positive integer. The question we address here is, for a convergent series $\sum_{n=1}^{\infty}a_n,$ how good is the approximation $\sum_{n=1}^Na_n?$ More specifically, if we let

$$R_N=\sum_{n=1}^{\infty}a_n-\sum_{n=1}^Na_n$$

be the remainder when the sum of an infinite series is approximated by the $N\text{th}$ partial sum, how large is $R_N?$ For some types of series, we are able to use the ideas from the integral test to estimate $R_N.$

{{< callout type="info" >}}
**Remainder Estimate from the Integral Test**

Suppose $\sum_{n=1}^{\infty}a_n$ is a convergent series with positive terms. Suppose there exists a function $f$ satisfying the following three conditions:

1. $f$ is continuous,
2. $f$ is decreasing, and
3. $f(n)=a_n$ for all integers $n\ge1.$

Let $S_N$ be the *N*th partial sum of $\sum_{n=1}^{\infty}a_n.$ For all positive integers $N,$

$$S_N+\int_{N+1}^{\infty}f(x)\,dx<\sum_{n=1}^{\infty}a_n<S_N+\int_N^{\infty}f(x)\,dx.$$

In other words, the remainder $R_N=\sum_{n=1}^{\infty}a_n-S_N=\sum_{n=N+1}^{\infty}a_n$ satisfies the following estimate:

$$\int_{N+1}^{\infty}f(x)\,dx<R_N<\int_N^{\infty}f(x)\,dx.$$

This is known as the **remainder estimate**.
{{< /callout >}}

We illustrate the Remainder Estimate from the Integral Test in the graphs below. In particular, by representing the remainder $R_N=a_{N+1}+a_{N+2}+a_{N+3}+\cdots$ as the sum of areas of rectangles, we see that the area of those rectangles is bounded above by $\int_N^{\infty}f(x)\,dx$ and bounded below by $\int_{N+1}^{\infty}f(x)\,dx.$ In other words,

$$R_N=a_{N+1}+a_{N+2}+a_{N+3}+\cdots>\int_{N+1}^{\infty}f(x)\,dx$$

and

$$R_N=a_{N+1}+a_{N+2}+a_{N+3}+\cdots<\int_N^{\infty}f(x)\,dx.$$

We conclude that

$$\int_{N+1}^{\infty}f(x)\,dx<R_N<\int_N^{\infty}f(x)\,dx.$$

Since

$$\sum_{n=1}^{\infty}a_n=S_N+R_N,$$

where $S_N$ is the $N\text{th}$ partial sum, we conclude that

$$S_N+\int_{N+1}^{\infty}f(x)\,dx<\sum_{n=1}^{\infty}a_n<S_N+\int_N^{\infty}f(x)\,dx.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a): a curve labeled y = f(x) falls steeply near the y-axis and levels off toward the x-axis. Four shaded rectangles of width 1 stand on the x-axis from x = N to x = N + 4, labeled a with subscripts N + 1, N + 2, N + 3, and N + 4. The upper right corner of each rectangle is on the curve, and the rest of its top is below the curve.","caption":"(a)","xMin":-0.5,"xMax":7.4,"yMin":-0.5,"yMax":6.3,"unit":44,"grid":false,"tickLabels":false,"areas":[{"top":1.0,"from":2,"to":3},{"top":0.75,"from":3,"to":4},{"top":0.6,"from":4,"to":5},{"top":0.5,"from":5,"to":6}],"rationals":[{"num":[3],"den":[0,1],"from":0.5,"to":7,"arrows":false}],"polylines":[{"through":[[2,0],[2,1.0],[3,1.0],[3,0]]},{"through":[[3,0],[3,0.75],[4,0.75],[4,0]]},{"through":[[4,0],[4,0.6],[5,0.6],[5,0]]},{"through":[[5,0],[5,0.5],[6,0.5],[6,0]]}],"segments":[{"from":[3.07,2.7],"to":[2.51,0.48]},{"from":[3.92,2.03],"to":[3.49,0.32]},{"from":[4.8,1.52],"to":[4.51,0.29]},{"from":[5.71,1.09],"to":[5.52,0.27]}],"xMarks":[{"at":1},{"at":2,"label":"N"},{"at":3,"label":"N + 1"},{"at":4,"label":"N + 2"},{"at":5,"label":"N + 3"},{"at":6,"label":"N + 4"}],"texts":[{"at":[0.95,4.2],"text":"y = f(x)","italic":true},{"at":[2.95,2.8],"text":"a","italic":true},{"at":[2.95,2.8],"text":"N + 1","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[3.8,2.13],"text":"a","italic":true},{"at":[3.8,2.13],"text":"N + 2","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[4.68,1.62],"text":"a","italic":true},{"at":[4.68,1.62],"text":"N + 3","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[5.58,1.19],"text":"a","italic":true},{"at":[5.58,1.19],"text":"N + 4","fontSize":9,"italic":true,"dx":9,"dy":4}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b): the same curve labeled y = f(x). Four shaded rectangles of width 1 stand on the x-axis from x = N + 1 to x = N + 5, labeled a with subscripts N + 1, N + 2, N + 3, and N + 4. The upper left corner of each rectangle is on the curve, and the rest of its top is above the curve.","caption":"(b)","xMin":-0.5,"xMax":8.4,"yMin":-0.5,"yMax":6.3,"unit":44,"grid":false,"tickLabels":false,"areas":[{"top":1.0,"from":3,"to":4},{"top":0.75,"from":4,"to":5},{"top":0.6,"from":5,"to":6},{"top":0.5,"from":6,"to":7}],"rationals":[{"num":[3],"den":[0,1],"from":0.5,"to":8,"arrows":false}],"polylines":[{"through":[[3,0],[3,1.0],[4,1.0],[4,0]]},{"through":[[4,0],[4,0.75],[5,0.75],[5,0]]},{"through":[[5,0],[5,0.6],[6,0.6],[6,0]]},{"through":[[6,0],[6,0.5],[7,0.5],[7,0]]}],"segments":[{"from":[4.07,2.7],"to":[3.51,0.48]},{"from":[4.92,2.03],"to":[4.49,0.32]},{"from":[5.8,1.52],"to":[5.51,0.29]},{"from":[6.71,1.09],"to":[6.52,0.27]}],"xMarks":[{"at":1},{"at":2,"label":"N"},{"at":3,"label":"N + 1"},{"at":4,"label":"N + 2"},{"at":5,"label":"N + 3"},{"at":6,"label":"N + 4"},{"at":7,"label":"N + 5"}],"texts":[{"at":[0.95,4.2],"text":"y = f(x)","italic":true},{"at":[3.95,2.8],"text":"a","italic":true},{"at":[3.95,2.8],"text":"N + 1","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[4.8,2.13],"text":"a","italic":true},{"at":[4.8,2.13],"text":"N + 2","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[5.68,1.62],"text":"a","italic":true},{"at":[5.68,1.62],"text":"N + 3","fontSize":9,"italic":true,"dx":9,"dy":4},{"at":[6.58,1.19],"text":"a","italic":true},{"at":[6.58,1.19],"text":"N + 4","fontSize":9,"italic":true,"dx":9,"dy":4}]}
{{< /apfigure >}}

*Given a continuous, positive, decreasing function $f$ and a sequence of positive terms $a_n$ such that $a_n=f(n)$ for all positive integers $n,$ (a) the areas $a_{N+1}+a_{N+2}+a_{N+3}+\cdots<\int_N^{\infty}f(x)\,dx,$ or (b) the areas $a_{N+1}+a_{N+2}+a_{N+3}+\cdots>\int_{N+1}^{\infty}f(x)\,dx.$ Therefore, the integral is either an overestimate or an underestimate of the error.*

*Source note:* the source draws the rectangles of graph (b) from $x=N$ to $x=N+4.$ A rectangle of area $a_{N+1}=f(N+1)$ whose upper left corner is on the curve starts at $x=N+1,$ so they are drawn here from $x=N+1$ to $x=N+5.$

### Example: Estimating the Value of a Series

Consider the series $\sum_{n=1}^{\infty}1/n^3.$

a. Calculate $S_{10}=\sum_{n=1}^{10}1/n^3$ and estimate the error.

b. Use the remainder estimate to determine the least value of $N$ that guarantees that $S_N$ estimates $\sum_{n=1}^{\infty}1/n^3$ to within $0.001.$

**Solution**

a. Using a calculating utility, we have

$$S_{10}=1+\tfrac{1}{2^3}+\tfrac{1}{3^3}+\tfrac{1}{4^3}+\cdots+\tfrac{1}{10^3}\approx1.19753.$$

By the remainder estimate, we know

$$R_N<\int_N^{\infty}\tfrac{1}{x^3}\,dx.$$

We have

$$\int_N^{\infty}\tfrac{1}{x^3}\,dx=\lim_{b\to\infty}\int_N^b\tfrac{1}{x^3}\,dx=\lim_{b\to\infty}\left[-\tfrac{1}{2x^2}\right]_N^b=\lim_{b\to\infty}\left[-\tfrac{1}{2b^2}+\tfrac{1}{2N^2}\right]=\tfrac{1}{2N^2}.$$

*Source note:* the source prints 10 as the lower limit of the two integrals in this line and then evaluates them from $N;$ the lower limit is written $N$ throughout here.

Therefore, the error is $R_{10}<\tfrac{1}{2(10)^2}=0.005.$

b. Find $N$ such that $R_N<0.001.$ In part a. we showed that $R_N<1/(2N^2).$ Therefore, the remainder $R_N<0.001$ as long as $1/(2N^2)<0.001.$ That is, we need $2N^2>1{,}000.$ Solving this inequality for $N,$ we see that we need $N>22.36.$ To ensure that the remainder is within the desired amount, we need to round up to the nearest integer. Therefore, the least value of $N$ that the estimate guarantees is $N=23.$

*Source note:* the source asks for the least $N$ for which $S_N$ is within $0.001$ of the sum, but this method finds the least $N$ that the remainder estimate guarantees. A direct calculation shows that $S_{22}$ is already that close.

{{< fillin
  question="For $\sum_{n=1}^{\infty}\tfrac{1}{n^4},$ calculate $S_5$ and estimate the error $R_5.$ Enter $S_5,$ rounded to five decimal places."
  answer="1.08035"
  answerForm="decimal"
  answerDisplay="$1.08035$"
  hint="Add the first five terms of the series with a calculator, and round only at the end."
>}}

*Source note:* the value of $S_5$ printed in the source’s answer key is larger than the sum of the whole series, so it cannot be a partial sum of it; the answer here is the one the five terms give.

{{< fillin
  question="For $\sum_{n=1}^{\infty}\tfrac{1}{n^4},$ use the remainder estimate to find an upper bound for the error $R_5.$ Enter the exact value of the bound the estimate gives."
  answer="\frac{1}{375}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{375}$"
  hint="Use the remainder estimate $R_N<\int_N^{\infty}1/x^4\,dx.$"
>}}

## Key concepts

- If $\lim_{n\to\infty}a_n\ne0,$ then the series $\sum_{n=1}^{\infty}a_n$ diverges.
- If $\lim_{n\to\infty}a_n=0,$ the series $\sum_{n=1}^{\infty}a_n$ may converge or diverge.
- If $\sum_{n=1}^{\infty}a_n$ is a series with positive terms $a_n$ and $f$ is a continuous, decreasing function such that $f(n)=a_n$ for all positive integers $n,$ then $\sum_{n=1}^{\infty}a_n$ and $\int_1^{\infty}f(x)\,dx$ either both converge or both diverge. Furthermore, if $\sum_{n=1}^{\infty}a_n$ converges, then the $N\text{th}$ partial sum approximation $S_N$ is accurate up to an error $R_N$ where $\int_{N+1}^{\infty}f(x)\,dx<R_N<\int_N^{\infty}f(x)\,dx.$
- The *p*-series $\sum_{n=1}^{\infty}1/n^p$ converges if $p>1$ and diverges if $p\le1.$

## Key equations

| | |
| :--- | :--- |
| **Divergence test** | $\text{If }a_n\nrightarrow0\text{ as }n\to\infty,\ \sum\limits_{n=1}^{\infty}a_n\text{ diverges}.$ |
| ***p*-series** | $\sum\limits_{n=1}^{\infty}\tfrac{1}{n^p}\begin{cases}\text{converges if }p>1\\[4pt]\text{diverges if }p\le1\end{cases}$ |
| **Remainder estimate from the integral test** | $\int_{N+1}^{\infty}f(x)\,dx<R_N<\int_N^{\infty}f(x)\,dx$ |

## Key terms

- **divergence test** — if $\lim_{n\to\infty}a_n\ne0,$ then the series $\sum_{n=1}^{\infty}a_n$ diverges
- **integral test** — for a series $\sum_{n=1}^{\infty}a_n$ with positive terms $a_n,$ if there exists a continuous, decreasing function $f$ such that $f(n)=a_n$ for all positive integers $n,$ then $\sum_{n=1}^{\infty}a_n$ and $\int_1^{\infty}f(x)\,dx$ either both converge or both diverge
- ***p*-series** — a series of the form $\sum_{n=1}^{\infty}1/n^p$
- **remainder estimate** — for a series $\sum_{n=1}^{\infty}a_n$ with positive terms $a_n$ and a continuous, decreasing function $f$ such that $f(n)=a_n$ for all positive integers $n,$ the remainder $R_N=\sum_{n=1}^{\infty}a_n-\sum_{n=1}^Na_n$ satisfies the following estimate: $\int_{N+1}^{\infty}f(x)\,dx<R_N<\int_N^{\infty}f(x)\,dx$

## Practice

### Use the divergence test to demonstrate that a series diverges

In the questions about a limit in this group, choose $\infty$ for terms that increase without bound, and “does not exist” for terms that approach neither a number nor $\infty.$

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{n}{5n^2-3},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$0$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$0$
$\tfrac{1}{5}$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{n}{5n^2-3}?$"
  answer="the divergence test does not apply"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{(2n+1)(n-1)}{(n+1)^2},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$2$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$1$
$2$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{(2n+1)(n-1)}{(n+1)^2}?$"
  answer="the series diverges"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{2^n}{3^{n/2}},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$\infty$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$0$
$\tfrac{2}{\sqrt{3}}$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{2^n}{3^{n/2}}?$"
  answer="the series diverges"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=e^{-2/n},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$1$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$0$
$\tfrac{1}{e^2}$
$1$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=e^{-2/n}?$"
  answer="the series diverges"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tan n,$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="does not exist"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$0$
$\tfrac{\pi}{2}$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tan n?$"
  answer="the series diverges"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\left(1-\tfrac{1}{n}\right)^{2n},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$\tfrac{1}{e^2}$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$\tfrac{1}{e^2}$
$1$
$e^2$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\left(1-\tfrac{1}{n}\right)^{2n}?$"
  answer="the series diverges"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{(\ln n)^2}{\sqrt{n}},$ find $\lim_{n\to\infty}a_n$ or state that it does not exist."
  answer="$0$"
  hint="Decide which parts of $a_n$ settle its size when $n$ is large: compare growth rates, rewrite the expression, or use L’Hôpital’s rule where the form is indeterminate."
>}}
$0$
$8$
$\infty$
does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="What does the divergence test tell us about the series $\sum_{n=1}^{\infty}a_n$ with $a_n=\tfrac{(\ln n)^2}{\sqrt{n}}?$"
  answer="the divergence test does not apply"
  hint="The divergence test draws a conclusion only from terms that fail to approach $0.$"
>}}
the series diverges
the divergence test does not apply
{{< /multiplechoice >}}

### Use the integral test to determine the convergence of a series

{{< multiplechoice
  question="State whether the $p$-series $\sum_{n=1}^{\infty}\tfrac{1}{n\sqrt{n}}$ converges."
  answer="converges"
  hint="Write each term as a single power of $n$ in the form $\tfrac{1}{n^p},$ and compare $p$ with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the $p$-series $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt[3]{n^4}}$ converges."
  answer="converges"
  hint="Write each term as a single power of $n$ in the form $\tfrac{1}{n^p},$ and compare $p$ with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the $p$-series $\sum_{n=1}^{\infty}\tfrac{n^{\pi}}{n^{2e}}$ converges."
  answer="converges"
  hint="Write each term as a single power of $n$ in the form $\tfrac{1}{n^p},$ and compare $p$ with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the integral test to determine whether the sum $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt[3]{n+5}}$ converges."
  answer="diverges"
  hint="Replace $n$ by $x$ in the general term, and decide whether the improper integral of that function from $1$ to $\infty$ is finite."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the integral test to determine whether the sum $\sum_{n=1}^{\infty}\tfrac{2n}{1+n^4}$ converges."
  answer="converges"
  hint="Replace $n$ by $x$ in the general term, and decide whether the improper integral of that function from $1$ to $\infty$ is finite."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the integral test to determine whether the sum $\sum_{n=1}^{\infty}\tfrac{n}{1+n^2}$ converges."
  answer="diverges"
  hint="Replace $n$ by $x$ in the general term, and decide whether the improper integral of that function from $1$ to $\infty$ is finite."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $\sum_{n=2}^{\infty}\tfrac{1}{n(\ln n)^p}$ converge if $p$ is large enough? If so, for which $p?$"
  answer="It converges for $p>1$ and for no other $p.$"
  hint="Use the integral test with a change of variable, and see what kind of integral the substitution leaves."
>}}
It converges for $p>0$ and for no other $p.$
It converges for $p\ge1$ and for no other $p.$
It converges for $p>1$ and for no other $p.$
It does not converge for any $p.$
{{< /multiplechoice >}}

{{< fillin
  question="Express the sum $\sum_{n=1}^{\infty}2^{-\ln n}$ as a $p$-series, $\sum_{n=1}^{\infty}\tfrac{1}{n^p}.$ Enter the exact value of $p.$"
  answer="\ln(2)"
  answerForm="exact"
  answerDisplay="$\ln2$"
  hint="Write the base of the exponential as a power of $e,$ and then use $e^{\ln n}=n.$"
>}}

{{< multiplechoice
  question="Express the sum $\sum_{n=1}^{\infty}2^{-\ln n}$ as a $p$-series and determine whether it converges."
  answer="diverges"
  hint="Compare the exponent $p$ with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Express the sum $\sum_{n=1}^{\infty}n2^{-2\ln n}$ as a $p$-series, $\sum_{n=1}^{\infty}\tfrac{1}{n^p}.$ Enter the exact value of $p.$"
  answer="2\ln(2)-1"
  answerForm="exact"
  answerDisplay="$2\ln2-1$"
  hint="Write the exponential factor as a power of $n$ first, and then combine it with the factor $n$ in front."
>}}

{{< multiplechoice
  question="Express the sum $\sum_{n=1}^{\infty}n2^{-2\ln n}$ as a $p$-series and determine whether it converges."
  answer="diverges"
  hint="Compare the exponent $p$ with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

### Estimate the value of a series by finding bounds on its remainder term

{{< fillin
  question="Use the estimate $R_N\le\int_N^{\infty}f(t)\,dt$ to find an upper bound for the remainder $R_N=\sum_{n=1}^{\infty}a_n-\sum_{n=1}^Na_n$ where $a_n=f(n),$ for the partial sum $\sum_{n=1}^{1{,}000}\tfrac{1}{n^2}.$ Enter the bound the estimate gives."
  answer="0.001"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.001$"
  hint="Read $N$ off the partial sum, and evaluate the improper integral that starts at that $N.$"
>}}

{{< fillin
  question="Use the estimate $R_N\le\int_N^{\infty}f(t)\,dt$ to find an upper bound for the remainder $R_N=\sum_{n=1}^{\infty}a_n-\sum_{n=1}^Na_n$ where $a_n=f(n),$ for the partial sum $\sum_{n=1}^{1{,}000}\tfrac{1}{1+n^2}.$ Enter the exact value of the bound the estimate gives. Type 1000 without a comma."
  answer="\frac{\pi}{2}-\tan^{-1}(1000)"
  answerForm="exact"
  answerDisplay="$\tfrac{\pi}{2}-\tan^{-1}(1{,}000)$"
  hint="The antiderivative is an inverse trigonometric function; recall what it approaches as $t\to\infty.$"
>}}

{{< fillin
  question="Find the minimum value of $N$ such that the remainder estimate $\int_{N+1}^{\infty}f<R_N<\int_N^{\infty}f$ guarantees that $\sum_{n=1}^Na_n$ estimates $\sum_{n=1}^{\infty}a_n,$ accurate to within the given error: $a_n=\tfrac{1}{n^2},$ error $<10^{-4}.$ Enter the smallest whole number $N$ for which $\int_N^{\infty}f<10^{-4}.$"
  answer="10001"
  answerForm="whole-number"
  answerDisplay="$10{,}001$"
  hint="Evaluate the integral in terms of $N,$ solve the inequality, and notice that it is strict."
>}}

{{< fillin
  question="Find the minimum value of $N$ such that the remainder estimate $\int_{N+1}^{\infty}f<R_N<\int_N^{\infty}f$ guarantees that $\sum_{n=1}^Na_n$ estimates $\sum_{n=1}^{\infty}a_n,$ accurate to within the given error: $a_n=\tfrac{1}{1+n^2},$ error $<10^{-3}.$ Enter the smallest whole number $N$ for which $\int_N^{\infty}f<10^{-3}.$"
  answer="1000"
  answerForm="whole-number"
  answerDisplay="$1{,}000$"
  hint="Evaluate the integral in terms of $N,$ solve the inequality with a calculator in radian mode, and test the whole numbers on both sides of the solution."
>}}

{{< fillin
  question="Find a value of $N$ such that $R_N$ is smaller than the desired error: $a_n=\tfrac{1}{e^n},$ error $<10^{-5}.$ Enter the smallest whole number $N$ for which the remainder estimate’s upper bound $\int_N^{\infty}\tfrac{dx}{e^x}$ is less than $10^{-5}.$"
  answer="12"
  answerForm="whole-number"
  answerDisplay="$12$"
  hint="Evaluate the integral in terms of $N,$ and take logarithms to solve the inequality."
>}}

{{< fillin
  question="Let $N$ be the smallest whole number for which $\int_N^{\infty}\tfrac{dx}{e^x}<10^{-5}.$ Compute the corresponding sum $\sum_{n=1}^N\tfrac{1}{e^n}$ and compare it to the given estimate of the infinite series, $\sum_{n=1}^{\infty}\tfrac{1}{e^n}=\tfrac{1}{e-1}=0.581976\ldots.$ Enter the sum. Round to six decimal places."
  answer="0.581973"
  answerForm="decimal"
  answerDisplay="$0.581973$"
  hint="Find $N$ first; the sum is a finite geometric sum, or you can add its terms with a calculator."
>}}

{{< fillin
  question="Find a value of $N$ such that $R_N$ is smaller than the desired error: $a_n=1/n^4,$ error $<10^{-4}.$ Enter the smallest whole number $N$ for which the remainder estimate’s upper bound $\int_N^{\infty}\tfrac{dx}{x^4}$ is less than $10^{-4}.$"
  answer="15"
  answerForm="whole-number"
  answerDisplay="$15$"
  hint="Evaluate the integral in terms of $N,$ and take a cube root to solve the inequality."
>}}

{{< fillin
  question="Let $N$ be the smallest whole number for which $\int_N^{\infty}\tfrac{dx}{x^4}<10^{-4}.$ Compute the corresponding sum $\sum_{n=1}^N1/n^4$ and compare it to the given estimate of the infinite series, $\sum_{n=1}^{\infty}1/n^4=\pi^4/90=1.08232\ldots.$ Enter the sum, rounded to five decimal places."
  answer="1.08223"
  answerForm="decimal"
  answerDisplay="$1.08223$"
  hint="Find $N$ first, then add that many terms with a calculator and round only at the end."
>}}

*Source note:* the value of this partial sum printed in the source’s answer key includes more terms than the $N$ it names; the answer here is the sum of exactly $N$ terms.

{{< fillin
  question="Find the limit as $n\to\infty$ of $\tfrac{1}{n}+\tfrac{1}{n+1}+\cdots+\tfrac{1}{2n}.$ Enter the exact value."
  answer="\ln(2)"
  answerForm="exact"
  answerDisplay="$\ln(2)$"
  hint="Compare to $\int_n^{2n}\tfrac{1}{t}\,dt.$"
>}}

{{< fillin
  question="In certain applications of probability, such as the so-called Watterson estimator for predicting mutation rates in population genetics, it is important to have an accurate estimate of the number $H_k=\left(1+\tfrac{1}{2}+\tfrac{1}{3}+\cdots+\tfrac{1}{k}\right).$ Recall that $T_k=H_k-\ln k$ is decreasing. Compute $T=\lim_{k\to\infty}T_k$ to four decimal places."
  answer="0.5772"
  answerForm="decimal"
  answerDisplay="$0.5772$"
  hint="$\tfrac{1}{k+1}<\int_k^{k+1}\tfrac{1}{x}\,dx.$ Use a computer or calculator to evaluate $T_k$ for larger and larger $k$ until the first four decimal places settle."
>}}

{{< multiplechoice
  question="The simplest way to shuffle cards is to take the top card and insert it at a random place in the deck, called top random insertion, and then repeat. We will consider a deck to be randomly shuffled once enough top random insertions have been made that the card originally at the bottom has reached the top and then been randomly inserted. If the deck has $n$ cards, then the probability that the insertion will be below the card initially at the bottom (call this card $B)$ is $1/n.$ Thus the expected number of top random insertions before $B$ is no longer at the bottom is $n.$ Once one card is below $B,$ there are two places below $B$ and the probability that a randomly inserted card will fall below $B$ is $2/n.$ The expected number of top random insertions before this happens is $n/2.$ The two cards below $B$ are now in random order. Continuing this way, find a formula for the expected number of top random insertions needed to consider the deck to be randomly shuffled."
  answer="$n\left(1+\tfrac{1}{2}+\cdots+\tfrac{1}{n}\right)$"
  hint="Write the expected number of insertions for each stage in turn, and reread when the deck counts as randomly shuffled."
>}}
$1+\tfrac{1}{2}+\cdots+\tfrac{1}{n-1}$
$n\left(1+\tfrac{1}{2}+\cdots+\tfrac{1}{n-1}\right)$
$1+\tfrac{1}{2}+\cdots+\tfrac{1}{n}$
$n\left(1+\tfrac{1}{2}+\cdots+\tfrac{1}{n}\right)$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.3: The Divergence and Integral Tests](https://openstax.org/books/calculus-volume-2/pages/5-3-the-divergence-and-integral-tests) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec: the curve $y=f(x),$ which the source draws without a formula, is fitted to its art, in the second graph for the remainder estimate the rectangles start at $x=N+1$ where the source starts them at $x=N$ (a note marks it), fractions in the graphs’ labels are set on one line, and each pair of side-by-side graphs is set as two graphs. Cross-references to numbered figures are reworded to point to them in place, and the three numbered conditions of each theorem are numbered 1 to 3. The statement that opens the divergence test, the range of $k$ in the inequality for the harmonic series and in the bounds on two partial sums, and the question in part b. of the example on estimating the value of a series are corrected, each with a note, and a hyphen is supplied in “$x$-axis.” In that example, the lower limit of two integrals is corrected, and the bound on the error of $S_{10}$ is written with a fraction bar. Each checkpoint is an interactive component; the checkpoint on estimating a series is asked as two questions, with the rounding stated and the bound asked exactly, and its printed partial sum is corrected. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. Each divergence-test exercise is asked as two questions, the limit and what the test says about the series; the reason the test does not apply, the value of $p$ in the exercises stated as $p$-series, and the integral compared with are not asked. Each exercise on writing a sum as a $p$-series asks for $p$ and then for the verdict, and the hint printed with the first of them, which gives the exponent, is replaced. The exercises on a remainder ask for the bound the estimate gives, exactly where it is not a decimal; the exercises that ask for a value of $N$ ask for the smallest whole number that puts the estimate’s upper bound below the stated error, because any larger number also works; the partial sums that go with them are asked to a stated number of decimal places, one printed partial sum is corrected, and the comparison with the infinite sum is not asked. The hint of the exercise on $H_k-\ln k$ has a sentence added, and the card-shuffling exercise is asked as a choice among formulas. Not asked: the exercises on $\tfrac{1}{n^{1.01}}$ and on a fast computer summing $\tfrac{1}{n\ln n},$ whose answers are too large to enter, and the exercise that asks for a proof about where $f$ must be decreasing.</small>
