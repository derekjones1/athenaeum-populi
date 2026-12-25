---
title: Taylor and Maclaurin Series
description: >-
  Taylor polynomials, Taylor’s theorem with remainder, and Taylor and Maclaurin series — adapted from OpenStax Calculus Volume 2, Section 6.3.
source_section: "6.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the procedure for finding a Taylor polynomial of a given order for a function.
- Explain the meaning and significance of Taylor’s theorem with remainder.
- Estimate the remainder for a Taylor series approximation of a given function.
{{< /callout >}}

In the previous two sections we discussed how to find power series representations for certain types of functions—specifically, functions related to geometric series. Here we discuss power series representations for other types of functions. In particular, we address the following questions: Which functions can be represented by power series and how do we find such representations? If we can find a power series representation for a particular function $f$ and the series converges on some interval, how do we prove that the series actually converges to $f?$

## Overview of Taylor/Maclaurin Series

Consider a function $f$ that has a power series representation at $x=a.$ Then the series has the form

$$\sum_{n=0}^{\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots.$$

What should the coefficients be? For now, we ignore issues of convergence, but instead focus on what the series should be, if one exists. We return to discuss convergence later in this section. If the series above is a representation for $f$ at $x=a,$ we certainly want the series to equal $f(a)$ at $x=a.$ Evaluating the series at $x=a,$ we see that

$$
\begin{array}{rl}
\displaystyle\sum_{n=0}^{\infty}c_n(x-a)^n & =c_0+c_1(a-a)+c_2(a-a)^2+\cdots \\[4pt]
 & =c_0.
\end{array}
$$

Thus, the series equals $f(a)$ if the coefficient $c_0=f(a).$ In addition, we would like the first derivative of the power series to equal $f'(a)$ at $x=a.$ Differentiating the series term-by-term, we see that

$$\tfrac{d}{dx}\left(\sum_{n=0}^{\infty}c_n(x-a)^n\right)=c_1+2c_2(x-a)+3c_3(x-a)^2+\cdots.$$

Therefore, at $x=a,$ the derivative is

$$
\begin{array}{rl}
\tfrac{d}{dx}\left(\displaystyle\sum_{n=0}^{\infty}c_n(x-a)^n\right) & =c_1+2c_2(a-a)+3c_3(a-a)^2+\cdots \\[4pt]
 & =c_1.
\end{array}
$$

Therefore, the derivative of the series equals $f'(a)$ if the coefficient $c_1=f'(a).$ Continuing in this way, we look for coefficients $c_n$ such that all the derivatives of the power series will agree with all the corresponding derivatives of $f$ at $x=a.$ The second and third derivatives of the series are given by

$$\tfrac{d^2}{dx^2}\left(\sum_{n=0}^{\infty}c_n(x-a)^n\right)=2c_2+3\cdot2c_3(x-a)+4\cdot3c_4(x-a)^2+\cdots$$

and

$$\tfrac{d^3}{dx^3}\left(\sum_{n=0}^{\infty}c_n(x-a)^n\right)=3\cdot2c_3+4\cdot3\cdot2c_4(x-a)+5\cdot4\cdot3c_5(x-a)^2+\cdots.$$

Therefore, at $x=a,$ the second and third derivatives

$$
\begin{array}{rl}
\tfrac{d^2}{dx^2}\left(\displaystyle\sum_{n=0}^{\infty}c_n(x-a)^n\right) & =2c_2+3\cdot2c_3(a-a)+4\cdot3c_4(a-a)^2+\cdots \\[4pt]
 & =2c_2
\end{array}
$$

and

$$
\begin{array}{rl}
\tfrac{d^3}{dx^3}\left(\displaystyle\sum_{n=0}^{\infty}c_n(x-a)^n\right) & =3\cdot2c_3+4\cdot3\cdot2c_4(a-a)+5\cdot4\cdot3c_5(a-a)^2+\cdots \\[4pt]
 & =3\cdot2c_3
\end{array}
$$

equal $f''(a)$ and $f'''(a),$ respectively, if $c_2=\tfrac{f''(a)}{2}$ and $c_3=\tfrac{f'''(a)}{3\cdot2}.$ More generally, we see that if $f$ has a power series representation at $x=a,$ then the coefficients should be given by $c_n=\tfrac{f^{(n)}(a)}{n!}.$ That is, the series should be

$$\sum_{n=0}^{\infty}\tfrac{f^{(n)}(a)}{n!}(x-a)^n=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2+\tfrac{f'''(a)}{3!}(x-a)^3+\cdots.$$

This power series for $f$ is known as the Taylor series for $f$ at $a.$ If $a=0,$ then this series is known as the Maclaurin series for $f.$

{{< callout type="info" >}}
**Definition.** If $f$ has derivatives of all orders at $x=a,$ then the **Taylor series** for the function $f$ at $a$ is

$$
\begin{aligned}\sum_{n=0}^{\infty}\tfrac{f^{(n)}(a)}{n!}(x-a)^n&=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2+\cdots\\[4pt]&\quad+\tfrac{f^{(n)}(a)}{n!}(x-a)^n+\cdots.\end{aligned}
$$

The Taylor series for $f$ at $0$ is known as the **Maclaurin series** for $f.$
{{< /callout >}}

Later in this section, we will show examples of finding Taylor series and discuss conditions under which the Taylor series for a function will converge to that function. Here, we state an important result. Recall from the theorem on the uniqueness of power series in [Properties of Power Series](/math/calculus-volume-2/06-power-series/02-properties-of-power-series/) that power series representations are unique. Therefore, if a function $f$ has a power series at $a,$ then it must be the Taylor series for $f$ at $a.$

{{< callout type="info" >}}
**Uniqueness of Taylor Series**

If a function $f$ has a power series at $a$ that converges to $f$ on some open interval containing $a,$ then that power series is the Taylor series for $f$ at $a.$
{{< /callout >}}

The proof follows directly from the theorem on the uniqueness of power series.

To determine if a Taylor series converges, we need to look at its sequence of partial sums. These partial sums are finite polynomials, known as **Taylor polynomials**.

Visit the MacTutor History of Mathematics archive to read brief biographies of [Brook Taylor](http://www.openstax.org/l/20_BTaylor) and [Colin Maclaurin](http://www.openstax.org/l/20_CMaclaurin) and how they developed the concepts named after them.

## Taylor Polynomials

The $n$th partial sum of the Taylor series for a function $f$ at $a$ is known as the $n$th Taylor polynomial. For example, the 0th, 1st, 2nd, and 3rd partial sums of the Taylor series are given by

$$
\begin{array}{l}
p_0(x)=f(a), \\[4pt]
p_1(x)=f(a)+f'(a)(x-a), \\[4pt]
p_2(x)=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2, \\[4pt]
p_3(x)=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2+\tfrac{f'''(a)}{3!}(x-a)^3,
\end{array}
$$

respectively. These partial sums are known as the 0th, 1st, 2nd, and 3rd Taylor polynomials of $f$ at $a,$ respectively. If $a=0,$ then these polynomials are known as **Maclaurin polynomials** for $f.$ We now provide a formal definition of Taylor and Maclaurin polynomials for a function $f.$

{{< callout type="info" >}}
**Definition.** If $f$ has $n$ derivatives at $x=a,$ then the $n$th Taylor polynomial for $f$ at $a$ is

$$
\begin{aligned}p_n(x)&=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2\\[4pt]&\quad+\tfrac{f'''(a)}{3!}(x-a)^3+\cdots+\tfrac{f^{(n)}(a)}{n!}(x-a)^n.\end{aligned}
$$

The $n$th Taylor polynomial for $f$ at $0$ is known as the $n$th Maclaurin polynomial for $f.$
{{< /callout >}}

We now show how to use this definition to find several Taylor polynomials for $f(x)=\ln x$ at $x=1.$

### Example: Finding Taylor Polynomials

Find the Taylor polynomials $p_0,p_1,p_2$ and $p_3$ for $f(x)=\ln x$ at $x=1.$ Use a graphing utility to compare the graph of $f$ with the graphs of $p_0,p_1,p_2$ and $p_3.$

**Solution**

To find these Taylor polynomials, we need to evaluate $f$ and its first three derivatives at $x=1.$

$$
\begin{array}{rclcrcl}
f(x) &=& \ln x & \quad & f(1) &=& 0 \\[4pt]
f'(x) &=& \tfrac{1}{x} & & f'(1) &=& 1 \\[4pt]
f''(x) &=& -\tfrac{1}{x^2} & & f''(1) &=& -1 \\[4pt]
f'''(x) &=& \tfrac{2}{x^3} & & f'''(1) &=& 2
\end{array}
$$

Therefore,

$$
\begin{array}{rcl}
p_0(x) &=& f(1)=0, \\[4pt]
p_1(x) &=& f(1)+f'(1)(x-1)=x-1, \\[4pt]
p_2(x) &=& f(1)+f'(1)(x-1)+\tfrac{f''(1)}{2}(x-1)^2=(x-1)-\tfrac{1}{2}(x-1)^2, \\[4pt]
p_3(x) &=& f(1)+f'(1)(x-1)+\tfrac{f''(1)}{2}(x-1)^2+\tfrac{f'''(1)}{3!}(x-1)^3 \\[4pt]
 &=& (x-1)-\tfrac{1}{2}(x-1)^2+\tfrac{1}{3}(x-1)^3.
\end{array}
$$

The graphs of $y=f(x)$ and the Taylor polynomials $p_0,p_1,p_2$ and $p_3$ are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Five graphs that meet at (1, 0). The curve f(x) = ln(x) rises from about (0.14, −2) to about (4, 1.39). The line p₀(x) = 0 runs along the x-axis from −1 to 4. The line p₁(x) = x − 1 rises from (−1, −2) to (3, 2). The parabola p₂ rises from about (−0.24, −2) to its highest point (2, 0.5), crosses the x-axis again at 3, and falls to (4, −1.5). The cubic p₃ rises from about (−0.05, −2) to about (2.75, 2). Near x = 1 the curves lie very close together.","xMin":-1.2,"xMax":4.4,"yMin":-2.2,"yMax":2.3,"unit":76,"grid":false,"tickLabels":true,"yTickOffset":16,"xTickStep":0.5,"yTickStep":0.5,"xBareTicks":[-0.5,0.5,1.5,2.5,3.5],"yBareTicks":[-1.5,-0.5,0.5,1.5],"segments":[{"from":[-1,0],"to":[4,0]},{"from":[-1,-2],"to":[3,2]}],"curves":[{"kind":"log","from":0.13534,"to":4,"arrows":false}],"quadratics":[{"a":-0.5,"b":2,"c":-1.5,"from":-0.23607,"to":4,"arrows":false}],"cubics":[{"a":0.3333333333,"b":-1.5,"c":3,"d":-1.8333333333,"from":-0.0545,"to":2.7475,"arrows":false}],"texts":[{"at":[0.3,2.12],"text":"p₃(x) = (x − 1) − ½(x − 1)² + ⅓(x − 1)³","italic":true},{"at":[2.82,1.6],"text":"p₁(x) = x − 1","italic":true},{"at":[3.3,0.98],"text":"f(x) = ln(x)","italic":true},{"at":[3.2,0.17],"text":"p₀(x) = 0","italic":true},{"at":[0.8,-1.75],"text":"p₂(x) = (x − 1) − ½(x − 1)²","italic":true}]}
{{< /apfigure >}}

*The function $y=\ln x$ and the Taylor polynomials $p_0,p_1,p_2$ and $p_3$ at $x=1$ are plotted on this graph.*

{{< fillin
  question="Find the Taylor polynomials $p_0,p_1,p_2$ and $p_3$ for $f(x)=\tfrac{1}{x^2}$ at $x=1.$ Enter $p_3(x).$"
  answer="1-2(x-1)+3(x-1)^{2}-4(x-1)^{3}"
  answerDisplay="$p_3(x)=1-2(x-1)+3(x-1)^2-4(x-1)^3,$ after $p_0(x)=1,$ $p_1(x)=1-2(x-1),$ and $p_2(x)=1-2(x-1)+3(x-1)^2$"
  hint="Find the first three derivatives of $f$ and evaluate them at $x=1.$"
>}}

We now show how to find Maclaurin polynomials for $e^x,$ $\sin x,$ and $\cos x.$ As stated above, Maclaurin polynomials are Taylor polynomials centered at zero.

### Example: Finding Maclaurin Polynomials

For each of the following functions, find formulas for the Maclaurin polynomials $p_0,p_1,p_2$ and $p_3.$ Find a formula for the $n$th Maclaurin polynomial and write it using sigma notation. Use a graphing utility to compare the graphs of $p_0,p_1,p_2$ and $p_3$ with $f.$

a. $f(x)=e^x$

b. $f(x)=\sin x$

c. $f(x)=\cos x$

**Solution**

a. Since $f(x)=e^x,$ we know that $f(x)=f'(x)=f''(x)=\cdots=f^{(n)}(x)=e^x$ for all positive integers $n.$ Therefore,

$$f(0)=f'(0)=f''(0)=\cdots=f^{(n)}(0)=1$$

for all positive integers $n.$ Therefore, we have

$$
\begin{array}{rcl}
p_0(x) &=& f(0)=1, \\[4pt]
p_1(x) &=& f(0)+f'(0)x=1+x, \\[4pt]
p_2(x) &=& f(0)+f'(0)x+\tfrac{f''(0)}{2!}x^2=1+x+\tfrac{1}{2}x^2, \\[4pt]
p_3(x) &=& f(0)+f'(0)x+\tfrac{f''(0)}{2}x^2+\tfrac{f'''(0)}{3!}x^3 \\[4pt]
 &=& 1+x+\tfrac{1}{2}x^2+\tfrac{1}{3!}x^3, \\[4pt]
p_n(x) &=& f(0)+f'(0)x+\tfrac{f''(0)}{2}x^2+\tfrac{f'''(0)}{3!}x^3+\cdots+\tfrac{f^{(n)}(0)}{n!}x^n \\[4pt]
 &=& 1+x+\tfrac{x^2}{2!}+\tfrac{x^3}{3!}+\cdots+\tfrac{x^n}{n!} \\[4pt]
 &=& \displaystyle\sum_{k=0}^{n}\tfrac{x^k}{k!}.
\end{array}
$$

The function and the Maclaurin polynomials $p_0,p_1,p_2$ and $p_3$ are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Five graphs that meet at (0, 1). The curve f(x) = eˣ rises from just above the x-axis at x = −4 to about (1.61, 5). The line p₀ is horizontal at height 1 from x = −4 to 6. The line p₁ rises from (−3, −2) to (4, 5). The parabola p₂ falls from (−4, 5) to its lowest point (−1, 0.5) and rises to (2, 5). The cubic p₃ rises from (−3, −2), crosses the x-axis near −1.6, and reaches height 5 near x = 1.71. Near x = 0 the curves lie very close together.","xMin":-4.5,"xMax":6.5,"yMin":-2.5,"yMax":5.4,"unit":50,"grid":false,"tickLabels":true,"xBareTicks":[-2],"xTickSides":[{"at":-1,"side":"se"}],"yTickSides":[{"at":1,"side":"nw"}],"segments":[{"from":[-4,1],"to":[6,1]},{"from":[-3,-2],"to":[4,5]}],"curves":[{"kind":"exp","from":-4,"to":1.60944,"arrows":false}],"quadratics":[{"a":0.5,"b":1,"c":1,"from":-4,"to":2,"arrows":false}],"cubics":[{"a":0.1666666667,"b":0.5,"c":1,"d":1,"from":-3,"to":1.7087,"arrows":false}],"texts":[{"at":[0.62,5.25],"text":"f(x) = eˣ","italic":true},{"at":[-3.85,-1.35],"text":"p₃(x)","italic":true},{"at":[2.1,4.4],"text":"p₂(x)","italic":true},{"at":[3.45,3.9],"text":"p₁(x)","italic":true},{"at":[3.1,1.35],"text":"p₀(x)","italic":true}]}
{{< /apfigure >}}

*The graph shows the function $y=e^x$ and the Maclaurin polynomials $p_0,p_1,p_2$ and $p_3.$*

*Source note:* the source’s drawing of $p_3$ reaches the height $-2$ at $x=-2,$ but the formula above gives $p_3(-2)=-\tfrac{1}{3}.$ The curve here is drawn from the formula.

b. For $f(x)=\sin x,$ the values of the function and its first four derivatives at $x=0$ are given as follows:

$$
\begin{array}{rclcrcl}
f(x) &=& \sin x & \quad & f(0) &=& 0 \\[4pt]
f'(x) &=& \cos x & & f'(0) &=& 1 \\[4pt]
f''(x) &=& -\sin x & & f''(0) &=& 0 \\[4pt]
f'''(x) &=& -\cos x & & f'''(0) &=& -1 \\[4pt]
f^{(4)}(x) &=& \sin x & & f^{(4)}(0) &=& 0.
\end{array}
$$

Since the fourth derivative is $\sin x,$ the pattern repeats. That is, $f^{(2m)}(0)=0$ and $f^{(2m+1)}(0)=(-1)^m$ for $m\ge0.$ Thus, we have

$$
\begin{array}{l}
p_0(x)=0, \\[4pt]
p_1(x)=0+x=x, \\[4pt]
p_2(x)=0+x+0=x, \\[4pt]
p_3(x)=0+x+0-\tfrac{1}{3!}x^3=x-\tfrac{x^3}{3!}, \\[4pt]
p_4(x)=0+x+0-\tfrac{1}{3!}x^3+0=x-\tfrac{x^3}{3!}, \\[4pt]
p_5(x)=0+x+0-\tfrac{1}{3!}x^3+0+\tfrac{1}{5!}x^5=x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!},
\end{array}
$$

and for $m\ge0,$

$$
\begin{array}{rl}
p_{2m+1}(x) & =p_{2m+2}(x) \\[4pt]
 & =x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}-\cdots+(-1)^m\tfrac{x^{2m+1}}{(2m+1)!} \\[4pt]
 & =\displaystyle\sum_{k=0}^{m}(-1)^k\tfrac{x^{2k+1}}{(2k+1)!}.
\end{array}
$$

Graphs of the function and its Maclaurin polynomials are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four graphs that pass through the origin. The curve f(x) = sin(x) runs from x = −4 to 4, with a low point near (−1.57, −1) and a high point near (1.57, 1). The line p₁ rises from (−2, −2) to (2, 2). The cubic p₃ falls from about (−3.13, 2) to a low point near (−1.41, −0.94), rises to a high point near (1.41, 0.94), and falls to about (3.13, −2). The curve p₅ stays close to the sine curve for x between about −2 and 2, then turns away from it, falling to about (−4, −1.87) on the left and rising to about (4, 1.87) on the right.","xMin":-4.95,"xMax":4.4,"yMin":-2.4,"yMax":2.4,"unit":56,"grid":false,"tickLabels":true,"segments":[{"from":[-2,-2],"to":[2,2]}],"curves":[{"kind":"sine","from":-4,"to":4,"arrows":false}],"cubics":[{"a":-0.1666666667,"c":1,"from":-3.1349,"to":3.1349,"arrows":false}],"polynomials":[{"coeffs":[0,1,0,-0.1666666667,0,0.0083333333],"from":-4,"to":4,"arrows":false}],"texts":[{"at":[2.05,1.8],"text":"p₁(x)","italic":true},{"at":[3.2,-1.7],"text":"p₃(x)","italic":true},{"at":[3.1,1.8],"text":"p₅(x)","italic":true},{"at":[-4.95,1.0],"text":"f(x) = sin(x)","italic":true}]}
{{< /apfigure >}}

*The graph shows the function $y=\sin x$ and the Maclaurin polynomials $p_1,p_3$ and $p_5.$*

*Source note:* the curve labeled $p_5$ in the source’s drawing turns away from the sine curve before $x=2$ and passes near $(2,-0.3),$ but the formula above gives $p_5(2)\approx0.93.$ The curve here is drawn from the formula.

c. For $f(x)=\cos x,$ the values of the function and its first four derivatives at $x=0$ are given as follows:

$$
\begin{array}{rclcrcl}
f(x) &=& \cos x & \quad & f(0) &=& 1 \\[4pt]
f'(x) &=& -\sin x & & f'(0) &=& 0 \\[4pt]
f''(x) &=& -\cos x & & f''(0) &=& -1 \\[4pt]
f'''(x) &=& \sin x & & f'''(0) &=& 0 \\[4pt]
f^{(4)}(x) &=& \cos x & & f^{(4)}(0) &=& 1.
\end{array}
$$

Since the fourth derivative is $\cos x,$ the pattern repeats. In other words, $f^{(2m)}(0)=(-1)^m$ and $f^{(2m+1)}(0)=0$ for $m\ge0.$ Therefore,

$$
\begin{array}{l}
p_0(x)=1, \\[4pt]
p_1(x)=1+0=1, \\[4pt]
p_2(x)=1+0-\tfrac{1}{2!}x^2=1-\tfrac{x^2}{2!}, \\[4pt]
p_3(x)=1+0-\tfrac{1}{2!}x^2+0=1-\tfrac{x^2}{2!}, \\[4pt]
p_4(x)=1+0-\tfrac{1}{2!}x^2+0+\tfrac{1}{4!}x^4=1-\tfrac{x^2}{2!}+\tfrac{x^4}{4!}, \\[4pt]
p_5(x)=1+0-\tfrac{1}{2!}x^2+0+\tfrac{1}{4!}x^4+0=1-\tfrac{x^2}{2!}+\tfrac{x^4}{4!},
\end{array}
$$

and for $m\ge0,$

$$
\begin{array}{rl}
p_{2m}(x) & =p_{2m+1}(x) \\[4pt]
 & =1-\tfrac{x^2}{2!}+\tfrac{x^4}{4!}-\cdots+(-1)^m\tfrac{x^{2m}}{(2m)!} \\[4pt]
 & =\displaystyle\sum_{k=0}^{m}(-1)^k\tfrac{x^{2k}}{(2k)!}.
\end{array}
$$

*Source note:* the source leaves out the $(0)$ after $f^{(2m+1)}$ in the sentence on the pattern, and it prints $n\ge0$ where the formula’s letter is $m.$

Graphs of the function and the Maclaurin polynomials appear below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four graphs that pass through (0, 1). The curve f(x) = cos(x) runs from x = −4 to 6, with low points near (−3.14, −1) and (3.14, −1). The line p₀ is horizontal at height 1 from x = −4 to 6. The parabola p₂ opens downward from its highest point (0, 1) to about (−2.83, −3) and (2.83, −3). The curve p₄ falls on each side of (0, 1) to low points near (−2.45, −0.5) and (2.45, −0.5), then rises to about (−4, 3.67) and (4, 3.67).","xMin":-4.5,"xMax":6.5,"yMin":-3.5,"yMax":4.4,"unit":50,"grid":false,"tickLabels":true,"xTickSides":[{"at":-3,"side":"sw"},{"at":3,"side":"se"}],"yTickSides":[{"at":1,"side":"nw"}],"segments":[{"from":[-4,1],"to":[6,1]}],"curves":[{"kind":"cosine","from":-4,"to":6,"arrows":false}],"quadratics":[{"a":-0.5,"c":1,"from":-2.8284,"to":2.8284,"arrows":false}],"polynomials":[{"coeffs":[1,0,-0.5,0,0.0416666667],"from":-4,"to":4,"arrows":false}],"texts":[{"at":[2.7,3.7],"text":"p₄(x)","italic":true},{"at":[5,1.4],"text":"p₀(x)","italic":true},{"at":[2.95,-2.7],"text":"p₂(x)","italic":true},{"at":[3.2,-1.45],"text":"f(x) = cos(x)","italic":true}]}
{{< /apfigure >}}

*The function $y=\cos x$ and the Maclaurin polynomials $p_0,p_2$ and $p_4$ are plotted on this graph.*

{{< fillin
  question="Find formulas for the Maclaurin polynomials $p_0,p_1,p_2$ and $p_3$ for $f(x)=\tfrac{1}{1+x}.$ Enter $p_3(x).$"
  answer="1-x+x^{2}-x^{3}"
  answerDisplay="$p_3(x)=1-x+x^2-x^3,$ after $p_0(x)=1,$ $p_1(x)=1-x,$ and $p_2(x)=1-x+x^2$"
  hint="Evaluate the first four derivatives of $f$ and look for a pattern."
>}}

{{< multiplechoice
  question="Find a formula for the $n$th Maclaurin polynomial for $f(x)=\tfrac{1}{1+x}.$ Write your answer using sigma notation. Which of these is $p_n(x)?$"
  answer="$\sum_{k=0}^{n}(-1)^kx^k$"
  hint="Find $f^{(k)}(0)$ for a general $k,$ with its sign, and divide it by $k!.$"
>}}
$\sum_{k=0}^{n}\tfrac{(-1)^kx^k}{k!}$
$\sum_{k=0}^{n}x^k$
$\sum_{k=0}^{n}(-1)^{k+1}x^k$
$\sum_{k=0}^{n}(-1)^kx^k$
{{< /multiplechoice >}}

## Taylor’s Theorem with Remainder

Recall that the $n$th Taylor polynomial for a function $f$ at $a$ is the $n$th partial sum of the Taylor series for $f$ at $a.$ Therefore, to determine if the Taylor series converges, we need to determine whether the sequence of Taylor polynomials $\{p_n\}$ converges. However, not only do we want to know if the sequence of Taylor polynomials converges, we want to know if it converges to $f.$ To answer this question, we define the remainder $R_n(x)$ as

$$R_n(x)=f(x)-p_n(x).$$

For the sequence of Taylor polynomials to converge to $f,$ we need the remainder $R_n$ to converge to zero. To determine if $R_n$ converges to zero, we introduce **Taylor’s theorem with remainder**. Not only is this theorem useful in proving that a Taylor series converges to its related function, but it will also allow us to quantify how well the $n$th Taylor polynomial approximates the function.

Here we look for a bound on $|R_n|.$ Consider the simplest case: $n=0.$ Let $p_0$ be the 0th Taylor polynomial at $a$ for a function $f.$ The remainder $R_0$ satisfies

$$
\begin{array}{rl}
R_0(x) & =f(x)-p_0(x) \\[4pt]
 & =f(x)-f(a).
\end{array}
$$

If $f$ is differentiable on an interval $I$ containing $a$ and $x,$ then by the Mean Value Theorem there exists a real number $c$ between $a$ and $x$ such that $f(x)-f(a)=f'(c)(x-a).$ Therefore,

$$R_0(x)=f'(c)(x-a).$$

Using the Mean Value Theorem in a similar argument, we can show that if $f$ is $n+1$ times differentiable on an interval $I$ containing $a$ and $x,$ then the $n$th remainder $R_n$ satisfies

$$R_n(x)=\tfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$

for some real number $c$ between $a$ and $x.$ It is important to note that the value $c$ in the numerator above is not the center $a,$ but rather an unknown value $c$ between $a$ and $x.$ This formula allows us to get a bound on the remainder $R_n.$ If we happen to know that $|f^{(n+1)}(x)|$ is bounded by some real number $M$ on this interval $I,$ then

$$|R_n(x)|\le\tfrac{M}{(n+1)!}|x-a|^{n+1}$$

for all $x$ in the interval $I.$

*Source note:* the source says “$n$ times differentiable” in this paragraph. The formula uses the derivative of order $n+1,$ and the theorem below asks for $n+1$ derivatives.

We now state Taylor’s theorem, which provides the formal relationship between a function $f$ and its $n$th degree Taylor polynomial $p_n(x).$ This theorem allows us to bound the error when using a Taylor polynomial to approximate a function value, and will be important in proving that a Taylor series for $f$ converges to $f.$

{{< callout type="info" >}}
**Taylor’s Theorem with Remainder**

Let $f$ be a function that can be differentiated $n+1$ times on an interval $I$ containing the real number $a.$ Let $p_n$ be the $n$th Taylor polynomial of $f$ at $a$ and let

$$R_n(x)=f(x)-p_n(x)$$

be the $n$th remainder. Then for each $x$ in the interval $I,$ there exists a real number $c$ between $a$ and $x$ such that

$$R_n(x)=\tfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}.$$

If there exists a real number $M$ such that $|f^{(n+1)}(x)|\le M$ for all $x\in I,$ then

$$|R_n(x)|\le\tfrac{M}{(n+1)!}|x-a|^{n+1}$$

for all $x$ in $I.$
{{< /callout >}}

**Proof**

Fix a point $x\in I$ and introduce the function $g$ such that

$$
\begin{aligned}g(t)&=f(x)-f(t)-f'(t)(x-t)-\tfrac{f''(t)}{2!}(x-t)^2-\cdots\\[4pt]&\quad-\tfrac{f^{(n)}(t)}{n!}(x-t)^n-R_n(x)\tfrac{(x-t)^{n+1}}{(x-a)^{n+1}}.\end{aligned}
$$

We claim that $g$ satisfies the criteria of Rolle’s theorem. Since $f,f',\ldots,f^{(n)}$ are differentiable and the other factors are polynomials (in $t$), $g$ is a differentiable function. Also, $g$ is zero at $t=a$ and $t=x$ because

$$
\begin{array}{rcl}
g(a) &=& f(x)-f(a)-f'(a)(x-a)-\tfrac{f''(a)}{2!}(x-a)^2-\cdots \\[4pt]
 &&\quad{}-\tfrac{f^{(n)}(a)}{n!}(x-a)^n-R_n(x) \\[4pt]
 &=& f(x)-p_n(x)-R_n(x) \\[4pt]
 &=& 0, \\[4pt]
g(x) &=& f(x)-f(x)-0-\cdots-0 \\[4pt]
 &=& 0.
\end{array}
$$

*Source note:* the source says that $g$ is itself a polynomial in $t,$ which is true only when $f$ is a polynomial; what the proof needs is that $g$ is differentiable. In the first line for $g(a)$ the source prints plus signs before and after the dots, where the definition of $g$ has minus signs.

Therefore, $g$ satisfies Rolle’s theorem, and consequently, there exists $c$ between $a$ and $x$ such that $g'(c)=0.$ We now calculate $g'.$ Using the product rule, we note that

$$\tfrac{d}{dt}\left[\tfrac{f^{(n)}(t)}{n!}(x-t)^n\right]=\tfrac{-f^{(n)}(t)}{(n-1)!}(x-t)^{n-1}+\tfrac{f^{(n+1)}(t)}{n!}(x-t)^n.$$

Consequently,

$$
\begin{array}{rl}
g'(t) & =-f'(t)+\left[f'(t)-f''(t)(x-t)\right]+\left[f''(t)(x-t)-\tfrac{f'''(t)}{2!}(x-t)^2\right]+\cdots \\[4pt]
 & \quad+\left[\tfrac{f^{(n)}(t)}{(n-1)!}(x-t)^{n-1}-\tfrac{f^{(n+1)}(t)}{n!}(x-t)^n\right]+(n+1)R_n(x)\tfrac{(x-t)^n}{(x-a)^{n+1}}.
\end{array}
$$

Notice that there is a telescoping effect. Therefore,

$$g'(t)=-\tfrac{f^{(n+1)}(t)}{n!}(x-t)^n+(n+1)R_n(x)\tfrac{(x-t)^n}{(x-a)^{n+1}}.$$

By Rolle’s theorem, we conclude that there exists a number $c$ between $a$ and $x$ such that $g'(c)=0.$ Since

$$g'(c)=-\tfrac{f^{(n+1)}(c)}{n!}(x-c)^n+(n+1)R_n(x)\tfrac{(x-c)^n}{(x-a)^{n+1}}$$

we conclude that

$$-\tfrac{f^{(n+1)}(c)}{n!}(x-c)^n+(n+1)R_n(x)\tfrac{(x-c)^n}{(x-a)^{n+1}}=0.$$

Adding the first term on the left-hand side to both sides of the equation and dividing both sides of the equation by $\tfrac{(n+1)(x-c)^n}{(x-a)^{n+1}},$ we conclude that

$$R_n(x)=\tfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$

as desired. From this fact, it follows that if there exists $M$ such that $|f^{(n+1)}(x)|\le M$ for all $x$ in $I,$ then

$$|R_n(x)|\le\tfrac{M}{(n+1)!}|x-a|^{n+1}.$$

□

Not only does Taylor’s theorem allow us to prove that a Taylor series converges to a function, but it also allows us to estimate the accuracy of Taylor polynomials in approximating function values. We begin by looking at linear and quadratic approximations of $f(x)=\sqrt[3]{x}$ at $x=8$ and determine how accurate these approximations are at estimating $\sqrt[3]{11}.$

### Example: Using Linear and Quadratic Approximations to Estimate Function Values

Consider the function $f(x)=\sqrt[3]{x}.$

a. Find the first and second Taylor polynomials for $f$ at $x=8.$ Use a graphing utility to compare these polynomials with $f$ near $x=8.$

b. Use these two polynomials to estimate $\sqrt[3]{11}.$

c. Use Taylor’s theorem to bound the error.

**Solution**

a. For $f(x)=\sqrt[3]{x},$ the values of the function and its first two derivatives at $x=8$ are as follows:

$$
\begin{array}{rclcrcl}
f(x) &=& \sqrt[3]{x} & \quad & f(8) &=& 2 \\[4pt]
f'(x) &=& \tfrac{1}{3x^{2/3}} & & f'(8) &=& \tfrac{1}{12} \\[4pt]
f''(x) &=& \tfrac{-2}{9x^{5/3}} & & f''(8) &=& -\tfrac{1}{144}.
\end{array}
$$

Thus, the first and second Taylor polynomials at $x=8$ are given by

$$
\begin{array}{rcl}
p_1(x) &=& f(8)+f'(8)(x-8) \\[4pt]
 &=& 2+\tfrac{1}{12}(x-8) \\[4pt]
p_2(x) &=& f(8)+f'(8)(x-8)+\tfrac{f''(8)}{2!}(x-8)^2 \\[4pt]
 &=& 2+\tfrac{1}{12}(x-8)-\tfrac{1}{288}(x-8)^2.
\end{array}
$$

The function and the Taylor polynomials are shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three graphs drawn from x = −2 to 18 that meet at (8, 2). The curve f(x) = ∛x rises from about (−2, −1.26) through the origin, where it is vertical, to about (18, 2.62). The line p₁ rises from about (−2, 1.17) to about (18, 2.83). The curve p₂ rises from about (−2, 0.82), bending slightly downward, to about (18, 2.49). Near x = 8 the three lie very close together.","xMin":-3,"xMax":19,"yMin":-1.75,"yMax":3.2,"xUnit":20,"yUnit":78,"grid":false,"tickLabels":"x","xTickStep":2,"yMarks":[{"at":-1.5},{"at":-1,"label":"-1","italic":false,"side":"right"},{"at":-0.5},{"at":0.5},{"at":1,"label":"1","italic":false,"side":"right"},{"at":1.5},{"at":2,"label":"2","italic":false},{"at":2.5},{"at":3,"label":"3","italic":false}],"segments":[{"from":[-2,1.1666667],"to":[18,2.8333333]}],"curves":[{"kind":"cbrt","from":-2,"to":18,"arrows":false}],"quadratics":[{"a":-0.0034722222,"b":0.1388888889,"c":1.1111111111,"from":-2,"to":18,"arrows":false}],"texts":[{"at":[13,2.8],"text":"p₁(x)","italic":true},{"at":[14.6,2.15],"text":"p₂(x)","italic":true},{"at":[2,1.05],"text":"f(x) = ∛x","italic":true}]}
{{< /apfigure >}}

*The graphs of $f(x)=\sqrt[3]{x}$ and the linear and quadratic approximations $p_1(x)$ and $p_2(x).$*

b. Using the first Taylor polynomial at $x=8,$ we can estimate

$$\sqrt[3]{11}\approx p_1(11)=2+\tfrac{1}{12}(11-8)=2.25.$$

Using the second Taylor polynomial at $x=8,$ we obtain

$$\sqrt[3]{11}\approx p_2(11)=2+\tfrac{1}{12}(11-8)-\tfrac{1}{288}(11-8)^2=2.21875.$$

c. By Taylor’s theorem with remainder, there exists a $c$ in the interval $(8,11)$ such that the remainder when approximating $\sqrt[3]{11}$ by the first Taylor polynomial satisfies

$$R_1(11)=\tfrac{f''(c)}{2!}(11-8)^2.$$

We do not know the exact value of $c,$ so we find an upper bound on $|R_1(11)|$ by determining the maximum value of $|f''|$ on the interval $[8,11].$ Since $f''(x)=-\tfrac{2}{9x^{5/3}},$ the largest value for $|f''(x)|$ on that interval occurs at $x=8.$ Using the fact that $f''(8)=-\tfrac{1}{144},$ we obtain

$$|R_1(11)|\le\tfrac{1}{144\cdot2!}(11-8)^2=0.03125.$$

Similarly, to estimate $R_2(11),$ we use the fact that

$$R_2(11)=\tfrac{f'''(c)}{3!}(11-8)^3.$$

Since $f'''(x)=\tfrac{10}{27x^{8/3}},$ the maximum value of $f'''$ on the interval $[8,11]$ is $f'''(8)\approx0.0014468.$ Therefore, we have

$$|R_2(11)|\le\tfrac{0.0014468}{3!}(11-8)^3\approx0.0065104.$$

*Source note:* for the first bound, the source asks for the maximum of $f''$ itself, which is negative here; the bound needs the maximum of $|f''|,$ the value the next sentence uses. In the last line the source prints $0.0011468$ for the value of $f'''(8)$ it has just found; its final bound is the one that $0.0014468$ gives.

{{< fillin
  question="Find the first and second Taylor polynomials for $f(x)=\sqrt{x}$ at $x=4.$ Enter $p_2(x).$"
  answer="2+\frac{1}{4}(x-4)-\frac{1}{64}(x-4)^{2}"
  answerDisplay="$p_2(x)=2+\tfrac{1}{4}(x-4)-\tfrac{1}{64}(x-4)^2,$ after $p_1(x)=2+\tfrac{1}{4}(x-4)$"
  hint="Evaluate $f(4),f'(4),$ and $f''(4).$"
>}}

{{< fillin
  question="Use the second Taylor polynomial for $f(x)=\sqrt{x}$ at $x=4$ to estimate $\sqrt{6}.$ Enter the exact value of $p_2(6).$"
  answer="2.4375"
  answerForm="decimal-or-fraction"
  answerDisplay="$p_2(6)=2.4375;$ the first Taylor polynomial gives $p_1(6)=2.5$"
  hint="Put $x=6$ in the polynomial you found, and work out each term."
>}}

{{< fillin
  question="Use Taylor’s theorem to bound the error when the second Taylor polynomial for $f(x)=\sqrt{x}$ at $x=4$ is used to estimate $\sqrt{6}.$ Take $M$ to be the maximum value of $|f'''(x)|$ for $4\le x\le6,$ and enter the exact value of the bound on $|R_2(6)|.$"
  answer="0.015625"
  answerForm="decimal-or-fraction"
  answerDisplay="$|R_2(6)|\le0.015625;$ for the first Taylor polynomial, $|R_1(6)|\le0.0625$"
  hint="Find $f'''(x),$ and decide at which end of the interval its size is greatest."
>}}

### Example: Approximating $\sin x$ Using Maclaurin Polynomials

From part b. of the example on finding Maclaurin polynomials, the Maclaurin polynomials for $\sin x$ are given by

$$
\begin{array}{rl}
p_{2m+1}(x) & =p_{2m+2}(x) \\[4pt]
 & =x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}-\tfrac{x^7}{7!}+\cdots+(-1)^m\tfrac{x^{2m+1}}{(2m+1)!}
\end{array}
$$

for $m=0,1,2,\ldots.$

a. Use the fifth Maclaurin polynomial for $\sin x$ to approximate $\sin\left(\tfrac{\pi}{18}\right)$ and bound the error.

b. For what values of $x$ does the fifth Maclaurin polynomial approximate $\sin x$ to within $0.0001?$

**Solution**

a. The fifth Maclaurin polynomial is

$$p_5(x)=x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}.$$

Using this polynomial, we can estimate as follows:

$$
\begin{array}{rl}
\sin\left(\tfrac{\pi}{18}\right) & \approx p_5\left(\tfrac{\pi}{18}\right) \\[4pt]
 & =\tfrac{\pi}{18}-\tfrac{1}{3!}\left(\tfrac{\pi}{18}\right)^3+\tfrac{1}{5!}\left(\tfrac{\pi}{18}\right)^5 \\[4pt]
 & \approx0.173648.
\end{array}
$$

To estimate the error, use the fact that the sixth Maclaurin polynomial is $p_6(x)=p_5(x)$ and calculate a bound on $R_6\left(\tfrac{\pi}{18}\right).$ By Taylor’s theorem with remainder, the remainder is

$$R_6\left(\tfrac{\pi}{18}\right)=\tfrac{f^{(7)}(c)}{7!}\left(\tfrac{\pi}{18}\right)^7$$

for some $c$ between $0$ and $\tfrac{\pi}{18}.$ Using the fact that $|f^{(7)}(x)|\le1$ for all $x,$ we find that the magnitude of the error is at most

$$\tfrac{1}{7!}\cdot\left(\tfrac{\pi}{18}\right)^7\le9.8\times10^{-10}.$$

b. We need to find the values of $x$ such that

$$\tfrac{1}{7!}|x|^7\le0.0001.$$

Solving this inequality for $x,$ we have that the fifth Maclaurin polynomial gives an estimate to within $0.0001$ as long as $|x|\le0.906.$

*Source note:* the source prints $|x|<0.907.$ The inequality gives $|x|\le(0.504)^{1/7}=0.90676\ldots,$ and a limit of this kind is rounded down.

{{< fillin
  question="Use the fourth Maclaurin polynomial for $\cos x$ to approximate $\cos\left(\tfrac{\pi}{12}\right).$ Enter the value the polynomial gives. Round to seven decimal places."
  answer="0.9659263"
  answerForm="decimal"
  answerDisplay="$p_4\left(\tfrac{\pi}{12}\right)\approx0.9659263,$ or $0.96593$ to five decimal places"
  hint="The fourth Maclaurin polynomial is $p_4(x)=1-\tfrac{x^2}{2!}+\tfrac{x^4}{4!}.$"
>}}

Now that we are able to bound the remainder $R_n(x),$ we can use this bound to prove that a Taylor series for $f$ at $a$ converges to $f.$

## Representing Functions with Taylor and Maclaurin Series

We now discuss issues of convergence for Taylor series. We begin by showing how to find a Taylor series for a function, and how to find its interval of convergence.

### Example: Finding a Taylor Series

Find the Taylor series for $f(x)=\tfrac{1}{x}$ at $x=1.$ Determine the interval of convergence.

**Solution**

For $f(x)=\tfrac{1}{x},$ the values of the function and its first four derivatives at $x=1$ are

$$
\begin{array}{rclcrcl}
f(x) &=& \tfrac{1}{x} & \quad & f(1) &=& 1 \\[4pt]
f'(x) &=& -\tfrac{1}{x^2} & & f'(1) &=& -1 \\[4pt]
f''(x) &=& \tfrac{2}{x^3} & & f''(1) &=& 2! \\[4pt]
f'''(x) &=& -\tfrac{3\cdot2}{x^4} & & f'''(1) &=& -3! \\[4pt]
f^{(4)}(x) &=& \tfrac{4\cdot3\cdot2}{x^5} & & f^{(4)}(1) &=& 4!.
\end{array}
$$

That is, we have $f^{(n)}(1)=(-1)^nn!$ for all $n\ge0.$ Therefore, the Taylor series for $f$ at $x=1$ is given by

$$\sum_{n=0}^{\infty}\tfrac{f^{(n)}(1)}{n!}(x-1)^n=\sum_{n=0}^{\infty}(-1)^n(x-1)^n.$$

To find the interval of convergence, we use the ratio test. We find that

$$\tfrac{|a_{n+1}|}{|a_n|}=\tfrac{\left|(-1)^{n+1}(x-1)^{n+1}\right|}{\left|(-1)^n(x-1)^n\right|}=|x-1|.$$

Thus, the series converges if $|x-1|<1.$ That is, the series converges for $0<x<2.$ Next, we need to check the endpoints. At $x=2,$ we see that

$$\sum_{n=0}^{\infty}(-1)^n(2-1)^n=\sum_{n=0}^{\infty}(-1)^n$$

diverges by the divergence test. Similarly, at $x=0,$

$$\sum_{n=0}^{\infty}(-1)^n(0-1)^n=\sum_{n=0}^{\infty}(-1)^{2n}=\sum_{n=0}^{\infty}1$$

diverges. Therefore, the interval of convergence is $(0,2).$

{{< fillin
  question="Find the Taylor series for $f(x)=\tfrac{1}{2x}$ at $x=2.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(2-x)^{n}}{2^{n+2}}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(2-x)^n}{2^{n+2}}$"
  hint="Find a formula for $f^{(n)}(2)$ from the first few derivatives, and check that the first term of your series is $f(2).$"
>}}

*Source note:* the source’s answer, like its hint, is off by a constant factor: at $x=2$ its series does not give $f(2).$ The answer here is worked out from the derivatives of $f.$

{{< fillin
  question="Determine the interval of convergence of the Taylor series for $f(x)=\tfrac{1}{2x}$ at $x=2.$ Enter the interval of convergence in interval notation."
  answer="(0,4)"
  answerForm="decimal"
  answerDisplay="$(0,4)$"
  hint="Use the ratio test, then check the series at each endpoint."
>}}

We know that the Taylor series found in this example converges on the interval $(0,2),$ but how do we know it actually converges to $f?$ We consider this question in more generality in a moment, but for this example, we can answer this question by writing

$$f(x)=\tfrac{1}{x}=\tfrac{1}{1-(1-x)}.$$

That is, $f$ can be represented by the geometric series $\sum_{n=0}^{\infty}(1-x)^n.$ Since this is a geometric series, it converges to $\tfrac{1}{x}$ as long as $|1-x|<1.$ Therefore, the Taylor series found in the example above does converge to $f(x)=\tfrac{1}{x}$ on $(0,2).$

We now consider the more general question: if a Taylor series for a function $f$ converges on some interval, how can we determine if it actually converges to $f?$ To answer this question, recall that a series converges to a particular value if and only if its sequence of partial sums converges to that value. Given a Taylor series for $f$ at $a,$ the $n$th partial sum is given by the $n$th Taylor polynomial $p_n.$ Therefore, to determine if the Taylor series converges to $f,$ we need to determine whether

$$\lim_{n\to\infty}p_n(x)=f(x).$$

Since the remainder $R_n(x)=f(x)-p_n(x),$ the Taylor series converges to $f$ if and only if

$$\lim_{n\to\infty}R_n(x)=0.$$

We now state this theorem formally.

{{< callout type="info" >}}
**Convergence of Taylor Series**

Suppose that $f$ has derivatives of all orders on an interval $I$ containing $a.$ Then the Taylor series

$$\sum_{n=0}^{\infty}\tfrac{f^{(n)}(a)}{n!}(x-a)^n$$

converges to $f(x)$ for all $x$ in $I$ if and only if

$$\lim_{n\to\infty}R_n(x)=0$$

for all $x$ in $I.$
{{< /callout >}}

With this theorem, we can prove that a Taylor series for $f$ at $a$ converges to $f$ if we can prove that the remainder $R_n(x)\to0.$ To prove that $R_n(x)\to0,$ we typically use the bound

$$|R_n(x)|\le\tfrac{M}{(n+1)!}|x-a|^{n+1}$$

from Taylor’s theorem with remainder.

In the next example, we find the Maclaurin series for $e^x$ and $\sin x$ and show that these series converge to the corresponding functions for all real numbers by proving that the remainders $R_n(x)\to0$ for all real numbers $x.$

### Example: Finding Maclaurin Series

For each of the following functions, find the Maclaurin series and its interval of convergence. Use Taylor’s theorem with remainder to prove that the Maclaurin series for $f$ converges to $f$ on that interval.

a. $e^x$

b. $\sin x$

**Solution**

a. Using the $n$th Maclaurin polynomial for $e^x$ found in part a. of the example on finding Maclaurin polynomials, we find that the Maclaurin series for $e^x$ is given by

$$\sum_{n=0}^{\infty}\tfrac{x^n}{n!}.$$

To determine the interval of convergence, we use the ratio test. Since

$$\tfrac{|a_{n+1}|}{|a_n|}=\tfrac{|x|^{n+1}}{(n+1)!}\cdot\tfrac{n!}{|x|^n}=\tfrac{|x|}{n+1},$$

we have

$$\lim_{n\to\infty}\tfrac{|a_{n+1}|}{|a_n|}=\lim_{n\to\infty}\tfrac{|x|}{n+1}=0$$

for all $x.$ Therefore, the series converges absolutely for all $x,$ and thus, the interval of convergence is $(-\infty,\infty).$ To show that the series converges to $e^x$ for all $x,$ we use the fact that $f^{(n)}(x)=e^x$ for all $n\ge0$ and $e^x$ is an increasing function on $(-\infty,\infty).$ Therefore, for any real number $b,$ the maximum value of $e^x$ for all $|x|\le b$ is $e^b.$ Thus,

$$|R_n(x)|\le\tfrac{e^b}{(n+1)!}|x|^{n+1}.$$

Since we just showed that

$$\sum_{n=0}^{\infty}\tfrac{|x|^n}{n!}$$

converges for all $x,$ by the divergence test, we know that

$$\lim_{n\to\infty}\tfrac{|x|^{n+1}}{(n+1)!}=0$$

for any real number $x.$ By combining this fact with the squeeze theorem, the result is $\lim_{n\to\infty}R_n(x)=0.$

b. Using the $n$th Maclaurin polynomial for $\sin x$ found in part b. of the example on finding Maclaurin polynomials, we find that the Maclaurin series for $\sin x$ is given by

$$\sum_{n=0}^{\infty}(-1)^n\tfrac{x^{2n+1}}{(2n+1)!}.$$

In order to apply the ratio test, consider

$$\tfrac{|a_{n+1}|}{|a_n|}=\tfrac{|x|^{2n+3}}{(2n+3)!}\cdot\tfrac{(2n+1)!}{|x|^{2n+1}}=\tfrac{|x|^2}{(2n+3)(2n+2)}.$$

Since

$$\lim_{n\to\infty}\tfrac{|x|^2}{(2n+3)(2n+2)}=0$$

for all $x,$ we obtain the interval of convergence as $(-\infty,\infty).$ To show that the Maclaurin series converges to $\sin x,$ look at $R_n(x).$ For each $x$ there exists a real number $c$ between $0$ and $x$ such that

$$R_n(x)=\tfrac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}.$$

Since $|f^{(n+1)}(c)|\le1$ for all integers $n$ and all real numbers $c,$ we have

$$|R_n(x)|\le\tfrac{|x|^{n+1}}{(n+1)!}$$

for all real numbers $x.$ Using the same idea as in part a., the result is $\lim_{n\to\infty}R_n(x)=0$ for all $x,$ and therefore, the Maclaurin series for $\sin x$ converges to $\sin x$ for all real $x.$

{{< fillin
  question="Find the Maclaurin series for $f(x)=\cos x.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}\frac{(-1)^{n}x^{2n}}{(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}\tfrac{(-1)^nx^{2n}}{(2n)!}$"
  hint="Use the Maclaurin polynomials for $\cos x.$"
>}}

{{< selfcheck
  question="Use the ratio test to show that the interval of convergence of the Maclaurin series for $f(x)=\cos x$ is $(-\infty,\infty).$ Show that the Maclaurin series converges to $\cos x$ for all real numbers $x.$"
  hint="Follow the two steps of part b. of the example above: a ratio of terms first, then a bound on the remainder."
>}}
By the ratio test, the interval of convergence is $(-\infty,\infty).$ Since $|R_n(x)|\le\tfrac{|x|^{n+1}}{(n+1)!},$ the series converges to $\cos x$ for all real $x.$
===CHECKS===
by the ratio test, the interval of convergence is all real numbers
the series converges to cos x for all real x
{{< /selfcheck >}}

### Student Project: Proving that $e$ is Irrational

In this project, we use the Maclaurin polynomials for $e^x$ to prove that $e$ is irrational. The proof relies on supposing that $e$ is rational and arriving at a contradiction. Therefore, in the following steps, we suppose $e=r/s$ for some integers $r$ and $s$ where $s\ne0.$

1. Write the Maclaurin polynomials $p_0(x),p_1(x),p_2(x),p_3(x),p_4(x)$ for $e^x.$ Evaluate $p_0(1),p_1(1),p_2(1),p_3(1),p_4(1)$ to estimate $e.$
2. Let $R_n(x)$ denote the remainder when using $p_n(x)$ to estimate $e^x.$ Therefore, $R_n(x)=e^x-p_n(x),$ and $R_n(1)=e-p_n(1).$ Assuming that $e=\tfrac{r}{s}$ for integers $r$ and $s,$ evaluate $R_0(1),R_1(1),R_2(1),R_3(1),R_4(1).$
3. Using the results from part 2, show that for each remainder $R_0(1),R_1(1),R_2(1),R_3(1),R_4(1),$ we can find an integer $k$ such that $kR_n(1)$ is an integer for $n=0,1,2,3,4.$
4. Write down the formula for the $n$th Maclaurin polynomial $p_n(x)$ for $e^x$ and the corresponding remainder $R_n(x).$ Show that $sn!R_n(1)$ is an integer.
5. Use Taylor’s theorem to write down an explicit formula for $R_n(1).$ Conclude that $R_n(1)\ne0,$ and therefore, $sn!R_n(1)\ne0.$
6. Use Taylor’s theorem to find an estimate on $R_n(1).$ Use this estimate combined with the result from part 5 to show that $|sn!R_n(1)|<\tfrac{se}{n+1}.$ Conclude that if $n$ is large enough, then $|sn!R_n(1)|<1.$ Therefore, $sn!R_n(1)$ is an integer with magnitude less than $1.$ Thus, $sn!R_n(1)=0.$ But from part 5, we know that $sn!R_n(1)\ne0.$ We have arrived at a contradiction, and consequently, the original supposition that $e$ is rational must be false.

## Key concepts

- Taylor polynomials are used to approximate functions near a value $x=a.$ Maclaurin polynomials are Taylor polynomials at $x=0.$
- The $n$th degree Taylor polynomials for a function $f$ are the partial sums of the Taylor series for $f.$
- If a function $f$ has a power series representation at $x=a,$ then it is given by its Taylor series at $x=a.$
- A Taylor series for $f$ converges to $f$ if and only if $\lim_{n\to\infty}R_n(x)=0$ where $R_n(x)=f(x)-p_n(x).$
- The Taylor series for $e^x,$ $\sin x,$ and $\cos x$ converge to the respective functions for all real $x.$

## Key equations

| | |
| :--- | :--- |
| **Taylor series for the function $f$ at the point $x=a$** | $\begin{aligned}&\sum_{n=0}^{\infty}\tfrac{f^{(n)}(a)}{n!}(x-a)^n\\[4pt]&\quad=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2\\[4pt]&\qquad+\cdots+\tfrac{f^{(n)}(a)}{n!}(x-a)^n+\cdots\end{aligned}$ |

## Key terms

- **Maclaurin polynomial** — a Taylor polynomial centered at $0;$ the $n$th Taylor polynomial for $f$ at $0$ is the $n$th Maclaurin polynomial for $f$
- **Maclaurin series** — a Taylor series for a function $f$ at $x=0$ is known as a Maclaurin series for $f$
- **Taylor polynomials** — the $n$th Taylor polynomial for $f$ at $x=a$ is $p_n(x)=f(a)+f'(a)(x-a)+\tfrac{f''(a)}{2!}(x-a)^2+\cdots+\tfrac{f^{(n)}(a)}{n!}(x-a)^n$
- **Taylor series** — for a function $f$ with derivatives of all orders at $x=a,$ the power series $\sum_{n=0}^{\infty}\tfrac{f^{(n)}(a)}{n!}(x-a)^n$
- **Taylor’s theorem with remainder** — for a function $f$ and the $n$th Taylor polynomial for $f$ at $x=a,$ the remainder $R_n(x)=f(x)-p_n(x)$ satisfies $R_n(x)=\tfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ for some $c$ between $x$ and $a;$ if there exists an interval $I$ containing $a$ and a real number $M$ such that $|f^{(n+1)}(x)|\le M$ for all $x$ in $I,$ then $|R_n(x)|\le\tfrac{M}{(n+1)!}|x-a|^{n+1}$

*Source note:* the source’s entry for Taylor series asks that the series converge to $f$ on an open interval. The definition in this section asks only for the derivatives, and whether the series converges to $f$ is a separate question.

## Practice

### Describe the procedure for finding a Taylor polynomial of a given order for a function

{{< fillin
  question="Find the Taylor polynomial of degree two approximating $f(x)=1+x+x^2$ centered at $a=-1,$ in the form $p_2(x)=c_0+c_1(x+1)+c_2(x+1)^2.$ Enter $c_0,c_1,c_2$ in order, separated by commas."
  answer="1,-1,1"
  answerForm="decimal"
  answerDisplay="$1,-1,1,$ so $p_2(x)=1-(x+1)+(x+1)^2$"
  hint="Evaluate $f,$ $f',$ and $f''$ at the center, and divide each by the factorial that goes with it."
>}}

{{< fillin
  question="Find the Taylor polynomial of degree two approximating $f(x)=\sin(2x)$ centered at $a=\tfrac{\pi}{2}.$ Enter $p_2(x).$"
  answer="-2\left(x-\frac{\pi}{2}\right)"
  answerDisplay="$p_2(x)=-2\left(x-\tfrac{\pi}{2}\right)$"
  hint="The chain rule gives a factor of $2$ each time you differentiate. Evaluate $f$ and both derivatives at the center."
>}}

{{< fillin
  question="Find the Taylor polynomial of degree two approximating $f(x)=e^x$ centered at $a=1.$ Enter $p_2(x).$"
  answer="e+e(x-1)+\frac{e}{2}(x-1)^{2}"
  answerDisplay="$p_2(x)=e+e(x-1)+\tfrac{e}{2}(x-1)^2$"
  hint="Every derivative of $f$ is the same function. Evaluate it at the center, not at $0.$"
>}}

{{< fillin
  question="Find the value at $x=28$ of the Taylor polynomial $p_1$ for $f(x)=x^{1/3}$ at $a=27,$ which approximates $(28)^{1/3}.$ Enter the exact value."
  answer="\frac{82}{27}"
  answerForm="decimal-or-fraction"
  answerDisplay="$p_1(28)=3+\tfrac{1}{27}=\tfrac{82}{27}$"
  hint="Find $f(27)$ and $f'(27),$ and write the linear polynomial they give."
>}}

{{< fillin
  question="Find the value at $x=2$ of the Taylor polynomial $p_9$ for $f(x)=e^x$ at $a=0,$ which approximates $e^2.$ Round to four decimal places."
  answer="7.3887"
  answerForm="decimal"
  answerDisplay="$p_9(2)\approx7.3887$"
  hint="Add the terms of the polynomial from the one of degree $0$ to the one of degree $9.$"
>}}

{{< fillin
  question="Find the Taylor series of $1+x+x^2+x^3$ at $a=-1,$ in the form $c_0+c_1(x+1)+c_2(x+1)^2+c_3(x+1)^3.$ Enter $c_0,c_1,c_2,c_3$ in order, separated by commas."
  answer="0,2,-2,1"
  answerForm="decimal"
  answerDisplay="$0,2,-2,1,$ so the series is $(x+1)^3-2(x+1)^2+2(x+1)$"
  hint="Find the value and the first three derivatives at the center. The derivatives after the third are all zero."
>}}

{{< fillin
  question="Find the Taylor series of $\cos x$ at $a=2\pi.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n}\frac{(x-2\pi)^{2n}}{(2n)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^n\tfrac{(x-2\pi)^{2n}}{(2n)!}$"
  hint="Compare the values of $\cos x$ and its derivatives at $2\pi$ with their values at $0.$"
>}}

{{< fillin
  question="Find the Taylor series of $\cos x$ at $x=\tfrac{\pi}{2}.$ Enter the series in sigma notation."
  answer="\sum_{n=0}^{\infty}(-1)^{n+1}\frac{\left(x-\frac{\pi}{2}\right)^{2n+1}}{(2n+1)!}"
  answerForm="summation"
  answerDisplay="$\sum_{n=0}^{\infty}(-1)^{n+1}\tfrac{\left(x-\frac{\pi}{2}\right)^{2n+1}}{(2n+1)!}$"
  hint="List the values of the function and its first four derivatives at the center, and see which powers drop out."
>}}

{{< fillin
  question="Find the Taylor series of $e^x$ at $a=1.$ Enter the series in sigma notation."
  answer="e\sum_{n=0}^{\infty}\frac{(x-1)^{n}}{n!}"
  answerForm="summation"
  answerDisplay="$e\sum_{n=0}^{\infty}\tfrac{(x-1)^n}{n!}$"
  hint="Find $f^{(n)}(1)$ for every $n,$ and put it in the formula for the coefficients."
>}}

{{< fillin
  question="Find the Taylor series of $\tfrac{1}{(x-1)^3}$ at $a=0.$ Enter the series in sigma notation."
  answer="-\sum_{n=0}^{\infty}\frac{(n+2)(n+1)x^{n}}{2}"
  answerForm="summation"
  answerDisplay="$-\sum_{n=0}^{\infty}\tfrac{(n+2)(n+1)x^n}{2}$"
  hint="Differentiate $\tfrac{1}{1-x}$ twice, and compare the result with the function."
>}}

{{< fillin
  question="Compute the Taylor series of $f(x)=2-x$ around $x=1,$ in the form $c_0+c_1(x-1).$ Enter $c_0,c_1$ in order, separated by commas."
  answer="1,-1"
  answerForm="decimal"
  answerDisplay="$1,-1,$ so $2-x=1-(x-1)$"
  hint="Write $x$ as $(x-1)+1,$ or find $f(1)$ and $f'(1).$"
>}}

{{< fillin
  question="Compute the Taylor series of $f(x)=(x-2)^2$ around $x=1,$ in the form $c_0+c_1(x-1)+c_2(x-1)^2.$ Enter $c_0,c_1,c_2$ in order, separated by commas."
  answer="1,-2,1"
  answerForm="decimal"
  answerDisplay="$1,-2,1,$ so $(x-2)^2=(x-1)^2-2(x-1)+1$"
  hint="Write $x-2$ in terms of $x-1$ and expand, or find $f,$ $f',$ and $f''$ at the center."
>}}

{{< multiplechoice
  question="Which of these is the Taylor series of $f(x)=\tfrac{x}{4x-2x^2-1}$ around $x=1?$"
  answer="$\sum_{n=0}^{\infty}2^n(x-1)^{2n+1}+\sum_{n=0}^{\infty}2^n(x-1)^{2n}$"
  hint="Complete the square in the denominator to reach the form $1-r,$ and write the numerator in terms of $x-1$ as well."
>}}
$\sum_{n=0}^{\infty}(-1)^n2^n(x-1)^{2n+1}+\sum_{n=0}^{\infty}(-1)^n2^n(x-1)^{2n}$
$\sum_{n=0}^{\infty}2^n(x-1)^{2n+1}+\sum_{n=0}^{\infty}2^n(x-1)^{2n}$
$\sum_{n=0}^{\infty}(-1)^n2^n(x-1)^{2n+1}-\sum_{n=0}^{\infty}(-1)^n2^n(x-1)^{2n}$
$\sum_{n=0}^{\infty}2^n(x-1)^{2n+1}-\sum_{n=0}^{\infty}2^n(x-1)^{2n}$
{{< /multiplechoice >}}

{{< fillin
  question="Compute the Taylor series of $f(x)=e^{2x}$ around $x=1.$ Enter the series in sigma notation."
  answer="e^{2}\sum_{n=0}^{\infty}\frac{2^{n}(x-1)^{n}}{n!}"
  answerForm="summation"
  answerDisplay="$e^2\sum_{n=0}^{\infty}\tfrac{2^n(x-1)^n}{n!}$"
  hint="Write $2x$ as $2(x-1)+2,$ and use the series for the exponential function."
>}}

{{< fillin
  question="The series $\sum_{n=0}^{\infty}\tfrac{2^n}{n!}$ is the value of the Maclaurin series of $f(x)=e^x$ at $x=2.$ Approximate the value of $f(2)$ using $S_{10}=\sum_{n=0}^{10}\tfrac{2^n}{n!}.$ Round to seven decimal places."
  answer="7.3889947"
  answerForm="decimal"
  answerDisplay="$S_{10}\approx7.3889947$"
  hint="Add the eleven terms from $n=0$ to $n=10,$ and round only at the end."
>}}

*Source note:* the source asks for the value of $x$ without naming the function $f,$ and its answer gives the sum of the series in place of $x.$ The function and the value of $x$ are stated here.

{{< fillin
  question="Recall that Newton’s method $x_{n+1}=x_n-\tfrac{f(x_n)}{f'(x_n)}$ approximates solutions of $f(x)=0$ near the input $x_0.$ Let $p_N(x)$ be the $N$th degree Maclaurin polynomial of $e^x.$ Use Newton’s method to approximate the positive solution of $p_N(x)-2=0$ for $N=4,5,6.$ Enter the solutions for $N=4,5,6$ in order, separated by commas, each rounded to six decimal places."
  answer="0.693903,0.693233,0.693156"
  answerForm="decimal"
  answerDisplay="$0.693903,$ $0.693233,$ $0.693156$"
  hint="The derivative of $p_N$ is the Maclaurin polynomial of degree $N-1.$ Start from $x_0=1,$ and repeat until the digits stop changing."
>}}

In the following exercises, use the fact that if $q(x)=\sum_{n=0}^{\infty}a_n(x-c)^n$ converges in an interval containing $c,$ then $\lim_{x\to c}q(x)=a_0$ to evaluate each limit using Taylor series.

*Source note:* the source starts this sum at $n=1,$ which leaves out the term $a_0$ that the limit is equal to.

{{< fillin
  question="$\lim_{x\to0}\tfrac{\ln(1-x^2)}{x^2}$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Put $1-x^2$ in the Taylor series for $\ln x$ at $1,$ and divide each term by $x^2.$"
>}}

{{< fillin
  question="$\lim_{x\to0^+}\tfrac{\cos(\sqrt{x})-1}{2x}$"
  answer="-\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1}{4}$"
  hint="Put $\sqrt{x}$ in the Maclaurin series for the cosine, and simplify the quotient term by term."
>}}

### Explain the meaning and significance of Taylor’s theorem with remainder

{{< fillin
  question="Let $p_1$ be the first Taylor polynomial for $f(x)=x^3$ at $a=1.$ Find the number $c$ between $1$ and $4$ that Taylor’s theorem with remainder guarantees for the remainder $R_1(4).$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$c=2$"
  hint="Find $R_1(4)$ as the difference between the function and the polynomial, and set it equal to the expression the theorem gives."
>}}

{{< multiplechoice
  question="A function $f$ has derivatives of all orders on $(-\infty,\infty),$ and $|f^{(n)}(x)|\le40$ for every $n\ge0$ and every $x.$ What does Taylor’s theorem with remainder show about the Maclaurin series for $f?$"
  answer="It converges to $f(x)$ for every $x.$"
  hint="Write the bound on $|R_n(x)|$ with the number given here as $M,$ hold $x$ fixed, and let $n$ increase."
>}}
It converges for every $x,$ but its sum is not $f(x)$ for some values of $x.$
It converges to $f(x)$ for $|x|<40$ and diverges for $|x|>40.$
It converges to $f(x)$ for every $x.$
It converges to $f(x)$ at $x=0$ and diverges for every other $x.$
{{< /multiplechoice >}}

### Estimate the remainder for a Taylor series approximation of a given function

{{< fillin
  question="The Taylor polynomial for $f(x)=\ln x$ at $a=1$ with $n=1{,}000$ is used to approximate $\ln(2).$ What bound on $|R_n|$ does the remainder estimate $|R_n|\le\tfrac{M}{(n+1)!}(x-a)^{n+1}$ give, where $M$ is the maximum value of $|f^{(n+1)}(z)|$ on the interval between $a$ and $2?$ Enter the exact value."
  answer="\frac{1}{1001}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{1{,}001}$"
  hint="Find a formula for the size of the derivative of order $n+1,$ see where on the interval it is greatest, and cancel the factorials."
>}}

{{< fillin
  question="Let $f(x)=\cos x$ on $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right],$ with $a=0.$ Find the smallest whole number $n$ such that $\tfrac{M}{(n+1)!}\left(\tfrac{\pi}{2}\right)^{n+1}\le\tfrac{1}{1000},$ where $M$ is the maximum value of $|f^{(n+1)}(z)|$ on the interval."
  answer="7"
  answerForm="whole-number"
  answerDisplay="$n=7$"
  hint="Every derivative of $f$ is a sine or a cosine, up to sign. Once you have $M,$ try whole numbers in turn."
>}}

{{< fillin
  question="Let $f(x)=\cos x$ on $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right],$ with $a=0,$ and let $n$ be the smallest whole number for which the remainder estimate gives $|R_n|\le\tfrac{1}{1000}$ on the whole interval. What bound on $|R_n|$ does the estimate give for that $n?$ Round to five decimal places."
  answer="0.00092"
  answerForm="decimal"
  answerDisplay="$0.00092$"
  hint="Put the $n$ you found in the remainder estimate, with $x$ at an end of the interval."
>}}

{{< fillin
  question="Let $f(x)=e^{-x}$ on $[-3,3],$ with $a=0.$ Find the smallest whole number $n$ such that $\tfrac{M}{(n+1)!}\cdot3^{n+1}\le\tfrac{1}{1000},$ where $M$ is the maximum value of $|f^{(n+1)}(z)|$ on the interval."
  answer="14"
  answerForm="whole-number"
  answerDisplay="$n=14$"
  hint="Decide at which end of the interval $e^{-z}$ is greatest. Once you have $M,$ try whole numbers in turn."
>}}

{{< fillin
  question="Let $f(x)=e^{-x}$ on $[-3,3],$ with $a=0,$ and let $n$ be the smallest whole number for which the remainder estimate gives $|R_n|\le\tfrac{1}{1000}$ on the whole interval. What bound on $|R_n|$ does the estimate give for that $n?$ Round to six decimal places."
  answer="0.000220"
  answerForm="decimal"
  answerDisplay="$0.000220$"
  hint="Put the $n$ you found in the remainder estimate, with the same $M$ and with $x$ at an end of the interval."
>}}

{{< fillin
  question="The series $\sum_{n=0}^{\infty}\tfrac{(-1)^n(2\pi)^{2n+1}}{(2n+1)!}$ is the value of the Maclaurin series of $f(x)=\sin x$ at $x=2\pi.$ Approximate the value of $f(2\pi)$ using $S_{10}=\sum_{n=0}^{10}\tfrac{(-1)^n(2\pi)^{2n+1}}{(2n+1)!}.$ Enter $S_{10}$ in scientific notation, with three significant figures."
  answer="8.27\times10^{-5}"
  answerForm="sig-figs:3 last-digit:0 scientific-notation"
  answerDisplay="$S_{10}\approx8.27\times10^{-5}$"
  hint="Add the eleven terms from $n=0$ to $n=10,$ keeping every digit your calculator holds until the end: large terms nearly cancel."
>}}

*Source note:* the source asks for the value of $x$ without naming the function $f,$ and its answer names the function’s value in place of $x.$ The function and the value of $x$ are stated here.

{{< fillin
  question="The polynomial $C_4(x)=1-\tfrac{x^2}{2}+\tfrac{x^4}{24}$ approximates $\cos x$ on $[-\pi,\pi].$ What bound on $|R_4|$ over this interval does the Taylor remainder estimate give, with $M=1?$ Enter the exact value."
  answer="\frac{\pi^{5}}{120}"
  answerForm="single-term"
  answerDisplay="$|R_4|\le\tfrac{\pi^5}{120}$"
  hint="The estimate is greatest where $|x|$ is greatest. Work out the factorial."
>}}

In the following exercises, the maximum of the right-hand side of the remainder estimate $|R_1|\le\tfrac{\max|f''(z)|}{2}R^2$ on $[a-R,a+R]$ occurs at $a$ or $a\pm R.$ Estimate the maximum value of $R$ such that $\tfrac{\max|f''(z)|}{2}R^2\le0.1$ on $[a-R,a+R].$

{{< fillin
  question="$\sin x$ approximated by $x,$ $a=0.$ Round down to three decimal places, so that the estimate still holds."
  answer="0.596"
  answerForm="decimal"
  answerDisplay="$R\approx0.596$"
  hint="Decide whether $|f''(z)|$ is greatest at the center or at the ends, write the inequality in $R,$ and solve it on a calculator."
>}}

{{< fillin
  question="$\cos x$ approximated by $1,$ $a=0.$ Round down to three decimal places, so that the estimate still holds."
  answer="0.447"
  answerForm="decimal"
  answerDisplay="$R\approx0.447$"
  hint="Decide whether $|f''(z)|$ is greatest at the center or at the ends, write the inequality in $R,$ and solve it on a calculator."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 6.3: Taylor and Maclaurin Series](https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec on a window equal or close to the source window, and cross-references to numbered equations, figures, examples, and theorems are reworded to point to them in place or by name. The third Maclaurin polynomial of $e^x$ and the fifth of $\sin x$ are drawn from their formulas, which the source’s curves do not follow. In the example on finding Maclaurin polynomials, the missing $(0)$ in the pattern for the cosine’s derivatives is supplied and the letter in “for $m\ge0$” is matched to the formula; the misspelling “utilty” in the same example is corrected. The number of derivatives required in the paragraph before Taylor’s theorem is corrected. In the proof, the reason that $g$ is differentiable is corrected, and so are two signs in the first line for $g(a).$ In the example on linear and quadratic approximations, a misprinted digit in the last line is corrected, and the first bound is taken from the maximum of the absolute value of the second derivative, on the closed interval. In the example on approximating $\sin x,$ the reference for the remainder formula is to Taylor’s theorem with remainder, where the source points to the theorem on uniqueness, and the limit on $|x|$ is rounded down, with a note. The key term for Taylor series is matched to the section’s definition, with a note. The sentences that introduce two of the graphs name the four polynomials drawn, where the source counts three; two en dashes are set as an em dash; and five long formulas are broken over lines. Each checkpoint is an interactive component. The checkpoints that ask for several polynomials ask for the one of highest degree, and the checkpoint on $\sqrt{x}$ asks for the estimate and the error bound from the second polynomial only; the others are shown with the answers. The checkpoint on $\cos\left(\tfrac{\pi}{12}\right)$ asks for more decimal places than the source prints, enough to tell the polynomial’s value from the cosine’s. The answer to the checkpoint on $\tfrac{1}{2x}$ is corrected, and its hint, which has the same error and gives the coefficients, is replaced. The checkpoint on the Maclaurin series for $\cos x$ asks for the series and then for the two arguments as a self-check. The student project is not graded. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped. Where the function is itself a polynomial, the exercises ask for the coefficients. The exercises that check a given $n$ in the remainder estimate ask for the value of the polynomial, or for $\ln(2)$ the bound, and not for the check itself. The exercises on the smallest $n$ write out the inequality that defines it, and ask also for the bound at that $n,$ which the source states in its answers. The exercises that name a series as a value of a Maclaurin series state the function and the value of $x,$ which the source leaves to be found. The exercise on $\cos^2x-(C_4(x))^2$ asks only for the remainder estimate, not the plot or the comparison, and names $M.$ The exercise on Newton’s method asks for the positive solutions, to more places than the source prints; its two explanations are not asked. The exercises on the largest $R$ add the instruction to round down and do not ask for the plot. The starting index of the sum in the instruction for the limit exercises is corrected. The formula for the $n$th Maclaurin polynomial of $\tfrac{1}{1+x},$ and the Taylor series of one exercise, are asked as choices among sums, and rounding instructions are added. The objective on the meaning of Taylor’s theorem, which has no exercise of its own, takes two items written for this page.</small>
