---
title: Power Series and Functions
description: >-
  Power series, their radius and interval of convergence, and representing functions by power series — adapted from OpenStax Calculus Volume 2, Section 6.1.
source_section: "6.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify a power series and provide examples of them.
- Determine the radius of convergence and interval of convergence of a power series.
- Use a power series to represent a function.
{{< /callout >}}

A power series is a type of series with terms involving a variable. More specifically, if the variable is $x,$ then all the terms of the series involve powers of $x.$ As a result, a power series can be thought of as an infinite polynomial. Power series are used to represent common functions and also to define new functions. In this section we define power series and show how to determine when a power series converges and when it diverges. We also show how to represent certain functions using power series.

## Form of a Power Series

A series of the form

$$\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots,$$

where $x$ is a variable and the coefficients $c_n$ are constants, is known as a **power series**. The series

$$1+x+x^2+\cdots=\sum_{n=0}^{\infty}x^n$$

is an example of a power series. Since this series is a geometric series with ratio $r=x,$ we know that it converges if $|x|<1$ and diverges if $|x|\ge1.$

{{< callout type="info" >}}
**Definition.** A series of the form

$$\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots$$

is a power series centered at $x=0.$ A series of the form

$$\sum_{n=0}^{\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots$$

is a power series centered at $x=a.$
{{< /callout >}}

To make this definition precise, we stipulate that $x^0=1$ and $(x-a)^0=1$ even when $x=0$ and $x=a,$ respectively.

The series

$$\sum_{n=0}^{\infty}\tfrac{x^n}{n!}=1+x+\tfrac{x^2}{2!}+\tfrac{x^3}{3!}+\cdots$$

and

$$\sum_{n=0}^{\infty}n!\,x^n=1+x+2!\,x^2+3!\,x^3+\cdots$$

are both power series centered at $x=0.$ The series

$$\sum_{n=0}^{\infty}\tfrac{(x-2)^n}{(n+1)3^n}=1+\tfrac{x-2}{2\cdot3}+\tfrac{(x-2)^2}{3\cdot3^2}+\tfrac{(x-2)^3}{4\cdot3^3}+\cdots$$

is a power series centered at $x=2.$

## Convergence of a Power Series

Since the terms in a power series involve a variable $x,$ the series may converge for certain values of $x$ and diverge for other values of $x.$ For a power series centered at $x=a,$ the value of the series at $x=a$ is given by $c_0.$ Therefore, a power series always converges at its center. Some power series converge only at that value of $x.$ Most power series, however, converge for more than one value of $x.$ In that case, the power series either converges for all real numbers $x$ or converges for all $x$ in a finite interval. For example, the geometric series $\sum_{n=0}^{\infty}x^n$ converges for all $x$ in the interval $(-1,1),$ but diverges for all $x$ outside that interval. We now summarize these three possibilities for a general power series.

{{< callout type="info" >}}
**Convergence of a Power Series**

Consider the power series $\sum_{n=0}^{\infty}c_n(x-a)^n.$ The series satisfies exactly one of the following properties:

i. The series converges at $x=a$ and diverges for all $x\ne a.$

ii. The series converges for all real numbers $x.$

iii. There exists a real number $R>0$ such that the series converges if $|x-a|<R$ and diverges if $|x-a|>R.$ At the values $x$ where $|x-a|=R,$ the series may converge or diverge.
{{< /callout >}}

**Proof**

Suppose that the power series is centered at $a=0.$ (For a series centered at a value of $a$ other than zero, the result follows by letting $y=x-a$ and considering the series $\sum_{n=0}^{\infty}c_ny^n.$) We must first prove the following fact:

If there exists a real number $d\ne0$ such that $\sum_{n=0}^{\infty}c_nd^n$ converges, then the series $\sum_{n=0}^{\infty}c_nx^n$ converges absolutely for all $x$ such that $|x|<|d|.$

*Source note:* the source starts the series in $y$ (in the first paragraph of this proof) at $n=1,$ which leaves out the constant term $c_0;$ it starts at $n=0$ here, as the series in the theorem does.

Since $\sum_{n=0}^{\infty}c_nd^n$ converges, the $n\text{th}$ term $c_nd^n\to0$ as $n\to\infty.$ Therefore, there exists an integer $N$ such that $|c_nd^n|\le1$ for all $n\ge N.$ Writing

$$|c_nx^n|=|c_nd^n|\left|\tfrac{x}{d}\right|^n,$$

we conclude that, for all $n\ge N,$

$$|c_nx^n|\le\left|\tfrac{x}{d}\right|^n.$$

The series

$$\sum_{n=N}^{\infty}\left|\tfrac{x}{d}\right|^n$$

is a geometric series that converges if $\left|\tfrac{x}{d}\right|<1.$ Therefore, by the comparison test, we conclude that $\sum_{n=N}^{\infty}c_nx^n$ also converges for $|x|<|d|.$ Since we can add a finite number of terms to a convergent series, we conclude that $\sum_{n=0}^{\infty}c_nx^n$ converges for $|x|<|d|.$

With this result, we can now prove the theorem. Consider the series

$$\sum_{n=0}^{\infty}a_nx^n$$

and let $S$ be the set of real numbers for which the series converges. Suppose that the set $S=\{0\}.$ Then the series falls under case i. Suppose that the set $S$ is the set of all real numbers. Then the series falls under case ii. Suppose that $S\ne\{0\}$ and $S$ is not the set of real numbers. Then there exists a real number $x^*\ne0$ such that the series does not converge. Thus, the series cannot converge for any $x$ such that $|x|>|x^*|.$ Therefore, the set $S$ must be a bounded set, which means that it must have a smallest upper bound. (This fact follows from the Least Upper Bound Property for the real numbers, which is beyond the scope of this text and is covered in real analysis courses.) Call that smallest upper bound $R.$ Since $S\ne\{0\},$ the number $R>0.$ Therefore, the series converges for all $x$ such that $|x|<R,$ and the series falls into case iii.

□

If a series $\sum_{n=0}^{\infty}c_n(x-a)^n$ falls into case iii. of the theorem Convergence of a Power Series, then the series converges for all $x$ such that $|x-a|<R$ for some $R>0,$ and diverges for all $x$ such that $|x-a|>R.$ The series may converge or diverge at the values $x$ where $|x-a|=R.$ The set of values $x$ for which the series $\sum_{n=0}^{\infty}c_n(x-a)^n$ converges is known as the **interval of convergence**. Since the series diverges for all values $x$ where $|x-a|>R,$ the length of the interval is $2R,$ and therefore, the radius of the interval is $R.$ The value $R$ is called the **radius of convergence**. For example, since the series $\sum_{n=0}^{\infty}x^n$ converges for all values $x$ in the interval $(-1,1)$ and diverges for all values $x$ such that $|x|\ge1,$ the interval of convergence of this series is $(-1,1).$ Since the length of the interval is $2,$ the radius of convergence is $1.$

{{< callout type="info" >}}
**Definition.** Consider the power series $\sum_{n=0}^{\infty}c_n(x-a)^n.$ The set of real numbers $x$ where the series converges is the interval of convergence. If there exists a real number $R>0$ such that the series converges for $|x-a|<R$ and diverges for $|x-a|>R,$ then $R$ is the radius of convergence. If the series converges only at $x=a,$ we say the radius of convergence is $R=0.$ If the series converges for all real numbers $x,$ we say the radius of convergence is $R=\infty$ (see the graphs below).
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a number line for x with a point at a. A brace over everything to the left of a and a brace over everything to the right of a are each labeled Diverges, and an arrow labeled Converges points down at a itself.","caption":"(a)","xMin":1,"xMax":13,"yMin":-0.6,"yMax":1.6,"unit":32,"grid":false,"yAxis":false,"tickLabels":false,"xMarks":[{"at":7,"label":"a"}],"segments":[{"from":[1.2,0],"to":[1,0],"arrows":"end"},{"from":[7,1.05],"to":[7,0.2],"arrows":"end"},{"from":[1.55,0.6],"to":[3.825,0.6]},{"from":[4.325,0.6],"to":[6.6,0.6]},{"from":[7.4,0.6],"to":[9.675,0.6]},{"from":[10.175,0.6],"to":[12.45,0.6]}],"circles":[{"at":[1.55,0.35],"r":0.25,"from":90,"to":180},{"at":[3.825,0.85],"r":0.25,"from":270,"to":360},{"at":[4.325,0.85],"r":0.25,"from":180,"to":270},{"at":[6.6,0.35],"r":0.25,"from":0,"to":90},{"at":[7.4,0.35],"r":0.25,"from":90,"to":180},{"at":[9.675,0.85],"r":0.25,"from":270,"to":360},{"at":[10.175,0.85],"r":0.25,"from":180,"to":270},{"at":[12.45,0.35],"r":0.25,"from":0,"to":90}],"points":[{"at":[7,0]}],"texts":[{"at":[3.23,1.2],"text":"Diverges"},{"at":[6.0,1.2],"text":"Converges"},{"at":[9.08,1.2],"text":"Diverges"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a number line for x drawn heavy along its whole length, with a tick at a. One brace over the whole line is labeled Converges.","caption":"(b)","xMin":1,"xMax":13,"yMin":-0.6,"yMax":1.6,"unit":32,"grid":false,"yAxis":false,"tickLabels":false,"xMarks":[{"at":7,"label":"a"}],"segments":[{"from":[1.2,0],"to":[1,0],"arrows":"end"},{"from":[1.55,0.6],"to":[6.75,0.6]},{"from":[7.25,0.6],"to":[12.45,0.6]}],"circles":[{"at":[1.55,0.35],"r":0.25,"from":90,"to":180},{"at":[6.75,0.85],"r":0.25,"from":270,"to":360},{"at":[7.25,0.85],"r":0.25,"from":180,"to":270},{"at":[12.45,0.35],"r":0.25,"from":0,"to":90}],"polylines":[{"through":[[1.25,-0.025],[13,-0.025]]},{"through":[[1.25,0.025],[13,0.025]]}],"texts":[{"at":[6.0,1.2],"text":"Converges"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): a number line for x with ticks at a − R, a, and a + R. The stretch between a − R and a + R is drawn heavy under a brace labeled Converges; the parts to the left of a − R and to the right of a + R are under braces labeled Diverges. Back-to-back parentheses stand at a − R and at a + R.","caption":"(c)","xMin":1,"xMax":13,"yMin":-0.6,"yMax":1.6,"unit":32,"grid":false,"yAxis":false,"tickLabels":false,"xTickOffset":5,"xMarks":[{"at":5,"label":"a - R"},{"at":7,"label":"a"},{"at":9,"label":"a + R"}],"segments":[{"from":[1.2,0],"to":[1,0],"arrows":"end"},{"from":[1.55,0.6],"to":[2.875,0.6]},{"from":[3.375,0.6],"to":[4.7,0.6]},{"from":[5.3,0.6],"to":[6.75,0.6]},{"from":[7.25,0.6],"to":[8.7,0.6]},{"from":[9.3,0.6],"to":[10.625,0.6]},{"from":[11.125,0.6],"to":[12.45,0.6]}],"circles":[{"at":[4.45,0],"r":0.42,"from":-38,"to":38},{"at":[5.55,0],"r":0.42,"from":142,"to":218},{"at":[8.45,0],"r":0.42,"from":-38,"to":38},{"at":[9.55,0],"r":0.42,"from":142,"to":218},{"at":[1.55,0.35],"r":0.25,"from":90,"to":180},{"at":[2.875,0.85],"r":0.25,"from":270,"to":360},{"at":[3.375,0.85],"r":0.25,"from":180,"to":270},{"at":[4.7,0.35],"r":0.25,"from":0,"to":90},{"at":[5.3,0.35],"r":0.25,"from":90,"to":180},{"at":[6.75,0.85],"r":0.25,"from":270,"to":360},{"at":[7.25,0.85],"r":0.25,"from":180,"to":270},{"at":[8.7,0.35],"r":0.25,"from":0,"to":90},{"at":[9.3,0.35],"r":0.25,"from":90,"to":180},{"at":[10.625,0.85],"r":0.25,"from":270,"to":360},{"at":[11.125,0.85],"r":0.25,"from":180,"to":270},{"at":[12.45,0.35],"r":0.25,"from":0,"to":90}],"polylines":[{"through":[[5,-0.025],[9,-0.025]]},{"through":[[5,0.025],[9,0.025]]}],"texts":[{"at":[2.27,1.2],"text":"Diverges"},{"at":[6.0,1.2],"text":"Converges"},{"at":[10.03,1.2],"text":"Diverges"}]}
{{< /apfigure >}}

*For a series $\sum_{n=0}^{\infty}c_n(x-a)^n$ graph (a) shows a radius of convergence at $R=0,$ graph (b) shows a radius of convergence at $R=\infty,$ and graph (c) shows a radius of convergence at $R.$ For graph (c) we note that the series may or may not converge at the endpoints $x=a+R$ and $x=a-R.$*

To determine the interval of convergence for a power series, we typically apply the ratio test. In the next example, we show the three different possibilities illustrated in the graphs above.

### Example: Finding the Interval and Radius of Convergence

For each of the following series, find the interval and radius of convergence.

a. $\sum_{n=0}^{\infty}\tfrac{x^n}{n!}$

b. $\sum_{n=0}^{\infty}n!\,x^n$

c. $\sum_{n=0}^{\infty}\tfrac{(x-2)^n}{(n+1)3^n}$

**Solution**

a. To check for convergence, apply the ratio test. We have

$$
\begin{aligned}\rho&=\lim_{n\to\infty}\left|\cfrac{\tfrac{x^{n+1}}{(n+1)!}}{\tfrac{x^n}{n!}}\right|\\[10pt]&=\lim_{n\to\infty}\left|\cfrac{x^{n+1}}{(n+1)!}\cdot\cfrac{n!}{x^n}\right|\\[10pt]&=\lim_{n\to\infty}\left|\cfrac{x^{n+1}}{(n+1)\cdot n!}\cdot\cfrac{n!}{x^n}\right|\\[10pt]&=\lim_{n\to\infty}\left|\cfrac{x}{n+1}\right|\\[10pt]&=|x|\lim_{n\to\infty}\cfrac{1}{n+1}\\[10pt]&=0<1\end{aligned}
$$

for all values of $x.$ Therefore, the series converges for all real numbers $x.$ The interval of convergence is $(-\infty,\infty)$ and the radius of convergence is $R=\infty.$

b. Apply the ratio test. For $x\ne0,$ we see that

$$
\begin{aligned}\rho&=\lim_{n\to\infty}\left|\cfrac{(n+1)!\,x^{n+1}}{n!\,x^n}\right|\\[10pt]&=\lim_{n\to\infty}|(n+1)x|\\[10pt]&=|x|\lim_{n\to\infty}(n+1)\\[10pt]&=\infty.\end{aligned}
$$

Therefore, the series diverges for all $x\ne0.$ Since the series is centered at $x=0,$ it must converge there, so the series converges only for $x=0.$ The interval of convergence is the single value $x=0$ and the radius of convergence is $R=0.$

c. In order to apply the ratio test, consider

$$
\begin{aligned}\rho&=\lim_{n\to\infty}\left|\cfrac{\tfrac{(x-2)^{n+1}}{(n+2)3^{n+1}}}{\tfrac{(x-2)^n}{(n+1)3^n}}\right|\\[10pt]&=\lim_{n\to\infty}\left|\cfrac{(x-2)^{n+1}}{(n+2)3^{n+1}}\cdot\cfrac{(n+1)3^n}{(x-2)^n}\right|\\[10pt]&=\lim_{n\to\infty}\left|\cfrac{(x-2)(n+1)}{3(n+2)}\right|\\[10pt]&=\cfrac{|x-2|}{3}.\end{aligned}
$$

The ratio $\rho<1$ if $|x-2|<3.$ Since $|x-2|<3$ implies that $-3<x-2<3,$ the series converges absolutely if $-1<x<5.$ The ratio $\rho>1$ if $|x-2|>3.$ Therefore, the series diverges if $x<-1$ or $x>5.$ The ratio test is inconclusive if $\rho=1.$ The ratio $\rho=1$ if and only if $x=-1$ or $x=5.$ We need to test these values of $x$ separately. For $x=-1,$ the series is given by

$$\sum_{n=0}^{\infty}\tfrac{(-1)^n}{n+1}=1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}+\cdots.$$

Since this is the alternating harmonic series, it converges. Thus, the series converges at $x=-1.$ For $x=5,$ the series is given by

$$\sum_{n=0}^{\infty}\tfrac{1}{n+1}=1+\tfrac{1}{2}+\tfrac{1}{3}+\tfrac{1}{4}+\cdots.$$

This is the harmonic series, which is divergent. Therefore, the power series diverges at $x=5.$ We conclude that the interval of convergence is $[-1,5)$ and the radius of convergence is $R=3.$

{{< fillin
  question="Find the interval and radius of convergence for the series $\sum_{n=1}^{\infty}\tfrac{x^n}{\sqrt{n}}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=1$"
  hint="Apply the ratio test to check for absolute convergence."
>}}

{{< fillin
  question="Find the interval and radius of convergence for the series $\sum_{n=1}^{\infty}\tfrac{x^n}{\sqrt{n}}.$ Enter the interval of convergence in interval notation."
  answer="[-1,1)"
  answerForm="decimal"
  answerDisplay="$[-1,1)$"
  hint="Apply the ratio test to check for absolute convergence. The values of $x$ where the test is inconclusive need a separate check."
>}}

## Representing Functions as Power Series

Being able to represent a function by an “infinite polynomial” is a powerful tool. Polynomial functions are the easiest functions to analyze, since they only involve the basic arithmetic operations of addition, subtraction, multiplication, and division. If we can represent a complicated function by an infinite polynomial, we can use the polynomial representation to differentiate or integrate it. In addition, we can use a truncated version of the polynomial expression to approximate values of the function. So, the question is, when can we represent a function by a power series?

Consider again the geometric series

$$1+x+x^2+x^3+\cdots=\sum_{n=0}^{\infty}x^n.$$

Recall that the geometric series

$$a+ar+ar^2+ar^3+\cdots$$

converges if and only if $|r|<1.$ In that case, it converges to $\tfrac{a}{1-r}.$ Therefore, if $|x|<1,$ the series $\sum_{n=0}^{\infty}x^n$ converges to $\tfrac{1}{1-x}$ and we write

$$1+x+x^2+x^3+\cdots=\tfrac{1}{1-x}\text{ for }|x|<1.$$

As a result, we are able to represent the function $f(x)=\tfrac{1}{1-x}$ by the power series

$$1+x+x^2+x^3+\cdots\text{ when }|x|<1.$$

We now show graphically how this series provides a representation for the function $f(x)=\tfrac{1}{1-x}$ by comparing the graph of $f$ with the graphs of several of the partial sums of this infinite series.

### Example: Graphing a Function and Partial Sums of its Power Series

Sketch a graph of $f(x)=\tfrac{1}{1-x}$ and the graphs of the corresponding partial sums $S_N(x)=\sum_{n=0}^Nx^n$ for $N=2,4,6$ on the interval $(-1,1).$ Comment on the approximation $S_N$ as $N$ increases.

**Solution**

From the graph below you see that as $N$ increases, $S_N$ becomes a better approximation for $f(x)=\tfrac{1}{1-x}$ for $x$ in the interval $(-1,1).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four curves on one set of axes for x from −1.25 to 1.25, all passing through (0, 1). The graph of f(x) = 1/(1 − x) rises slowly from the left and then climbs without bound as x approaches 1 from the left. The partial sums S₂, S₄, and S₆ stay close to f between about −0.75 and 0.5; to the right of that S₆ stays with f longest, then S₄, then S₂, and at x = 1.25 they reach heights of about 15.1, 8.2, and 3.8. At the left end S₆ is highest, then S₄, then S₂, and f is lowest.","xMin":-1.4,"xMax":1.4,"yMin":-1,"yMax":18.5,"xUnit":140,"yUnit":15,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":5,"xMarks":[{"at":-1.25},{"at":-0.75},{"at":-0.25},{"at":0.25},{"at":0.75},{"at":1.25}],"yMarks":[{"at":2.5},{"at":7.5},{"at":12.5},{"at":17.5}],"functions":[{"f":"1/(1-x)","from":-1.25,"to":0.9429,"arrows":false}],"polynomials":[{"coeffs":[1,1,1],"from":-1.25,"to":1.25,"arrows":false},{"coeffs":[1,1,1,1,1],"from":-1.25,"to":1.25,"arrows":false},{"coeffs":[1,1,1,1,1,1,1],"from":-1.25,"to":1.25,"arrows":false}],"texts":[{"at":[0.19,16.6],"text":"f(x) = 1/(1 − x)","italic":true},{"at":[1.27,15],"text":"S₆","italic":true},{"at":[1.27,8.2],"text":"S₄","italic":true},{"at":[1.27,3.8],"text":"S₂","italic":true}]}
{{< /apfigure >}}

*The graph shows a function and three approximations of it by partial sums of a power series.*

{{< multiplechoice
  question="Which of these is a sketch of a graph of $f(x)=\tfrac{1}{1-x^2}$ and the corresponding partial sums $S_N(x)=\sum_{n=0}^Nx^{2n}$ for $N=2,4,6$ on the interval $(-1,1)$?"
  mode="graph"
  answerIndex="2"
  hint="$S_N(x)=1+x^2+\cdots+x^{2N}=\tfrac{1-x^{2(N+1)}}{1-x^2}$"
>}}
{"ariaLabel":"Four curves through (0, 1). The curve f rises from 0.5 at x = −1 and climbs without bound as x nears 1. S₂, S₄, and S₆ all have height 1 at x = −1 and end at x = 1 at heights 3, 5, and 7.","xMin":-1.15,"xMax":1.15,"yMin":-0.5,"yMax":7.6,"xUnit":130,"yUnit":32,"grid":false,"tickLabels":true,"xTickStep":0.4,"yTickStep":2,"xMarks":[{"at":-1},{"at":-0.6},{"at":-0.2},{"at":0.2},{"at":0.6},{"at":1}],"yMarks":[{"at":1},{"at":3},{"at":5},{"at":7}],"functions":[{"f":"1/(1-x)","from":-1,"to":0.8571428571428571,"arrows":false}],"polynomials":[{"coeffs":[1,1,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,1,1,1,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,1,1,1,1,1,1],"from":-1,"to":1,"arrows":false}],"texts":[{"at":[0.74,5.2],"text":"f","italic":true},{"at":[1.03,6.75],"text":"S₆","italic":true},{"at":[1.03,4.85],"text":"S₄","italic":true},{"at":[1.03,2.85],"text":"S₂","italic":true}]}
===OPT===
{"ariaLabel":"Four curves through (0, 1), each symmetric about the y-axis. The curve f is highest there and falls to height 0.5 at x = −1 and at x = 1. S₂, S₄, and S₆ dip on each side of the y-axis and return to height 1 at x = −1 and at x = 1.","xMin":-1.15,"xMax":1.15,"yMin":-0.5,"yMax":7.6,"xUnit":130,"yUnit":32,"grid":false,"tickLabels":true,"xTickStep":0.4,"yTickStep":2,"xMarks":[{"at":-1},{"at":-0.6},{"at":-0.2},{"at":0.2},{"at":0.6},{"at":1}],"yMarks":[{"at":1},{"at":3},{"at":5},{"at":7}],"functions":[{"f":"1/(1+x^2)","from":-1,"to":1,"arrows":false}],"polynomials":[{"coeffs":[1,0,-1,0,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,0,-1,0,1,0,-1,0,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,0,-1,0,1,0,-1,0,1,0,-1,0,1],"from":-1,"to":1,"arrows":false}],"texts":[{"at":[1.03,0.45],"text":"f","italic":true},{"at":[0.62,1.5],"text":"S₂, S₄, S₆","italic":true}]}
===OPT===
{"ariaLabel":"Four curves through (0, 1), each symmetric about the y-axis and lowest there. The curve f climbs without bound as x nears −1 and as x nears 1. S₂, S₄, and S₆ end at x = −1 and at x = 1 at heights 3, 5, and 7.","xMin":-1.15,"xMax":1.15,"yMin":-0.5,"yMax":7.6,"xUnit":130,"yUnit":32,"grid":false,"tickLabels":true,"xTickStep":0.4,"yTickStep":2,"xMarks":[{"at":-1},{"at":-0.6},{"at":-0.2},{"at":0.2},{"at":0.6},{"at":1}],"yMarks":[{"at":1},{"at":3},{"at":5},{"at":7}],"functions":[{"f":"1/(1-x^2)","from":-0.9258,"to":0.9258,"arrows":false}],"polynomials":[{"coeffs":[1,0,1,0,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,0,1,0,1,0,1,0,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,0,1,0,1,0,1,0,1,0,1,0,1],"from":-1,"to":1,"arrows":false}],"texts":[{"at":[0.83,5.2],"text":"f","italic":true},{"at":[1.03,6.75],"text":"S₆","italic":true},{"at":[1.03,4.85],"text":"S₄","italic":true},{"at":[1.03,2.85],"text":"S₂","italic":true}]}
===OPT===
{"ariaLabel":"Four curves through (0, 1). The curve f falls from a height without bound just right of x = −1 to 0.5 at x = 1. S₂, S₄, and S₆ start at x = −1 at heights 3, 5, and 7 and all have height 1 at x = 1.","xMin":-1.15,"xMax":1.15,"yMin":-0.5,"yMax":7.6,"xUnit":130,"yUnit":32,"grid":false,"tickLabels":true,"xTickStep":0.4,"yTickStep":2,"xMarks":[{"at":-1},{"at":-0.6},{"at":-0.2},{"at":0.2},{"at":0.6},{"at":1}],"yMarks":[{"at":1},{"at":3},{"at":5},{"at":7}],"functions":[{"f":"1/(1+x)","from":-0.8571428571428571,"to":1,"arrows":false}],"polynomials":[{"coeffs":[1,-1,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,-1,1,-1,1],"from":-1,"to":1,"arrows":false},{"coeffs":[1,-1,1,-1,1,-1,1],"from":-1,"to":1,"arrows":false}],"texts":[{"at":[-0.7,5.2],"text":"f","italic":true},{"at":[-1.14,6.75],"text":"S₆","italic":true},{"at":[-1.14,4.85],"text":"S₄","italic":true},{"at":[-1.14,2.85],"text":"S₂","italic":true}]}
{{< /multiplechoice >}}

Next we consider functions involving an expression similar to the sum of a geometric series and show how to represent these functions using power series.

### Example: Representing a Function with a Power Series

Use a power series to represent each of the following functions $f.$ Find the interval of convergence.

a. $f(x)=\tfrac{1}{1+x^3}$

b. $f(x)=\tfrac{x^2}{4-x^2}$

**Solution**

a. You should recognize this function $f$ as the sum of a geometric series, because

$$\tfrac{1}{1+x^3}=\tfrac{1}{1-(-x^3)}.$$

Using the fact that, for $|r|<1,$ $\tfrac{a}{1-r}$ is the sum of the geometric series

$$\sum_{n=0}^{\infty}ar^n=a+ar+ar^2+\cdots,$$

we see that, for $\lvert-x^3\rvert<1,$

$$
\begin{aligned}\tfrac{1}{1+x^3}&=\tfrac{1}{1-(-x^3)}\\[4pt]&=\sum_{n=0}^{\infty}(-x^3)^n\\[4pt]&=1-x^3+x^6-x^9+\cdots.\end{aligned}
$$

Since this series converges if and only if $\lvert-x^3\rvert<1,$ the interval of convergence is $(-1,1),$ and we have

$$\tfrac{1}{1+x^3}=1-x^3+x^6-x^9+\cdots\text{ for }|x|<1.$$

b. This function is not in the exact form of a sum of a geometric series. However, with a little algebraic manipulation, we can relate $f$ to a geometric series. By factoring $4$ out of the two terms in the denominator, we obtain

$$
\begin{aligned}\tfrac{x^2}{4-x^2}&=\cfrac{x^2}{4\left(1-\tfrac{x^2}{4}\right)}\\[4pt]&=\cfrac{x^2}{4\left(1-\left(\tfrac{x}{2}\right)^2\right)}.\end{aligned}
$$

Therefore, we have

$$
\begin{aligned}\tfrac{x^2}{4-x^2}&=\cfrac{x^2}{4\left(1-\left(\tfrac{x}{2}\right)^2\right)}\\[4pt]&=\cfrac{\tfrac{x^2}{4}}{1-\left(\tfrac{x}{2}\right)^2}\\[4pt]&=\sum_{n=0}^{\infty}\tfrac{x^2}{4}\left(\tfrac{x}{2}\right)^{2n}.\end{aligned}
$$

The series converges as long as $\left|\left(\tfrac{x}{2}\right)^2\right|<1$ (note that when $\left|\left(\tfrac{x}{2}\right)^2\right|=1$ the series does not converge). Solving this inequality, we conclude that the interval of convergence is $(-2,2)$ and

$$
\begin{aligned}\tfrac{x^2}{4-x^2}&=\sum_{n=0}^{\infty}\tfrac{x^{2n+2}}{4^{n+1}}\\[4pt]&=\tfrac{x^2}{4}+\tfrac{x^4}{4^2}+\tfrac{x^6}{4^3}+\cdots\end{aligned}
$$

for $|x|<2.$

{{< fillin
  question="Represent the function $f(x)=\tfrac{x^3}{2-x}$ using a power series and find the interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{x^{n+3}}{2^{n+1}}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{x^{n+3}}{2^{n+1}}$"
  hint="Rewrite $f$ in the form $f(x)=\tfrac{g(x)}{1-h(x)}$ for some functions $g$ and $h.$"
>}}

{{< fillin
  question="Represent the function $f(x)=\tfrac{x^3}{2-x}$ using a power series and find the interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-2,2)"
  answerForm="decimal"
  answerDisplay="$(-2,2)$"
  hint="Once $f$ is in the form $f(x)=\tfrac{g(x)}{1-h(x)},$ its series is geometric with ratio $h(x).$"
>}}

In the remaining sections of this chapter, we will show ways of deriving power series representations for many other functions, and how we can make use of these representations to evaluate, differentiate, and integrate various functions.

## Key concepts

- For a power series centered at $x=a,$ one of the following three properties holds:
  - The power series converges only at $x=a.$ In this case, we say that the radius of convergence is $R=0.$
  - The power series converges for all real numbers $x.$ In this case, we say that the radius of convergence is $R=\infty.$
  - There is a real number $R$ such that the series converges for $|x-a|<R$ and diverges for $|x-a|>R.$ In this case, the radius of convergence is $R.$
- If a power series converges on a finite interval, the series may or may not converge at the endpoints.
- The ratio test may often be used to determine the radius of convergence.
- The geometric series $\sum_{n=0}^{\infty}x^n=\tfrac{1}{1-x}$ for $|x|<1$ allows us to represent certain functions using geometric series.

## Key equations

| | |
| :--- | :--- |
| **Power series centered at** $x=0$ | $\sum_{n=0}^{\infty}c_nx^n=c_0+c_1x+c_2x^2+\cdots$ |
| **Power series centered at** $x=a$ | $\sum_{n=0}^{\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots$ |

## Key terms

- **interval of convergence** — the set of real numbers $x$ for which a power series converges
- **power series** — a series of the form $\sum_{n=0}^{\infty}c_nx^n$ is a power series centered at $x=0;$ a series of the form $\sum_{n=0}^{\infty}c_n(x-a)^n$ is a power series centered at $x=a$
- **radius of convergence** — if there exists a real number $R>0$ such that a power series centered at $x=a$ converges for $|x-a|<R$ and diverges for $|x-a|>R,$ then $R$ is the radius of convergence; if the power series only converges at $x=a,$ the radius of convergence is $R=0;$ if the power series converges for all real numbers $x,$ the radius of convergence is $R=\infty$

## Practice

### Identify a power series and provide examples of them

{{< multiplechoice
  question="Which of these series is a power series?"
  answer="$\sum_{n=0}^{\infty}\tfrac{(x-4)^n}{n^2+1}$"
  hint="Compare each series, term by term, with the form in the definition of a power series centered at $x=a.$"
>}}
$\sum_{n=0}^{\infty}\tfrac{n+1}{(x-4)^n}$
$\sum_{n=0}^{\infty}\tfrac{(x-4)^n}{n^2+1}$
$\sum_{n=0}^{\infty}\tfrac{\sin^n(x-4)}{n+1}$
$\sum_{n=0}^{\infty}(n+1)(x-4)^{1/(n+1)}$
{{< /multiplechoice >}}

{{< fillin
  question="Write the power series centered at $x=3$ whose coefficients are $c_n=\tfrac{1}{n+2}$ for $n=0,1,2,\ldots.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(x-3)^{n}}{n+2}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(x-3)^n}{n+2}$"
  hint="Match the center and the coefficients with the form in the definition of a power series centered at $x=a.$"
>}}

### Determine the radius of convergence and interval of convergence of a power series

{{< multiplechoice
  question="Is this statement true or false? If $\sum_{n=1}^{\infty}a_nx^n$ converges, then $a_nx^n\to0$ as $n\to\infty.$"
  answer="true"
  hint="Hold $x$ fixed, and recall what the divergence test says about the terms of a series."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is this statement true or false? Given any sequence $a_n,$ there is always some $R>0,$ possibly very small, such that $\sum_{n=1}^{\infty}a_nx^n$ converges on $(-R,R).$"
  answer="false"
  hint="Ask what convergence on such an interval would require of the terms $a_nx^n.$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Suppose that $\sum_{n=0}^{\infty}a_n(x-3)^n$ converges at $x=6.$ At which of the points $x=1,$ $x=2,$ $x=3,$ $x=0,$ $x=5.99,$ and $x=0.000001$ might the series diverge? Use the fact that if $\sum a_n(x-c)^n$ converges at $x,$ then it converges at any point closer to $c$ than $x.$"
  answer="only at $x=0$"
  hint="Compare the distance of each point from the center with the distance of $x=6$ from the center."
>}}
at none of these points
only at $x=0$
only at $x=0$ and $x=0.000001$
only at $x=0,$ $x=0.000001,$ and $x=5.99$
{{< /multiplechoice >}}

*Source note:* the source’s printed answer to this exercise is corrected here; the list of points it gives does not agree with the interval it gives.

In the following exercises, suppose that $\left|\tfrac{a_{n+1}}{a_n}\right|\to1$ as $n\to\infty.$ Enter exact values.

{{< fillin
  question="Find the radius of convergence for the series $\sum_{n=0}^{\infty}a_n2^nx^n.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=\tfrac{1}{2}$"
  hint="Form the ratio of consecutive terms of this series, and use the given limit in it."
>}}

{{< fillin
  question="Find the radius of convergence for the series $\sum_{n=0}^{\infty}\tfrac{a_n\pi^nx^n}{e^n}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\frac{e}{\pi}"
  answerForm="exact"
  answerDisplay="$R=\tfrac{e}{\pi}$"
  hint="Form the ratio of consecutive terms of this series, and use the given limit in it."
>}}

{{< fillin
  question="Find the radius of convergence for the series $\sum_{n=0}^{\infty}a_n(-1)^nx^{2n}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=1$"
  hint="Form the ratio of consecutive terms of this series, watching the exponent of $x,$ and use the given limit in it."
>}}

In the following exercises, find the radius of convergence $R$ and interval of convergence for each series. Enter exact values.

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{(2x)^n}{n}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=\tfrac{1}{2}$"
  hint="Apply the ratio test with $x$ held fixed."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{(2x)^n}{n}.$ Enter the interval of convergence in interval notation."
  answer="[-\frac{1}{2},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left[-\tfrac{1}{2},\tfrac{1}{2}\right)$"
  hint="The radius tells you which values of $x,$ if any, the ratio test leaves open. Substitute each one and test the series of numbers you get."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{nx^n}{2^n}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=2$"
  hint="Apply the ratio test with $x$ held fixed."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{nx^n}{2^n}.$ Enter the interval of convergence in interval notation."
  answer="(-2,2)"
  answerForm="decimal"
  answerDisplay="$(-2,2)$"
  hint="The radius tells you which values of $x,$ if any, the ratio test leaves open. Substitute each one and test the series of numbers you get."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{k=1}^{\infty}\tfrac{\pi^kx^k}{k^{\pi}}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\frac{1}{\pi}"
  answerForm="exact"
  answerDisplay="$R=\tfrac{1}{\pi}$"
  hint="Apply the ratio test with $x$ held fixed."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{k=1}^{\infty}\tfrac{\pi^kx^k}{k^{\pi}}.$ Enter the interval of convergence in interval notation."
  answer="[-\frac{1}{\pi},\frac{1}{\pi}]"
  answerForm="exact"
  answerDisplay="$\left[-\tfrac{1}{\pi},\tfrac{1}{\pi}\right]$"
  hint="The radius tells you which values of $x,$ if any, the ratio test leaves open. Substitute each one and test the series of numbers you get."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{10^nx^n}{n!}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\infty"
  answerDisplay="$R=\infty$"
  hint="Apply the ratio test with $x$ held fixed."
>}}

{{< fillin
  question="Find the radius of convergence $R$ and interval of convergence for $\sum_{n=1}^{\infty}\tfrac{10^nx^n}{n!}.$ Enter the interval of convergence in interval notation."
  answer="(-\infty,\infty)"
  answerDisplay="$(-\infty,\infty)$"
  hint="The radius tells you which values of $x,$ if any, the ratio test leaves open. Substitute each one and test the series of numbers you get."
>}}

In the following exercises, find the radius of convergence of each series. Enter exact values.

{{< fillin
  question="Find the radius of convergence of $\sum_{k=1}^{\infty}\tfrac{(k!)^2x^k}{(2k)!}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=4$"
  hint="Form the ratio $\tfrac{a_{k+1}}{a_k}$ of consecutive coefficients and cancel the common factorials. $(2k+2)!$ has two more factors than $(2k)!.$"
>}}

{{< fillin
  question="Find the radius of convergence of $\sum_{k=1}^{\infty}\tfrac{k!}{1\cdot3\cdot5\cdots(2k-1)}x^k.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=2$"
  hint="Form the ratio $\tfrac{a_{k+1}}{a_k}$ of consecutive coefficients. Going from $k$ to $k+1$ adds one factor to the product in the denominator."
>}}

{{< fillin
  question="Find the radius of convergence of $\sum_{n=1}^{\infty}\tfrac{x^n}{\binom{2n}{n}},$ where $\binom{n}{k}=\tfrac{n!}{k!(n-k)!}.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=4$"
  hint="Write $\binom{2n}{n}$ with factorials before you form the ratio of consecutive coefficients."
>}}

{{< fillin
  question="Use the ratio test to determine the radius of convergence of $\sum_{n=1}^{\infty}\tfrac{(n!)^3}{(3n)!}x^n.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="27"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=27$"
  hint="Form the ratio $\tfrac{a_{n+1}}{a_n}$ of consecutive coefficients. $(3n+3)!$ has three more factors than $(3n)!.$"
>}}

{{< fillin
  question="Use the ratio test to determine the radius of convergence of $\sum_{n=1}^{\infty}\tfrac{n!}{n^n}x^n.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="e"
  answerForm="exact"
  answerDisplay="$R=e$"
  hint="Write the ratio $\tfrac{a_{n+1}}{a_n}$ of consecutive coefficients as a power of $\tfrac{n}{n+1}.$"
>}}

Use the next exercise to find the radius of convergence of the given series in the two exercises after it. Enter exact values.

{{< selfcheck question="Explain why, if $|a_n|^{1/n}\to r>0,$ then $|a_nx^n|^{1/n}\to|x|r<1$ whenever $|x|<\tfrac{1}{r}$ and, therefore, the radius of convergence of $\sum_{n=1}^{\infty}a_nx^n$ is $R=\tfrac{1}{r}.$" hint="Take the $n\text{th}$ root of $|a_nx^n|$ with $x$ held fixed, and apply the root test on each side of $\tfrac{1}{r}.$" >}}
$|a_nx^n|^{1/n}=|a_n|^{1/n}|x|\to|x|r$ as $n\to\infty$ and $|x|r<1$ when $|x|<\tfrac{1}{r}.$ Therefore, $\sum_{n=1}^{\infty}a_nx^n$ converges when $|x|<\tfrac{1}{r}$ by the $n\text{th}$ root test. When $|x|>\tfrac{1}{r},$ the limit $|x|r$ is greater than $1,$ and the series diverges by the same test, so $R=\tfrac{1}{r}.$

*Source note:* the source’s answer stops at convergence; the last sentence is added here, because a radius of convergence also needs the series to diverge beyond it.
===CHECKS===
|a_n|^{1/n}|x| → |x|r as n → ∞
the series converges when |x| < 1/r by the nth root test
the series diverges when |x| > 1/r by the same test
{{< /selfcheck >}}

{{< fillin
  question="Use the root test to find the radius of convergence of $\sum_{k=1}^{\infty}\left(\tfrac{k-1}{2k+3}\right)^kx^k.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$R=2$"
  hint="Take the $k\text{th}$ root of the absolute value of the $k\text{th}$ term, and find its limit with $x$ held fixed."
>}}

{{< fillin
  question="Use the root test to find the radius of convergence of $\sum_{n=1}^{\infty}\left(n^{1/n}-1\right)^nx^n.$ Enter the radius of convergence $R.$ Enter a number or $\infty$."
  answer="\infty"
  answerDisplay="$R=\infty$"
  hint="Take the $n\text{th}$ root of the absolute value of the $n\text{th}$ term, and find its limit with $x$ held fixed."
>}}

*Source note:* the source prints a stray “$a_n=$” inside this series.

In the following exercise, find the interval of convergence.

{{< fillin
  question="Suppose that $p(x)=\sum_{n=0}^{\infty}a_nx^n$ converges on $(-1,1].$ Find the interval of convergence of $p(2x-1).$ Enter the interval of convergence in interval notation."
  answer="(0,1]"
  answerForm="decimal"
  answerDisplay="$(0,1]$"
  hint="Let $y=2x-1,$ and find the values of $x$ that put $y$ in the interval where $p(y)$ converges."
>}}

*Source note:* the source’s printed answer to this exercise is corrected here; it does not follow the endpoints of the interval given for $p(x).$

In the following exercises, suppose that $p(x)=\sum_{n=0}^{\infty}a_nx^n$ satisfies $\lim_{n\to\infty}\tfrac{a_{n+1}}{a_n}=1$ where $a_n\ge0$ for each $n.$ Use the comparison test when appropriate.

{{< multiplechoice
  question="State whether the series $\sum_{n=0}^{\infty}a_{n^2}x^n$ converges on the full interval $(-1,1),$ or if there is not enough information to draw a conclusion."
  answer="not enough information"
  hint="Write the ratio of consecutive coefficients of this series as a product of ratios of the form $\tfrac{a_{m+1}}{a_m},$ and see how many factors it has."
>}}
converges on the full interval $(-1,1)$
not enough information
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=0}^{\infty}a_{2n}x^{2n}$ converges on the full interval $(-1,1),$ or if there is not enough information to draw a conclusion."
  answer="converges on the full interval $(-1,1)$"
  hint="Write the ratio of consecutive coefficients of this series as a product of ratios of the form $\tfrac{a_{m+1}}{a_m},$ and see how many factors it has."
>}}
converges on the full interval $(-1,1)$
not enough information
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the series $\sum_{n=0}^{\infty}a_{n^2}x^{n^2}$ converges on the full interval $(-1,1),$ or if there is not enough information to draw a conclusion."
  answer="converges on the full interval $(-1,1)$"
  hint="Let $b_k=a_k$ if $k=n^2$ for some $n,$ otherwise $b_k=0.$"
>}}
converges on the full interval $(-1,1)$
not enough information
{{< /multiplechoice >}}

### Use a power series to represent a function

In the following exercises, given that $\tfrac{1}{1-x}=\sum_{n=0}^{\infty}x^n$ with convergence in $(-1,1),$ find the power series for each function with the given center $a,$ and identify its interval of convergence. Enter exact values.

{{< fillin
  question="Find the power series for $f(x)=\tfrac{1}{x}$ with center $a=1,$ and identify its interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(1-x)^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(1-x)^n$"
  hint="$\tfrac{1}{x}=\tfrac{1}{1-(1-x)}$"
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{1}{x}$ with center $a=1,$ and identify its interval of convergence. Enter the interval of convergence in interval notation."
  answer="(0,2)"
  answerForm="decimal"
  answerDisplay="$(0,2)$"
  hint="The series is geometric. Solve $|r|<1$ for $x,$ where $r$ is its ratio."
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x}{1-x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}x^{2n+1}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}x^{2n+1}$"
  hint="Write $f(x)$ as $x$ times a function of the form $\tfrac{1}{1-r}.$"
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x}{1-x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-1,1)"
  answerForm="decimal"
  answerDisplay="$(-1,1)$"
  hint="The series is geometric. Solve $|r|<1$ for $x,$ where $r$ is its ratio."
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x^2}{1+x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}x^{2n+2}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^nx^{2n+2}$"
  hint="Write $f(x)$ as $x^2$ times a function of the form $\tfrac{1}{1-r},$ and watch the sign of $r.$"
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x^2}{1+x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-1,1)"
  answerForm="decimal"
  answerDisplay="$(-1,1)$"
  hint="The series is geometric. Solve $|r|<1$ for $x,$ where $r$ is its ratio."
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{1}{1-2x}$ with center $a=0,$ and identify its interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}2^{n}x^{n}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}2^nx^n$"
  hint="Compare the denominator of $f(x)$ with $1-r.$"
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{1}{1-2x}$ with center $a=0,$ and identify its interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-\frac{1}{2},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(-\tfrac{1}{2},\tfrac{1}{2}\right)$"
  hint="The series is geometric. Solve $|r|<1$ for $x,$ where $r$ is its ratio."
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x^2}{1-4x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}4^{n}x^{2n+2}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}4^nx^{2n+2}$"
  hint="Write $f(x)$ as $x^2$ times a function of the form $\tfrac{1}{1-r}.$"
>}}

{{< fillin
  question="Find the power series for $f(x)=\tfrac{x^2}{1-4x^2}$ with center $a=0,$ and identify its interval of convergence. Enter the interval of convergence in interval notation."
  answer="(-\frac{1}{2},\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(-\tfrac{1}{2},\tfrac{1}{2}\right)$"
  hint="The series is geometric. Solve $|r|<1$ for $x,$ where $r$ is its ratio."
>}}

In the following exercise, explain your reasoning.

{{< selfcheck question="Suppose that $p(x)=\sum_{n=0}^{\infty}a_nx^n$ such that $a_n=0$ if $n$ is odd. Explain why $p(x)=p(-x).$" hint="Write out which powers of $x$ are left in the series, and see what replacing $x$ by $-x$ does to each." >}}
We can rewrite $p(x)=\sum_{n=0}^{\infty}a_{2n}x^{2n}.$ Since only even powers of $x$ remain, $p(x)$ is an even function, for which, by definition, $p(x)=p(-x).$

*Source note:* the source writes this series with the odd subscripts and exponents $2n+1,$ the terms that are zero here.
===CHECKS===
only even powers of x remain
p(x) is an even function
{{< /selfcheck >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 6.1: Power Series and Functions](https://openstax.org/books/calculus-volume-2/pages/6-1-power-series-and-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source figures are recreated as apfigure specs, the three number lines as three figures; the curves are drawn from their formulas, which the source art follows only roughly at its left and right edges. Cross-references to numbered examples, figures, and theorems are reworded to point to them in place, and the equation numbers are dropped; where the source says that “the series in” a later example converges to $\tfrac{1}{1-x},$ the geometric series is named instead. In the proof of the theorem on convergence, the series in $y$ starts at $n=0.$ In the key concepts, “one of the following three properties hold” is corrected to “holds”. Each checkpoint is an interactive component: a radius, a series, and an interval of convergence are separate items, a sentence is added to the first checkpoint’s hint for its interval, the hint for the last checkpoint’s interval is written for this page, and the checkpoint that asks for a sketch is asked as a choice among four graphs. Selected end-of-section exercises are adapted into interactive practice, with instructions added on how to enter each answer and a line added before each of two exercises that stand alone. The true-or-false exercises ask for the verdict and not for an example. The exercise on a series that converges at $x=6$ sets its six points in one sentence and asks one question about them, and its answer is corrected. The words “with the given coefficients” are left out of the radius-and-interval exercises, whose series are printed whole. The two root-test exercises name the test in their questions, and a stray “$a_n=$” is removed from the second. The answer to the exercise on $p(2x-1)$ is corrected. In the model answers, a sentence on divergence is added to the root-test explanation, and the subscripts and exponents of the even series are corrected; the sentence that follows that series is recast. The objective on identifying power series, which no exercise with a printed answer serves, has two items written for this page, and one of the full-interval exercises is written for this page as well.</small>
