---
title: Infinite Series
description: >-
  The sum of an infinite series, geometric series, and telescoping series — adapted from OpenStax Calculus Volume 2, Section 5.2.
source_section: "5.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning of the sum of an infinite series.
- Calculate the sum of a geometric series.
- Evaluate a telescoping series.
{{< /callout >}}

We have seen that a sequence is an ordered set of terms. If you add these terms together, you get a series. In this section we define an infinite series and show how series are related to sequences. We also define what it means for a series to converge or diverge. We introduce one of the most important types of series: the geometric series. We will use geometric series in the next chapter to write certain functions as polynomials with an infinite number of terms. This process is important because it allows us to evaluate, differentiate, and integrate complicated functions by using polynomials that are easier to handle. We also discuss the harmonic series, arguably the most interesting divergent series because it just fails to converge.

## Sums and Series

An infinite series is a sum of infinitely many terms and is written in the form

$$\sum_{n=1}^{\infty}a_n=a_1+a_2+a_3+\cdots.$$

But what does this mean? We cannot add an infinite number of terms in the same way we can add a finite number of terms. Instead, the value of an infinite series is defined in terms of the *limit* of partial sums. A partial sum of an infinite series is a finite sum of the form

$$\sum_{n=1}^{k}a_n=a_1+a_2+a_3+\cdots+a_k.$$

To see how we use partial sums to evaluate infinite series, consider the following example. Suppose oil is seeping into a lake such that $1{,}000$ gallons enters the lake the first week. During the second week, an additional $500$ gallons of oil enters the lake. The third week, $250$ more gallons enters the lake. Assume this pattern continues such that each week half as much oil enters the lake as did the previous week. If this continues forever, what can we say about the amount of oil in the lake? Will the amount of oil continue to get arbitrarily large, or is it possible that it approaches some finite amount? To answer this question, we look at the amount of oil in the lake after $k$ weeks. Letting $S_k$ denote the amount of oil in the lake (measured in thousands of gallons) after $k$ weeks, we see that

$$
\begin{array}{l}
S_1=1 \\[4pt]
S_2=1+0.5=1+\tfrac{1}{2} \\[4pt]
S_3=1+0.5+0.25=1+\tfrac{1}{2}+\tfrac{1}{4} \\[4pt]
S_4=1+0.5+0.25+0.125=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8} \\[4pt]
S_5=1+0.5+0.25+0.125+0.0625=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}+\tfrac{1}{16}.
\end{array}
$$

Looking at this pattern, we see that the amount of oil in the lake (in thousands of gallons) after $k$ weeks is

$$S_k=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}+\tfrac{1}{16}+\cdots+\tfrac{1}{2^{k-1}}=\sum_{n=1}^{k}\left(\tfrac{1}{2}\right)^{n-1}.$$

We are interested in what happens as $k\to\infty.$ Symbolically, the amount of oil in the lake as $k\to\infty$ is given by the infinite series

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1}=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}+\tfrac{1}{16}+\cdots.$$

At the same time, as $k\to\infty,$ the amount of oil in the lake can be calculated by evaluating $\lim_{k\to\infty}S_k.$ Therefore, the behavior of the infinite series can be determined by looking at the behavior of the sequence of partial sums $\{S_k\}.$ If the sequence of partial sums $\{S_k\}$ converges, we say that the infinite series converges, and its sum is given by $\lim_{k\to\infty}S_k.$ If the sequence $\{S_k\}$ diverges, we say the infinite series diverges. We now turn our attention to determining the limit of this sequence $\{S_k\}.$

First, simplifying some of these partial sums, we see that

$$
\begin{array}{l}
S_1=1 \\[4pt]
S_2=1+\tfrac{1}{2}=\tfrac{3}{2} \\[4pt]
S_3=1+\tfrac{1}{2}+\tfrac{1}{4}=\tfrac{7}{4} \\[4pt]
S_4=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}=\tfrac{15}{8} \\[4pt]
S_5=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}+\tfrac{1}{16}=\tfrac{31}{16}.
\end{array}
$$

Plotting some of these values in the graph below, it appears that the sequence $\{S_k\}$ could be approaching 2.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Five points of the sequence of partial sums, plotted at n = 1, 2, 3, 4, and 5 with heights 1, 1.5, 1.75, 1.875, and 1.9375. The points rise by smaller and smaller steps toward the height 2.","xMin":-0.5,"xMax":5.9,"yMin":-0.3,"yMax":2.6,"xUnit":42,"yUnit":80,"grid":false,"tickLabels":true,"xLabel":"n","yLabel":"S_{n}","points":[{"at":[1,1.0]},{"at":[2,1.5]},{"at":[3,1.75]},{"at":[4,1.875]},{"at":[5,1.9375]}]}
{{< /apfigure >}}

*The graph shows the sequence of partial sums $\{S_k\}.$ It appears that the sequence is approaching the value $2.$*

*Source note:* the source’s graph starts one partial sum late, with $\tfrac{3}{2}$ plotted at $1.$ The points here are the values of $S_1$ to $S_5$ listed above.

Let’s look for more convincing evidence. In the following table, we list the values of $S_k$ for several values of $k.$

| $k$ | $5$ | $10$ | $15$ | $20$ |
| :--- | :--- | :--- | :--- | :--- |
| $S_k$ | $1.9375$ | $1.998$ | $1.999939$ | $1.999998$ |

These data supply more evidence suggesting that the sequence $\{S_k\}$ converges to $2.$ Later we will provide an analytic argument that can be used to prove that $\lim_{k\to\infty}S_k=2.$ For now, we rely on the numerical and graphical data to convince ourselves that the sequence of partial sums does actually converge to $2.$ Since this sequence of partial sums converges to $2,$ we say the infinite series converges to $2$ and write

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1}=2.$$

Returning to the question about the oil in the lake, since this infinite series converges to $2,$ we conclude that the amount of oil in the lake will get arbitrarily close to $2{,}000$ gallons as the amount of time gets sufficiently large.

This series is an example of a geometric series. We discuss geometric series in more detail later in this section. First, we summarize what it means for an infinite series to converge.

{{< callout type="info" >}}
**Definition.** An **infinite series** is an expression of the form

$$\sum_{n=1}^{\infty}a_n=a_1+a_2+a_3+\cdots.$$

For each positive integer $k,$ the sum

$$S_k=\sum_{n=1}^{k}a_n=a_1+a_2+a_3+\cdots+a_k$$

is called the $k\text{th}$ **partial sum** of the infinite series. The partial sums form a sequence $\{S_k\}.$ If the sequence of partial sums converges to a real number $S,$ the infinite series converges. If we can describe the **convergence of a series** to $S,$ we call $S$ the sum of the series, and we write

$$\sum_{n=1}^{\infty}a_n=S.$$

If the sequence of partial sums diverges, we have the **divergence of a series**.
{{< /callout >}}

Note that the index for a series need not begin with $n=1$ but can begin with any value. For example, the series

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1}$$

can also be written as

$$\sum_{n=0}^{\infty}\left(\tfrac{1}{2}\right)^{n}\quad\text{or}\quad\sum_{n=5}^{\infty}\left(\tfrac{1}{2}\right)^{n-5}.$$

Often it is convenient for the index to begin at $1,$ so if for some reason it begins at a different value, we can reindex by making a change of variables. For example, consider the series

$$\sum_{n=2}^{\infty}\tfrac{1}{n^2}.$$

By introducing the variable $m=n-1,$ so that $n=m+1,$ we can rewrite the series as

$$\sum_{m=1}^{\infty}\tfrac{1}{(m+1)^2}.$$

### Example: Evaluating Limits of Sequences of Partial Sums

For each of the following series, use the sequence of partial sums to determine whether the series converges or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{n}{n+1}$

b. $\sum_{n=1}^{\infty}(-1)^n$

c. $\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}$

**Solution**

a. The sequence of partial sums $\{S_k\}$ satisfies

$$
\begin{array}{l}
S_1=\tfrac{1}{2} \\[4pt]
S_2=\tfrac{1}{2}+\tfrac{2}{3} \\[4pt]
S_3=\tfrac{1}{2}+\tfrac{2}{3}+\tfrac{3}{4} \\[4pt]
S_4=\tfrac{1}{2}+\tfrac{2}{3}+\tfrac{3}{4}+\tfrac{4}{5}.
\end{array}
$$

Notice that each term added is greater than $1/2.$ As a result, we see that

$$
\begin{array}{l}
S_1=\tfrac{1}{2} \\[4pt]
S_2=\tfrac{1}{2}+\tfrac{2}{3}>\tfrac{1}{2}+\tfrac{1}{2}=2\left(\tfrac{1}{2}\right) \\[4pt]
S_3=\tfrac{1}{2}+\tfrac{2}{3}+\tfrac{3}{4}>\tfrac{1}{2}+\tfrac{1}{2}+\tfrac{1}{2}=3\left(\tfrac{1}{2}\right) \\[4pt]
S_4=\tfrac{1}{2}+\tfrac{2}{3}+\tfrac{3}{4}+\tfrac{4}{5}>\tfrac{1}{2}+\tfrac{1}{2}+\tfrac{1}{2}+\tfrac{1}{2}=4\left(\tfrac{1}{2}\right).
\end{array}
$$

From this pattern we can see that $S_k>k\left(\tfrac{1}{2}\right)$ for every integer $k>1.$ Therefore, $\{S_k\}$ is unbounded and consequently, diverges. Therefore, the infinite series $\sum_{n=1}^{\infty}n/(n+1)$ diverges.

*Source note:* the source states this inequality for every integer $k,$ but at $k=1$ the two sides are equal, as the first line above shows.

b. The sequence of partial sums $\{S_k\}$ satisfies

$$
\begin{array}{l}
S_1=-1 \\[4pt]
S_2=-1+1=0 \\[4pt]
S_3=-1+1-1=-1 \\[4pt]
S_4=-1+1-1+1=0.
\end{array}
$$

From this pattern we can see the sequence of partial sums is

$$\{S_k\}=\{-1,0,-1,0,\ldots\}.$$

Since this sequence diverges, the infinite series $\sum_{n=1}^{\infty}(-1)^n$ diverges.

c. The sequence of partial sums $\{S_k\}$ satisfies

$$
\begin{array}{l}
S_1=\tfrac{1}{1\cdot2}=\tfrac{1}{2} \\[4pt]
S_2=\tfrac{1}{1\cdot2}+\tfrac{1}{2\cdot3}=\tfrac{1}{2}+\tfrac{1}{6}=\tfrac{2}{3} \\[4pt]
S_3=\tfrac{1}{1\cdot2}+\tfrac{1}{2\cdot3}+\tfrac{1}{3\cdot4}=\tfrac{1}{2}+\tfrac{1}{6}+\tfrac{1}{12}=\tfrac{3}{4} \\[4pt]
S_4=\tfrac{1}{1\cdot2}+\tfrac{1}{2\cdot3}+\tfrac{1}{3\cdot4}+\tfrac{1}{4\cdot5}=\tfrac{4}{5} \\[4pt]
S_5=\tfrac{1}{1\cdot2}+\tfrac{1}{2\cdot3}+\tfrac{1}{3\cdot4}+\tfrac{1}{4\cdot5}+\tfrac{1}{5\cdot6}=\tfrac{5}{6}.
\end{array}
$$

From this pattern, we can see that the $k\text{th}$ partial sum is given by the explicit formula

$$S_k=\tfrac{k}{k+1}.$$

Since $k/(k+1)\to1,$ we conclude that the sequence of partial sums converges, and therefore the infinite series converges to $1.$ We have

$$\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}=1.$$

{{< multiplechoice
  question="Determine whether the series $\sum_{n=1}^{\infty}(n+1)/n$ converges or diverges."
  answer="diverges"
  hint="Look at the sequence of partial sums."
>}}
converges
diverges
{{< /multiplechoice >}}

## The Harmonic Series

A useful series to know about is the **harmonic series**. The harmonic series is defined as

$$\sum_{n=1}^{\infty}\tfrac{1}{n}=1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}+\cdots.$$

This series is interesting because it diverges, but it diverges very slowly. By this we mean that the terms in the sequence of partial sums $\{S_k\}$ approach infinity, but do so very slowly. We will show that the series diverges, but first we illustrate the slow growth of the terms in the sequence $\{S_k\}$ in the following table.

| $k$ | $10$ | $100$ | $1{,}000$ | $10{,}000$ | $100{,}000$ | $1{,}000{,}000$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $S_k$ | $2.92897$ | $5.18738$ | $7.48547$ | $9.78761$ | $12.09015$ | $14.39273$ |

Even after $1{,}000{,}000$ terms, the partial sum is still relatively small. From this table, it is not clear that this series actually diverges. However, we can show analytically that the sequence of partial sums diverges, and therefore the series diverges.

To show that the sequence of partial sums diverges, we show that the sequence of partial sums is unbounded. We begin by writing the first several partial sums:

$$
\begin{array}{l}
S_1=1 \\[4pt]
S_2=1+\tfrac{1}{2} \\[4pt]
S_3=1+\tfrac{1}{2}+\tfrac{1}{3} \\[4pt]
S_4=1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}.
\end{array}
$$

Notice that for the last two terms in $S_4,$

$$\tfrac{1}{3}+\tfrac{1}{4}>\tfrac{1}{4}+\tfrac{1}{4}.$$

Therefore, we conclude that

$$S_4>1+\tfrac{1}{2}+\left(\tfrac{1}{4}+\tfrac{1}{4}\right)=1+\tfrac{1}{2}+\tfrac{1}{2}=1+2\left(\tfrac{1}{2}\right).$$

Using the same idea for $S_8,$ we see that

$$
\begin{aligned}
S_8 & =1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}+\tfrac{1}{5}+\tfrac{1}{6}+\tfrac{1}{7}+\tfrac{1}{8} \\[4pt]
& >1+\tfrac{1}{2}+\left(\tfrac{1}{4}+\tfrac{1}{4}\right)+\left(\tfrac{1}{8}+\tfrac{1}{8}+\tfrac{1}{8}+\tfrac{1}{8}\right) \\[4pt]
& =1+\tfrac{1}{2}+\tfrac{1}{2}+\tfrac{1}{2}=1+3\left(\tfrac{1}{2}\right).
\end{aligned}
$$

From this pattern, we see that $S_1=1,$ $S_2=1+1/2,$ $S_4>1+2(1/2),$ and $S_8>1+3(1/2).$ More generally, it can be shown that $S_{2^j}>1+j(1/2)$ for all $j>1.$ Since $1+j(1/2)\to\infty,$ we conclude that the sequence $\{S_k\}$ is unbounded and therefore diverges. In the previous section, we stated that convergent sequences are bounded. Consequently, since $\{S_k\}$ is unbounded, it diverges. Thus, the harmonic series diverges.

## Algebraic Properties of Convergent Series

Since the sum of a convergent infinite series is defined as a limit of a sequence, the algebraic properties for series listed below follow directly from the algebraic properties for sequences.

{{< callout type="info" >}}
**Algebraic Properties of Convergent Series.** Let $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ be convergent series. Then the following algebraic properties hold.

1. The series $\sum_{n=1}^{\infty}(a_n+b_n)$ converges and $\sum_{n=1}^{\infty}(a_n+b_n)=\sum_{n=1}^{\infty}a_n+\sum_{n=1}^{\infty}b_n.$ (Sum Rule)
2. The series $\sum_{n=1}^{\infty}(a_n-b_n)$ converges and $\sum_{n=1}^{\infty}(a_n-b_n)=\sum_{n=1}^{\infty}a_n-\sum_{n=1}^{\infty}b_n.$ (Difference Rule)
3. For any real number $c,$ the series $\sum_{n=1}^{\infty}ca_n$ converges and $\sum_{n=1}^{\infty}ca_n=c\sum_{n=1}^{\infty}a_n.$ (Constant Multiple Rule)
{{< /callout >}}

### Example: Using Algebraic Properties of Convergent Series

Evaluate

$$\sum_{n=1}^{\infty}\left[\tfrac{3}{n(n+1)}+\left(\tfrac{1}{2}\right)^{n-2}\right].$$

**Solution**

We showed earlier that

$$\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}=1$$

and

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1}=2.$$

Since both of those series converge, we can apply the algebraic properties of convergent series above to evaluate

$$\sum_{n=1}^{\infty}\left[\tfrac{3}{n(n+1)}+\left(\tfrac{1}{2}\right)^{n-2}\right].$$

Using the sum rule, write

$$\sum_{n=1}^{\infty}\left[\tfrac{3}{n(n+1)}+\left(\tfrac{1}{2}\right)^{n-2}\right]=\sum_{n=1}^{\infty}\tfrac{3}{n(n+1)}+\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-2}.$$

Then, using the constant multiple rule and the sums above, we can conclude that

$$
\begin{aligned}
\sum_{n=1}^{\infty}\tfrac{3}{n(n+1)}+\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-2} & =3\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}+\left(\tfrac{1}{2}\right)^{-1}\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1} \\[4pt]
& =3(1)+\left(\tfrac{1}{2}\right)^{-1}(2)=3+2(2)=7.
\end{aligned}
$$

{{< fillin
  question="Evaluate $\sum_{n=1}^{\infty}\tfrac{5}{2^{n-1}}.$"
  answer="10"
  answerForm="decimal"
  hint="Rewrite as $\sum_{n=1}^{\infty}5\left(\tfrac{1}{2}\right)^{n-1}.$"
>}}

## Geometric Series

A **geometric series** is any series that we can write in the form

$$a+ar+ar^2+ar^3+\cdots=\sum_{n=1}^{\infty}ar^{n-1}.$$

Because the ratio of each term in this series to the previous term is $r,$ the number $r$ is called the ratio. We refer to $a$ as the initial term because it is the first term in the series. For example, the series

$$\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^{n-1}=1+\tfrac{1}{2}+\tfrac{1}{4}+\tfrac{1}{8}+\cdots$$

is a geometric series with initial term $a=1$ and ratio $r=1/2.$

In general, when does a geometric series converge? Consider the geometric series

$$\sum_{n=1}^{\infty}ar^{n-1}$$

when $a>0.$ Its sequence of partial sums $\{S_k\}$ is given by

$$S_k=\sum_{n=1}^{k}ar^{n-1}=a+ar+ar^2+\cdots+ar^{k-1}.$$

Consider the case when $r=1.$ In that case,

$$S_k=a+a(1)+a(1)^2+\cdots+a(1)^{k-1}=ak.$$

Since $a>0,$ we know $ak\to\infty$ as $k\to\infty.$ Therefore, the sequence of partial sums is unbounded and thus diverges. Consequently, the infinite series diverges for $r=1.$ For $r\ne1,$ to find the limit of $\{S_k\},$ multiply the equation for $S_k$ by $1-r.$ Doing so, we see that

$$
\begin{aligned}
(1-r)S_k & =a(1-r)\left(1+r+r^2+r^3+\cdots+r^{k-1}\right) \\[4pt]
& =a\left[\left(1+r+r^2+r^3+\cdots+r^{k-1}\right)-\left(r+r^2+r^3+\cdots+r^k\right)\right] \\[4pt]
& =a\left(1-r^k\right).
\end{aligned}
$$

All the other terms cancel out.

Therefore,

$$S_k=\tfrac{a\left(1-r^k\right)}{1-r}\ \text{for}\ r\ne1.$$

From our discussion in the previous section, we know that the geometric sequence $r^k\to0$ if $|r|<1$ and that $r^k$ diverges if $|r|>1$ or $r=-1.$ Therefore, for $|r|<1,$ $S_k\to a/(1-r)$ and we have

$$\sum_{n=1}^{\infty}ar^{n-1}=\tfrac{a}{1-r}\ \text{if}\ |r|<1.$$

If $|r|\ge1,$ $S_k$ diverges, and therefore

$$\sum_{n=1}^{\infty}ar^{n-1}\ \text{diverges if}\ |r|\ge1.$$

*Source note:* the source says that $r^k$ also diverges if $r=1.$ That sequence is constant and converges to $1$; the series diverges for $r=1$ because its partial sums are $ak,$ as shown above.

{{< callout type="info" >}}
**Definition.** A geometric series is a series of the form

$$\sum_{n=1}^{\infty}ar^{n-1}=a+ar+ar^2+ar^3+\cdots.$$

If $|r|<1,$ the series converges, and

$$\sum_{n=1}^{\infty}ar^{n-1}=\tfrac{a}{1-r}\ \text{for}\ |r|<1.$$

If $|r|\ge1,$ the series diverges.
{{< /callout >}}

Geometric series sometimes appear in slightly different forms. For example, sometimes the index begins at a value other than $n=1$ or the exponent involves a linear expression for $n$ other than $n-1.$ As long as we can rewrite the series in the form given by the definition above, it is a geometric series. For example, consider the series

$$\sum_{n=0}^{\infty}\left(\tfrac{2}{3}\right)^{n+2}.$$

To see that this is a geometric series, we write out the first several terms:

$$
\begin{aligned}
\sum_{n=0}^{\infty}\left(\tfrac{2}{3}\right)^{n+2} & =\left(\tfrac{2}{3}\right)^2+\left(\tfrac{2}{3}\right)^3+\left(\tfrac{2}{3}\right)^4+\cdots \\[4pt]
& =\tfrac{4}{9}+\tfrac{4}{9}\cdot\left(\tfrac{2}{3}\right)+\tfrac{4}{9}\cdot\left(\tfrac{2}{3}\right)^2+\cdots.
\end{aligned}
$$

We see that the initial term is $a=4/9$ and the ratio is $r=2/3.$ Therefore, the series can be written as

$$\sum_{n=1}^{\infty}\tfrac{4}{9}\cdot\left(\tfrac{2}{3}\right)^{n-1}.$$

Since $r=2/3<1,$ this series converges, and its sum is given by

$$\sum_{n=1}^{\infty}\tfrac{4}{9}\cdot\left(\tfrac{2}{3}\right)^{n-1}=\tfrac{4/9}{1-2/3}=\tfrac{4}{3}.$$

### Example: Determining Convergence or Divergence of a Geometric Series

Determine whether each of the following geometric series converges or diverges, and if it converges, find its sum.

a. $\sum_{n=1}^{\infty}\tfrac{(-3)^{n+1}}{4^{n-1}}$

b. $\sum_{n=1}^{\infty}e^{2n}$

**Solution**

a. Writing out the first several terms in the series, we have

$$
\begin{aligned}
\sum_{n=1}^{\infty}\tfrac{(-3)^{n+1}}{4^{n-1}} & =\tfrac{(-3)^2}{4^0}+\tfrac{(-3)^3}{4}+\tfrac{(-3)^4}{4^2}+\cdots \\[4pt]
& =(-3)^2+(-3)^2\cdot\left(\tfrac{-3}{4}\right)+(-3)^2\cdot\left(\tfrac{-3}{4}\right)^2+\cdots \\[4pt]
& =9+9\cdot\left(\tfrac{-3}{4}\right)+9\cdot\left(\tfrac{-3}{4}\right)^2+\cdots.
\end{aligned}
$$

The initial term $a=9$ and the ratio $r=-3/4.$ Since $|r|=3/4<1,$ the series converges to

$$\tfrac{9}{1-(-3/4)}=\tfrac{9}{7/4}=\tfrac{36}{7}.$$

b. Writing this series as

$$e^2\sum_{n=1}^{\infty}\left(e^2\right)^{n-1}$$

we can see that this is a geometric series where $r=e^2>1.$ Therefore, the series diverges.

{{< multiplechoice
  question="Determine whether the series $\sum_{n=1}^{\infty}\left(\tfrac{-2}{5}\right)^{n-1}$ converges or diverges. If it converges, find its sum."
  answer="converges"
  hint="$r=-2/5$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The series $\sum_{n=1}^{\infty}\left(\tfrac{-2}{5}\right)^{n-1}$ converges. Enter the exact value of its sum."
  answer="\frac{5}{7}"
  answerForm="decimal-or-fraction"
  hint="Read off the initial term and the ratio, and keep the ratio’s sign when you subtract it in the formula for the sum."
>}}
{{< /followup >}}

We now turn our attention to a nice application of geometric series. We show how they can be used to write repeating decimals as fractions of integers.

### Example: Writing Repeating Decimals as Fractions of Integers

Use a geometric series to write $3.\overline{26}$ as a fraction of integers.

**Solution**

Since $3.\overline{26}=3.262626\ldots,$ first we write

$$
\begin{aligned}
3.262626\ldots & =3+\tfrac{26}{100}+\tfrac{26}{10{,}000}+\tfrac{26}{1{,}000{,}000}+\cdots \\[4pt]
& =3+\tfrac{26}{10^2}+\tfrac{26}{10^4}+\tfrac{26}{10^6}+\cdots.
\end{aligned}
$$

Ignoring the term 3, the rest of this expression is a geometric series with initial term $a=26/10^2$ and ratio $r=1/10^2.$ Therefore, the sum of this series is

$$\tfrac{26/10^2}{1-(1/10^2)}=\tfrac{26/10^2}{99/10^2}=\tfrac{26}{99}.$$

Thus,

$$3.262626\ldots=3+\tfrac{26}{99}=\tfrac{323}{99}.$$

{{< fillin
  question="Write $5.2\overline{7}$ as a fraction of integers."
  answer="\frac{475}{90}"
  answerForm="fraction"
  hint="By expressing this number as a series, find a geometric series with initial term $a=7/100$ and ratio $r=1/10.$"
>}}

### Example: Chapter Opener: Finding the Area of the Koch Snowflake

Define a sequence of figures $\{F_n\}$ recursively as follows (see the figure below). Let $F_0$ be an equilateral triangle with sides of length $1.$ For $n\ge1,$ let $F_n$ be the curve created by removing the middle third of each side of $F_{n-1}$ and replacing it with an equilateral triangle pointing outward. The limiting figure as $n\to\infty$ is known as Koch’s snowflake.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Four closed figures in a row, each joined to the next by a curved arrow. The first is an equilateral triangle. The second is a six-pointed star with 12 sides. The third has a smaller triangular point on each side of the star, 48 sides in all. The fourth has a still smaller point on each of those sides, 192 sides in all.","unit":100,"padding":10,"maxWidth":640,"polygons":[{"points":[[0.705,-0.1017],[0.005,-1.3141],[1.405,-1.3141]]},{"points":[[3.0083,-2.2],[2.6041,-1.9667],[2.6041,-1.5],[2.2,-1.7333],[1.7959,-1.5],[1.7959,-1.9667],[1.3917,-2.2],[1.7959,-2.4333],[1.7959,-2.9],[2.2,-2.6667],[2.6041,-2.9],[2.6041,-2.4333]]},{"points":[[4.5033,-0.7],[4.3686,-0.6222],[4.3686,-0.4667],[4.2339,-0.5444],[4.0991,-0.4667],[4.0991,-0.3111],[4.2339,-0.2333],[4.0991,-0.1556],[4.0991,0.0],[3.9644,-0.0778],[3.8297,0.0],[3.8297,-0.1556],[3.695,-0.2333],[3.5603,-0.1556],[3.5603,0.0],[3.4256,-0.0778],[3.2909,0.0],[3.2909,-0.1556],[3.1561,-0.2333],[3.2909,-0.3111],[3.2909,-0.4667],[3.1561,-0.5444],[3.0214,-0.4667],[3.0214,-0.6222],[2.8867,-0.7],[3.0214,-0.7778],[3.0214,-0.9333],[3.1561,-0.8556],[3.2909,-0.9333],[3.2909,-1.0889],[3.1561,-1.1667],[3.2909,-1.2444],[3.2909,-1.4],[3.4256,-1.3222],[3.5603,-1.4],[3.5603,-1.2444],[3.695,-1.1667],[3.8297,-1.2444],[3.8297,-1.4],[3.9644,-1.3222],[4.0991,-1.4],[4.0991,-1.2444],[4.2339,-1.1667],[4.0991,-1.0889],[4.0991,-0.9333],[4.2339,-0.8556],[4.3686,-0.9333],[4.3686,-0.7778]]},{"points":[[5.9983,-2.2],[5.9534,-2.1741],[5.9534,-2.1222],[5.9085,-2.1481],[5.8636,-2.1222],[5.8636,-2.0704],[5.9085,-2.0444],[5.8636,-2.0185],[5.8636,-1.9667],[5.8187,-1.9926],[5.7738,-1.9667],[5.7738,-2.0185],[5.7289,-2.0444],[5.684,-2.0185],[5.684,-1.9667],[5.6391,-1.9926],[5.5941,-1.9667],[5.5941,-1.9148],[5.6391,-1.8889],[5.5941,-1.863],[5.5941,-1.8111],[5.6391,-1.7852],[5.684,-1.8111],[5.684,-1.7593],[5.7289,-1.7333],[5.684,-1.7074],[5.684,-1.6556],[5.6391,-1.6815],[5.5941,-1.6556],[5.5941,-1.6037],[5.6391,-1.5778],[5.5941,-1.5519],[5.5941,-1.5],[5.5492,-1.5259],[5.5043,-1.5],[5.5043,-1.5519],[5.4594,-1.5778],[5.4145,-1.5519],[5.4145,-1.5],[5.3696,-1.5259],[5.3247,-1.5],[5.3247,-1.5519],[5.2798,-1.5778],[5.3247,-1.6037],[5.3247,-1.6556],[5.2798,-1.6815],[5.2349,-1.6556],[5.2349,-1.7074],[5.19,-1.7333],[5.1451,-1.7074],[5.1451,-1.6556],[5.1002,-1.6815],[5.0553,-1.6556],[5.0553,-1.6037],[5.1002,-1.5778],[5.0553,-1.5519],[5.0553,-1.5],[5.0104,-1.5259],[4.9655,-1.5],[4.9655,-1.5519],[4.9206,-1.5778],[4.8757,-1.5519],[4.8757,-1.5],[4.8308,-1.5259],[4.7859,-1.5],[4.7859,-1.5519],[4.7409,-1.5778],[4.7859,-1.6037],[4.7859,-1.6556],[4.7409,-1.6815],[4.696,-1.6556],[4.696,-1.7074],[4.6511,-1.7333],[4.696,-1.7593],[4.696,-1.8111],[4.7409,-1.7852],[4.7859,-1.8111],[4.7859,-1.863],[4.7409,-1.8889],[4.7859,-1.9148],[4.7859,-1.9667],[4.7409,-1.9926],[4.696,-1.9667],[4.696,-2.0185],[4.6511,-2.0444],[4.6062,-2.0185],[4.6062,-1.9667],[4.5613,-1.9926],[4.5164,-1.9667],[4.5164,-2.0185],[4.4715,-2.0444],[4.5164,-2.0704],[4.5164,-2.1222],[4.4715,-2.1481],[4.4266,-2.1222],[4.4266,-2.1741],[4.3817,-2.2],[4.4266,-2.2259],[4.4266,-2.2778],[4.4715,-2.2519],[4.5164,-2.2778],[4.5164,-2.3296],[4.4715,-2.3556],[4.5164,-2.3815],[4.5164,-2.4333],[4.5613,-2.4074],[4.6062,-2.4333],[4.6062,-2.3815],[4.6511,-2.3556],[4.696,-2.3815],[4.696,-2.4333],[4.7409,-2.4074],[4.7859,-2.4333],[4.7859,-2.4852],[4.7409,-2.5111],[4.7859,-2.537],[4.7859,-2.5889],[4.7409,-2.6148],[4.696,-2.5889],[4.696,-2.6407],[4.6511,-2.6667],[4.696,-2.6926],[4.696,-2.7444],[4.7409,-2.7185],[4.7859,-2.7444],[4.7859,-2.7963],[4.7409,-2.8222],[4.7859,-2.8481],[4.7859,-2.9],[4.8308,-2.8741],[4.8757,-2.9],[4.8757,-2.8481],[4.9206,-2.8222],[4.9655,-2.8481],[4.9655,-2.9],[5.0104,-2.8741],[5.0553,-2.9],[5.0553,-2.8481],[5.1002,-2.8222],[5.0553,-2.7963],[5.0553,-2.7444],[5.1002,-2.7185],[5.1451,-2.7444],[5.1451,-2.6926],[5.19,-2.6667],[5.2349,-2.6926],[5.2349,-2.7444],[5.2798,-2.7185],[5.3247,-2.7444],[5.3247,-2.7963],[5.2798,-2.8222],[5.3247,-2.8481],[5.3247,-2.9],[5.3696,-2.8741],[5.4145,-2.9],[5.4145,-2.8481],[5.4594,-2.8222],[5.5043,-2.8481],[5.5043,-2.9],[5.5492,-2.8741],[5.5941,-2.9],[5.5941,-2.8481],[5.6391,-2.8222],[5.5941,-2.7963],[5.5941,-2.7444],[5.6391,-2.7185],[5.684,-2.7444],[5.684,-2.6926],[5.7289,-2.6667],[5.684,-2.6407],[5.684,-2.5889],[5.6391,-2.6148],[5.5941,-2.5889],[5.5941,-2.537],[5.6391,-2.5111],[5.5941,-2.4852],[5.5941,-2.4333],[5.6391,-2.4074],[5.684,-2.4333],[5.684,-2.3815],[5.7289,-2.3556],[5.7738,-2.3815],[5.7738,-2.4333],[5.8187,-2.4074],[5.8636,-2.4333],[5.8636,-2.3815],[5.9085,-2.3556],[5.8636,-2.3296],[5.8636,-2.2778],[5.9085,-2.2519],[5.9534,-2.2778],[5.9534,-2.2259]]}],"circles":[{"at":[1.8711,-1.062],"r":1.0333,"from":-154.308,"to":-118.349},{"at":[2.5688,-1.0762],"r":0.9956,"from":-68.109,"to":-31.469},{"at":[4.0511,-1.8252],"r":0.9944,"from":66.976,"to":30.314}],"segments":[{"from":[1.3805,-1.9714],"to":[1.46,-2.01],"arrow":true},{"from":[3.418,-1.5959],"to":[3.46,-1.52],"arrow":true},{"from":[4.9095,-1.3233],"to":[4.95,-1.4],"arrow":true}]}
{{< /apfigure >}}

*The first four figures, $F_0,F_1,F_2,$ and $F_3,$ in the construction of the Koch snowflake.*

a. Find the length $L_n$ of the perimeter of $F_n.$ Evaluate $\lim_{n\to\infty}L_n$ to find the length of the perimeter of Koch’s snowflake.

b. Find the area $A_n$ of figure $F_n.$ Evaluate $\lim_{n\to\infty}A_n$ to find the area of Koch’s snowflake.

**Solution**

a. Let $N_n$ denote the number of sides of figure $F_n.$ Since $F_0$ is a triangle, $N_0=3.$ Let $l_n$ denote the length of each side of $F_n.$ Since $F_0$ is an equilateral triangle with sides of length $l_0=1,$ we now need to determine $N_1$ and $l_1.$ Since $F_1$ is created by removing the middle third of each side and replacing that line segment with two line segments, for each side of $F_0,$ we get four sides in $F_1.$ Therefore, the number of sides for $F_1$ is

$$N_1=4\cdot3.$$

Since the length of each of these new line segments is $1/3$ the length of the line segments in $F_0,$ the length of the line segments for $F_1$ is given by

$$l_1=\tfrac{1}{3}\cdot1=\tfrac{1}{3}.$$

Similarly, for $F_2,$ since the middle third of each side of $F_1$ is removed and replaced with two line segments, the number of sides in $F_2$ is given by

$$N_2=4N_1=4(4\cdot3)=4^2\cdot3.$$

Since the length of each of these sides is $1/3$ the length of the sides of $F_1,$ the length of each side of figure $F_2$ is given by

$$l_2=\tfrac{1}{3}\cdot l_1=\tfrac{1}{3}\cdot\tfrac{1}{3}=\left(\tfrac{1}{3}\right)^2.$$

More generally, since $F_n$ is created by removing the middle third of each side of $F_{n-1}$ and replacing that line segment with two line segments of length $\tfrac{1}{3}l_{n-1}$ in the shape of an equilateral triangle, we know that $N_n=4N_{n-1}$ and $l_n=\tfrac{l_{n-1}}{3}.$ Therefore, the number of sides of figure $F_n$ is

$$N_n=4^n\cdot3$$

and the length of each side is

$$l_n=\left(\tfrac{1}{3}\right)^n.$$

Therefore, to calculate the perimeter of $F_n,$ we multiply the number of sides $N_n$ and the length of each side $l_n.$ We conclude that the perimeter of $F_n$ is given by

$$L_n=N_n\cdot l_n=3\cdot\left(\tfrac{4}{3}\right)^n.$$

Therefore, the length of the perimeter of Koch’s snowflake is

$$L=\lim_{n\to\infty}L_n=\infty.$$

b. Let $T_n$ denote the area of each new triangle created when forming $F_n.$ For $n=0,$ $T_0$ is the area of the original equilateral triangle. Therefore, $T_0=A_0=\sqrt{3}/4.$ For $n\ge1,$ since the lengths of the sides of the new triangle are $1/3$ the length of the sides of $F_{n-1},$ we have

$$T_n=\left(\tfrac{1}{3}\right)^2T_{n-1}=\tfrac{1}{9}\cdot T_{n-1}.$$

Therefore, $T_n=\left(\tfrac{1}{9}\right)^n\cdot\tfrac{\sqrt{3}}{4}.$ Since a new triangle is formed on each side of $F_{n-1},$

$$
\begin{aligned}
A_n & =A_{n-1}+N_{n-1}\cdot T_n \\[4pt]
& =A_{n-1}+\left(3\cdot4^{n-1}\right)\cdot\left(\tfrac{1}{9}\right)^n\cdot\tfrac{\sqrt{3}}{4} \\[4pt]
& =A_{n-1}+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)^n\cdot\tfrac{\sqrt{3}}{4}.
\end{aligned}
$$

Writing out the first few terms $A_0,A_1,A_2,$ we see that

$$
\begin{aligned}
A_0 & =\tfrac{\sqrt{3}}{4} \\[4pt]
A_1 & =A_0+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)\cdot\tfrac{\sqrt{3}}{4}=\tfrac{\sqrt{3}}{4}+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)\cdot\tfrac{\sqrt{3}}{4} \\[4pt]
& =\tfrac{\sqrt{3}}{4}\left[1+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)\right] \\[4pt]
A_2 & =A_1+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)^2\cdot\tfrac{\sqrt{3}}{4}=\tfrac{\sqrt{3}}{4}\left[1+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)\right]+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)^2\cdot\tfrac{\sqrt{3}}{4} \\[4pt]
& =\tfrac{\sqrt{3}}{4}\left[1+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)+\tfrac{3}{4}\cdot\left(\tfrac{4}{9}\right)^2\right].
\end{aligned}
$$

More generally,

$$A_n=\tfrac{\sqrt{3}}{4}\left[1+\tfrac{3}{4}\left(\tfrac{4}{9}+\left(\tfrac{4}{9}\right)^2+\cdots+\left(\tfrac{4}{9}\right)^n\right)\right].$$

Factoring $4/9$ out of each term inside the inner parentheses, we rewrite our expression as

$$A_n=\tfrac{\sqrt{3}}{4}\left[1+\tfrac{1}{3}\left(1+\tfrac{4}{9}+\left(\tfrac{4}{9}\right)^2+\cdots+\left(\tfrac{4}{9}\right)^{n-1}\right)\right].$$

The expression $1+\left(\tfrac{4}{9}\right)+\left(\tfrac{4}{9}\right)^2+\cdots+\left(\tfrac{4}{9}\right)^{n-1}$ is a geometric sum. As shown earlier, this sum satisfies

$$1+\tfrac{4}{9}+\left(\tfrac{4}{9}\right)^2+\cdots+\left(\tfrac{4}{9}\right)^{n-1}=\tfrac{1-(4/9)^n}{1-(4/9)}.$$

Substituting this expression into the expression above and simplifying, we conclude that

$$
\begin{aligned}
A_n & =\tfrac{\sqrt{3}}{4}\left[1+\tfrac{1}{3}\left(\tfrac{1-(4/9)^n}{1-(4/9)}\right)\right] \\[4pt]
& =\tfrac{\sqrt{3}}{4}\left[\tfrac{8}{5}-\tfrac{3}{5}\left(\tfrac{4}{9}\right)^n\right].
\end{aligned}
$$

Therefore, the area of Koch’s snowflake is

$$A=\lim_{n\to\infty}A_n=\tfrac{2\sqrt{3}}{5}.$$

**Analysis**

The Koch snowflake is interesting because it has finite area, yet infinite perimeter. Although at first this may seem impossible, recall that you have seen similar examples earlier in the text. For example, consider the region bounded by the curve $y=1/x^2$ and the $x$-axis on the interval $[1,\infty).$ Since the improper integral

$$\int_1^{\infty}\tfrac{1}{x^2}\,dx$$

converges, the area of this region is finite, even though the perimeter is infinite.

## Telescoping Series

Consider the series $\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}.$ We discussed this series in the first example of this section, showing that the series converges by writing out the first several partial sums $S_1,S_2,\ldots,S_5$ and noticing that they are all of the form $S_k=\tfrac{k}{k+1}.$ Here we use a different technique to show that this series converges. By using partial fractions, we can write

$$\tfrac{1}{n(n+1)}=\tfrac{1}{n}-\tfrac{1}{n+1}.$$

*Source note:* the source says the partial sums were written out as far as $S_6$; its example stops at $S_5.$

Therefore, the series can be written as

$$\sum_{n=1}^{\infty}\left[\tfrac{1}{n}-\tfrac{1}{n+1}\right]=\left(1-\tfrac{1}{2}\right)+\left(\tfrac{1}{2}-\tfrac{1}{3}\right)+\left(\tfrac{1}{3}-\tfrac{1}{4}\right)+\cdots.$$

Writing out the first several terms in the sequence of partial sums $\{S_k\},$ we see that

$$
\begin{array}{l}
S_1=1-\tfrac{1}{2} \\[4pt]
S_2=\left(1-\tfrac{1}{2}\right)+\left(\tfrac{1}{2}-\tfrac{1}{3}\right)=1-\tfrac{1}{3} \\[4pt]
S_3=\left(1-\tfrac{1}{2}\right)+\left(\tfrac{1}{2}-\tfrac{1}{3}\right)+\left(\tfrac{1}{3}-\tfrac{1}{4}\right)=1-\tfrac{1}{4}.
\end{array}
$$

In general,

$$S_k=\left(1-\tfrac{1}{2}\right)+\left(\tfrac{1}{2}-\tfrac{1}{3}\right)+\left(\tfrac{1}{3}-\tfrac{1}{4}\right)+\cdots+\left(\tfrac{1}{k}-\tfrac{1}{k+1}\right)=1-\tfrac{1}{k+1}.$$

We notice that the middle terms cancel each other out, leaving only the first and last terms. In a sense, the series collapses like a spyglass with tubes that disappear into each other to shorten the telescope. For this reason, we call a series that has this property a telescoping series. For this series, since $S_k=1-1/(k+1)$ and $1/(k+1)\to0$ as $k\to\infty,$ the sequence of partial sums converges to $1,$ and therefore the series converges to $1.$

{{< callout type="info" >}}
**Definition.** A **telescoping series** is a series in which most of the terms cancel in each of the partial sums, leaving only some of the first terms and some of the last terms.
{{< /callout >}}

For example, any series of the form

$$\sum_{n=1}^{\infty}\left[b_n-b_{n+1}\right]=(b_1-b_2)+(b_2-b_3)+(b_3-b_4)+\cdots$$

is a telescoping series. We can see this by writing out some of the partial sums. In particular, we see that

$$
\begin{array}{l}
S_1=b_1-b_2 \\[4pt]
S_2=(b_1-b_2)+(b_2-b_3)=b_1-b_3 \\[4pt]
S_3=(b_1-b_2)+(b_2-b_3)+(b_3-b_4)=b_1-b_4.
\end{array}
$$

In general, the $k\text{th}$ partial sum of this series is

$$S_k=b_1-b_{k+1}.$$

Since the $k\text{th}$ partial sum can be simplified to the difference of these two terms, the sequence of partial sums $\{S_k\}$ will converge if and only if the sequence $\{b_{k+1}\}$ converges. Moreover, if the sequence $b_{k+1}$ converges to some finite number $B,$ then the sequence of partial sums converges to $b_1-B,$ and therefore

$$\sum_{n=1}^{\infty}\left[b_n-b_{n+1}\right]=b_1-B.$$

In the next example, we show how to use these ideas to analyze a telescoping series of this form.

### Example: Evaluating a Telescoping Series

Determine whether the telescoping series

$$\sum_{n=1}^{\infty}\left[\cos\left(\tfrac{1}{n}\right)-\cos\left(\tfrac{1}{n+1}\right)\right]$$

converges or diverges. If it converges, find its sum.

**Solution**

By writing out terms in the sequence of partial sums, we can see that

$$
\begin{aligned}
S_1 &= \cos(1)-\cos\left(\tfrac{1}{2}\right) \\[4pt]
S_2 &= \left(\cos(1)-\cos\left(\tfrac{1}{2}\right)\right)+\left(\cos\left(\tfrac{1}{2}\right)-\cos\left(\tfrac{1}{3}\right)\right)=\cos(1)-\cos\left(\tfrac{1}{3}\right) \\[4pt]
S_3 &= \left(\cos(1)-\cos\left(\tfrac{1}{2}\right)\right)+\left(\cos\left(\tfrac{1}{2}\right)-\cos\left(\tfrac{1}{3}\right)\right)+\left(\cos\left(\tfrac{1}{3}\right)-\cos\left(\tfrac{1}{4}\right)\right) \\[4pt]
 &= \cos(1)-\cos\left(\tfrac{1}{4}\right).
\end{aligned}
$$

In general,

$$S_k=\cos(1)-\cos\left(\tfrac{1}{k+1}\right).$$

Since $1/(k+1)\to0$ as $k\to\infty$ and $\cos x$ is a continuous function, $\cos(1/(k+1))\to\cos(0)=1.$ Therefore, we conclude that $S_k\to\cos(1)-1.$ The telescoping series converges and the sum is given by

$$\sum_{n=1}^{\infty}\left[\cos\left(\tfrac{1}{n}\right)-\cos\left(\tfrac{1}{n+1}\right)\right]=\cos(1)-1.$$

{{< multiplechoice
  question="Determine whether $\sum_{n=1}^{\infty}\left[e^{1/n}-e^{1/(n+1)}\right]$ converges or diverges. If it converges, find its sum."
  answer="converges"
  hint="Write out the sequence of partial sums to see which terms cancel."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The series $\sum_{n=1}^{\infty}\left[e^{1/n}-e^{1/(n+1)}\right]$ converges. Enter the exact value of its sum."
  answer="e-1"
  answerForm="exact"
  hint="Find what is left of the $k\text{th}$ partial sum after the cancellation, and let $k\to\infty$ in its last term."
>}}
{{< /followup >}}

### Student Project: Euler’s Constant

We have shown that the harmonic series $\sum_{n=1}^{\infty}\tfrac{1}{n}$ diverges. Here we investigate the behavior of the partial sums $S_k$ as $k\to\infty.$ In particular, we show that they behave like the natural logarithm function by showing that there exists a constant $\gamma$ such that

$$\sum_{n=1}^{k}\tfrac{1}{n}-\ln k\to\gamma\ \text{as}\ k\to\infty.$$

This constant $\gamma$ is known as **Euler’s constant**.

1. Let $T_k=\sum_{n=1}^{k}\tfrac{1}{n}-\ln k.$ Evaluate $T_k$ for various values of $k.$

2. For $T_k$ as defined in part 1, show that the sequence $\{T_k\}$ converges by using the following steps.

   a. Show that the sequence $\{T_k\}$ is monotone decreasing. (*Hint:* Show that $\ln(1+1/k)>1/(k+1).$)

   b. Show that the sequence $\{T_k\}$ is bounded below by zero. (*Hint:* Express $\ln k$ as a definite integral.)

   c. Use the Monotone Convergence Theorem to conclude that the sequence $\{T_k\}$ converges. The limit $\gamma$ is Euler’s constant.

3. Now estimate how far $T_k$ is from $\gamma$ for a given integer $k.$ Prove that for $k\ge1,$ $0<T_k-\gamma\le1/k$ by using the following steps.

   a. Show that $\ln(k+1)-\ln k<1/k.$

   b. Use the result from part a. to show that for any integer $k,$

   $$T_k-T_{k+1}<\tfrac{1}{k}-\tfrac{1}{k+1}.$$

   c. For any integers $k$ and $j$ such that $j>k,$ express $T_k-T_j$ as a telescoping sum by writing

   $$T_k-T_j=(T_k-T_{k+1})+(T_{k+1}-T_{k+2})+(T_{k+2}-T_{k+3})+\cdots+(T_{j-1}-T_j).$$

   Use the result from part b. combined with this telescoping sum to conclude that

   $$T_k-T_j<\tfrac{1}{k}-\tfrac{1}{j}.$$

   d. Apply the limit to both sides of the inequality in part c. to conclude that

   $$T_k-\gamma\le\tfrac{1}{k}.$$

   e. Estimate $\gamma$ to an accuracy of within $0.001.$

## Key concepts

- Given the infinite series

  $$\sum_{n=1}^{\infty}a_n=a_1+a_2+a_3+\cdots$$

  and the corresponding sequence of partial sums $\{S_k\}$ where

  $$S_k=\sum_{n=1}^{k}a_n=a_1+a_2+a_3+\cdots+a_k,$$

  the series converges if and only if the sequence $\{S_k\}$ converges.
- The geometric series $\sum_{n=1}^{\infty}ar^{n-1}$ converges if $|r|<1$ and diverges if $|r|\ge1.$ For $|r|<1,$

  $$\sum_{n=1}^{\infty}ar^{n-1}=\tfrac{a}{1-r}.$$
- The harmonic series

  $$\sum_{n=1}^{\infty}\tfrac{1}{n}=1+\tfrac{1}{2}+\tfrac{1}{3}+\cdots$$

  diverges.
- A series of the form $\sum_{n=1}^{\infty}[b_n-b_{n+1}]=[b_1-b_2]+[b_2-b_3]+[b_3-b_4]+\cdots+[b_n-b_{n+1}]+\cdots$ is a telescoping series. The $k\text{th}$ partial sum of this series is given by $S_k=b_1-b_{k+1}.$ The series will converge if and only if $\lim_{k\to\infty}b_{k+1}$ exists. In that case,

  $$\sum_{n=1}^{\infty}[b_n-b_{n+1}]=b_1-\lim_{k\to\infty}(b_{k+1}).$$

## Key equations

| | |
| :--- | :--- |
| **Harmonic series** | $\sum_{n=1}^{\infty}\tfrac{1}{n}=1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}+\cdots$ |
| **Sum of a geometric series** | $\sum_{n=1}^{\infty}ar^{n-1}=\tfrac{a}{1-r}\ \text{for}\ \lvert r\rvert<1$ |

## Key terms

- **convergence of a series** — a series converges if the sequence of partial sums for that series converges
- **divergence of a series** — a series diverges if the sequence of partial sums for that series diverges
- **geometric series** — a geometric series is a series that can be written in the form $\sum_{n=1}^{\infty}ar^{n-1}=a+ar+ar^2+ar^3+\cdots$
- **harmonic series** — the harmonic series takes the form $\sum_{n=1}^{\infty}\tfrac{1}{n}=1+\tfrac{1}{2}+\tfrac{1}{3}+\cdots$
- **infinite series** — an infinite series is an expression of the form $a_1+a_2+a_3+\cdots=\sum_{n=1}^{\infty}a_n$
- **partial sum** — the $k\text{th}$ partial sum of the infinite series $\sum_{n=1}^{\infty}a_n$ is the finite sum $S_k=\sum_{n=1}^{k}a_n=a_1+a_2+a_3+\cdots+a_k$
- **telescoping series** — a telescoping series is one in which most of the terms cancel in each of the partial sums

## Practice

### Explain the meaning of the sum of an infinite series

{{< fillin
  question="Using sigma notation, write the expression $1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\cdots$ as an infinite series. Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}"
  answerForm="summation"
  hint="Write the size of the $n\text{th}$ term first, then a power of $-1$ that gives the first term its sign."
>}}

{{< fillin
  question="Compute the first four partial sums $S_1,\ldots,S_4$ for the series having $n\text{th}$ term $a_n=n$ starting with $n=1.$ Enter the four partial sums in order, separated by commas."
  answer="1,3,6,10"
  answerForm="decimal"
  hint="Write out the first four terms, then keep a running total."
>}}

{{< fillin
  question="Compute the first four partial sums $S_1,\ldots,S_4$ for the series having $n\text{th}$ term $a_n=\sin(n\pi/2)$ starting with $n=1.$ Enter the four partial sums in order, separated by commas."
  answer="1,1,0,0"
  answerForm="decimal"
  hint="Evaluate the sine at each of the first four multiples of $\pi/2,$ then keep a running total."
>}}

{{< fillin
  question="Compute the general term $a_n$ of the series with the partial sum $S_n=1-\tfrac{1}{n},$ $n\ge2.$ Enter the formula as an expression in $n.$"
  answer="\frac{1}{n-1}-\frac{1}{n}"
  hint="The $n\text{th}$ term is what the $n\text{th}$ partial sum adds to the partial sum before it."
>}}

{{< multiplechoice
  question="A series has the partial sum $S_n=1-\tfrac{1}{n},$ $n\ge2.$ Does the sequence of partial sums converge or diverge?"
  answer="converges"
  hint="Look at what $S_n$ does as $n$ grows without bound."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The sequence of partial sums $S_n=1-\tfrac{1}{n},$ $n\ge2,$ converges. Enter its limit $S.$"
  answer="1"
  answerForm="decimal"
  hint="Take the limit of each term of $S_n$ separately."
>}}
{{< /followup >}}

{{< fillin
  question="Compute the general term $a_n$ of the series with the partial sum $S_n=\sqrt{n},$ $n\ge2.$ Enter the formula as an expression in $n.$"
  answer="\sqrt{n}-\sqrt{n-1}"
  hint="The $n\text{th}$ term is what the $n\text{th}$ partial sum adds to the partial sum before it."
>}}

{{< multiplechoice
  question="A series has the partial sum $S_n=\sqrt{n},$ $n\ge2.$ Does the sequence of partial sums converge or diverge?"
  answer="diverges"
  hint="Look at what $S_n$ does as $n$ grows without bound."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the sequence of partial sums to determine whether the series $\sum_{n=1}^{\infty}\tfrac{n}{n+2}$ converges or diverges."
  answer="diverges"
  hint="Decide whether the partial sums approach one number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Find the $k\text{th}$ partial sum $S_k$ of the series $\sum_{n=1}^{\infty}\tfrac{1}{(n+1)(n+2)}.$ Enter $S_k$ in closed form, as an expression in $k.$"
  answer="\frac{k+1}{k+2}-\frac{1}{2}"
  hint="Use a partial fraction decomposition like that for $\sum_{n=1}^{\infty}\tfrac{1}{n(n+1)}.$"
>}}

{{< multiplechoice
  question="Use the sequence of partial sums to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{(n+1)(n+2)}$ converges or diverges."
  answer="converges"
  hint="Decide whether the partial sums approach one number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The series $\sum_{n=1}^{\infty}\tfrac{1}{(n+1)(n+2)}$ converges. Enter its sum."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  hint="Take the limit of the closed form for $S_k$ as $k\to\infty.$"
>}}
{{< /followup >}}

{{< fillin
  question="Suppose that $\sum_{n=1}^{\infty}a_n=1,$ that $\sum_{n=1}^{\infty}b_n=-1,$ that $a_1=2,$ and $b_1=-3.$ Find the sum of the series $\sum_{n=1}^{\infty}(a_n+b_n).$"
  answer="0"
  answerForm="decimal"
  hint="Both series converge, so one of the algebraic properties of convergent series splits this sum."
>}}

{{< fillin
  question="Suppose that $\sum_{n=1}^{\infty}a_n=1,$ that $\sum_{n=1}^{\infty}b_n=-1,$ that $a_1=2,$ and $b_1=-3.$ Find the sum of the series $\sum_{n=2}^{\infty}(a_n-b_n).$"
  answer="-3"
  answerForm="decimal"
  hint="Notice where the index begins, and find the sum of each series from that term on."
>}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}\tfrac{1}{n+1{,}000}$ converges."
  answer="diverges"
  hint="Rewrite using a change of index."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that $a_1=S_1=1$ and that, for given numbers $S>1$ and $0<k<1,$ one defines $a_{n+1}=k(S-S_n)$ and $S_{n+1}=a_{n+1}+S_n.$ Does $S_n$ converge or diverge?"
  answer="converges"
  hint="Decide whether $S_n$ is increasing, and then whether it is bounded above."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< multiplechoice
  question="Suppose that $a_1=S_1=1$ and that, for given numbers $S>1$ and $0<k<1,$ one defines $a_{n+1}=k(S-S_n)$ and $S_{n+1}=a_{n+1}+S_n.$ The sequence $S_n$ converges. To what?"
  answer="$S$"
  hint="Let $n\to\infty$ on both sides of $S_{n+1}=k(S-S_n)+S_n$ and solve for the limit."
>}}
$kS$
$\tfrac{S}{k}$
$S$
$1+S$
{{< /multiplechoice >}}
{{< /followup >}}

{{< selfcheck question="Suppose that $\sum_{n=1}^{\infty}a_n$ is a convergent series of positive terms. Explain why $\lim_{N\to\infty}\sum_{n=N+1}^{\infty}a_n=0.$" hint="Write the sum from $N+1$ on as the difference between the sum of the series and a partial sum." >}}
Let $S_k=\sum_{n=1}^{k}a_n$ and $S_k\to L.$ Then $S_k$ eventually becomes arbitrarily close to $L,$ which means that $L-S_N=\sum_{n=N+1}^{\infty}a_n$ becomes arbitrarily small as $N\to\infty.$
===CHECKS===
eventually becomes arbitrarily close to L
becomes arbitrarily small as N → ∞
{{< /selfcheck >}}

### Calculate the sum of a geometric series

{{< multiplechoice
  question="State whether the series $1+\tfrac{\pi}{e^2}+\tfrac{\pi^2}{e^4}+\tfrac{\pi^3}{e^6}+\tfrac{\pi^4}{e^8}+\cdots$ converges."
  answer="converges"
  hint="Find the ratio of each term to the term before it, and compare its size with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="For $a_1=-1$ and $a_n/a_{n+1}=-5$ for $n\ge1,$ write the sum as a geometric series of the form $\sum_{n=1}^{\infty}ar^n.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}5\left(-\frac{1}{5}\right)^{n}"
  answerForm="summation"
  hint="The given quotient is a term over the term after it, so decide how it is related to $r.$ Then choose $a$ so that $ar$ is the first term."
>}}

{{< multiplechoice
  question="For $a_1=-1$ and $a_n/a_{n+1}=-5$ for $n\ge1,$ state whether the series $\sum_{n=1}^{\infty}a_n$ converges and if it does, find its value."
  answer="converges"
  hint="Compare the size of the ratio of each term to the term before it with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="For $a_1=-1$ and $a_n/a_{n+1}=-5$ for $n\ge1,$ the series $\sum_{n=1}^{\infty}a_n$ converges. Enter the exact value of its sum."
  answer="-\frac{5}{6}"
  answerForm="decimal-or-fraction"
  hint="In the formula for the sum of a geometric series, the numerator is the first term of the series."
>}}
{{< /followup >}}

{{< fillin
  question="For $a_1=10$ and $a_n/a_{n+1}=10$ for $n\ge1,$ write the sum as a geometric series of the form $\sum_{n=1}^{\infty}ar^n.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}100\left(\frac{1}{10}\right)^{n}"
  answerForm="summation"
  hint="The given quotient is a term over the term after it, so decide how it is related to $r.$ Then choose $a$ so that $ar$ is the first term."
>}}

{{< multiplechoice
  question="For $a_1=10$ and $a_n/a_{n+1}=10$ for $n\ge1,$ state whether the series $\sum_{n=1}^{\infty}a_n$ converges and if it does, find its value."
  answer="converges"
  hint="Compare the size of the ratio of each term to the term before it with $1.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="For $a_1=10$ and $a_n/a_{n+1}=10$ for $n\ge1,$ the series $\sum_{n=1}^{\infty}a_n$ converges. Enter the exact value of its sum."
  answer="\frac{100}{9}"
  answerForm="decimal-or-fraction"
  hint="In the formula for the sum of a geometric series, the numerator is the first term of the series."
>}}
{{< /followup >}}

{{< fillin
  question="Use the identity $\tfrac{1}{1-y}=\sum_{n=0}^{\infty}y^n$ to express the function $\tfrac{x}{1+x}$ as a geometric series in $x.$ Enter the series in sigma notation."
  answer="\sum_{n=1}^{\infty}(-1)^{n-1}x^{n}"
  answerForm="summation"
  hint="Write the denominator as $1$ minus something to see what $y$ is, and keep the numerator as a factor."
>}}

{{< fillin
  question="Use the identity $\tfrac{1}{1-y}=\sum_{n=0}^{\infty}y^n$ to express the function $\tfrac{1}{1+\sin^2x}$ as a geometric series in $\sin x.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}\sin^{2n}(x)"
  answerForm="summation"
  hint="Write the denominator as $1$ minus something to see what $y$ is."
>}}

{{< fillin
  question="A fair coin is one that has probability $1/2$ of coming up heads when flipped. What is the probability that a fair coin will come up tails $n$ times in a row? Enter the formula as an expression in $n.$"
  answer="\frac{1}{2^{n}}"
  hint="The flips are independent, so multiply the probabilities of the separate flips."
>}}

{{< fillin
  question="A fair coin is one that has probability $1/2$ of coming up heads when flipped. Find the probability that a coin comes up heads for the first time on the last of an even number of coin flips. Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  hint="Write the probability that the first heads comes on flip $2,$ on flip $4,$ on flip $6,$ and so on, and add these as a geometric series."
>}}

{{< fillin
  question="Find the probability that a fair coin will come up heads for the second time after an even number of flips. Enter the exact value."
  answer="\frac{5}{9}"
  answerForm="decimal-or-fraction"
  hint="Count the flips on which the first heads could have come. Then compare the series you get with the same series multiplied by the ratio of its powers, as in the argument for the sum of a geometric series."
>}}

{{< fillin
  question="Suppose that the amount of a drug in a patient’s system diminishes by a multiplicative factor $r<1$ each hour. Suppose that a dose $d$ is administered at hour $0$ and a new dose $d$ is administered every $p$ hours after that. Write $n=mp+k,$ where $0\le k<p.$ Find an expression that gives the amount $A(n)$ in the patient’s system after $n$ hours, counting a dose given at hour $n.$ Enter the expression in closed form, in terms of $d,$ $r,$ $m,$ $k,$ and $p.$"
  answer="dr^{k}\frac{1-r^{(m+1)p}}{1-r^{p}}"
  hint="Sum over values from the different doses administered."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A right triangle with vertices (0, 0), (1, 0), and (1, 1), and a dashed staircase inside it. The staircase starts at (0.5, 0) and goes up to the hypotenuse at (0.5, 0.5), right to (0.75, 0.5), up to the hypotenuse at (0.75, 0.75), right to (0.875, 0.75), up to the hypotenuse at (0.875, 0.875), and on in the same way toward (1, 1). Each horizontal step ends halfway between the hypotenuse and the vertical side.","xMin":-0.06,"xMax":1.08,"yMin":-0.06,"yMax":1.08,"unit":300,"maxWidth":440,"grid":false,"tickLabels":true,"tickStep":0.125,"xBareTicks":[0.125,0.25,0.375,0.625],"yBareTicks":[0.125,0.25,0.375,0.625],"segments":[{"from":[0,0],"to":[1,1]},{"from":[1,0],"to":[1,1]}],"polylines":[{"through":[[0.5,0],[0.5,0.5],[0.75,0.5],[0.75,0.75],[0.875,0.75],[0.875,0.875],[0.9375,0.875],[0.9375,0.9375],[0.96875,0.9375],[0.96875,0.96875],[0.984375,0.96875],[0.984375,0.984375],[0.9921875,0.984375],[0.9921875,0.9921875],[0.99609375,0.9921875],[0.99609375,0.99609375]],"dashed":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find the total length of the dashed path in the figure above."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  hint="Add the vertical pieces and the horizontal pieces separately; each set of lengths is a geometric series."
>}}

{{< fillin
  question="The Sierpinski carpet is obtained by dividing the unit square into nine equal sub-squares, removing the middle square, then doing the same at each stage to the remaining sub-squares. Compute the total area removed after $n$ stages. Enter the area in closed form, as an expression in $n.$"
  answer="1-\left(\frac{8}{9}\right)^{n}"
  hint="Find how many squares are removed at each stage and the area of each, and add the stages as a finite geometric sum."
>}}

{{< fillin
  question="The Sierpinski carpet is obtained by dividing the unit square into nine equal sub-squares, removing the middle square, then doing the same at each stage to the remaining sub-squares. Compute the total perimeter of the remaining set after $n$ stages, counting the outer edge of the square and the edges of the holes. Enter the perimeter in closed form, as an expression in $n.$"
  answer="4+\frac{4}{5}\left(\left(\frac{8}{3}\right)^{n}-1\right)"
  hint="Start with the perimeter of the unit square, and add the perimeters of all the squares removed at each stage."
>}}

*Source note:* the source calls this figure the Sierpinski gasket, which is the name of the triangle with its middle triangles removed; the square figure is the Sierpinski carpet. The source’s printed total for the removed area has a wrong factor in front of it, and its printed sum for the perimeter has no upper limit. The answers to these two questions are worked out from the number and size of the squares removed at each stage.

### Evaluate a telescoping series

{{< fillin
  question="Find the $k\text{th}$ partial sum $S_k$ of the telescoping series $\sum_{n=1}^{\infty}\left(2^{1/n}-2^{1/(n+1)}\right).$ Enter $S_k$ in closed form, as an expression in $k.$"
  answer="2-2^{\frac{1}{k+1}}"
  hint="Write out $S_1,$ $S_2,$ and $S_3,$ and see which terms are left."
>}}

{{< multiplechoice
  question="Evaluate the telescoping series $\sum_{n=1}^{\infty}\left(2^{1/n}-2^{1/(n+1)}\right)$ or state whether the series diverges. Does the series converge or diverge?"
  answer="converges"
  hint="Look at what happens to the last term left in $S_k$ as $k\to\infty.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The telescoping series $\sum_{n=1}^{\infty}\left(2^{1/n}-2^{1/(n+1)}\right)$ converges. Enter its sum."
  answer="1"
  answerForm="decimal"
  hint="Find what the exponent in the last term of $S_k$ approaches."
>}}
{{< /followup >}}

{{< fillin
  question="Find the $k\text{th}$ partial sum $S_k$ of the telescoping series $\sum_{n=1}^{\infty}\left(\sqrt{n}-\sqrt{n+1}\right).$ Enter $S_k$ in closed form, as an expression in $k.$"
  answer="1-\sqrt{k+1}"
  hint="Write out $S_1,$ $S_2,$ and $S_3,$ and see which terms are left."
>}}

{{< multiplechoice
  question="Evaluate the telescoping series $\sum_{n=1}^{\infty}\left(\sqrt{n}-\sqrt{n+1}\right)$ or state whether the series diverges. Does the series converge or diverge?"
  answer="diverges"
  hint="Look at what happens to the last term left in $S_k$ as $k\to\infty.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Express the series $\sum_{n=1}^{\infty}\ln\left(\tfrac{n}{n+1}\right)$ as a telescoping sum and evaluate its $k\text{th}$ partial sum $S_k.$ Enter $S_k$ in closed form, as an expression in $k.$"
  answer="-\ln(k+1)"
  accept="-\ln\left|k+1\right|"
  hint="Use the property of logarithms for a quotient, then see which terms cancel."
>}}

{{< fillin
  question="Express the series $\sum_{n=2}^{\infty}\tfrac{\ln\left(1+\tfrac{1}{n}\right)}{\ln n\,\ln(n+1)}$ as a telescoping sum and evaluate the partial sum $S_k$ that ends with the term $n=k.$ Enter $S_k$ in closed form, as an expression in $k.$"
  answer="\frac{1}{\ln(2)}-\frac{1}{\ln(k+1)}"
  accept="\frac{1}{\ln(2)}-\frac{1}{\ln\left|k+1\right|}"
  hint="Write $1+\tfrac{1}{n}$ as one fraction, so that its logarithm is a difference of two logarithms, and split the quotient."
>}}

{{< multiplechoice
  question="Let $a_n=f(n)-2f(n+1)+f(n+2),$ in which $f(n)\to0$ as $n\to\infty.$ Find $\sum_{n=1}^{\infty}a_n.$"
  answer="$f(1)-f(2)$"
  hint="Write out the first four or five terms $a_n,$ and collect every multiple of $f(3)$ and of $f(4).$"
>}}
$f(1)-2f(2)$
$f(1)$
$f(1)+f(2)$
$f(1)-f(2)$
{{< /multiplechoice >}}

{{< multiplechoice
  question="A general telescoping series is one in which all but the first few terms cancel out after summing a given number of successive terms. Suppose that $a_n=c_0f(n)+c_1f(n+1)+c_2f(n+2)+c_3f(n+3)+c_4f(n+4),$ where $f(n)\to0$ as $n\to\infty.$ Find a condition on the coefficients $c_0,\ldots,c_4$ that makes this a general telescoping series."
  answer="$c_0+c_1+c_2+c_3+c_4=0$"
  hint="Find every term $a_n$ in which $f(5)$ appears, and the coefficient it has in each."
>}}
$c_0-c_1+c_2-c_3+c_4=0$
$c_0+c_1+c_2+c_3+c_4=0$
$c_0+c_1+c_2+c_3+c_4=1$
$c_0+c_4=0$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\sum_{n=2}^{\infty}\tfrac{2}{n^3-n}.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  hint="Factor the denominator and use partial fractions, then write out several terms to see what cancels."
>}}

{{< fillin
  question="The expected number of times that a fair coin will come up heads is defined as the sum over $n=1,2,\ldots$ of $n$ times the probability that the coin will come up heads exactly $n$ times in a row, or $n/2^{n+1}.$ Compute the expected number of consecutive times that a fair coin will come up heads."
  answer="1"
  answerForm="decimal"
  hint="Check that $\tfrac{n}{2^{n+1}}=\tfrac{n+1}{2^n}-\tfrac{n+2}{2^{n+1}},$ and use it to write the series as a telescoping series."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.2: Infinite Series](https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source graphs are recreated as apfigure specs. The graph of the partial sums plots the values listed in the text, which the source’s graph shifts by one. The Koch snowflake figure draws the four figures its caption names; the source’s art continues for two more. Cross-references to numbered examples, figures, and equations are reworded to name the thing or point to it in place; the one that says which form a geometric series can be rewritten in, which in the source leads to the harmonic series, points to the definition of a geometric series, and the one that says which equation is multiplied by $1-r,$ which in the source leads to the infinite series, points to the equation for $S_k.$ Three statements are corrected, each with a note: the range of $k$ in the inequality for the partial sums of $\sum\tfrac{n}{n+1},$ the values of $r$ for which the sequence $r^k$ diverges, and the number of partial sums written out in the first example. Long displays in the harmonic series and the snowflake example are broken across lines, and in the student project a period after “part 1” is a comma. Each checkpoint is an interactive component; one that asks for convergence and for a sum asks first whether the series converges and then for the sum. Selected end-of-section exercises are adapted into interactive practice in the same way. Explanations are not asked for, except in one self-check question. Where the source’s answer gives a formula for the partial sums, the formula is asked for before the verdict; the telescoping form of a series is not asked for, and in the two exercises on series with logarithms the source’s $n\text{th}$ partial sum is named $S_k.$ The sum in terms of values of $f,$ and the second question on the sequence defined by $S_{n+1}=a_{n+1}+S_n,$ are asked as choices. The source’s [T] technology markers are dropped, and in the exercise on the coefficients $c_0,\ldots,c_4,$ “make” is “makes.” The number of hours between doses and the number of stages of the Sierpinski carpet are renamed from $N$ to $p$ and $n,$ and the drug exercise states that the first dose is given at hour $0$ and that a dose given at hour $n$ is counted. The picture of the Sierpinski carpet is omitted, the name “gasket” in the source is corrected with a note, its perimeter question is reworded and says that the outer edge and the edges of the holes count, and both of its answers are corrected, with a note. Parentheses are added around the terms of the telescoping series in powers of $2,$ and a misprinted fraction in the series with logarithms is restored. The exercises on series for multiples of $\pi$ and $1/\pi$ are not asked, because the number of terms the source prints does not agree with the error it states or the equation itself is misprinted. Instructions to enter an exact value, a closed form, or an expression in a named variable are added, the source’s hint for the sequence defined by $S_{n+1}=a_{n+1}+S_n$ is replaced, and most of the other hints were written for this page. The source’s answer for the expected number of heads names summation by parts; the hint here uses a telescoping series.</small>
