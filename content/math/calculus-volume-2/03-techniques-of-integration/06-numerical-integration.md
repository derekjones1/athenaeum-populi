---
title: Numerical Integration
description: >-
  The midpoint rule, the trapezoidal rule, and Simpson’s rule for estimating a
  definite integral, absolute and relative error, and the error bounds for the
  three rules — adapted from OpenStax Calculus Volume 2, Section 3.6.
source_section: "3.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Approximate the value of a definite integral by using the midpoint and trapezoidal rules.
- Determine the absolute and relative error in using a numerical integration technique.
- Estimate the absolute and relative error using an error-bound formula.
- Recognize when the midpoint and trapezoidal rules over- or underestimate the true value of an integral.
- Use Simpson’s rule to approximate the value of a definite integral to a given accuracy.
{{< /callout >}}

The antiderivatives of many functions either cannot be expressed or cannot be expressed easily in closed form (that is, in terms of known functions). Consequently, rather than evaluate definite integrals of these functions directly, we resort to various techniques of **numerical integration** to approximate their values. In this section we explore several of these techniques. In addition, we examine the process of estimating the error in using these techniques.

## The Midpoint Rule

Earlier in this text we defined the definite integral of a function over an interval as the limit of Riemann sums. In general, any Riemann sum of a function $f(x)$ over an interval $[a,b]$ may be viewed as an estimate of $\int_a^bf(x)\,dx.$ Recall that a Riemann sum of a function $f(x)$ over an interval $[a,b]$ is obtained by selecting a partition

$$P=\{x_0,x_1,x_2,\ldots,x_n\},\ \text{where }a=x_0<x_1<x_2<\cdots<x_n=b$$

and a set

$$S=\{x_1^*,x_2^*,\ldots,x_n^*\},\ \text{where }x_{i-1}\le x_i^*\le x_i\text{ for all }i.$$

The Riemann sum corresponding to the partition $P$ and the set $S$ is given by $\displaystyle\sum_{i=1}^{n}f(x_i^*)\Delta x_i,$ where $\Delta x_i=x_i-x_{i-1},$ the length of the $i$th subinterval.

The **midpoint rule** for estimating a definite integral uses a Riemann sum with subintervals of equal width and the midpoints, $m_i,$ of each subinterval in place of $x_i^*.$ Formally, we state a theorem regarding the convergence of the midpoint rule as follows.

{{< callout type="info" >}}
**The Midpoint Rule**

Assume that $f(x)$ is continuous on $[a,b].$ Let $n$ be a positive integer and $\Delta x=\tfrac{b-a}{n}.$ If $[a,b]$ is divided into $n$ subintervals, each of length $\Delta x,$ and $m_i$ is the midpoint of the $i$th subinterval, set

$$M_n=\sum_{i=1}^{n}f(m_i)\Delta x.$$

Then $\displaystyle\lim_{n\to\infty}M_n=\int_a^bf(x)\,dx.$
{{< /callout >}}

As we can see in the graph below, if $f(x)\ge0$ over $[a,b],$ then $\displaystyle\sum_{i=1}^{n}f(m_i)\Delta x$ corresponds to the sum of the areas of rectangles approximating the area between the graph of $f(x)$ and the $x$-axis over $[a,b].$ The graph shows the rectangles corresponding to $M_4$ for a nonnegative function over a closed interval $[a,b].$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x), which starts above the x-axis, rises to a low peak, falls to a valley, and then rises steeply. The interval from a = x₀ to b = x₄ is divided into four subintervals of equal width by x₁, x₂, and x₃, with midpoints m₁, m₂, m₃, and m₄. A shaded rectangle stands on each subinterval, and a dashed vertical segment at each midpoint meets the top of the rectangle where the curve crosses it.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[2.130496,1.102156,-0.3733826,-0.1502978,0.0749508,-0.01178649,0.0008381357,-2.291256e-05],"from":0,"to":10,"arrows":false}],"areas":[{"top":2.5116,"from":1,"to":3},{"top":1.1216,"from":3,"to":5},{"top":1.0118,"from":5,"to":7},{"top":2.5387,"from":7,"to":9}],"polylines":[{"through":[[1,0],[1,2.5116],[3,2.5116],[3,0]]},{"through":[[3,0],[3,1.1216],[5,1.1216],[5,0]]},{"through":[[5,0],[5,1.0118],[7,1.0118],[7,0]]},{"through":[[7,0],[7,2.5387],[9,2.5387],[9,0]]}],"segments":[{"from":[2,0],"to":[2,2.5116],"dashed":true},{"from":[4,0],"to":[4,1.1216],"dashed":true},{"from":[6,0],"to":[6,1.0118],"dashed":true},{"from":[8,0],"to":[8,2.5387],"dashed":true}],"xMarks":[{"at":1,"label":"a = x₀"},{"at":2,"label":"m₁"},{"at":3,"label":"x₁"},{"at":4,"label":"m₂"},{"at":5,"label":"x₂"},{"at":6,"label":"m₃"},{"at":7,"label":"x₃"},{"at":8,"label":"m₄"},{"at":9,"label":"b = x₄"}],"texts":[{"at":[0.15,3.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*The midpoint rule approximates the area between the graph of $f(x)$ and the $x$-axis by summing the areas of rectangles with midpoints that are points on $f(x).$*

### Example: Using the Midpoint Rule with $M_4$

Use the midpoint rule to estimate $\int_0^1x^2\,dx$ using four subintervals. Compare the result with the actual value of this integral.

**Solution**

Each subinterval has length $\Delta x=\tfrac{1-0}{4}=\tfrac{1}{4}.$ Therefore, the subintervals consist of

$$\left[0,\frac{1}{4}\right],\left[\frac{1}{4},\frac{1}{2}\right],\left[\frac{1}{2},\frac{3}{4}\right],\text{ and }\left[\frac{3}{4},1\right].$$

The midpoints of these subintervals are $\left\{\tfrac{1}{8},\tfrac{3}{8},\tfrac{5}{8},\tfrac{7}{8}\right\}.$ Thus,

$$
\begin{aligned}M_4&=\tfrac{1}{4}f\left(\tfrac{1}{8}\right)+\tfrac{1}{4}f\left(\tfrac{3}{8}\right)+\tfrac{1}{4}f\left(\tfrac{5}{8}\right)+\tfrac{1}{4}f\left(\tfrac{7}{8}\right)\\[4pt]&=\tfrac{1}{4}\cdot\tfrac{1}{64}+\tfrac{1}{4}\cdot\tfrac{9}{64}+\tfrac{1}{4}\cdot\tfrac{25}{64}+\tfrac{1}{4}\cdot\tfrac{49}{64}=\tfrac{21}{64}.\end{aligned}
$$

Since

$$\int_0^1x^2\,dx=\frac{1}{3}\ \text{and}\ \left|\frac{1}{3}-\frac{21}{64}\right|=\frac{1}{192}\approx0.0052,$$

we see that the midpoint rule produces an estimate that is somewhat close to the actual value of the definite integral.

### Example: Using the Midpoint Rule with $M_6$

Use $M_6$ to estimate the length of the curve $y=\tfrac{1}{2}x^2$ on $[1,4].$

**Solution**

The length of $y=\tfrac{1}{2}x^2$ on $[1,4]$ is

$$\int_1^4\sqrt{1+\left(\frac{dy}{dx}\right)^2}\,dx.$$

Since $\tfrac{dy}{dx}=x,$ this integral becomes $\int_1^4\sqrt{1+x^2}\,dx.$

If $[1,4]$ is divided into six subintervals, then each subinterval has length $\Delta x=\tfrac{4-1}{6}=\tfrac{1}{2}$ and the midpoints of the subintervals are $\left\{\tfrac{5}{4},\tfrac{7}{4},\tfrac{9}{4},\tfrac{11}{4},\tfrac{13}{4},\tfrac{15}{4}\right\}.$ If we set $f(x)=\sqrt{1+x^2},$

$$
\begin{aligned}M_6&=\tfrac{1}{2}f\left(\tfrac{5}{4}\right)+\tfrac{1}{2}f\left(\tfrac{7}{4}\right)+\tfrac{1}{2}f\left(\tfrac{9}{4}\right)+\tfrac{1}{2}f\left(\tfrac{11}{4}\right)+\tfrac{1}{2}f\left(\tfrac{13}{4}\right)+\tfrac{1}{2}f\left(\tfrac{15}{4}\right)\\[4pt]&\approx\tfrac{1}{2}(1.6008+2.0156+2.4622+2.9262+3.4004+3.8810)=8.1431.\end{aligned}
$$

{{< fillin
  question="Use the midpoint rule with $n=2$ to estimate $\int_1^2\tfrac{1}{x}\,dx.$ Enter the estimate as a fraction."
  answer="\frac{24}{35}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{24}{35}$"
  hint="$\Delta x=\tfrac{1}{2},$ $m_1=\tfrac{5}{4},$ and $m_2=\tfrac{7}{4}.$"
>}}

## The Trapezoidal Rule

We can also approximate the value of a definite integral by using trapezoids rather than rectangles. In the graph below, the area beneath the curve is approximated by trapezoids rather than by rectangles.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x), which starts above the x-axis, rises to a low peak, falls to a valley, and then rises steeply. The interval from a = x₀ to b = x₄ is divided into four subintervals of equal width by x₁, x₂, and x₃. A shaded trapezoid stands on each subinterval; its slanted top joins the points of the curve above the ends of the subinterval.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[2.130496,1.102156,-0.3733826,-0.1502978,0.0749508,-0.01178649,0.0008381357,-2.291256e-05],"from":0,"to":10,"arrows":false}],"areas":[{"top":{"polyline":{"through":[[1,2.773],[3,1.7863],[5,0.8368],[7,1.5954],[9,3.8402]]}},"from":1,"to":9}],"polylines":[{"through":[[1,2.773],[3,1.7863],[5,0.8368],[7,1.5954],[9,3.8402]]}],"segments":[{"from":[1,0],"to":[1,2.773]},{"from":[3,0],"to":[3,1.7863]},{"from":[5,0],"to":[5,0.8368]},{"from":[7,0],"to":[7,1.5954]},{"from":[9,0],"to":[9,3.8402]}],"xMarks":[{"at":1,"label":"a = x₀"},{"at":2},{"at":3,"label":"x₁"},{"at":4},{"at":5,"label":"x₂"},{"at":6},{"at":7,"label":"x₃"},{"at":8},{"at":9,"label":"b = x₄"}],"texts":[{"at":[0.15,3.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*Trapezoids may be used to approximate the area under a curve, hence approximating the definite integral.*

The **trapezoidal rule** for estimating definite integrals uses trapezoids rather than rectangles to approximate the area under a curve. To gain insight into the final form of the rule, consider the trapezoids shown in the graph above. We assume that the length of each subinterval is given by $\Delta x.$ First, recall that the area of a trapezoid with a height of $h$ and bases of length $b_1$ and $b_2$ is given by $\text{Area}=\tfrac{1}{2}h(b_1+b_2).$ We see that the first trapezoid has a height $\Delta x$ and parallel bases of length $f(x_0)$ and $f(x_1).$ Thus, the area of the first trapezoid in the graph above is

$$\frac{1}{2}\Delta x(f(x_0)+f(x_1)).$$

The areas of the remaining three trapezoids are

$$\frac{1}{2}\Delta x(f(x_1)+f(x_2)),\ \frac{1}{2}\Delta x(f(x_2)+f(x_3)),\ \text{and}\ \frac{1}{2}\Delta x(f(x_3)+f(x_4)).$$

Consequently,

$$
\begin{aligned}\int_a^bf(x)\,dx\approx{}&\tfrac{1}{2}\Delta x(f(x_0)+f(x_1))+\tfrac{1}{2}\Delta x(f(x_1)+f(x_2))\\[4pt]&+\tfrac{1}{2}\Delta x(f(x_2)+f(x_3))+\tfrac{1}{2}\Delta x(f(x_3)+f(x_4)).\end{aligned}
$$

After taking out a common factor of $\tfrac{1}{2}\Delta x$ and combining like terms, we have

$$\int_a^bf(x)\,dx\approx\frac{1}{2}\Delta x\left(f(x_0)+2f(x_1)+2f(x_2)+2f(x_3)+f(x_4)\right).$$

Generalizing, we formally state the following rule.

{{< callout type="info" >}}
**The Trapezoidal Rule**

Assume that $f(x)$ is continuous over $[a,b].$ Let $n$ be a positive integer and $\Delta x=\tfrac{b-a}{n}.$ Let $[a,b]$ be divided into $n$ subintervals, each of length $\Delta x,$ with endpoints at $P=\{x_0,x_1,x_2,\ldots,x_n\}.$ Set

$$T_n=\frac{1}{2}\Delta x\left(f(x_0)+2f(x_1)+2f(x_2)+\cdots+2f(x_{n-1})+f(x_n)\right).$$

Then, $\displaystyle\lim_{n\to+\infty}T_n=\int_a^bf(x)\,dx.$
{{< /callout >}}

Before continuing, let’s make a few observations about the trapezoidal rule. First of all, it is useful to note that

$$T_n=\frac{1}{2}(L_n+R_n)\ \text{where}\ L_n=\sum_{i=1}^{n}f(x_{i-1})\Delta x\ \text{and}\ R_n=\sum_{i=1}^{n}f(x_i)\Delta x.$$

That is, $L_n$ and $R_n$ approximate the integral using the left-hand and right-hand endpoints of each subinterval, respectively. In addition, a careful examination of the two graphs below leads us to make the following observations about using the trapezoidal rules and midpoint rules to estimate the definite integral of a nonnegative function. The trapezoidal rule tends to overestimate the value of a definite integral systematically over intervals where the function is concave up and to underestimate the value of a definite integral systematically over intervals where the function is concave down. On the other hand, the midpoint rule tends to average out these errors somewhat by partially overestimating and partially underestimating the value of the definite integral over these same types of intervals. This leads us to hypothesize that, in general, the midpoint rule tends to be more accurate than the trapezoidal rule.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x), which starts above the x-axis, rises to a low peak, falls to a valley, and then rises steeply. Four shaded trapezoids of equal width stand on the interval from a = x₀ to b = x₄, their slanted tops joining points of the curve. Near the peak the top lies below the curve; around the valley and on the rise the tops lie above the curve.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[2.130496,1.102156,-0.3733826,-0.1502978,0.0749508,-0.01178649,0.0008381357,-2.291256e-05],"from":0,"to":10,"arrows":false}],"areas":[{"top":{"polyline":{"through":[[1,2.773],[3,1.7863],[5,0.8368],[7,1.5954],[9,3.8402]]}},"from":1,"to":9}],"polylines":[{"through":[[1,2.773],[3,1.7863],[5,0.8368],[7,1.5954],[9,3.8402]]}],"segments":[{"from":[1,0],"to":[1,2.773]},{"from":[3,0],"to":[3,1.7863]},{"from":[5,0],"to":[5,0.8368]},{"from":[7,0],"to":[7,1.5954]},{"from":[9,0],"to":[9,3.8402]}],"xMarks":[{"at":1,"label":"a = x₀"},{"at":2},{"at":3,"label":"x₁"},{"at":4},{"at":5,"label":"x₂"},{"at":6},{"at":7,"label":"x₃"},{"at":8},{"at":9,"label":"b = x₄"}],"texts":[{"at":[0.15,3.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same curve f(x) over the same interval from a = x₀ to b = x₄, with four shaded rectangles of equal width. The top of each rectangle crosses the curve above the midpoint of its subinterval, marked m₁, m₂, m₃, and m₄.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[2.130496,1.102156,-0.3733826,-0.1502978,0.0749508,-0.01178649,0.0008381357,-2.291256e-05],"from":0,"to":10,"arrows":false}],"areas":[{"top":2.5116,"from":1,"to":3},{"top":1.1216,"from":3,"to":5},{"top":1.0118,"from":5,"to":7},{"top":2.5387,"from":7,"to":9}],"polylines":[{"through":[[1,0],[1,2.5116],[3,2.5116],[3,0]]},{"through":[[3,0],[3,1.1216],[5,1.1216],[5,0]]},{"through":[[5,0],[5,1.0118],[7,1.0118],[7,0]]},{"through":[[7,0],[7,2.5387],[9,2.5387],[9,0]]}],"segments":[{"from":[2,0],"to":[2,2.5116],"dashed":true},{"from":[4,0],"to":[4,1.1216],"dashed":true},{"from":[6,0],"to":[6,1.0118],"dashed":true},{"from":[8,0],"to":[8,2.5387],"dashed":true}],"xMarks":[{"at":1,"label":"a = x₀"},{"at":2,"label":"m₁"},{"at":3,"label":"x₁"},{"at":4,"label":"m₂"},{"at":5,"label":"x₂"},{"at":6,"label":"m₃"},{"at":7,"label":"x₃"},{"at":8,"label":"m₄"},{"at":9,"label":"b = x₄"}],"texts":[{"at":[0.15,3.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*The trapezoidal rule tends to be less accurate than the midpoint rule.*

### Example: Using the Trapezoidal Rule

Use the trapezoidal rule to estimate $\int_0^1x^2\,dx$ using four subintervals.

**Solution**

The endpoints of the subintervals consist of elements of the set $P=\left\{0,\tfrac{1}{4},\tfrac{1}{2},\tfrac{3}{4},1\right\}$ and $\Delta x=\tfrac{1-0}{4}=\tfrac{1}{4}.$ Thus,

$$
\begin{aligned}\int_0^1x^2\,dx&\approx\tfrac{1}{2}\cdot\tfrac{1}{4}\left(f(0)+2f\left(\tfrac{1}{4}\right)+2f\left(\tfrac{1}{2}\right)+2f\left(\tfrac{3}{4}\right)+f(1)\right)\\[4pt]&=\tfrac{1}{8}\left(0+2\cdot\tfrac{1}{16}+2\cdot\tfrac{1}{4}+2\cdot\tfrac{9}{16}+1\right)\\[4pt]&=\tfrac{11}{32}.\end{aligned}
$$

{{< fillin
  question="Use the trapezoidal rule with $n=2$ to estimate $\int_1^2\tfrac{1}{x}\,dx.$ Enter the estimate as a fraction."
  answer="\frac{17}{24}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{17}{24}$"
  hint="Set $\Delta x=\tfrac{1}{2}.$ The endpoints of the subintervals are the elements of the set $P=\left\{1,\tfrac{3}{2},2\right\}.$"
>}}

## Absolute and Relative Error

An important aspect of using these numerical approximation rules consists of calculating the error in using them for estimating the value of a definite integral. We first need to define **absolute error** and **relative error**.

{{< callout type="info" >}}
**Definition.** If $B$ is our estimate of some quantity having an actual value of $A,$ then the absolute error is given by $|A-B|.$ The relative error is the error as a percentage of the actual value and is given by $\left|\tfrac{A-B}{A}\right|=\left|\tfrac{A-B}{A}\right|\cdot100\%.$
{{< /callout >}}

*Source note:* the source calls the relative error a percentage of “the absolute value,” here and in its key terms; the formula divides by the actual value $A.$

### Example: Calculating Error in the Midpoint Rule

Calculate the absolute and relative error in the estimate of $\int_0^1x^2\,dx$ using the midpoint rule, found in the example that uses $M_4.$

**Solution**

The calculated value is $\int_0^1x^2\,dx=\tfrac{1}{3}$ and our estimate from the example is $M_4=\tfrac{21}{64}.$ Thus, the absolute error is given by $\left|\left(\tfrac{1}{3}\right)-\left(\tfrac{21}{64}\right)\right|=\tfrac{1}{192}\approx0.0052.$ The relative error is

$$\frac{1/192}{1/3}=\frac{1}{64}=0.015625\approx1.6\%.$$

*Source note:* the source writes $\approx$ before $0.015625,$ which is exact.

### Example: Calculating Error in the Trapezoidal Rule

Calculate the absolute and relative error in the estimate of $\int_0^1x^2\,dx$ using the trapezoidal rule, found in the example Using the Trapezoidal Rule.

**Solution**

The calculated value is $\int_0^1x^2\,dx=\tfrac{1}{3}$ and our estimate from the example is $T_4=\tfrac{11}{32}.$ Thus, the absolute error is given by $\left|\tfrac{1}{3}-\tfrac{11}{32}\right|=\tfrac{1}{96}\approx0.0104.$ The relative error is given by

$$\frac{1/96}{1/3}=0.03125\approx3.1\%.$$

{{< fillin
  question="In an earlier checkpoint, we estimated $\int_1^2\tfrac{1}{x}\,dx$ using $M_2,$ the midpoint estimate with two subintervals. The actual value of this integral is $\ln2.$ Using that estimate rounded to four decimal places and $\ln2\approx0.6931,$ calculate the absolute error. Round to four decimal places."
  answer="0.0074"
  answerForm="decimal"
  answerDisplay="$0.0074$"
  hint="Use the previous examples as a guide."
>}}

{{< fillin
  question="In an earlier checkpoint, we estimated $\int_1^2\tfrac{1}{x}\,dx$ using $M_2,$ the midpoint estimate with two subintervals. The actual value of this integral is $\ln2.$ Using that estimate rounded to four decimal places and $\ln2\approx0.6931,$ calculate the relative error. Enter the relative error as a percent, including the % sign, rounded to the nearest tenth."
  answer="1.1\%"
  answerForm="percent"
  answerDisplay="$1.1\%$"
  hint="Use the previous examples as a guide."
>}}

*Source note:* the source says that this estimate was found using $T_2;$ the checkpoint that gave it used the midpoint rule.

In the two previous examples, we were able to compare our estimate of an integral with the actual value of the integral; however, we do not typically have this luxury. In general, if we are approximating an integral, we are doing so because we cannot compute the exact value of the integral itself easily. Therefore, it is often helpful to be able to determine an upper bound for the error in an approximation of an integral. The following theorem provides error bounds for the midpoint and trapezoidal rules. The theorem is stated without proof.

{{< callout type="info" >}}
**Error Bounds for the Midpoint and Trapezoidal Rules**

Let $f(x)$ be a continuous function over $[a,b],$ having a second derivative $f''(x)$ over this interval. If $M$ is the maximum value of $|f''(x)|$ over $[a,b],$ then the upper bounds for the error in using $M_n$ and $T_n$ to estimate $\int_a^bf(x)\,dx$ are

$$\text{Error in }M_n\le\frac{M(b-a)^3}{24n^2}$$

and

$$\text{Error in }T_n\le\frac{M(b-a)^3}{12n^2}.$$
{{< /callout >}}

We can use these bounds to determine the value of $n$ necessary to guarantee that the error in an estimate is less than a specified value.

### Example: Determining the Number of Intervals to Use

What value of $n$ should be used to guarantee that an estimate of $\int_0^1e^{x^2}\,dx$ is accurate to within 0.01 if we use the midpoint rule?

**Solution**

We begin by determining the value of $M,$ the maximum value of $|f''(x)|$ over $[0,1]$ for $f(x)=e^{x^2}.$ Since $f'(x)=2xe^{x^2},$ we have

$$f''(x)=2e^{x^2}+4x^2e^{x^2}.$$

Thus,

$$|f''(x)|=2e^{x^2}(1+2x^2)\le2\cdot e\cdot3=6e.$$

From the error bound for $M_n$ above, we have

$$\text{Error in }M_n\le\frac{M(b-a)^3}{24n^2}\le\frac{6e(1-0)^3}{24n^2}=\frac{6e}{24n^2}.$$

Now we solve the following inequality for $n$:

$$\frac{6e}{24n^2}\le0.01.$$

Thus, $n\ge\sqrt{\tfrac{600e}{24}}\approx8.24.$ Since $n$ must be an integer satisfying this inequality, a choice of $n=9$ would guarantee that $\left|\int_0^1e^{x^2}\,dx-M_n\right|<0.01.$

**Analysis**

We might have been tempted to round $8.24$ down and choose $n=8,$ but this would be incorrect because we must have an integer greater than or equal to $8.24.$ We need to keep in mind that the error estimates provide an upper bound only for the error. The actual estimate may, in fact, be a much better approximation than is indicated by the error bound.

{{< fillin
  question="Use the error bound for the midpoint rule, with $M$ the maximum value of $|f''(x)|$ over the interval, to find an upper bound for the error in using $M_4$ to estimate $\int_0^1x^2\,dx.$ Enter the bound as a fraction."
  answer="\frac{1}{192}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{1}{192}$"
  hint="$f''(x)=2,$ so $M=2.$"
>}}

## Simpson’s Rule

With the midpoint rule, we estimated areas of regions under curves by using rectangles. In a sense, we approximated the curve with piecewise constant functions. With the trapezoidal rule, we approximated the curve by using piecewise linear functions. What if we were, instead, to approximate a curve using piecewise quadratic functions? With **Simpson’s rule**, we do just this. We partition the interval into an even number of subintervals, each of equal width. Over the first pair of subintervals we approximate $\int_{x_0}^{x_2}f(x)\,dx$ with $\int_{x_0}^{x_2}p(x)\,dx,$ where $p(x)=Ax^2+Bx+C$ is the quadratic function passing through $(x_0,f(x_0)),$ $(x_1,f(x_1)),$ and $(x_2,f(x_2))$ (see the first graph below). Over the next pair of subintervals we approximate $\int_{x_2}^{x_4}f(x)\,dx$ with the integral of another quadratic function passing through $(x_2,f(x_2)),$ $(x_3,f(x_3)),$ and $(x_4,f(x_4)).$ This process is continued with each successive pair of subintervals.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x), which falls steeply, levels off, rises slightly, and dips at the end. A parabola p(x) meets it at x₀, x₁, and x₂, above it between x₀ and x₁ and below it between x₁ and x₂. The region under the parabola from x₀ to x₂ is shaded, with vertical segments at x₀, x₁, and x₂.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[4.91939,-1.148973,-0.5344991,0.5588715,-0.1922384,0.03500922,-0.003588027,0.0001953025,-4.399393e-06],"from":0,"to":10,"arrows":false}],"texts":[{"at":[0.75,4.55],"text":"f(x)","italic":true},{"at":[3.4,3.4],"text":"p(x)","italic":true}],"quadratics":[{"a":0.044871875,"b":-0.57718125,"c":4.1665094,"from":1,"to":9,"arrows":false}],"areas":[{"top":{"quadratic":{"a":0.044871875,"b":-0.57718125,"c":4.1665094}},"from":1,"to":9}],"segments":[{"from":[1,0],"to":[1,3.6342]},{"from":[5,0],"to":[5,2.4024]},{"from":[9,0],"to":[9,2.6065]}],"xMarks":[{"at":1,"label":"x₀"},{"at":2},{"at":3},{"at":4},{"at":5,"label":"x₁"},{"at":6},{"at":7},{"at":8},{"at":9,"label":"x₂"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve f(x), drawn before x₀ and after x₄. From x₀ to x₂ a parabola p₁(x) falls and then turns up slightly, and from x₂ to x₄ a second parabola p₂(x) rises slightly and levels off. The region under the two parabolas is shaded, with vertical segments at x₀, x₁, x₂, x₃, and x₄.","xMin":0,"xMax":10,"yMin":0,"yMax":6,"unit":34,"tickLabels":false,"gridStep":1,"polynomials":[{"coeffs":[4.91939,-1.148973,-0.5344991,0.5588715,-0.1922384,0.03500922,-0.003588027,0.0001953025,-4.399393e-06],"from":0,"to":1,"arrows":false},{"coeffs":[4.91939,-1.148973,-0.5344991,0.5588715,-0.1922384,0.03500922,-0.003588027,0.0001953025,-4.399393e-06],"from":9,"to":10,"arrows":false}],"texts":[{"at":[0.75,4.55],"text":"f(x)","italic":true},{"at":[2.5,3.4],"text":"p₁(x)","italic":true},{"at":[6.5,3.4],"text":"p₂(x)","italic":true}],"quadratics":[{"a":0.137075,"b":-1.1304,"c":4.627525,"from":1,"to":5,"arrows":false},{"a":-0.0151875,"b":0.26365,"c":1.4638375,"from":5,"to":9,"arrows":false}],"areas":[{"top":{"quadratic":{"a":0.137075,"b":-1.1304,"c":4.627525}},"from":1,"to":5},{"top":{"quadratic":{"a":-0.0151875,"b":0.26365,"c":1.4638375}},"from":5,"to":9}],"segments":[{"from":[1,0],"to":[1,3.6342]},{"from":[3,0],"to":[3,2.47]},{"from":[5,0],"to":[5,2.4024]},{"from":[7,0],"to":[7,2.5652]},{"from":[9,0],"to":[9,2.6065]}],"xMarks":[{"at":1,"label":"x₀"},{"at":2},{"at":3,"label":"x₁"},{"at":4},{"at":5,"label":"x₂"},{"at":6},{"at":7,"label":"x₃"},{"at":8},{"at":9,"label":"x₄"}]}
{{< /apfigure >}}

*With Simpson’s rule, we approximate a definite integral by integrating a piecewise quadratic function.*

To understand the formula that we obtain for Simpson’s rule, we begin by deriving a formula for this approximation over the first two subintervals. As we go through the derivation, we need to keep in mind the following relationships:

$$
\begin{aligned}f(x_0)&=p(x_0)=A{x_0}^2+Bx_0+C\\[4pt]f(x_1)&=p(x_1)=A{x_1}^2+Bx_1+C\\[4pt]f(x_2)&=p(x_2)=A{x_2}^2+Bx_2+C\end{aligned}
$$

$x_2-x_0=2\Delta x,$ where $\Delta x$ is the length of a subinterval.

$$x_2+x_0=2x_1,\ \text{since}\ x_1=\frac{(x_2+x_0)}{2}.$$

Thus,

$$
\begin{aligned}&\int_{x_0}^{x_2}f(x)\,dx\\[4pt]&\approx\int_{x_0}^{x_2}p(x)\,dx\\[4pt]&=\int_{x_0}^{x_2}(Ax^2+Bx+C)\,dx\\[4pt]&=\left(\tfrac{A}{3}x^3+\tfrac{B}{2}x^2+Cx\right)\Big|_{x_0}^{x_2}&&\text{Find the antiderivative.}\\[4pt]&=\tfrac{A}{3}({x_2}^3-{x_0}^3)+\tfrac{B}{2}({x_2}^2-{x_0}^2)+C(x_2-x_0)&&\text{Evaluate the antiderivative.}\\[4pt]&=\tfrac{A}{3}(x_2-x_0)({x_2}^2+x_2x_0+{x_0}^2)\\[4pt]&\quad+\tfrac{B}{2}(x_2-x_0)(x_2+x_0)+C(x_2-x_0)\\[4pt]&=\tfrac{x_2-x_0}{6}\big(2A({x_2}^2+x_2x_0+{x_0}^2)\\[4pt]&\quad+3B(x_2+x_0)+6C\big)&&\text{Factor out }\tfrac{x_2-x_0}{6}.\\[4pt]&=\tfrac{\Delta x}{3}\big((A{x_2}^2+Bx_2+C)+(A{x_0}^2+Bx_0+C)\\[4pt]&\quad+A({x_2}^2+2x_2x_0+{x_0}^2)+2B(x_2+x_0)+4C\big)&&\text{Rearrange the terms.}\\[4pt]&=\tfrac{\Delta x}{3}\big(f(x_2)+f(x_0)&&\text{Factor and substitute.}\\[4pt]&\quad+A(x_2+x_0)^2+2B(x_2+x_0)+4C\big)&&f(x_2)=A{x_2}^2+Bx_2+C\text{ and}\\[4pt]&&&f(x_0)=A{x_0}^2+Bx_0+C.\\[4pt]&=\tfrac{\Delta x}{3}\left(f(x_2)+f(x_0)+A(2x_1)^2+2B(2x_1)+4C\right)&&\text{Substitute }x_2+x_0=2x_1.\\[4pt]&=\tfrac{\Delta x}{3}(f(x_2)+4f(x_1)+f(x_0)).&&\text{Expand and substitute}\\[4pt]&&&f(x_1)=A{x_1}^2+Bx_1+C.\end{aligned}
$$

If we approximate $\int_{x_2}^{x_4}f(x)\,dx$ using the same method, we see that we have

$$\int_{x_2}^{x_4}f(x)\,dx\approx\frac{\Delta x}{3}(f(x_4)+4f(x_3)+f(x_2)).$$

Combining these two approximations, we get

$$\int_{x_0}^{x_4}f(x)\,dx\approx\frac{\Delta x}{3}(f(x_0)+4f(x_1)+2f(x_2)+4f(x_3)+f(x_4)).$$

*Source note:* the source prints the lower limit of this last integral as $x_2$ and joins the two sides with an equals sign; the two approximations together cover the interval from $x_0$ to $x_4,$ and their sum is an approximation.

The pattern continues as we add pairs of subintervals to our approximation. The general rule may be stated as follows.

{{< callout type="info" >}}
**Simpson’s Rule**

Assume that $f(x)$ is continuous over $[a,b].$ Let $n$ be a positive even integer and $\Delta x=\tfrac{b-a}{n}.$ Let $[a,b]$ be divided into $n$ subintervals, each of length $\Delta x,$ with endpoints at $P=\{x_0,x_1,x_2,\ldots,x_n\}.$ Set

$$
\begin{aligned}S_n=\tfrac{\Delta x}{3}\big(&f(x_0)+4f(x_1)+2f(x_2)+4f(x_3)+2f(x_4)\\[4pt]&+\cdots+2f(x_{n-2})+4f(x_{n-1})+f(x_n)\big).\end{aligned}
$$

Then,

$$\lim_{n\to+\infty}S_n=\int_a^bf(x)\,dx.$$
{{< /callout >}}

Just as the trapezoidal rule is the average of the left-hand and right-hand rules for estimating definite integrals, Simpson’s rule may be obtained from the midpoint and trapezoidal rules by using a weighted average. It can be shown that $S_{2n}=\left(\tfrac{2}{3}\right)M_n+\left(\tfrac{1}{3}\right)T_n.$

It is also possible to put a bound on the error when using Simpson’s rule to approximate a definite integral. The bound in the error is given by the following rule:

{{< callout type="info" >}}
**Rule: Error Bound for Simpson’s Rule**

Let $f(x)$ be a continuous function over $[a,b]$ having a fourth derivative, $f^{(4)}(x),$ over this interval. If $M$ is the maximum value of $\left|f^{(4)}(x)\right|$ over $[a,b],$ then the upper bound for the error in using $S_n$ to estimate $\int_a^bf(x)\,dx$ is given by

$$\text{Error in }S_n\le\frac{M(b-a)^5}{180n^4}.$$
{{< /callout >}}

### Example: Applying Simpson’s Rule 1

Use $S_2$ to approximate $\int_0^1x^3\,dx.$ Estimate a bound for the error in $S_2.$

**Solution**

Since $[0,1]$ is divided into two intervals, each subinterval has length $\Delta x=\tfrac{1-0}{2}=\tfrac{1}{2}.$ The endpoints of these subintervals are $\left\{0,\tfrac{1}{2},1\right\}.$ If we set $f(x)=x^3,$ then

$S_2=\tfrac{1}{3}\cdot\tfrac{1}{2}\left(f(0)+4f\left(\tfrac{1}{2}\right)+f(1)\right)=\tfrac{1}{6}\left(0+4\cdot\tfrac{1}{8}+1\right)=\tfrac{1}{4}.$ Since $f^{(4)}(x)=0$ and consequently $M=0,$ we see that

$$\text{Error in }S_2\le\frac{0(1)^5}{180\cdot2^4}=0.$$

This bound indicates that the value obtained through Simpson’s rule is exact. A quick check will verify that, in fact, $\int_0^1x^3\,dx=\tfrac{1}{4}.$

*Source note:* the source labels the estimate in this solution $S_4;$ it uses two subintervals, so it is $S_2.$

### Example: Applying Simpson’s Rule 2

Use $S_6$ to estimate the length of the curve $y=\tfrac{1}{2}x^2$ over $[1,4].$

**Solution**

The length of $y=\tfrac{1}{2}x^2$ over $[1,4]$ is $\int_1^4\sqrt{1+x^2}\,dx.$ If we divide $[1,4]$ into six subintervals, then each subinterval has length $\Delta x=\tfrac{4-1}{6}=\tfrac{1}{2},$ and the endpoints of the subintervals are $\left\{1,\tfrac{3}{2},2,\tfrac{5}{2},3,\tfrac{7}{2},4\right\}.$ Setting $f(x)=\sqrt{1+x^2},$

$$S_6=\frac{1}{3}\cdot\frac{1}{2}\left(f(1)+4f\left(\frac{3}{2}\right)+2f(2)+4f\left(\frac{5}{2}\right)+2f(3)+4f\left(\frac{7}{2}\right)+f(4)\right).$$

After substituting, we have

$$
\begin{aligned}S_6&=\tfrac{1}{6}(1.4142+4\cdot1.80278+2\cdot2.23607+4\cdot2.69258\\[4pt]&\quad+2\cdot3.16228+4\cdot3.64005+4.12311)\\[4pt]&\approx8.14594.\end{aligned}
$$

{{< fillin
  question="Use $S_2$ to estimate $\int_1^2\tfrac{1}{x}\,dx.$ Enter the estimate as a fraction."
  answer="\frac{25}{36}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{25}{36}$"
  hint="$S_2=\tfrac{1}{3}\Delta x\left(f(x_0)+4f(x_1)+f(x_2)\right)$"
>}}

## Key concepts

- We can use numerical integration to estimate the values of definite integrals when a closed form of the integral is difficult to find or when an approximate value only of the definite integral is needed.
- The most commonly used techniques for numerical integration are the midpoint rule, trapezoidal rule, and Simpson’s rule.
- The midpoint rule approximates the definite integral using rectangular regions whereas the trapezoidal rule approximates the definite integral using trapezoidal approximations.
- Simpson’s rule approximates the definite integral by first approximating the original function using piecewise quadratic functions.

## Key equations

| | |
| :--- | :--- |
| **Midpoint rule** | $M_n=\displaystyle\sum_{i=1}^{n}f(m_i)\Delta x$ |
| **Trapezoidal rule** | $T_n=\tfrac{1}{2}\Delta x\left(f(x_0)+2f(x_1)+2f(x_2)+\cdots+2f(x_{n-1})+f(x_n)\right)$ |
| **Simpson’s rule** | $S_n=\tfrac{\Delta x}{3}\big(f(x_0)+4f(x_1)+2f(x_2)+4f(x_3)+2f(x_4)$ ${}+4f(x_5)+\cdots+2f(x_{n-2})+4f(x_{n-1})+f(x_n)\big)$ |
| **Error bound for midpoint rule** | $\text{Error in }M_n\le\tfrac{M(b-a)^3}{24n^2}$ |
| **Error bound for trapezoidal rule** | $\text{Error in }T_n\le\tfrac{M(b-a)^3}{12n^2}$ |
| **Error bound for Simpson’s rule** | $\text{Error in }S_n\le\tfrac{M(b-a)^5}{180n^4}$ |

## Key terms

- **absolute error** — if $B$ is an estimate of some quantity having an actual value of $A,$ then the absolute error is given by $|A-B|$
- **midpoint rule** — a rule that uses a Riemann sum of the form $M_n=\displaystyle\sum_{i=1}^{n}f(m_i)\Delta x,$ where $m_i$ is the midpoint of the $i$th subinterval to approximate $\int_a^bf(x)\,dx$
- **numerical integration** — the variety of numerical methods used to estimate the value of a definite integral, including the midpoint rule, trapezoidal rule, and Simpson’s rule
- **relative error** — error as a percentage of the actual value, given by $\left|\tfrac{A-B}{A}\right|=\left|\tfrac{A-B}{A}\right|\cdot100\%$
- **Simpson’s rule** — a rule that approximates $\int_a^bf(x)\,dx$ using the integrals of a piecewise quadratic function. The approximation $S_n$ to $\int_a^bf(x)\,dx$ is given by $S_n=\tfrac{\Delta x}{3}\big(f(x_0)+4f(x_1)+2f(x_2)+4f(x_3)+2f(x_4)$ ${}+4f(x_5)+\cdots+2f(x_{n-2})+4f(x_{n-1})+f(x_n)\big)$
- **trapezoidal rule** — a rule that approximates $\int_a^bf(x)\,dx$ using trapezoids

## Practice

### Approximate the value of a definite integral by using the midpoint and trapezoidal rules

{{< fillin
  question="Approximate the following integral using the rule indicated: $\int_1^2\tfrac{dx}{x};$ trapezoidal rule; $n=5.$ (Round the answer to three decimal places.)"
  answer="0.696"
  answerForm="decimal"
  answerDisplay="$0.696$"
  hint="Find $\Delta x$ and list the six endpoints; only the first and the last value of the function are not doubled."
>}}

{{< fillin
  question="Approximate the following integral using the rule indicated: $\int_0^3\sqrt{4+x^3}\,dx;$ trapezoidal rule; $n=3.$ (Round the answer to three decimal places.)"
  answer="9.484"
  answerForm="decimal"
  answerDisplay="$9.484$"
  hint="Find the value of the function at each endpoint first, and round only at the end."
>}}

{{< fillin
  question="Approximate the following integral using the rule indicated: $\int_0^1\sin^2(\pi x)\,dx;$ midpoint rule; $n=3.$ (Round the answer to three decimal places.)"
  answer="0.5"
  answerForm="decimal"
  answerDisplay="$0.500$"
  hint="Locate the middle of each of the three subintervals before you evaluate the function."
>}}

{{< fillin
  question="Use the trapezoidal rule with four subdivisions to estimate $\int_2^4x^2\,dx.$"
  answer="18.75"
  answerForm="decimal-or-fraction"
  answerDisplay="$18.75$"
  hint="Find $\Delta x$ from the length of the interval, then evaluate the function at five endpoints."
>}}

{{< fillin
  question="Approximate the integral to three decimal places using the indicated rule: $\int_0^1\sin^2(\pi x)\,dx;$ trapezoidal rule; $n=6.$"
  answer="0.5"
  answerForm="decimal"
  answerDisplay="$0.500$"
  hint="The endpoints are multiples of $\tfrac{1}{6},$ so the sines are values you know."
>}}

{{< fillin
  question="Approximate the integral to three decimal places using the indicated rule: $\int_0^3\tfrac{1}{1+x^3}\,dx;$ trapezoidal rule; $n=3.$"
  answer="1.129"
  answerForm="decimal"
  answerDisplay="$1.129$"
  hint="Evaluate the function at the four endpoints, and double the values at the interior ones."
>}}

{{< fillin
  question="Approximate $\int_2^4\tfrac{1}{\ln x}\,dx$ using the midpoint rule with four subdivisions to four decimal places."
  answer="1.9133"
  answerForm="decimal"
  answerDisplay="$1.9133$"
  hint="Each subinterval has the same length; evaluate the function halfway along each one."
>}}

{{< fillin
  question="Use the trapezoidal rule with four subdivisions to estimate $\int_0^{0.8}x^3\,dx$ to four decimal places."
  answer="0.1088"
  answerForm="decimal"
  answerDisplay="$0.1088$"
  hint="Find $\Delta x,$ cube each of the five endpoints, and double the interior values."
>}}

{{< fillin
  question="The length of one arch of the curve $y=3\sin(2x)$ is given by $L=\int_0^{\pi/2}\sqrt{1+36\cos^2(2x)}\,dx.$ Estimate $L$ using the trapezoidal rule with $n=6.$ Round to four decimal places."
  answer="6.2807"
  answerForm="decimal"
  answerDisplay="$6.2807$"
  hint="The endpoints are multiples of $\tfrac{\pi}{12};$ keep $\Delta x$ in terms of $\pi$ until the last step."
>}}

{{< fillin
  question="Estimate the area of the surface generated by revolving the curve $y=\cos(2x),$ $0\le x\le\tfrac{\pi}{4}$ about the $x$-axis. Use the trapezoidal rule with six subdivisions. Round to three decimal places."
  answer="4.606"
  answerForm="decimal"
  answerDisplay="$4.606$"
  hint="Write the surface area as an integral first; its integrand is $2\pi$ times the radius times the arc length factor."
>}}

| $x$ | $y$ | $x$ | $y$ |
| ---: | ---: | ---: | ---: |
| 0 | 125 | 600 | 95 |
| 100 | 125 | 700 | 88 |
| 200 | 120 | 800 | 75 |
| 300 | 112 | 900 | 35 |
| 400 | 90 | 1,000 | 0 |
| 500 | 90 | | |

{{< fillin
  question="The table above represents the coordinates $(x,y)$ that give the boundary of a lot. The units of measurement are meters. Use the trapezoidal rule to estimate the number of square meters of land that is in this lot."
  answer="89250"
  answerForm="decimal"
  answerDisplay="$89{,}250$"
  hint="The $x$-values are equally spaced, so their spacing is $\Delta x$ and the $y$-values are the values of the function."
>}}

### Determine the absolute and relative error in using a numerical integration technique

{{< fillin
  question="Given $\int_0^1xe^{-x}\,dx=1-\tfrac{2}{e},$ use the trapezoidal rule with 16 subdivisions to approximate the integral and find the absolute error. Enter the absolute error, rounded to six decimal places."
  answer="0.000325"
  answerForm="decimal"
  answerDisplay="$0.000325$"
  hint="Keep at least eight decimal places in the approximation, since the two values you compare are close together."
>}}

{{< fillin
  question="Given $\int_1^5(3x^2-2x)\,dx=100,$ approximate the value of this integral using the trapezoidal rule with 16 subdivisions and determine the absolute error. Enter the approximation."
  answer="100.125"
  answerForm="decimal-or-fraction"
  answerDisplay="$T_{16}=100.125$"
  hint="Find $\Delta x$ and set up a table of the values of the function at the endpoints."
>}}

{{< fillin
  question="Given $\int_1^5(3x^2-2x)\,dx=100,$ approximate the value of this integral using the trapezoidal rule with 16 subdivisions and determine the absolute error. Enter the absolute error."
  answer="0.125"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.125$"
  hint="Compare the approximation with the value of the integral given here."
>}}

{{< fillin
  question="The midpoint rule with two subintervals gives $3.5$ as an estimate of $\int_0^2x^3\,dx,$ whose actual value is $4.$ Enter the relative error as a percent, including the % sign."
  answer="12.5\%"
  answerForm="percent"
  answerDisplay="$12.5\%$"
  hint="Find the absolute error first, then decide which of the two values it is compared with."
>}}

### Estimate the absolute and relative error using an error-bound formula

{{< fillin
  question="Use the error bound, with $M$ the maximum value of $|f''(x)|$ over the interval, to find an upper bound for the error in estimating $\int_4^5\tfrac{1}{(x-1)^2}\,dx$ using the trapezoidal rule with seven subdivisions. Enter the bound as a fraction."
  answer="\frac{1}{7938}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{1}{7{,}938}$"
  hint="Differentiate twice, and decide at which end of the interval the second derivative is larger."
>}}

{{< fillin
  question="Use the error bound, with $M$ the maximum value of $\left|f^{(4)}(x)\right|$ over the interval, to find an upper bound for the error in estimating $\int_2^5\tfrac{1}{x-1}\,dx$ using Simpson’s rule with $n=10$ steps. Enter the bound as a fraction."
  answer="\frac{81}{25000}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\tfrac{81}{25{,}000}$"
  hint="This bound needs the fourth derivative; decide at which end of the interval it is largest."
>}}

{{< fillin
  question="Estimate the minimum number of subintervals needed to approximate the integral $\int_1^4(5x^2+8)\,dx$ with an error magnitude of less than 0.0001 using the trapezoidal rule. Use the error bound with $M$ the maximum value of $|f''(x)|$ over the interval. Enter the smallest whole number $n$ the error bound guarantees."
  answer="475"
  answerForm="whole-number"
  answerDisplay="$475$"
  hint="Set the error bound less than the tolerance and solve for $n;$ then decide which way to round."
>}}

{{< fillin
  question="Estimate the minimum number of subintervals needed to approximate the integral $\int_2^3(2x^3+4x)\,dx$ with an error of magnitude less than 0.0001 using the trapezoidal rule. Use the error bound with $M$ the maximum value of $|f''(x)|$ over the interval. Enter the smallest whole number $n$ the error bound guarantees."
  answer="174"
  answerForm="whole-number"
  answerDisplay="$174$"
  hint="Here the second derivative depends on $x,$ so find its largest value on the interval before you solve for $n.$"
>}}

### Recognize when the midpoint and trapezoidal rules over- or underestimate the true value of an integral

{{< multiplechoice
  question="The trapezoidal rule is used to estimate $\int_1^9\sqrt{x}\,dx.$ Does it overestimate or underestimate the value of the integral?"
  answer="underestimate"
  hint="Use the second derivative to find how the graph bends on the interval, then picture the top edges of the trapezoids beside it."
>}}
overestimate
underestimate
{{< /multiplechoice >}}

{{< multiplechoice
  question="The trapezoidal rule is used to estimate $\int_0^3e^{-x}\,dx.$ Does it overestimate or underestimate the value of the integral?"
  answer="overestimate"
  hint="Use the second derivative to find how the graph bends on the interval, then picture the top edges of the trapezoids beside it."
>}}
overestimate
underestimate
{{< /multiplechoice >}}

{{< multiplechoice
  question="The midpoint rule with $n=1$ estimates $\int_0^2e^x\,dx$ by the area of one rectangle. Over which part of the interval does the rectangle overestimate the area under the curve?"
  answer="$[0,1]$"
  hint="The height of the rectangle is the value of the function at the midpoint; compare it with the curve on each side."
>}}
$[0,1]$
$[1,2]$
the whole interval $[0,2]$
{{< /multiplechoice >}}

### Use Simpson’s rule to approximate the value of a definite integral to a given accuracy

{{< fillin
  question="Approximate the integral to four decimal places using the indicated rule: $\int_0^{0.8}e^{-x^2}\,dx;$ Simpson’s rule; $n=4.$"
  answer="0.6577"
  answerForm="decimal"
  answerDisplay="$0.6577$"
  hint="List the five endpoints and write the coefficient of each value of the function above it before you add."
>}}

{{< fillin
  question="Approximate the integral to four decimal places using the indicated rule: $\int_0^{0.4}\sin(x^2)\,dx;$ Simpson’s rule; $n=4.$"
  answer="0.0213"
  answerForm="decimal"
  answerDisplay="$0.0213$"
  hint="Square each endpoint before you take the sine, with the calculator in radian mode."
>}}

{{< fillin
  question="Approximate the integral to four decimal places using the indicated rule: $\int_{0.1}^{0.5}\tfrac{\cos x}{x}\,dx;$ Simpson’s rule; $n=4.$"
  answer="1.5629"
  answerForm="decimal"
  answerDisplay="$1.5629$"
  hint="The first endpoint is not zero; add $\Delta x$ repeatedly to it to find the others, and use radian mode."
>}}

*Source note:* the source asks for the three approximations above to three decimal places, but the answers it prints are rounded to four; the instruction here follows the answers.

{{< fillin
  question="Using Simpson’s rule with four subdivisions, find $\int_0^{\pi/2}\cos(x)\,dx$ to three decimal places."
  answer="1.000"
  answerForm="decimal"
  answerDisplay="$1.000$"
  hint="The endpoints are multiples of $\tfrac{\pi}{8};$ use radian mode."
>}}

{{< fillin
  question="Use Simpson’s rule with four subdivisions to approximate the area under the probability density function $y=\tfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$ from $x=0$ to $x=0.4.$ Round to four decimal places."
  answer="0.1554"
  answerForm="decimal"
  answerDisplay="$0.1554$"
  hint="Factor the constant out of the sum, and multiply by it once at the end."
>}}

*Source note:* the answer the source prints for this exercise differs in its third decimal place from the value Simpson’s rule gives; the answer here is the value the rule gives.

{{< fillin
  question="The growth rate of a certain tree (in feet) is given by $y=\tfrac{2}{t+1}+e^{-t^2/2},$ where $t$ is time in years. Estimate the growth of the tree through the end of the second year by using Simpson’s rule, using two subintervals. (Round the answer to the nearest hundredth.) Enter the growth in feet."
  answer="3.41"
  answerForm="decimal"
  answerDisplay="$3.41$ ft"
  hint="The growth is the integral of the growth rate, starting at $t=0.$"
>}}

{{< multiplechoice
  question="The “Simpson” sum is based on the area under a ____."
  answer="parabola"
  hint="Recall the kind of function that replaces the curve over each pair of subintervals."
>}}
horizontal line
parabola
slanted line
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.6: Numerical Integration](https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec in one color, and a figure the source sets as two panels is drawn as two figures under one caption. The two general curves are fitted to polynomials read off the source art; in the Simpson’s rule graphs $p(x),$ $p_1(x),$ and $p_2(x)$ are drawn as the exact parabolas through the points the text names, where the source art draws the first with a bend a parabola does not have and lays the other two on the curve. Theorem and equation numbers are dropped, and cross-references to numbered examples, figures, and equations are reworded to name the thing or point to it in place. Long displayed sums are broken over two or more lines, and in the derivation of Simpson’s rule the notes “Rearrange the terms” and “Factor and substitute” stand beside the lines they describe and the antiderivative is set in parentheses before its evaluation bar. Corrected, each with a note in place: the value the relative error is a percentage of, in its definition and in the key terms; a sign $\approx$ before an exact decimal; the lower limit and the equals sign of the integral that combines the two Simpson approximations, the label of the estimate in the first Simpson’s rule example, and the rule named in the checkpoint on absolute and relative error. The checkpoint on the error bound for $M_4$ points to the bound for the midpoint rule, where the source points to the bound for the trapezoidal rule; a comma missing from the list of endpoints in the trapezoidal rule and an unmatched parenthesis in the last checkpoint’s hint are corrected; and the trapezoidal rule, which the source runs into the key term before it, is its own key term. Each checkpoint is an interactive component, the one on absolute and relative error asked as two items that name the earlier midpoint estimate, for the learner to compute again, where the source prints its value, and instructions on the form of the answer are added. Selected end-of-section exercises are adapted into interactive practice: an exercise that belongs to a set carries the set’s instruction in its own stem; the [T] technology marker is dropped; rounding instructions are added where the source rounds without saying so, and three Simpson’s rule exercises ask for the four decimal places their answers have; the exercises on error bounds and on the number of subintervals say which value of $M$ and which $n$ to enter; the exercise on $\int_0^1xe^{-x}\,dx$ asks only for the absolute error, which is all its answer gives; the exercise with a given integral of $3x^2-2x$ is asked as two items; the answer to the probability density exercise is corrected, with a note; and the exercise on the “Simpson” sum is a multiple choice. Four items are written for this page.</small>
