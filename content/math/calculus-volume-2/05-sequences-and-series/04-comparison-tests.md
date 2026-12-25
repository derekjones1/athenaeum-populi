---
title: Comparison Tests
description: >-
  The comparison test and the limit comparison test — adapted from OpenStax Calculus Volume 2, Section 5.4.
source_section: "5.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the comparison test to test a series for convergence.
- Use the limit comparison test to determine convergence of a series.
{{< /callout >}}

We have seen that the integral test allows us to determine the convergence or divergence of a series by comparing it to a related improper integral. In this section, we show how to use comparison tests to determine the convergence or divergence of a series by comparing it to a series whose convergence or divergence is known. Typically these tests are used to determine convergence of series that are similar to geometric series or *p*-series.

## Comparison Test

In the preceding two sections, we discussed two large classes of series: geometric series and *p*-series. We know exactly when these series converge and when they diverge. Here we show how to use the convergence or divergence of these series to prove convergence or divergence for other series, using a method called the **comparison test**.

For example, consider the series

$$\sum_{n=1}^{\infty}\tfrac{1}{n^2+1}.$$

This series looks similar to the convergent series

$$\sum_{n=1}^{\infty}\tfrac{1}{n^2}.$$

Since the terms in each of the series are positive, the sequence of partial sums for each series is monotone increasing. Furthermore, since

$$0<\tfrac{1}{n^2+1}<\tfrac{1}{n^2}$$

for all positive integers $n,$ the $k\text{th}$ partial sum $S_k$ of $\sum_{n=1}^{\infty}\tfrac{1}{n^2+1}$ satisfies

$$S_k=\sum_{n=1}^k\tfrac{1}{n^2+1}<\sum_{n=1}^k\tfrac{1}{n^2}<\sum_{n=1}^{\infty}\tfrac{1}{n^2}.$$

(See graph (a) and the first table below.) Since the series on the right converges, the sequence $\{S_k\}$ is bounded above. We conclude that $\{S_k\}$ is a monotone increasing sequence that is bounded above. Therefore, by the Monotone Convergence Theorem, $\{S_k\}$ converges, and thus

$$\sum_{n=1}^{\infty}\tfrac{1}{n^2+1}$$

converges.

Similarly, consider the series

$$\sum_{n=1}^{\infty}\tfrac{1}{n-1/2}.$$

This series looks similar to the divergent series

$$\sum_{n=1}^{\infty}\tfrac{1}{n}.$$

The sequence of partial sums for each series is monotone increasing and

$$\tfrac{1}{n-1/2}>\tfrac{1}{n}>0$$

for every positive integer $n.$ Therefore, the $k\text{th}$ partial sum $S_k$ of $\sum_{n=1}^{\infty}\tfrac{1}{n-1/2}$ satisfies

$$S_k=\sum_{n=1}^k\tfrac{1}{n-1/2}>\sum_{n=1}^k\tfrac{1}{n}.$$

(See graph (b) and the second table below.) Since the series $\sum_{n=1}^{\infty}1/n$ diverges to infinity, the sequence of partial sums $\sum_{n=1}^k1/n$ is unbounded. Consequently, $\{S_k\}$ is an unbounded sequence, and therefore diverges. We conclude that

$$\sum_{n=1}^{\infty}\tfrac{1}{n-1/2}$$

diverges.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a), with the horizontal axis labeled k, from 1 to 8, and the vertical axis labeled S sub k. Two rows of eight points show partial sums. The upper row, for the series of 1/n², rises from 1 at k = 1 to about 1.53 at k = 8. The lower row, for the series of 1/(n² + 1), rises from 0.5 at k = 1 to about 0.96 at k = 8. Both rows level off, and at every k the lower point is below the upper one.","caption":"(a)","xMin":-0.4,"xMax":8.6,"yMin":-0.25,"yMax":4.3,"xUnit":38,"yUnit":62,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"yBareTicks":[4],"xLabel":"k","yLabel":"Sₖ","points":[{"at":[1,1]},{"at":[2,1.25]},{"at":[3,1.361111]},{"at":[4,1.423611]},{"at":[5,1.463611]},{"at":[6,1.491389]},{"at":[7,1.511797]},{"at":[8,1.527422]},{"at":[1,0.5]},{"at":[2,0.7]},{"at":[3,0.8]},{"at":[4,0.858824]},{"at":[5,0.897285]},{"at":[6,0.924312]},{"at":[7,0.944312]},{"at":[8,0.959697]}],"texts":[{"at":[1,1.85],"text":"The partial sums for Σ 1/\\mathit{n}²"},{"at":[2,0.4],"text":"The partial sums for Σ 1/(\\mathit{n}² + 1)"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b), with the horizontal axis labeled k, from 1 to 8, and the vertical axis labeled S sub k. Two rows of eight points show partial sums. The upper row, for the series of 1/(n − 1/2), rises from 2 at k = 1 to about 4.04 at k = 8. The lower row, for the series of 1/n, rises from 1 at k = 1 to about 2.72 at k = 8. At every k the upper point is above the lower one.","caption":"(b)","xMin":-0.4,"xMax":8.6,"yMin":-0.25,"yMax":4.3,"xUnit":38,"yUnit":62,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"yBareTicks":[4],"xLabel":"k","yLabel":"Sₖ","points":[{"at":[1,2]},{"at":[2,2.666667]},{"at":[3,3.066667]},{"at":[4,3.352381]},{"at":[5,3.574603]},{"at":[6,3.756421]},{"at":[7,3.910267]},{"at":[8,4.043601]},{"at":[1,1]},{"at":[2,1.5]},{"at":[3,1.833333]},{"at":[4,2.083333]},{"at":[5,2.283333]},{"at":[6,2.45]},{"at":[7,2.592857]},{"at":[8,2.717857]}],"texts":[{"at":[1.1,4.25],"text":"The partial sums for Σ 1/(\\mathit{n} − 1/2)"},{"at":[2.5,1.25],"text":"The partial sums for Σ 1/\\mathit{n}"}]}
{{< /apfigure >}}

*(a) Each of the partial sums for the given series is less than the corresponding partial sum for the converging $p$-series. (b) Each of the partial sums for the given series is greater than the corresponding partial sum for the diverging harmonic series.*

| $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\sum_{n=1}^k\tfrac{1}{n^2+1}$ | $0.5$ | $0.7$ | $0.8$ | $0.8588$ | $0.8973$ | $0.9243$ | $0.9443$ | $0.9597$ |
| $\sum_{n=1}^k\tfrac{1}{n^2}$ | $1$ | $1.25$ | $1.3611$ | $1.4236$ | $1.4636$ | $1.4914$ | $1.5118$ | $1.5274$ |

*Comparing a series with a $p$-series $(p=2)$*

| $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\sum_{n=1}^k\tfrac{1}{n-1/2}$ | $2$ | $2.6667$ | $3.0667$ | $3.3524$ | $3.5746$ | $3.7564$ | $3.9103$ | $4.0436$ |
| $\sum_{n=1}^k\tfrac{1}{n}$ | $1$ | $1.5$ | $1.8333$ | $2.0833$ | $2.2833$ | $2.45$ | $2.5929$ | $2.7179$ |

*Comparing a series with the harmonic series*

*Source note:* the source prints 2.0933 for the harmonic series at $k=4.$ The sum $1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}$ is $2.0833$ to four decimal places.

{{< callout type="info" >}}
**Comparison Test**

i. Suppose there exists an integer $N$ such that $0\le a_n\le b_n$ for all $n\ge N.$ If $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges.

ii. Suppose there exists an integer $N$ such that $a_n\ge b_n\ge0$ for all $n\ge N.$ If $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges.
{{< /callout >}}

**Proof**

We prove part i. The proof of part ii. is the contrapositive of part i. Changing finitely many terms of a series does not affect whether it converges, so we may assume that $0\le a_n\le b_n$ for all $n\ge1,$ that is, that $N=1.$ Let $\{S_k\}$ be the sequence of partial sums associated with $\sum_{n=1}^{\infty}a_n,$ and let $L=\sum_{n=1}^{\infty}b_n.$ Since the terms $a_n\ge0,$

$$S_k=a_1+a_2+\cdots+a_k\le a_1+a_2+\cdots+a_k+a_{k+1}=S_{k+1}.$$

Therefore, the sequence of partial sums is increasing. Further, since $a_n\le b_n$ for all $n\ge1,$ then for all $k\ge1,$

$$S_k=\sum_{n=1}^ka_n\le\sum_{n=1}^kb_n\le\sum_{n=1}^{\infty}b_n=L.$$

We conclude that the sequence $\{S_k\}$ is bounded above. Therefore, $\{S_k\}$ is an increasing sequence that is bounded above. By the Monotone Convergence Theorem, we conclude that $\{S_k\}$ converges, and therefore the series $\sum_{n=1}^{\infty}a_n$ converges.

□

*Source note:* the source’s proof uses the inequalities $0\le a_n\le b_n$ for every $n,$ though the theorem assumes them only for $n\ge N;$ the step that reduces the proof to $N=1$ is supplied, and the lines after it are shortened to match.

To use the comparison test to determine the convergence or divergence of a series $\sum_{n=1}^{\infty}a_n,$ it is necessary to find a suitable series with which to compare it. Since we know the convergence properties of geometric series and *p*-series, these series are often used. If there exists an integer $N$ such that for all $n\ge N,$ each term $a_n$ is less than each corresponding term of a known convergent series, then $\sum_{n=1}^{\infty}a_n$ converges. Similarly, if there exists an integer $N$ such that for all $n\ge N,$ each term $a_n$ is greater than each corresponding term of a known divergent series, then $\sum_{n=1}^{\infty}a_n$ diverges.

### Example: Using the Comparison Test

For each of the following series, use the comparison test to determine whether the series converges or diverges.

a. $\sum_{n=1}^{\infty}\tfrac{1}{n^3+3n+1}$

b. $\sum_{n=1}^{\infty}\tfrac{1}{2^n+1}$

c. $\sum_{n=2}^{\infty}\tfrac{1}{\ln(n)}$

**Solution**

a. Compare to $\sum_{n=1}^{\infty}\tfrac{1}{n^3}.$ Since $\sum_{n=1}^{\infty}\tfrac{1}{n^3}$ is a *p*-series with $p=3,$ it converges. Further,

$$\tfrac{1}{n^3+3n+1}<\tfrac{1}{n^3}$$

for every positive integer $n.$ Therefore, we can conclude that $\sum_{n=1}^{\infty}\tfrac{1}{n^3+3n+1}$ converges.

b. Compare to $\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^n.$ Since $\sum_{n=1}^{\infty}\left(\tfrac{1}{2}\right)^n$ is a geometric series with $r=1/2$ and $|1/2|<1,$ it converges. Also,

$$\tfrac{1}{2^n+1}<\tfrac{1}{2^n}$$

for every positive integer $n.$ Therefore, we see that $\sum_{n=1}^{\infty}\tfrac{1}{2^n+1}$ converges.

c. Compare to $\sum_{n=2}^{\infty}\tfrac{1}{n}.$ Since

$$\tfrac{1}{\ln(n)}>\tfrac{1}{n}$$

for every integer $n\ge2$ and $\sum_{n=2}^{\infty}1/n$ diverges, we have that $\sum_{n=2}^{\infty}\tfrac{1}{\ln(n)}$ diverges.

{{< multiplechoice
  question="Use the comparison test to determine if the series $\sum_{n=1}^{\infty}\tfrac{n}{n^3+n+1}$ converges or diverges."
  answer="converges"
  hint="Find a value $p$ such that $\tfrac{n}{n^3+n+1}\le\tfrac{1}{n^p}.$"
>}}
converges
diverges
{{< /multiplechoice >}}

## Limit Comparison Test

The comparison test works nicely if we can find a comparable series satisfying the hypothesis of the test. However, sometimes finding an appropriate series can be difficult. Consider the series

$$\sum_{n=2}^{\infty}\tfrac{1}{n^2-1}.$$

It is natural to compare this series with the convergent series

$$\sum_{n=2}^{\infty}\tfrac{1}{n^2}.$$

However, this series does not satisfy the hypothesis necessary to use the comparison test because

$$\tfrac{1}{n^2-1}>\tfrac{1}{n^2}$$

for all integers $n\ge2.$ Although we could look for a different series with which to compare $\sum_{n=2}^{\infty}1/(n^2-1),$ instead we show how we can use the **limit comparison test** to compare

$$\sum_{n=2}^{\infty}\tfrac{1}{n^2-1}\ \text{and}\ \sum_{n=2}^{\infty}\tfrac{1}{n^2}.$$

Let us examine the idea behind the limit comparison test. Consider two series $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ with positive terms $a_n$ and $b_n$ and evaluate

$$\lim_{n\to\infty}\tfrac{a_n}{b_n}.$$

If

$$\lim_{n\to\infty}\tfrac{a_n}{b_n}=L\ne0,$$

then, for $n$ sufficiently large, $a_n\approx Lb_n.$ Therefore, either both series converge or both series diverge. For the series $\sum_{n=2}^{\infty}1/(n^2-1)$ and $\sum_{n=2}^{\infty}1/n^2,$ we see that

$$\lim_{n\to\infty}\cfrac{1/(n^2-1)}{1/n^2}=\lim_{n\to\infty}\tfrac{n^2}{n^2-1}=1.$$

Since $\sum_{n=2}^{\infty}1/n^2$ converges, we conclude that

$$\sum_{n=2}^{\infty}\tfrac{1}{n^2-1}$$

converges.

The limit comparison test can be used in two other cases. Suppose

$$\lim_{n\to\infty}\tfrac{a_n}{b_n}=0.$$

In this case, $\{a_n/b_n\}$ is a bounded sequence. As a result, there exists a constant $M$ such that $a_n\le Mb_n.$ Therefore, if $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges. On the other hand, suppose

$$\lim_{n\to\infty}\tfrac{a_n}{b_n}=\infty.$$

In this case, $\{a_n/b_n\}$ is an unbounded sequence. Therefore, for every constant $M$ there exists an integer $N$ such that $a_n\ge Mb_n$ for all $n\ge N.$ Therefore, if $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges as well.

{{< callout type="info" >}}
**Limit Comparison Test**

Let $a_n,\ b_n\ge0$ for all $n\ge1.$

i. If $\lim_{n\to\infty}a_n/b_n=L\ne0,$ then $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ both converge or both diverge.

ii. If $\lim_{n\to\infty}a_n/b_n=0$ and $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges.

iii. If $\lim_{n\to\infty}a_n/b_n=\infty$ and $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges.
{{< /callout >}}

Note that if $a_n/b_n\to0$ and $\sum_{n=1}^{\infty}b_n$ diverges, the limit comparison test gives no information. Similarly, if $a_n/b_n\to\infty$ and $\sum_{n=1}^{\infty}b_n$ converges, the test also provides no information. For example, consider the two series $\sum_{n=1}^{\infty}1/\sqrt{n}$ and $\sum_{n=1}^{\infty}1/n^2.$ These series are both *p*-series with $p=1/2$ and $p=2,$ respectively. Since $p=1/2<1,$ the series $\sum_{n=1}^{\infty}1/\sqrt{n}$ diverges. On the other hand, since $p=2>1,$ the series $\sum_{n=1}^{\infty}1/n^2$ converges. However, suppose we attempted to apply the limit comparison test, using the convergent $p$-series $\sum_{n=1}^{\infty}1/n^3$ as our comparison series. First, we see that

$$\cfrac{1/\sqrt{n}}{1/n^3}=\tfrac{n^3}{\sqrt{n}}=n^{5/2}\to\infty\ \text{as}\ n\to\infty.$$

Similarly, we see that

$$\cfrac{1/n^2}{1/n^3}=n\to\infty\ \text{as}\ n\to\infty.$$

Therefore, if $a_n/b_n\to\infty$ when $\sum_{n=1}^{\infty}b_n$ converges, we do not gain any information on the convergence or divergence of $\sum_{n=1}^{\infty}a_n.$

### Example: Using the Limit Comparison Test

For each of the following series, use the limit comparison test to determine whether the series converges or diverges. If the test does not apply, say so.

a. $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{n}+1}$

b. $\sum_{n=1}^{\infty}\tfrac{2^n+1}{3^n}$

c. $\sum_{n=1}^{\infty}\tfrac{\ln(n)}{n^2}$

**Solution**

a. Compare this series to $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{n}}.$ Calculate

$$\lim_{n\to\infty}\cfrac{1/(\sqrt{n}+1)}{1/\sqrt{n}}=\lim_{n\to\infty}\tfrac{\sqrt{n}}{\sqrt{n}+1}=\lim_{n\to\infty}\cfrac{1}{1+1/\sqrt{n}}=1.$$

By the limit comparison test, since $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{n}}$ diverges, then $\sum_{n=1}^{\infty}\tfrac{1}{\sqrt{n}+1}$ diverges.

b. Compare this series to $\sum_{n=1}^{\infty}\left(\tfrac{2}{3}\right)^n.$ We see that

$$\lim_{n\to\infty}\cfrac{(2^n+1)/3^n}{2^n/3^n}=\lim_{n\to\infty}\tfrac{2^n+1}{3^n}\cdot\tfrac{3^n}{2^n}=\lim_{n\to\infty}\tfrac{2^n+1}{2^n}=\lim_{n\to\infty}\left[1+\left(\tfrac{1}{2}\right)^n\right]=1.$$

Therefore,

$$\lim_{n\to\infty}\cfrac{(2^n+1)/3^n}{2^n/3^n}=1.$$

Since $\sum_{n=1}^{\infty}\left(\tfrac{2}{3}\right)^n$ converges, we conclude that $\sum_{n=1}^{\infty}\tfrac{2^n+1}{3^n}$ converges.

c. Since $\ln n<n,$ compare with $\sum_{n=1}^{\infty}\tfrac{1}{n}.$ We see that

$$\lim_{n\to\infty}\cfrac{\ln n/n^2}{1/n}=\lim_{n\to\infty}\tfrac{\ln n}{n^2}\cdot\tfrac{n}{1}=\lim_{n\to\infty}\tfrac{\ln n}{n}.$$

In order to evaluate $\lim_{n\to\infty}\ln n/n,$ evaluate the limit as $x\to\infty$ of the real-valued function $\ln(x)/x.$ These two limits are equal, and making this change allows us to use L’Hôpital’s rule. We obtain

$$\lim_{x\to\infty}\tfrac{\ln x}{x}=\lim_{x\to\infty}\tfrac{1}{x}=0.$$

Therefore, $\lim_{n\to\infty}\ln n/n=0,$ and, consequently,

$$\lim_{n\to\infty}\cfrac{\ln n/n^2}{1/n}=0.$$

Since the limit is $0$ but $\sum_{n=1}^{\infty}\tfrac{1}{n}$ diverges, the limit comparison test does not provide any information.

Compare with $\sum_{n=1}^{\infty}\tfrac{1}{n^2}$ instead. In this case,

$$\lim_{n\to\infty}\cfrac{\ln n/n^2}{1/n^2}=\lim_{n\to\infty}\tfrac{\ln n}{n^2}\cdot\tfrac{n^2}{1}=\lim_{n\to\infty}\ln n=\infty.$$

Since the limit is $\infty$ but $\sum_{n=1}^{\infty}\tfrac{1}{n^2}$ converges, the test still does not provide any information.

So now we try a series between the two we already tried. Choosing the series $\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}},$ we see that

$$\lim_{n\to\infty}\cfrac{\ln n/n^2}{1/n^{3/2}}=\lim_{n\to\infty}\tfrac{\ln n}{n^2}\cdot\tfrac{n^{3/2}}{1}=\lim_{n\to\infty}\tfrac{\ln n}{\sqrt{n}}.$$

As above, in order to evaluate $\lim_{n\to\infty}\ln n/\sqrt{n},$ evaluate the limit as $x\to\infty$ of the real-valued function $\ln x/\sqrt{x}.$ Using L’Hôpital’s rule,

$$\lim_{x\to\infty}\tfrac{\ln x}{\sqrt{x}}=\lim_{x\to\infty}\tfrac{2\sqrt{x}}{x}=\lim_{x\to\infty}\tfrac{2}{\sqrt{x}}=0.$$

Since the limit is $0$ and $\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}}$ converges, we can conclude that $\sum_{n=1}^{\infty}\tfrac{\ln n}{n^2}$ converges.

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{5^n}{3^n+2}$ converges or diverges."
  answer="diverges"
  hint="Compare with a geometric series."
>}}
converges
diverges
{{< /multiplechoice >}}

## Key concepts

- The comparison tests are used to determine convergence or divergence of series with positive terms.
- When using the comparison tests, a series $\sum_{n=1}^{\infty}a_n$ is often compared to a geometric or *p*-series.

## Key terms

- **comparison test** — if $0\le a_n\le b_n$ for all $n\ge N$ and $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges; if $a_n\ge b_n\ge0$ for all $n\ge N$ and $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges
- **limit comparison test** — suppose $a_n,\ b_n\ge0$ for all $n\ge1.$ If $\lim_{n\to\infty}a_n/b_n=L\ne0,$ then $\sum_{n=1}^{\infty}a_n$ and $\sum_{n=1}^{\infty}b_n$ both converge or both diverge; if $\lim_{n\to\infty}a_n/b_n=0$ and $\sum_{n=1}^{\infty}b_n$ converges, then $\sum_{n=1}^{\infty}a_n$ converges. If $\lim_{n\to\infty}a_n/b_n=\infty,$ and $\sum_{n=1}^{\infty}b_n$ diverges, then $\sum_{n=1}^{\infty}a_n$ diverges

*Source note:* in the entry for the limit comparison test, the source prints an arrow between each limit and its value; an equals sign stands there here, as in the theorem.

## Practice

### Use the comparison test to test a series for convergence

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=1}^{\infty}a_n$ where $a_n=\tfrac{1}{n(n+1/2)}$ converges."
  answer="converges"
  hint="Find the power of $n$ that the terms behave like when $n$ is large, and then see which way the inequality runs."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=2}^{\infty}\tfrac{1}{2(n-1)}$ converges."
  answer="diverges"
  hint="Find the power of $n$ that the terms behave like when $n$ is large, and then see which way the inequality runs."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{n!}{(n+2)!}$ converges."
  answer="converges"
  hint="Cancel the common factors of the two factorials first."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{\sin(1/n)}{n^2}$ converges."
  answer="converges"
  hint="Start from an inequality for the sine of a small positive number."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{\sin(1/n)}{(\sqrt{n})^3}$ converges. Which series does the comparison test compare it with to settle this?"
  answer="$\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}},$ which converges"
  hint="For each series named, see which terms are larger when $n$ is large, and check that the inequality runs the way the test needs for that series’ outcome."
>}}
$\sum_{n=1}^{\infty}\tfrac{1}{n^{1/2}},$ which diverges
$\sum_{n=1}^{\infty}\tfrac{1}{n},$ which diverges
$\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}},$ which converges
$\sum_{n=1}^{\infty}\tfrac{1}{n^3},$ which converges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{\sqrt{n+1}-\sqrt{n}}{n}$ converges. Which series does the comparison test compare it with to settle this?"
  answer="$\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}},$ which converges"
  hint="Multiply the numerator and denominator by $\sqrt{n+1}+\sqrt{n}$ first. Then, for each series named, check that the inequality runs the way the test needs for that series’ outcome."
>}}
$\sum_{n=1}^{\infty}\tfrac{1}{n},$ which diverges
$\sum_{n=1}^{\infty}\tfrac{1}{n^{3/2}},$ which converges
$\sum_{n=1}^{\infty}\tfrac{1}{n^2},$ which converges
$\sum_{n=1}^{\infty}\tfrac{1}{n^{5/2}},$ which converges
{{< /multiplechoice >}}

{{< selfcheck
  question="Suppose that $a_n\ge0$ and $b_n\ge0$ and that $\sum_{n=1}^{\infty}a_n^2$ and $\sum_{n=1}^{\infty}b_n^2$ converge. Prove that $\sum_{n=1}^{\infty}a_nb_n$ converges and $\sum_{n=1}^{\infty}a_nb_n\le\tfrac{1}{2}\left(\sum_{n=1}^{\infty}a_n^2+\sum_{n=1}^{\infty}b_n^2\right).$"
  hint="Start from the square of a difference, which is never negative."
>}}
$(a-b)^2=a^2-2ab+b^2$ or $a^2+b^2\ge2ab,$ so convergence follows from comparison of $2a_nb_n$ with $a_n^2+b_n^2.$ Since the partial sums on the left are bounded by those on the right, the inequality holds for the infinite series.
===CHECKS===
convergence follows from comparison
the partial sums on the left are bounded by those on the right
the inequality holds for the infinite series
{{< /selfcheck >}}

{{< multiplechoice
  question="Does $\sum_{n=2}^{\infty}(\ln n)^{-\ln n}$ converge?"
  answer="converges"
  hint="Use $n=e^{\ln(n)}$ to compare to a $p$-series."
>}}
converges
diverges
{{< /multiplechoice >}}

*Source note:* the source starts this series at $n=1,$ where the term is $0^0,$ which is not defined. The series here starts at $n=2.$

{{< multiplechoice
  question="Suppose that $a_n>0$ for all $n$ and that $\sum_{n=1}^{\infty}a_n$ diverges. Suppose that $b_n$ is an arbitrary sequence of zeros and ones with infinitely many terms equal to one. Does $\sum_{n=1}^{\infty}a_nb_n$ necessarily diverge?"
  answer="no"
  hint="Test the claim on a divergent series you know, with different choices of which terms to keep."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Show that if $a_n\ge0$ and $\sum_{n=1}^{\infty}a_n^2$ converges, then $\sum_{n=1}^{\infty}\sin^2(a_n)$ converges. Which inequality lets the comparison test show this?"
  answer="$\sin^2(a_n)\le a_n^2$ for all $n$"
  hint="For each inequality, check that it is true for every $a_n\ge0$ and that the test can draw a conclusion from what is known about the series on its right side."
>}}
$\sin^2(a_n)\le a_n^2$ for all $n$
$\sin^2(a_n)\le a_n$ for all $n$
$\sin^2(a_n)\le1$ for all $n$
$\sin^2(a_n)\ge a_n^2$ for all $n$
{{< /multiplechoice >}}

{{< fillin
  question="Let $b_n$ be an infinite sequence of zeros and ones. What is the largest possible value of $x=\sum_{n=1}^{\infty}b_n/2^n?$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Choose each $b_n$ to make its term as large as possible, and then add the series."
>}}

{{< multiplechoice
  question="Robert wants to know his body mass to arbitrary precision. He has a big balancing scale that works perfectly, an unlimited collection of $1$-kg weights, and nine each of $0.1$-kg, $0.01$-kg, $0.001$-kg, and so on weights. Assuming the scale is big enough, can he do this?"
  answer="yes"
  hint="After the $1$-kg weights are placed, compare what is still unbalanced with what the nine $0.1$-kg weights can cover, and then go on to the next size."
>}}
yes
no
{{< /multiplechoice >}}

Deleting from the harmonic series all terms $1/n$ where $n=mk$ for some integer $k,$ with $m>1$ fixed, results in a divergent series. In view of this, it may be surprising that a subseries of the harmonic series in which about one in every five terms is deleted might converge. A *depleted harmonic series* is a series obtained from $\sum_{n=1}^{\infty}\tfrac{1}{n}$ by removing any term $1/n$ if a given digit, say $9,$ appears in the decimal expansion of $n.$ Argue that this depleted harmonic series converges by answering the following questions. The whole numbers $n$ here start at $1,$ as the terms of the series do.

*Source note:* the source does not say where the whole numbers start, and counting $0$ as a one-digit number would change the answers. The last sentence above is added here.

{{< fillin
  question="How many whole numbers $n$ have $d$ digits? Enter the number as an expression in $d.$"
  answer="10^{d}-10^{d-1}"
  answerDisplay="$10^d-10^{d-1}$"
  hint="Count every whole number with at most $d$ digits, and then take away those with fewer."
>}}

{{< fillin
  question="How many $d$-digit whole numbers $h(d)$ do not contain $9$ as one or more of their digits? Enter $h(d)$ as an expression in $d.$"
  answer="8\cdot9^{d-1}"
  answerDisplay="$8\cdot9^{d-1}$"
  hint="Count the choices for the first digit, and then the choices for each digit after it."
>}}

*Source note:* the source’s answer key gives an upper bound for this count. The answer here is the count itself.

{{< fillin
  question="What is the smallest $d$-digit number $m(d)?$ Enter $m(d)$ as an expression in $d.$"
  answer="10^{d-1}"
  answerDisplay="$10^{d-1}$"
  hint="Write down the smallest number with one digit, with two digits, and with three digits, and look for the pattern."
>}}

*Source note:* the expression printed in the source’s answer key is not the smallest number with $d$ digits, as trying $d=1$ shows, and the answer here differs from it.

{{< selfcheck
  question="Explain why the depleted harmonic series is bounded by $\sum_{d=1}^{\infty}\tfrac{h(d)}{m(d)}.$"
  hint="Look at all the terms whose denominators have the same number of digits."
>}}
Group the terms in the depleted harmonic series together by number of digits. $h(d)$ bounds the number of terms, and each term is at most $1/m(d).$
===CHECKS===
group the terms together by number of digits
h(d) bounds the number of terms
each term is at most 1/m(d)
{{< /selfcheck >}}

### Use the limit comparison test to determine convergence of a series

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\left(\tfrac{\ln n}{n}\right)^2$ converges or diverges. Which series does the limit comparison test compare it with to settle this?"
  answer="$\sum_{n=1}^{\infty}\tfrac{1}{n^{4/3}},$ which converges"
  hint="For each series named, find the limit of the ratio of the terms, and check whether the test draws a conclusion from that limit and that series’ outcome."
>}}
$\sum_{n=1}^{\infty}\tfrac{1}{n},$ which diverges
$\sum_{n=1}^{\infty}\tfrac{1}{n^{4/3}},$ which converges
$\sum_{n=1}^{\infty}\tfrac{1}{n^2},$ which converges
$\sum_{n=1}^{\infty}\tfrac{1}{n^{5/2}},$ which converges
{{< /multiplechoice >}}

{{< fillin
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{\ln\left(1+\tfrac{1}{n}\right)}{n}$ converges or diverges. The series is compared with $\sum_{n=1}^{\infty}\tfrac{1}{n^p},$ with $p$ chosen so that the limit of the ratio of the terms is finite and not zero. Enter $p.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$2$"
  hint="Find how $\ln(1+x)$ compares with $x$ as $x\to0,$ and use it with $x=\tfrac{1}{n}.$"
>}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{\ln\left(1+\tfrac{1}{n}\right)}{n}$ converges or diverges."
  answer="converges"
  hint="Decide what the $p$-series with this limit does, and check which case of the test applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{4^n-3^n}$ converges or diverges."
  answer="converges"
  hint="Decide which power controls the denominator when $n$ is large, and compare with the geometric series it gives."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{e^{(1.1)n}-3^n}$ converges or diverges."
  answer="converges"
  hint="Use a calculator to decide which of $e^{1.1}$ and $3$ is larger, and compare with the geometric series that the larger one gives."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{n^{1+1/n}}$ converges or diverges. The series is compared with $\sum_{n=1}^{\infty}\tfrac{1}{n^p},$ with $p$ chosen so that the limit of the ratio of the terms is finite and not zero. Enter $p.$"
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$1$"
  hint="Find $\lim_{n\to\infty}n^{1/n}$ first."
>}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{n^{1+1/n}}$ converges or diverges."
  answer="diverges"
  hint="Decide what the $p$-series with this limit does, and check which case of the test applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\left(\tfrac{1}{n}-\sin\left(\tfrac{1}{n}\right)\right)$ converges or diverges. The series is compared with $\sum_{n=1}^{\infty}\tfrac{1}{n^p},$ with $p$ chosen so that the limit of the ratio of the terms is finite and not zero. Enter $p.$"
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$3$"
  hint="Set $x=\tfrac{1}{n},$ and use L’Hôpital’s rule on $\tfrac{x-\sin x}{x^p}$ as $x\to0^+.$"
>}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\left(\tfrac{1}{n}-\sin\left(\tfrac{1}{n}\right)\right)$ converges or diverges."
  answer="converges"
  hint="Decide what the $p$-series with this limit does, and check which case of the test applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< fillin
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{n}\left(\tfrac{\pi}{2}-\tan^{-1}n\right)$ converges or diverges. The series is compared with $\sum_{n=1}^{\infty}\tfrac{1}{n^p},$ with $p$ chosen so that the limit of the ratio of the terms is finite and not zero. Enter $p.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$2$"
  hint="Use L’Hôpital’s rule to find how fast $\tfrac{\pi}{2}-\tan^{-1}x$ approaches $0$ as $x\to\infty.$"
>}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\tfrac{1}{n}\left(\tfrac{\pi}{2}-\tan^{-1}n\right)$ converges or diverges."
  answer="converges"
  hint="Decide what the $p$-series with this limit does, and check which case of the test applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty}\left(1-e^{-1/n}\right)$ converges or diverges."
  answer="diverges"
  hint="$1/e\approx(1-1/n)^n,$ so $1-e^{-1/n}\approx1/n.$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $\sum_{n=1}^{\infty}\left(\tfrac{(\ln n)}{n}\right)^p$ converge if $p$ is large enough? If so, for which $p?$"
  answer="It converges for $p>1$ and for no other $p.$"
  hint="Compare with a $p$-series whose exponent is slightly different, and settle the borderline value on its own."
>}}
It converges for $p\ge1$ and for no other $p.$
It converges for $p>1$ and for no other $p.$
It converges for $p>2$ and for no other $p.$
It does not converge for any $p.$
{{< /multiplechoice >}}

{{< multiplechoice
  question="For which $p>0$ does the series $\sum_{n=1}^{\infty}\tfrac{n^p}{2^n}$ converge?"
  answer="It converges for every $p>0.$"
  hint="Think about how $n^p$ grows beside an exponential, for a small $p$ and for a large one."
>}}
It converges for $0<p<1$ and for no other $p>0.$
It converges for $p>1$ and for no other $p>0.$
It converges for every $p>0.$
It does not converge for any $p>0.$
{{< /multiplechoice >}}

{{< multiplechoice
  question="For which $r>0$ does the series $\sum_{n=1}^{\infty}\tfrac{2^n}{r^{n^2}}$ converge?"
  answer="It converges for $r>1$ and for no other $r>0.$"
  hint="Write the general term as an $n\text{th}$ power, and see what happens to its base as $n\to\infty.$"
>}}
It converges for $0<r<1$ and for no other $r>0.$
It converges for $r\ge1$ and for no other $r>0.$
It converges for $r>1$ and for no other $r>0.$
It converges for $r>2$ and for no other $r>0.$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Does $\sum_{n=1}^{\infty}\tfrac{\sin^2(n\pi/2)}{n}$ converge or diverge?"
  answer="diverges"
  hint="Write out the first six terms of the series."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Show that if $a_n\ge0$ and $\sum_{n=1}^{\infty}a_n$ converges, then $\sum_{n=1}^{\infty}a_n^2$ converges. If $\sum_{n=1}^{\infty}a_n^2$ converges, does $\sum_{n=1}^{\infty}a_n$ necessarily converge?"
  answer="no"
  hint="Test the claim on series whose behavior you know from the previous sections."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that a sequence of numbers $a_n>0$ has the property that $a_1=1$ and $a_{n+1}=\tfrac{1}{(n+1)^2}S_n,$ where $S_n=a_1+\cdots+a_n.$ Can you determine whether $\sum_{n=1}^{\infty}a_n$ converges?"
  answer="converges"
  hint="$S_2=a_2+a_1=a_2+S_1=a_2+1=1+1/4=(1+1/4)S_1,$ $S_3=\tfrac{1}{3^2}S_2+S_2=(1+1/9)S_2=(1+1/9)(1+1/4)S_1,$ etc. Look at $\ln(S_n),$ and use $\ln(1+t)\le t,$ $t>0.$"
>}}
converges
diverges
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 5.4: Comparison Tests](https://openstax.org/books/calculus-volume-2/pages/5-4-comparison-tests) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source’s graph is recreated as two apfigure specs, one for each of its side-by-side panels, with every point plotted at its value in the tables, where the source rounds some of them to its tick marks, and with the fractions in its labels set on one line. Cross-references to the numbered figure and tables are reworded to point to them in place. In the second table, one partial sum of the harmonic series is corrected. A missing period is added after the first series in the solution of the comparison test example, and a stray period is removed after the second of the two series that introduce the limit comparison test. In the key term for the limit comparison test, each limit is set equal to its value, as in the theorem, where the source prints an arrow. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. The convergence exercises ask for the verdict and not for the reason; three of them ask instead which of four named series the test compares with, and four of the limit comparison exercises ask first for the $p$ of the $p$-series compared with. The series $\sum(\ln n)^{-\ln n}$ is started at $n=2,$ because its first term in the source is not defined. The exercises on the values of $p$ and $r$ are asked as choices among complete descriptions, without the reason. The exercise on $\sin^2(a_n)$ asks for the inequality its proof rests on. The proof in the first half of the exercise on $\sum a_n^2$ and $\sum a_n,$ the explanation in the exercise on $\sin^2(n\pi/2),$ and the connection to infinite series in the exercise on Robert’s weights are not asked. The exercise on the depleted harmonic series carries the statement of the exercise before it, has a sentence added that says the whole numbers start at 1, and has a stray period removed; its first three parts are asked as expressions in $d,$ two of its printed answers are corrected, and its last part, a proof of convergence, is not asked. Not asked: the exercise that asks why a number greater than $1/2$ has no binary expansion whose first digit after the point is zero. In the proof of the comparison test the reduction to $N=1$ is supplied, with a note, and the depleted harmonic series is called by that name throughout.</small>
