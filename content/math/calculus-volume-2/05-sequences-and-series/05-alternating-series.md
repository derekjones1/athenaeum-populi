---
title: Alternating Series
description: >-
  The alternating series test, estimates of sums, and absolute and conditional convergence — adapted from OpenStax Calculus Volume 2, Section 5.5.
source_section: "5.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the alternating series test to test an alternating series for convergence.
- Estimate the sum of an alternating series.
- Explain the meaning of absolute convergence and conditional convergence.
{{< /callout >}}

So far in this chapter, we have primarily discussed series with positive terms. In this section we introduce alternating series—those series whose terms alternate in sign. We will show in a later chapter that these series often arise when studying power series. After defining alternating series, we introduce the alternating series test to determine whether such a series converges.

## The Alternating Series Test

A series whose terms alternate between positive and negative values is an **alternating series**. For example, the series

$$\sum_{n=1}^{\infty}\left(-\tfrac{1}{2}\right)^n=-\tfrac{1}{2}+\tfrac{1}{4}-\tfrac{1}{8}+\tfrac{1}{16}-\cdots$$

and

$$\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{n}=1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\cdots$$

are both alternating series.

{{< callout type="info" >}}
**Definition.** Any series whose terms alternate between positive and negative values is called an alternating series. An alternating series can be written in the form

$$\sum_{n=1}^{\infty}(-1)^{n+1}b_n=b_1-b_2+b_3-b_4+\cdots$$

or

$$\sum_{n=1}^{\infty}(-1)^nb_n=-b_1+b_2-b_3+b_4-\cdots$$

where $b_n>0$ for all positive integers $n.$
{{< /callout >}}

The first series above, $\sum_{n=1}^{\infty}\left(-\tfrac{1}{2}\right)^n,$ is a geometric series. Since $|r|=\lvert -1/2\rvert<1,$ the series converges. The second series, $\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{n},$ is called the alternating harmonic series. We will show that whereas the harmonic series diverges, the alternating harmonic series converges.

To prove this, we look at the sequence of partial sums $\{S_k\}$ (see the first graph below).

**Proof**

Consider the odd terms $S_{2k+1}$ for $k\ge0.$ Since $1/(2k+1)<1/(2k)$ for $k\ge1,$

$$S_{2k+1}=S_{2k-1}-\tfrac{1}{2k}+\tfrac{1}{2k+1}<S_{2k-1}.$$

*Source note:* the source does not say that this comparison starts at $k=1;$ at $k=0$ it would divide by zero.

Therefore, $\{S_{2k+1}\}$ is a decreasing sequence. Also,

$$S_{2k+1}=\left(1-\tfrac{1}{2}\right)+\left(\tfrac{1}{3}-\tfrac{1}{4}\right)+\cdots+\left(\tfrac{1}{2k-1}-\tfrac{1}{2k}\right)+\tfrac{1}{2k+1}>0.$$

Therefore, $\{S_{2k+1}\}$ is bounded below. Since $\{S_{2k+1}\}$ is a decreasing sequence that is bounded below, by the Monotone Convergence Theorem, $\{S_{2k+1}\}$ converges. Similarly, the even terms $\{S_{2k}\}$ form an increasing sequence that is bounded above because

$$S_{2k}=S_{2k-2}+\tfrac{1}{2k-1}-\tfrac{1}{2k}>S_{2k-2}$$

and

$$S_{2k}=1+\left(-\tfrac{1}{2}+\tfrac{1}{3}\right)+\cdots+\left(-\tfrac{1}{2k-2}+\tfrac{1}{2k-1}\right)-\tfrac{1}{2k}<1.$$

Therefore, by the Monotone Convergence Theorem, the sequence $\{S_{2k}\}$ also converges. Since

$$S_{2k+1}=S_{2k}+\tfrac{1}{2k+1},$$

we know that

$$\lim_{k\to\infty}S_{2k+1}=\lim_{k\to\infty}S_{2k}+\lim_{k\to\infty}\tfrac{1}{2k+1}.$$

Letting $S=\lim_{k\to\infty}S_{2k+1}$ and using the fact that $1/(2k+1)\to0,$ we conclude that $\lim_{k\to\infty}S_{2k}=S.$ Since the odd terms and the even terms in the sequence of partial sums converge to the same limit $S,$ it can be shown that the sequence of partial sums converges to $S,$ and therefore the alternating harmonic series converges to $S.$

It can also be shown that $S=\ln2,$ and we can write

$$\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{n}=1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\cdots=\ln(2).$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four horizontal segments, one below the other, above an x-axis marked, from left to right, S₂, S₄, S, S₃, and S₁. The top segment, labeled 1, runs from the y-axis to S₁. The next, labeled −1/2, runs from S₁ back to S₂. The next, labeled +1/3, runs from S₂ to S₃. The lowest, labeled −1/4, runs from S₃ back to S₄. A dashed vertical drops from the end of each segment to the x-axis. S lies between S₄ and S₃.","xMin":-0.09,"xMax":1.26,"yMin":-0.5,"yMax":4.6,"xUnit":340,"yUnit":40,"grid":false,"tickLabels":false,"xMarks":[{"at":0.5,"label":"S₂"},{"at":0.5833,"label":"S₄"},{"at":0.6931,"label":"S"},{"at":0.8333,"label":"S₃"},{"at":1,"label":"S₁"},{"at":1.1667}],"segments":[{"from":[0,4],"to":[1,4]},{"from":[0.5,3.12],"to":[1,3.12]},{"from":[0.5,2.29],"to":[0.8333,2.29]},{"from":[0.5833,1.43],"to":[0.8333,1.43]},{"from":[1,4],"to":[1,0],"dashed":true},{"from":[0.5,3.12],"to":[0.5,0],"dashed":true},{"from":[0.8333,2.29],"to":[0.8333,0],"dashed":true},{"from":[0.5833,1.43],"to":[0.5833,0],"dashed":true}],"texts":[{"at":[-0.035,-0.42],"text":"0"},{"at":[0.5,4.2],"text":"1","anchor":"middle"},{"at":[0.75,3.32],"text":"-1/2","anchor":"middle"},{"at":[0.6667,2.49],"text":"+1/3","anchor":"middle"},{"at":[0.7083,1.63],"text":"-1/4","anchor":"middle"}]}
{{< /apfigure >}}

*For the alternating harmonic series, the odd terms $S_{2k+1}$ in the sequence of partial sums are decreasing and bounded below. The even terms $S_{2k}$ are increasing and bounded above.*

□

More generally, any alternating series of either form in the definition above converges as long as $b_1\ge b_2\ge b_3\ge\cdots$ and $b_n\to0$ (see the graph below). The proof is similar to the proof for the alternating harmonic series.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four horizontal segments, one below the other, above an x-axis marked, from left to right, S₂, S₄, S, S₃, and S₁. The top segment, labeled b₁, runs from the y-axis to S₁. The next, labeled −b₂, runs from S₁ back to S₂. The next, labeled b₃, runs from S₂ to S₃. The lowest, labeled −b₄, runs from S₃ back to S₄. A dashed vertical drops from the end of each segment to the x-axis. S lies between S₄ and S₃.","xMin":-0.09,"xMax":1.26,"yMin":-0.5,"yMax":4.6,"xUnit":340,"yUnit":40,"grid":false,"tickLabels":false,"xMarks":[{"at":0.5,"label":"S₂"},{"at":0.5833,"label":"S₄"},{"at":0.6667,"label":"S"},{"at":0.8333,"label":"S₃"},{"at":1,"label":"S₁"},{"at":1.1667}],"segments":[{"from":[0,4],"to":[1,4]},{"from":[0.5,3.12],"to":[1,3.12]},{"from":[0.5,2.29],"to":[0.8333,2.29]},{"from":[0.5833,1.43],"to":[0.8333,1.43]},{"from":[1,4],"to":[1,0],"dashed":true},{"from":[0.5,3.12],"to":[0.5,0],"dashed":true},{"from":[0.8333,2.29],"to":[0.8333,0],"dashed":true},{"from":[0.5833,1.43],"to":[0.5833,0],"dashed":true}],"texts":[{"at":[-0.035,-0.42],"text":"0"},{"at":[0.46,4.2],"text":"b₁","anchor":"middle","italic":true},{"at":[0.75,3.32],"text":"-b₂","anchor":"middle","italic":true},{"at":[0.64,2.49],"text":"b₃","anchor":"middle","italic":true},{"at":[0.7083,1.63],"text":"-b₄","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*For an alternating series $b_1-b_2+b_3-\cdots$ in which $b_1>b_2>b_3>\cdots,$ the odd terms $S_{2k+1}$ in the sequence of partial sums are decreasing and bounded below. The even terms $S_{2k}$ are increasing and bounded above.*

{{< callout type="info" >}}
**Alternating Series Test**

An alternating series of the form

$$\sum_{n=1}^{\infty}(-1)^{n+1}b_n\ \text{or}\ \sum_{n=1}^{\infty}(-1)^nb_n$$

converges if

1. $0<b_{n+1}\le b_n$ for all $n\ge1$ and
2. $\lim_{n\to\infty}b_n=0.$

This is known as the **alternating series test**.
{{< /callout >}}

We remark that this theorem is true more generally as long as there exists some integer $N$ such that $0<b_{n+1}\le b_n$ for all $n\ge N.$

### Example: Convergence of Alternating Series

For each of the following alternating series, determine whether the series converges or diverges.

a. $\sum_{n=1}^{\infty}(-1)^{n+1}/n^2$

b. $\sum_{n=1}^{\infty}(-1)^{n+1}n/(n+1)$

**Solution**

a. Since

$$\tfrac{1}{(n+1)^2}<\tfrac{1}{n^2}\ \text{and}\ \tfrac{1}{n^2}\to0,$$

the series converges.

b. Since $n/(n+1)\nrightarrow0$ as $n\to\infty,$ we cannot apply the alternating series test. Instead, we use the *n*th term test for divergence. Since

$$\lim_{n\to\infty}\tfrac{(-1)^{n+1}n}{n+1}\ne0,$$

the series diverges.

{{< multiplechoice
  question="Determine whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}n/2^n$ converges or diverges."
  answer="converges"
  hint="Is $\{n/2^n\}$ decreasing? What is $\lim_{n\to\infty}n/2^n?$"
>}}
converges
diverges
{{< /multiplechoice >}}

## Remainder of an Alternating Series

It is difficult to explicitly calculate the sum of most alternating series, so typically the sum is approximated by using a partial sum. When doing so, we are interested in the amount of error in our approximation. Consider an alternating series

$$\sum_{n=1}^{\infty}(-1)^{n+1}b_n$$

satisfying the hypotheses of the alternating series test. Let $S$ denote the sum of this series and $\{S_k\}$ be the corresponding sequence of partial sums. From the second graph above, we see that for any integer $N\ge1,$ the remainder $R_N$ satisfies

$$|R_N|=|S-S_N|\le|S_{N+1}-S_N|=b_{N+1}.$$

*Source note:* the source prints the last subscript in this line as $n+1;$ the term that separates $S_N$ from $S_{N+1}$ has the subscript $N+1,$ as in the theorem below.

{{< callout type="info" >}}
**Remainders in Alternating Series**

Consider an alternating series of the form

$$\sum_{n=1}^{\infty}(-1)^{n+1}b_n\ \text{or}\ \sum_{n=1}^{\infty}(-1)^nb_n$$

that satisfies the hypotheses of the alternating series test. Let $S$ denote the sum of the series and $S_N$ denote the $N\text{th}$ partial sum. For any integer $N\ge1,$ the remainder $R_N=S-S_N$ satisfies

$$|R_N|\le b_{N+1}.$$
{{< /callout >}}

In other words, if the conditions of the alternating series test apply, then the error in approximating the infinite series by the $N\text{th}$ partial sum $S_N$ is in magnitude at most the size of the next term $b_{N+1}.$

### Example: Estimating the Remainder of an Alternating Series

Consider the alternating series

$$\sum_{n=1}^{\infty}\tfrac{(-1)^{n+1}}{n^2}.$$

Use the remainder estimate to determine a bound on the error $R_{10}$ if we approximate the sum of the series by the partial sum $S_{10}.$

**Solution**

From the theorem stated above,

$$|R_{10}|\le b_{11}=\tfrac{1}{11^2}\approx0.008264.$$

*Source note:* the source rounds this value to $0.008265;$ it is $0.0082644\ldots.$

{{< fillin
  question="Find a bound for $R_{20}$ when approximating $\sum_{n=1}^{\infty}(-1)^{n+1}/n$ by $S_{20}.$ Enter the bound the remainder estimate gives. Round to five decimal places."
  answer="0.04762"
  answerForm="decimal"
  answerDisplay="$0.04762$"
  hint="$|R_{20}|\le b_{21}$"
>}}

## Absolute and Conditional Convergence

Consider a series $\sum_{n=1}^{\infty}a_n$ and the related series $\sum_{n=1}^{\infty}|a_n|.$ Here we discuss possibilities for the relationship between the convergence of these two series. For example, consider the alternating harmonic series $\sum_{n=1}^{\infty}(-1)^{n+1}/n.$ The series whose terms are the absolute value of these terms is the harmonic series, since $\sum_{n=1}^{\infty}|(-1)^{n+1}/n|=\sum_{n=1}^{\infty}1/n.$ Since the alternating harmonic series converges, but the harmonic series diverges, we say the alternating harmonic series exhibits conditional convergence.

By comparison, consider the series $\sum_{n=1}^{\infty}(-1)^{n+1}/n^2.$ The series whose terms are the absolute values of the terms of this series is the series $\sum_{n=1}^{\infty}1/n^2.$ Since both of these series converge, we say the series $\sum_{n=1}^{\infty}(-1)^{n+1}/n^2$ exhibits absolute convergence.

{{< callout type="info" >}}
**Definition.** A series $\sum_{n=1}^{\infty}a_n$ exhibits **absolute convergence** if $\sum_{n=1}^{\infty}|a_n|$ converges. A series $\sum_{n=1}^{\infty}a_n$ exhibits **conditional convergence** if $\sum_{n=1}^{\infty}a_n$ converges but $\sum_{n=1}^{\infty}|a_n|$ diverges.
{{< /callout >}}

As shown by the alternating harmonic series, a series $\sum_{n=1}^{\infty}a_n$ may converge, but $\sum_{n=1}^{\infty}|a_n|$ may diverge. In the following theorem, however, we show that if $\sum_{n=1}^{\infty}|a_n|$ converges, then $\sum_{n=1}^{\infty}a_n$ converges.

{{< callout type="info" >}}
**Absolute Convergence Implies Convergence**

If $\sum_{n=1}^{\infty}|a_n|$ converges, then $\sum_{n=1}^{\infty}a_n$ converges.
{{< /callout >}}

**Proof**

Suppose that $\sum_{n=1}^{\infty}|a_n|$ converges. We show this by using the fact that $a_n=|a_n|$ or $a_n=-|a_n|$ and therefore $|a_n|+a_n=2|a_n|$ or $|a_n|+a_n=0.$ Therefore, $0\le|a_n|+a_n\le2|a_n|.$ Consequently, by the comparison test, since $2\sum_{n=1}^{\infty}|a_n|$ converges, the series

$$\sum_{n=1}^{\infty}(|a_n|+a_n)$$

converges. By using the algebraic properties for convergent series, we conclude that

$$\sum_{n=1}^{\infty}a_n=\sum_{n=1}^{\infty}(|a_n|+a_n)-\sum_{n=1}^{\infty}|a_n|$$

converges.

□

### Example: Absolute versus Conditional Convergence

For each of the following series, determine whether the series converges absolutely, converges conditionally, or diverges.

a. $\sum_{n=1}^{\infty}(-1)^{n+1}/(3n+1)$

b. $\sum_{n=1}^{\infty}\cos(n)/n^2$

**Solution**

a. We can see that

$$\sum_{n=1}^{\infty}\left|\tfrac{(-1)^{n+1}}{3n+1}\right|=\sum_{n=1}^{\infty}\tfrac{1}{3n+1}$$

diverges by using the limit comparison test with the harmonic series.

$$\lim_{n\to\infty}\cfrac{1/(3n+1)}{1/n}=\tfrac{1}{3}$$

Thus, applying the definition of absolute convergence, the series cannot converge absolutely. Moreover, because of the alternating series test, we can see that the series converges.

$$\tfrac{1}{3(n+1)+1}<\tfrac{1}{3n+1}\ \text{and}\ \tfrac{1}{3n+1}\to0.$$

We can conclude that $\sum_{n=1}^{\infty}(-1)^{n+1}/(3n+1)$ converges conditionally.

b. Noting that $|\cos n|\le1,$ to determine whether the series converges absolutely, compare

$$\sum_{n=1}^{\infty}\left|\tfrac{\cos n}{n^2}\right|$$

with the series $\sum_{n=1}^{\infty}1/n^2.$ Since $\sum_{n=1}^{\infty}1/n^2$ converges, by the comparison test, $\sum_{n=1}^{\infty}|\cos n/n^2|$ converges, and therefore $\sum_{n=1}^{\infty}\cos n/n^2$ converges absolutely.

{{< multiplechoice
  question="Determine whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}n/(2n^3+1)$ converges absolutely, converges conditionally, or diverges."
  answer="converges absolutely"
  hint="Check for absolute convergence first."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

To see the difference between absolute and conditional convergence, look at what happens when we *rearrange* the terms of the alternating harmonic series $\sum_{n=1}^{\infty}(-1)^{n+1}/n.$ We show that we can rearrange the terms so that the new series diverges. Certainly if we rearrange the terms of a finite sum, the sum does not change. When we work with an infinite sum, however, interesting things can happen.

Begin by adding enough of the positive terms to produce a sum that is larger than some real number $M>0.$ For example, let $M=10,$ and find an integer $k$ such that

$$1+\tfrac{1}{3}+\tfrac{1}{5}+\cdots+\tfrac{1}{2k-1}>10.$$

(We can do this because the series $\sum_{n=1}^{\infty}1/(2n-1)$ diverges to infinity.) Then subtract $1/2.$ Then add more positive terms until the sum reaches 100. That is, find another integer $j>k$ such that

$$1+\tfrac{1}{3}+\cdots+\tfrac{1}{2k-1}-\tfrac{1}{2}+\tfrac{1}{2k+1}+\cdots+\tfrac{1}{2j+1}>100.$$

Then subtract $1/4.$ Continuing in this way, we have found a way of rearranging the terms in the alternating harmonic series so that the sequence of partial sums for the rearranged series is unbounded and therefore diverges.

The terms in the alternating harmonic series can also be rearranged so that the new series converges to a different value. In the next example, we show how to rearrange the terms to create a new series that converges to $3\ln(2)/2.$ We point out that the alternating harmonic series can be rearranged to create a series that converges to any real number $r;$ however, the proof of that fact is beyond the scope of this text.

In general, any series $\sum_{n=1}^{\infty}a_n$ that converges conditionally can be rearranged so that the new series diverges or converges to a different real number. This result is known as the Riemann Rearrangement Theorem, and its proof is beyond the scope of this book. A series that converges absolutely does not have this property. For any series $\sum_{n=1}^{\infty}a_n$ that converges absolutely, the value of $\sum_{n=1}^{\infty}a_n$ is the same for any rearrangement of the terms.

*Source note:* the source gives the theorem’s name to the last statement of this paragraph, about series that converge absolutely; the name belongs to the statement about series that converge conditionally.

### Example: Rearranging Series

Use the fact that

$$1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\tfrac{1}{5}-\cdots=\ln2$$

to rearrange the terms in the alternating harmonic series so the sum of the rearranged series is $3\ln(2)/2.$

**Solution**

Let

$$\sum_{n=1}^{\infty}a_n=1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\tfrac{1}{5}-\tfrac{1}{6}+\tfrac{1}{7}-\tfrac{1}{8}+\cdots.$$

Since $\sum_{n=1}^{\infty}a_n=\ln(2),$ by the algebraic properties of convergent series,

$$\sum_{n=1}^{\infty}\tfrac{1}{2}a_n=\tfrac{1}{2}-\tfrac{1}{4}+\tfrac{1}{6}-\tfrac{1}{8}+\cdots=\tfrac{1}{2}\sum_{n=1}^{\infty}a_n=\tfrac{\ln2}{2}.$$

Now introduce the series $\sum_{n=1}^{\infty}b_n$ such that for all $n\ge1,$ $b_{2n-1}=0$ and $b_{2n}=a_n/2.$ Then

$$\sum_{n=1}^{\infty}b_n=0+\tfrac{1}{2}+0-\tfrac{1}{4}+0+\tfrac{1}{6}+0-\tfrac{1}{8}+\cdots=\tfrac{\ln2}{2}.$$

Then using the algebraic limit properties of convergent series, since $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ converge, the series $\sum_{n=1}^{\infty}(a_n+b_n)$ converges and

$$\sum_{n=1}^{\infty}(a_n+b_n)=\sum_{n=1}^{\infty}a_n+\sum_{n=1}^{\infty}b_n=\ln2+\tfrac{\ln2}{2}=\tfrac{3\ln2}{2}.$$

Now adding the corresponding terms, $a_n$ and $b_n,$ we see that

$$
\begin{aligned}\sum_{n=1}^{\infty}(a_n+b_n)&=(1+0)+\left(-\tfrac{1}{2}+\tfrac{1}{2}\right)+\left(\tfrac{1}{3}+0\right)+\left(-\tfrac{1}{4}-\tfrac{1}{4}\right)\\[4pt]&\quad+\left(\tfrac{1}{5}+0\right)+\left(-\tfrac{1}{6}+\tfrac{1}{6}\right)+\left(\tfrac{1}{7}+0\right)+\left(-\tfrac{1}{8}-\tfrac{1}{8}\right)+\cdots\\[4pt]&=1+\tfrac{1}{3}-\tfrac{1}{2}+\tfrac{1}{5}+\tfrac{1}{7}-\tfrac{1}{4}+\cdots.\end{aligned}
$$

We notice that the series on the right side of the equal sign is a rearrangement of the alternating harmonic series. Since $\sum_{n=1}^{\infty}(a_n+b_n)=3\ln(2)/2,$ we conclude that

$$1+\tfrac{1}{3}-\tfrac{1}{2}+\tfrac{1}{5}+\tfrac{1}{7}-\tfrac{1}{4}+\cdots=\tfrac{3\ln(2)}{2}.$$

Therefore, we have found a rearrangement of the alternating harmonic series having the desired property.

## Key concepts

- For an alternating series $\sum_{n=1}^{\infty}(-1)^{n+1}b_n,$ if $b_{k+1}\le b_k$ for all $k$ and $b_k\to0$ as $k\to\infty,$ the alternating series converges.
- If $\sum_{n=1}^{\infty}|a_n|$ converges, then $\sum_{n=1}^{\infty}a_n$ converges.

## Key equations

| | |
| :--- | :--- |
| **Alternating series** | $\begin{aligned}&\sum\limits_{n=1}^{\infty}(-1)^{n+1}b_n=b_1-b_2+b_3-b_4+\cdots\text{ or}\\[10pt]&\sum\limits_{n=1}^{\infty}(-1)^nb_n=-b_1+b_2-b_3+b_4-\cdots\end{aligned}$ |

## Key terms

- **absolute convergence** — if the series $\sum_{n=1}^{\infty}|a_n|$ converges, the series $\sum_{n=1}^{\infty}a_n$ is said to converge absolutely
- **alternating series** — a series of the form $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ or $\sum_{n=1}^{\infty}(-1)^nb_n,$ where $b_n>0,$ is called an alternating series
- **alternating series test** — for an alternating series of either form, if $b_{n+1}\le b_n$ for all integers $n\ge1$ and $b_n\to0,$ then an alternating series converges
- **conditional convergence** — if the series $\sum_{n=1}^{\infty}a_n$ converges, but the series $\sum_{n=1}^{\infty}|a_n|$ diverges, the series $\sum_{n=1}^{\infty}a_n$ is said to converge conditionally

*Source note:* in the key term for an alternating series the source has $b_n\ge0;$ the condition here is that of the definition in the section, without which the terms need not alternate in sign.

## Practice

### Use the alternating series test to test an alternating series for convergence

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{\sqrt{n}+1}{\sqrt{n}+3}$ converges absolutely, conditionally, or not at all."
  answer="diverges"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{\sqrt{n+3}}{n}$ converges absolutely, conditionally, or not at all."
  answer="converges conditionally"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{3^n}{n!}$ converges absolutely, conditionally, or not at all."
  answer="converges absolutely"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\left(\tfrac{n+1}{n}\right)^n$ converges absolutely, conditionally, or not at all."
  answer="diverges"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\ln\left(1+\tfrac{1}{n}\right)$ converges absolutely, conditionally, or not at all."
  answer="converges conditionally"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}\tfrac{\cos(n\pi)}{n^{1/n}}$ converges absolutely, conditionally, or not at all."
  answer="diverges"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="The series $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{\cos^2n}{n}$ does not satisfy the hypotheses of the alternating series test as stated. With $b_n$ the absolute value of the $n\text{th}$ term, state which hypothesis is not satisfied."
  answer="$b_n$ is not decreasing"
  hint="Write out several terms, and check the signs, the sizes, and the limit in turn."
>}}
the terms do not alternate in sign
$b_n$ is not decreasing
$b_n$ does not tend to zero
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\tfrac{\cos^2n}{n}$ converges absolutely."
  answer="does not converge absolutely"
  hint="Look at the series of absolute values, and think about how small two neighboring values $\cos^2n$ and $\cos^2(n+1)$ can both be."
>}}
converges absolutely
does not converge absolutely
{{< /multiplechoice >}}

{{< multiplechoice
  question="The series $1+\tfrac{1}{2}-\tfrac{1}{3}+\tfrac{1}{4}+\tfrac{1}{5}-\tfrac{1}{6}+\tfrac{1}{7}+\tfrac{1}{8}-\tfrac{1}{9}+\cdots$ does not satisfy the hypotheses of the alternating series test as stated. With $b_n$ the absolute value of the $n\text{th}$ term, state which hypothesis is not satisfied."
  answer="the terms do not alternate in sign"
  hint="Write out several terms, and check the signs, the sizes, and the limit in turn."
>}}
the terms do not alternate in sign
$b_n$ is not decreasing
$b_n$ does not tend to zero
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $1+\tfrac{1}{2}-\tfrac{1}{3}+\tfrac{1}{4}+\tfrac{1}{5}-\tfrac{1}{6}+\tfrac{1}{7}+\tfrac{1}{8}-\tfrac{1}{9}+\cdots$ converges absolutely."
  answer="does not converge absolutely"
  hint="Write the series of absolute values in sigma notation, and see what kind of series it is."
>}}
converges absolutely
does not converge absolutely
{{< /multiplechoice >}}

{{< multiplechoice
  question="The series $1+\tfrac{1}{4}-\tfrac{1}{9}+\tfrac{1}{16}+\tfrac{1}{25}-\tfrac{1}{36}+\tfrac{1}{49}+\tfrac{1}{64}-\tfrac{1}{81}+\cdots$ does not satisfy the hypotheses of the alternating series test as stated. With $b_n$ the absolute value of the $n\text{th}$ term, state which hypothesis is not satisfied."
  answer="the terms do not alternate in sign"
  hint="Write out several terms, and check the signs, the sizes, and the limit in turn."
>}}
the terms do not alternate in sign
$b_n$ is not decreasing
$b_n$ does not tend to zero
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $1+\tfrac{1}{4}-\tfrac{1}{9}+\tfrac{1}{16}+\tfrac{1}{25}-\tfrac{1}{36}+\tfrac{1}{49}+\tfrac{1}{64}-\tfrac{1}{81}+\cdots$ converges absolutely."
  answer="converges absolutely"
  hint="Write the series of absolute values in sigma notation, and see what kind of series it is."
>}}
converges absolutely
does not converge absolutely
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that $b_n>0$ for all $n$ and that $\lim_{n\to\infty}b_n=0.$ Does $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ necessarily converge?"
  answer="no"
  hint="Set what is given beside the list of hypotheses in the alternating series test."
>}}
yes
no
{{< /multiplechoice >}}

### Estimate the sum of an alternating series

{{< fillin
  question="Use the estimate $|R_N|\le b_{N+1}$ to find a value of $N$ that guarantees that the sum of the first $N$ terms of the alternating series $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ differs from the infinite sum by at most the given error: $b_n=1/2^n,$ error $<10^{-6}.$ Enter the smallest whole number $N$ for which $b_{N+1}<10^{-6}.$"
  answer="19"
  answerForm="whole-number"
  answerDisplay="$19$"
  hint="Write the inequality for $b_{N+1},$ and take logarithms to solve it."
>}}

{{< fillin
  question="For the alternating series $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ with $b_n=1/2^n,$ let $N$ be the smallest whole number for which $b_{N+1}<10^{-6}.$ Calculate the partial sum $S_N$ for this $N.$ Round to nine decimal places."
  answer="0.333333969"
  answerForm="decimal"
  answerDisplay="$0.333333969$"
  hint="Find $N$ first; the sum is a finite geometric sum, or you can add its terms with a calculator."
>}}

{{< fillin
  question="Use the estimate $|R_N|\le b_{N+1}$ to find a value of $N$ that guarantees that the sum of the first $N$ terms of the alternating series $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ differs from the infinite sum by at most the given error: $b_n=1/n^2,$ error $<10^{-6}.$ Enter the smallest whole number $N$ for which $b_{N+1}<10^{-6}.$"
  answer="1000"
  answerForm="whole-number"
  answerDisplay="$1{,}000$"
  hint="Write the inequality for $b_{N+1},$ take a square root to solve it, and notice that it is strict."
>}}

{{< fillin
  question="For the alternating series $\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ with $b_n=1/n^2,$ let $N$ be the smallest whole number for which $b_{N+1}<10^{-6}.$ Calculate the partial sum $S_N$ for this $N$ with a computer or calculator. Round to seven decimal places."
  answer="0.8224665"
  answerForm="decimal"
  answerDisplay="$0.8224665$"
  hint="Find $N$ first, then add that many terms, with their signs, and round only at the end."
>}}

*Source note:* the source prints this partial sum to six decimal places, cut off rather than rounded; one more place is asked for here.

{{< fillin
  question="Use the estimate $|R_N|\le b_{N+1}$ to find a value of $N$ that guarantees that the partial sum $S_N=\sum_{n=2}^N(-1)^{n+1}b_n$ of the alternating series $\sum_{n=2}^{\infty}(-1)^{n+1}b_n$ differs from the infinite sum by at most the given error: $b_n=1/\ln(n),$ $n\ge2,$ error $<10^{-1}.$ Enter the smallest whole number $N$ for which $b_{N+1}<10^{-1}.$"
  answer="22026"
  answerForm="whole-number"
  answerDisplay="$22{,}026$"
  hint="Write the inequality for $b_{N+1},$ and use the exponential function to solve it. The unknown there is $N+1,$ not $N.$"
>}}

{{< fillin
  question="For the alternating series $\sum_{n=2}^{\infty}(-1)^{n+1}b_n$ with $b_n=1/\ln(n),$ let $N$ be the smallest whole number for which $b_{N+1}<10^{-1}.$ Calculate the partial sum $S_N=\sum_{n=2}^N(-1)^{n+1}b_n$ for this $N$ with a computer. Round to four decimal places."
  answer="-0.9743"
  answerForm="decimal"
  answerDisplay="$-0.9743$"
  hint="Find $N$ first. A short program or a spreadsheet can add the terms; check the sign of the term with $n=2.$"
>}}

{{< fillin
  question="The formula $\cos\theta=1-\tfrac{\theta^2}{2!}+\tfrac{\theta^4}{4!}-\tfrac{\theta^6}{6!}+\cdots$ will be derived in the next chapter. Use the remainder $|R_N|\le b_{N+1}$ to find a bound for the error in estimating $\cos\theta$ by the fifth partial sum $1-\theta^2/2!+\theta^4/4!-\theta^6/6!+\theta^8/8!$ for $\theta=1.$ Enter the exact value of the bound the estimate gives."
  answer="\frac{1}{10!}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{10!}$"
  hint="Continue the pattern of the series to the first term that the partial sum leaves out."
>}}

{{< fillin
  question="The formula $\cos\theta=1-\tfrac{\theta^2}{2!}+\tfrac{\theta^4}{4!}-\tfrac{\theta^6}{6!}+\cdots$ will be derived in the next chapter. Use the remainder $|R_N|\le b_{N+1}$ to find a bound for the error in estimating $\cos\theta$ by the fifth partial sum $1-\theta^2/2!+\theta^4/4!-\theta^6/6!+\theta^8/8!$ for $\theta=\pi/6.$ Enter the exact value of the bound the estimate gives."
  answer="\frac{(\frac{\pi}{6})^{10}}{10!}"
  answerForm="exact"
  answerDisplay="$\tfrac{(\pi/6)^{10}}{10!}$"
  hint="Continue the pattern of the series to the first term that the partial sum leaves out."
>}}

{{< fillin
  question="The formula $\cos\theta=1-\tfrac{\theta^2}{2!}+\tfrac{\theta^4}{4!}-\tfrac{\theta^6}{6!}+\cdots$ will be derived in the next chapter. Use the remainder $|R_N|\le b_{N+1}$ to find a bound for the error in estimating $\cos\theta$ by the fifth partial sum $1-\theta^2/2!+\theta^4/4!-\theta^6/6!+\theta^8/8!$ for $\theta=\pi.$ Enter the exact value of the bound the estimate gives."
  answer="\frac{\pi^{10}}{10!}"
  answerForm="exact"
  answerDisplay="$\tfrac{\pi^{10}}{10!}$"
  hint="Continue the pattern of the series to the first term that the partial sum leaves out."
>}}

{{< fillin
  question="How many terms in $\cos\theta=1-\tfrac{\theta^2}{2!}+\tfrac{\theta^4}{4!}-\tfrac{\theta^6}{6!}+\cdots$ are needed to approximate $\cos1$ accurate to an error of at most $0.00001?$ Enter the smallest whole number of terms the remainder estimate guarantees."
  answer="5"
  answerForm="whole-number"
  answerDisplay="$5$"
  hint="Put $\theta=1,$ and look for the first term that is small enough to be left out. Count the leading $1$ as a term."
>}}

{{< fillin
  question="Approximate $\cos1$ by the partial sum of $\cos\theta=1-\tfrac{\theta^2}{2!}+\tfrac{\theta^4}{4!}-\tfrac{\theta^6}{6!}+\cdots$ with the smallest number of terms for which the remainder estimate guarantees an error of at most $0.00001.$ Round to six decimal places."
  answer="0.540303"
  answerForm="decimal"
  answerDisplay="$0.540303$"
  hint="Find the number of terms first, then add them with a calculator and round only at the end."
>}}

*Source note:* the source’s answer key drops a digit from this partial sum; the answer here is the sum of the terms.

{{< fillin
  question="The following alternating series converges to the given multiple of $\pi$: $\tfrac{\pi}{\sqrt{12}}=\sum_{k=0}^{\infty}\tfrac{(-3)^{-k}}{2k+1}.$ With $S_N=\sum_{k=0}^N\tfrac{(-3)^{-k}}{2k+1},$ find the value of $N$ predicted by the remainder estimate such that $S_N$ accurately approximates the left-hand side to within the given error, error $<0.0001.$ Enter the minimum $N$ for which the error bound holds."
  answer="6"
  answerForm="whole-number"
  answerDisplay="$6$"
  hint="Find the size of the term with $k=N+1,$ and test whole numbers $N$ in turn."
>}}

{{< fillin
  question="For the series $\tfrac{\pi}{\sqrt{12}}=\sum_{k=0}^{\infty}\tfrac{(-3)^{-k}}{2k+1},$ let $S_N=\sum_{k=0}^N\tfrac{(-3)^{-k}}{2k+1},$ and let $N$ be the minimum value for which the remainder estimate guarantees an error $<0.0001.$ Give the approximate value $S_N.$ Round to five decimal places."
  answer="0.90692"
  answerForm="decimal"
  answerDisplay="$0.90692$"
  hint="Find $N$ first, then add the terms from $k=0$ through $k=N,$ with their signs, and round only at the end."
>}}

*Source note:* the value printed in the source’s answer key leaves out the last term, the one with $k=N,$ for the $N$ it names; the answer here includes that term.

The *Euler transform* rewrites $S=\sum_{n=0}^{\infty}(-1)^nb_n$ as $S=\sum_{n=0}^{\infty}(-1)^n2^{-n-1}\sum_{m=0}^n(-1)^m\binom{n}{m}b_{n-m}.$ For the alternating harmonic series, it takes the form $\ln(2)=\sum_{n=1}^{\infty}\tfrac{(-1)^{n-1}}{n}=\sum_{n=1}^{\infty}\tfrac{1}{n2^n}.$

*Source note:* the source omits the factor $(-1)^m$ from the inner sum; without it the formula does not give $\ln(2)$ for the alternating harmonic series.

{{< fillin
  question="Compute partial sums of $\sum_{n=1}^{\infty}\tfrac{1}{n2^n}$ until they approximate $\ln(2)$ accurate to within $0.0001.$ How many terms are needed? Enter the smallest whole number of terms."
  answer="10"
  answerForm="whole-number"
  answerDisplay="$10$"
  hint="Keep at least six decimal places in each partial sum, and subtract it from a calculator value of $\ln(2).$"
>}}

{{< fillin
  question="Compare the partial sums of $\sum_{n=1}^{\infty}\tfrac{1}{n2^n}$ with those of the alternating harmonic series: how many terms of $\sum_{n=1}^{\infty}\tfrac{(-1)^{n-1}}{n}$ are needed to estimate $\ln(2)$ to within $0.0001?$ Enter the smallest whole number $N$ for which the remainder estimate’s bound $b_{N+1}$ is less than $0.0001.$"
  answer="10000"
  answerForm="whole-number"
  answerDisplay="$10{,}000$"
  hint="Write $b_{N+1}$ for this series, and notice that the inequality is strict."
>}}

### Explain the meaning of absolute convergence and conditional convergence

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}n^{1/n}$ converges absolutely, conditionally, or not at all."
  answer="diverges"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\left(\tfrac{1}{\sqrt{n}}-\tfrac{1}{\sqrt{n+1}}\right)$ converges absolutely, conditionally, or not at all."
  answer="converges absolutely"
  hint="Find common denominator then rationalize numerator."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}n\left(1-\cos\left(\tfrac{1}{n}\right)\right)$ converges absolutely, conditionally, or not at all."
  answer="converges conditionally"
  hint="$\cos(1/n)\approx1-\tfrac{1}{2n^2}$ for large $n.$"
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}\left(\tfrac{1}{n}-\tfrac{1}{n+1}\right)$ converges absolutely, conditionally, or not at all."
  answer="converges absolutely"
  hint="Find the limit of the terms first. Where it is $0,$ test the series of absolute values, and then the alternating series itself."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}(-1)^{n+1}n\left(\tan^{-1}(n+1)-\tan^{-1}n\right)$ converges absolutely, conditionally, or not at all."
  answer="converges conditionally"
  hint="Use Mean Value Theorem."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=1}^{\infty}\sin(n\pi/2)\sin(1/n)$ converges absolutely, conditionally, or not at all."
  answer="converges conditionally"
  hint="Write out the first several terms and drop the zeros. Then find the limit of the terms, and test the series of absolute values."
>}}
converges absolutely
converges conditionally
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Indicate whether the following statement is true or false. If $b_n\ge0$ is decreasing, then $\sum_{n=1}^{\infty}(b_{2n-1}-b_{2n})$ converges absolutely."
  answer="true"
  hint="Decide the sign of each term, and compare the partial sums with those of the telescoping series $\sum(b_n-b_{n+1}).$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Indicate whether the following statement is true or false. If $\sum_{n=1}^{\infty}a_n$ converges conditionally, then $\sum_{n=1}^{\infty}a_n^2$ converges."
  answer="false"
  hint="Squaring the terms removes their signs. Ask what conditional convergence tells you about how fast the terms shrink."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Indicate whether the following statement is true or false. If $b_n\ge0$ is decreasing and $\sum_{n=1}^{\infty}(b_{3n-2}+b_{3n-1}-b_{3n})$ converges then $\sum_{n=1}^{\infty}b_{3n-2}$ converges."
  answer="true"
  hint="Split each term of the first series into $b_{3n-2}$ and what is left, and decide the sign of what is left."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $a_n^+=a_n$ if $a_n\ge0$ and $a_n^-=-a_n$ if $a_n<0.$ (Also, $a_n^+=0$ if $a_n<0$ and $a_n^-=0$ if $a_n\ge0.)$ Indicate whether the following statement is true or false. If $\sum_{n=1}^{\infty}a_n$ converges conditionally but not absolutely, then neither $\sum_{n=1}^{\infty}a_n^+$ nor $\sum_{n=1}^{\infty}a_n^-$ converges."
  answer="true"
  hint="Write $a_n$ and $|a_n|$ in terms of $a_n^+$ and $a_n^-.$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that $a_n$ is a sequence such that $\sum_{n=1}^{\infty}a_nb_n$ converges for every possible sequence $b_n$ of zeros and ones. Does $\sum_{n=1}^{\infty}a_n$ converge absolutely?"
  answer="yes"
  hint="Choose the zeros and ones so that they pick out only the terms of one sign."
>}}
yes
no
{{< /multiplechoice >}}

{{< selfcheck question="Suppose that $\sum a_n$ converges absolutely. Show that the series consisting of the positive terms $a_n$ also converges." hint="Replace every negative term by $0,$ and compare partial sums with those of $\sum|a_n|.$" >}}
Let $a_n^+=a_n$ if $a_n\ge0$ and $a_n^+=0$ if $a_n<0.$ Then $a_n^+\le|a_n|$ for all $n$ so the sequence of partial sums of $a_n^+$ is increasing and bounded above by the sequence of partial sums of $|a_n|,$ which converges; hence, $\sum_{n=1}^{\infty}a_n^+$ converges.
===CHECKS===
the sequence of partial sums is increasing
bounded above by the sequence of partial sums which converges
{{< /selfcheck >}}

{{< fillin
  question="Sometimes the alternating series $\sum_{n=1}^{\infty}(-1)^{n-1}b_n$ converges to a certain fraction of an absolutely convergent series $\sum_{n=1}^{\infty}b_n$ at a faster rate. Given that $\sum_{n=1}^{\infty}\tfrac{1}{n^2}=\tfrac{\pi^2}{6},$ find $S=1-\tfrac{1}{2^2}+\tfrac{1}{3^2}-\tfrac{1}{4^2}+\cdots.$ Enter the exact value."
  answer="\frac{\pi^2}{12}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi^2}{12}$"
  hint="Subtract $S$ from $T=\sum_{n=1}^{\infty}\tfrac{1}{n^2}$ term by term, and compare what is left with $T.$"
>}}

{{< followup >}}
{{< multiplechoice
  question="Which of the series $6\sum_{n=1}^{\infty}\tfrac{1}{n^2}$ and $12\sum_{n=1}^{\infty}\tfrac{(-1)^{n-1}}{n^2}$ gives a better estimation of $\pi^2$ using $1{,}000$ terms?"
  answer="$12\sum_{n=1}^{\infty}\tfrac{(-1)^{n-1}}{n^2}$"
  hint="Compute both partial sums with a computer, or compare the remainder estimates of the two series."
>}}
$6\sum_{n=1}^{\infty}\tfrac{1}{n^2}$
$12\sum_{n=1}^{\infty}\tfrac{(-1)^{n-1}}{n^2}$
{{< /multiplechoice >}}
{{< /followup >}}

*Source note:* in this exercise the source prints the letter $S$ and the coefficient of the alternating series in each other’s places; they are put back here.

{{< multiplechoice
  question="If $\sum_{n=1}^N(-1)^{n-1}\tfrac{1}{n}\to\ln2,$ what is $1+\tfrac{1}{3}+\tfrac{1}{5}-\tfrac{1}{2}-\tfrac{1}{4}-\tfrac{1}{6}+\tfrac{1}{7}+\tfrac{1}{9}+\tfrac{1}{11}-\tfrac{1}{8}-\tfrac{1}{10}-\tfrac{1}{12}+\cdots?$"
  answer="$\ln2$"
  hint="Stop after each complete block of six terms, and compare the partial sum there with a partial sum of the alternating harmonic series."
>}}
$\tfrac{\ln2}{2}$
$\ln2$
$\tfrac{3\ln2}{2}$
The rearranged series diverges.
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.5: Alternating Series](https://openstax.org/books/calculus-volume-2/pages/5-5-alternating-series) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Both source graphs are recreated as apfigure specs, with fractions in the labels set on one line; in the graph for the alternating harmonic series, $S$ is placed at its true value, which the source’s art sets slightly to the left. Cross-references to numbered series, equations, figures, and examples are reworded to name the thing or point to it in place, and the reference to Theorem 5.13 in the example on absolute versus conditional convergence, which in the source is the number of the alternating series test, names the definition of absolute convergence. The two conditions of the alternating series test are numbered 1 and 2, a capital in the middle of the definition of an alternating series is lowercase, and a comma after a display in the example on absolute versus conditional convergence is a period. A subscript in the line that introduces the remainder is corrected, with a note, and the long display in the rearrangement example is broken across lines. Each checkpoint is an interactive component; the rounding of the bound for $R_{20}$ is stated. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The reasons for a verdict of absolute convergence, conditional convergence, or divergence are not asked for, nor are the examples and explanations for the true or false statements and the yes or no question; the exercises on a hypothesis that fails say what $b_n$ stands for. The proof about the positive terms of an absolutely convergent series is a self-check question. The hint printed with the exercise on $n(1-\cos(1/n))$ has a missing factor of $2$ restored; the other two hints printed in that set are the source’s, and most of the other hints were written for this page. The exercises that ask for a value of $N$ ask for the smallest whole number that puts the next term below the stated error, because any larger number also works; the partial sums are asked separately, to a stated number of decimal places. In the exercise with $1/\ln(n)$ the partial sum is written out from $n=2.$ Three printed partial sums are corrected or carried to one more place, each with a note. The three error bounds for $\cos\theta$ are asked as exact values, without the decimals the source also prints. The series for $\pi/\sqrt{12}$ has its $N\text{th}$ partial sum written out, and the digits of $\pi$ printed above it are left out. The formula for the Euler transform and the exercise on $1-\tfrac{1}{2^2}+\tfrac{1}{3^2}-\cdots$ are corrected, with notes, and the comparison of numbers of terms is asked as a second number. The value of the rearranged alternating harmonic series is asked as a choice. One series with its two questions, one true or false statement, and one yes or no question were written for this page. The range of $k$ in the proof for the alternating harmonic series, the rounded bound on $R_{10},$ the statement that the Riemann Rearrangement Theorem names, and the condition in the key term for an alternating series are corrected, each with a note, and a verb in one of the true or false statements agrees with its subject.</small>
