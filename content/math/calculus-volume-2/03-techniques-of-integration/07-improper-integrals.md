---
title: "Improper Integrals"
description: >-
  Integrals over infinite intervals and integrals of functions with an
  infinite discontinuity, defined as limits, and a comparison theorem for
  deciding convergence — adapted from OpenStax Calculus Volume 2, Section 3.7.
source_section: "3.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Evaluate an integral over an infinite interval.
- Evaluate an integral over a closed interval with an infinite discontinuity within the interval.
- Use the comparison theorem to determine whether a definite integral is convergent.
{{< /callout >}}

Is the area between the graph of $f(x)=\tfrac{1}{x}$ and the $x$-axis over the interval $[1,+\infty)$ finite or infinite? If this same region is revolved about the $x$-axis, is the volume finite or infinite? Surprisingly, the area of the region described is infinite, but the volume of the solid obtained by revolving this region about the $x$-axis is finite.

In this section, we define integrals over an infinite interval as well as integrals of functions containing a discontinuity on the interval. Integrals of these types are called improper integrals. We examine several techniques for evaluating improper integrals, all of which involve taking limits.

## Integrating over an Infinite Interval

How should we go about defining an integral of the type $\int_a^{+\infty}f(x)\,dx?$ We can integrate $\int_a^tf(x)\,dx$ for any value of $t,$ so it is reasonable to look at the behavior of this integral as we substitute larger values of $t.$ The three graphs below show that $\int_a^tf(x)\,dx$ may be interpreted as area for various values of $t.$ In other words, we may define an improper integral as a limit, taken as one of the limits of integration increases or decreases without bound.

{{< apfigure kind="graph" >}}
{"ariaLabel":"First of three graphs: a curve labeled f(x) falls from the y-axis and levels off above the x-axis. The region under it from x = a to x = t is shaded, with t close to a, so the region is narrow.","xMin":-0.55,"xMax":5.55,"yMin":-0.55,"yMax":3.45,"unit":44,"grid":false,"tickLabels":false,"rationals":[{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901],"from":0,"to":5,"arrows":false}],"areas":[{"top":{"rational":{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901]}},"from":1,"to":2}],"segments":[{"from":[1,0],"to":[1,1.1752]},{"from":[2,0],"to":[2,0.6163]}],"xMarks":[{"at":1,"label":"a"},{"at":2,"label":"t"}],"texts":[{"at":[1.5,1.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second of three graphs: a curve labeled f(x) falls from the y-axis and levels off above the x-axis. The region under it from x = a to x = t is shaded, with t farther to the right, so the region is wider.","xMin":-0.55,"xMax":5.55,"yMin":-0.55,"yMax":3.45,"unit":44,"grid":false,"tickLabels":false,"rationals":[{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901],"from":0,"to":5,"arrows":false}],"areas":[{"top":{"rational":{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901]}},"from":1,"to":3}],"segments":[{"from":[1,0],"to":[1,1.1752]},{"from":[3,0],"to":[3,0.4092]}],"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"t"}],"texts":[{"at":[1.5,1.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Third of three graphs: a curve labeled f(x) falls from the y-axis and levels off above the x-axis. The region under it from x = a to x = t is shaded, with t farther right again, so the region is wider still.","xMin":-0.55,"xMax":5.55,"yMin":-0.55,"yMax":3.45,"unit":44,"grid":false,"tickLabels":false,"rationals":[{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901],"from":0,"to":5,"arrows":false}],"areas":[{"top":{"rational":{"num":[2.5019,-0.3735,0.251],"den":[1,0.491,0.4435,0.0901]}},"from":1,"to":4}],"segments":[{"from":[1,0],"to":[1,1.1752]},{"from":[4,0],"to":[4,0.3174]}],"xMarks":[{"at":1,"label":"a"},{"at":4,"label":"t"}],"texts":[{"at":[1.5,1.4],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*To integrate a function over an infinite interval, we consider the limit of the integral as the upper limit increases without bound.*

{{< callout type="info" >}}
**Definition.**

1. Let $f(x)$ be continuous over an interval of the form $[a,+\infty).$ Then

   $$\int_a^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_a^tf(x)\,dx,$$

   provided this limit exists.

2. Let $f(x)$ be continuous over an interval of the form $(-\infty,b].$ Then

   $$\int_{-\infty}^bf(x)\,dx=\lim_{t\to-\infty}\int_t^bf(x)\,dx,$$

   provided this limit exists.

   In each case, if the limit exists, then the **improper integral** is said to converge. If the limit does not exist, then the improper integral is said to diverge.

3. Let $f(x)$ be continuous over $(-\infty,+\infty).$ Then

   $$\int_{-\infty}^{+\infty}f(x)\,dx=\int_{-\infty}^0f(x)\,dx+\int_0^{+\infty}f(x)\,dx,$$

   provided that $\int_{-\infty}^0f(x)\,dx$ and $\int_0^{+\infty}f(x)\,dx$ both converge. If either one or both of these two integrals diverge, then $\int_{-\infty}^{+\infty}f(x)\,dx$ diverges. (It can be shown that, in fact, $\int_{-\infty}^{+\infty}f(x)\,dx=\int_{-\infty}^af(x)\,dx+\int_a^{+\infty}f(x)\,dx$ for any value of $a.$)
{{< /callout >}}

In our first example, we return to the question we posed at the start of this section: Is the area between the graph of $f(x)=\tfrac{1}{x}$ and the $x$-axis over the interval $[1,+\infty)$ finite or infinite?

### Example: Finding an Area

Determine whether the area between the graph of $f(x)=\tfrac{1}{x}$ and the $x$-axis over the interval $[1,+\infty)$ is finite or infinite.

**Solution**

We first do a quick sketch of the region in question, as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x from x = −5 to −0.5, below the x-axis, and from x = 0.5 to 5, above it. The region between the curve and the x-axis from x = 1 to x = 5 is shaded, with a vertical segment at each end.","xMin":-5.6,"xMax":5.6,"yMin":-2.25,"yMax":2.25,"xUnit":32,"yUnit":64,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"xBareTicks":[-5,-3,-1,1,3,5],"yBareTicks":[-1.5,-0.5,0.5,1.5],"rationals":[{"num":[1],"den":[0,1],"from":-5,"to":-0.5,"arrows":false},{"num":[1],"den":[0,1],"from":0.5,"to":5,"arrows":false}],"areas":[{"top":{"rational":{"num":[1],"den":[0,1]}},"from":1,"to":5}],"segments":[{"from":[1,0],"to":[1,1]},{"from":[5,0],"to":[5,0.2]}],"texts":[{"at":[2.1,1],"text":"f(x) = 1/x","italic":true}]}
{{< /apfigure >}}

*We can find the area between the curve $f(x)=1/x$ and the $x$-axis on an infinite interval.*

We can see that the area of this region is given by $A=\int_1^{\infty}\tfrac{1}{x}\,dx.$ Then we have

$$
\begin{aligned}A&=\int_1^{\infty}\tfrac{1}{x}\,dx\\[10pt]&=\lim_{t\to+\infty}\int_1^t\tfrac{1}{x}\,dx&&\text{Rewrite the improper integral as a limit.}\\[10pt]&=\lim_{t\to+\infty}\ln|x|\,\Big|_1^t&&\text{Find the antiderivative.}\\[10pt]&=\lim_{t\to+\infty}(\ln|t|-\ln1)&&\text{Evaluate the antiderivative.}\\[10pt]&=+\infty.&&\text{Evaluate the limit.}\end{aligned}
$$

Since the improper integral diverges to $+\infty,$ the area of the region is infinite.

### Example: Finding a Volume

Find the volume of the solid obtained by revolving the region bounded by the graph of $f(x)=\tfrac{1}{x}$ and the $x$-axis over the interval $[1,+\infty)$ about the $x$-axis.

**Solution**

The solid is shown in the graph below. Using the disk method, we see that the volume $V$ is

$$V=\pi\int_1^{+\infty}\frac{1}{x^2}\,dx.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x from x = −4 to −0.5 and from x = 0.5 to 6, with the mirror image of the right-hand branch below the x-axis. Between that branch and its mirror image, from x = 1 to x = 6, lies a shaded horn-shaped solid with the x-axis as its center line: its open end at x = 1 is drawn as two arcs that meet at the points (1, 1) and (1, −1), and eight curved cross-section lines are drawn along it, shorter and shorter as it narrows to the right.","xMin":-4.3,"xMax":6.3,"yMin":-2.25,"yMax":2.25,"xUnit":80,"xTickOffset":48,"yUnit":100,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"xBareTicks":[-3,-1,1,3,5],"yBareTicks":[-1.5,-0.5,0.5,1.5],"rationals":[{"num":[1],"den":[0,1],"from":-4,"to":-0.5,"arrows":false},{"num":[1],"den":[0,1],"from":0.5,"to":6,"arrows":false},{"num":[-1],"den":[0,1],"from":0.5,"to":6,"arrows":false}],"areas":[{"top":{"rational":{"num":[1],"den":[0,1]}},"bottom":{"rational":{"num":[-1],"den":[0,1]}},"from":1,"to":6},{"top":{"circle":{"at":[1.6,0],"rx":1,"ry":1.25,"arc":"upper"}},"bottom":{"circle":{"at":[1.6,0],"rx":1,"ry":1.25,"arc":"lower"}},"from":0.6,"to":1},{"top":{"circle":{"at":[1.6,0],"rx":1,"ry":1.25,"arc":"upper"}},"bottom":{"circle":{"at":[1.6,0],"rx":1,"ry":1.25,"arc":"lower"}},"from":0.6,"to":1},{"top":{"circle":{"at":[0.4,0],"rx":1,"ry":1.25,"arc":"upper"}},"bottom":{"circle":{"at":[0.4,0],"rx":1,"ry":1.25,"arc":"lower"}},"from":1,"to":1.4}],"circles":[{"at":[0.4,0],"rx":1,"ry":1.25,"from":-53.13,"to":53.13},{"at":[1.6,0],"rx":1,"ry":1.25,"from":126.87,"to":233.13},{"at":[1.93,0],"rx":0.11,"ry":0.5181,"from":-90,"to":90},{"at":[2.6,0],"rx":0.1,"ry":0.3846,"from":-90,"to":90},{"at":[3.27,0],"rx":0.09,"ry":0.3058,"from":-90,"to":90},{"at":[3.93,0],"rx":0.08,"ry":0.2545,"from":-90,"to":90},{"at":[4.56,0],"rx":0.08,"ry":0.2193,"from":-90,"to":90},{"at":[5.04,0],"rx":0.09,"ry":0.1984,"from":-90,"to":90},{"at":[5.49,0],"rx":0.1,"ry":0.1821,"from":-90,"to":90},{"at":[5.9,0],"rx":0.1,"ry":0.1695,"from":-90,"to":90}],"texts":[{"at":[3.05,1.23],"text":"f(x) = 1/x","italic":true}]}
{{< /apfigure >}}

*The solid of revolution can be generated by rotating an infinite area about the $x$-axis.*

Then we have

$$
\begin{aligned}V&=\pi\int_1^{+\infty}\tfrac{1}{x^2}\,dx\\[10pt]&=\pi\lim_{t\to+\infty}\int_1^t\tfrac{1}{x^2}\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\pi\lim_{t\to+\infty}-\tfrac{1}{x}\Big|_1^t&&\text{Find the antiderivative.}\\[10pt]&=\pi\lim_{t\to+\infty}\left(-\tfrac{1}{t}+1\right)&&\text{Evaluate the antiderivative.}\\[10pt]&=\pi.\end{aligned}
$$

The improper integral converges to $\pi.$ Therefore, the volume of the solid of revolution is $\pi.$

In conclusion, although the area of the region between the $x$-axis and the graph of $f(x)=1/x$ over the interval $[1,+\infty)$ is infinite, the volume of the solid generated by revolving this region about the $x$-axis is finite. The solid generated is known as *Gabriel’s Horn*.

Visit this [website](http://www.openstax.org/l/20_GabrielsHorn) to read more about Gabriel’s Horn.

### Example: Chapter Opener: Traffic Accidents in a City

In the chapter opener, we stated the following problem: Suppose that at a busy intersection, traffic accidents occur at an average rate of one every three months. After residents complained, changes were made to the traffic lights at the intersection. It has now been ten months since the changes were made and there have been no accidents. Were the changes effective or is the 10-month interval without an accident a result of chance?

**Solution**

Let $x$ represent the amount of time it takes for the next accident to occur. We want to know how likely it is that $x>10.$

Define the rate parameter $\lambda$ to be the average number of accidents per month. According to probability theory, for $a>0,$

$$P(x>a)=\int_a^{\infty}\lambda e^{-\lambda x}\,dx.$$

In this example, since one accident happens every three months, on average, $\lambda=\tfrac{1}{3}.$ The desired probability is:

$$
\begin{aligned}P(x>10)&=\int_{10}^{\infty}\tfrac{1}{3}e^{-\tfrac{1}{3}x}\,dx\\[10pt]&=\lim_{t\to\infty}\int_{10}^t\tfrac{1}{3}e^{-\tfrac{1}{3}x}\,dx\\[10pt]&=\lim_{t\to\infty}-e^{-\tfrac{1}{3}x}\Big|_{10}^t\\[10pt]&=\lim_{t\to\infty}\left(-e^{-\tfrac{t}{3}}+e^{-\tfrac{10}{3}}\right)\\[10pt]&\approx0.0357.\end{aligned}
$$

The value $0.0357$ represents the probability of no accidents in 10 months under the initial conditions. Since this value is small, it is reasonable to conclude the changes were effective.

*Source note:* the source’s last paragraph gives the value as $3.8\times10^{-11},$ the time as 8 months, and calls the value “very, very small,” which does not match the calculation above it; the paragraph here uses the calculation’s own value and time.

### Example: Evaluating an Improper Integral over an Infinite Interval

Evaluate $\int_{-\infty}^0\tfrac{1}{x^2+4}\,dx.$ State whether the improper integral converges or diverges.

**Solution**

Begin by rewriting $\int_{-\infty}^0\tfrac{1}{x^2+4}\,dx$ as a limit using the second equation from the definition. Thus,

$$
\begin{aligned}\int_{-\infty}^0\tfrac{1}{x^2+4}\,dx&=\lim_{t\to-\infty}\int_t^0\tfrac{1}{x^2+4}\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to-\infty}\tfrac{1}{2}\tan^{-1}\tfrac{x}{2}\Big|_t^0&&\text{Find the antiderivative.}\\[10pt]&=\tfrac{1}{2}\lim_{t\to-\infty}\left(\tan^{-1}0-\tan^{-1}\tfrac{t}{2}\right)&&\text{Evaluate the antiderivative.}\\[10pt]&=\tfrac{\pi}{4}.&&\text{Evaluate the limit and simplify.}\end{aligned}
$$

The improper integral converges to $\tfrac{\pi}{4}.$

*Source note:* in the first step the source prints $x\to-\infty$ under the limit; the variable that decreases without bound is $t.$

### Example: Evaluating an Improper Integral on $(-\infty,+\infty)$

Evaluate $\int_{-\infty}^{+\infty}xe^x\,dx.$ State whether the improper integral converges or diverges.

**Solution**

Start by splitting up the integral:

$$\int_{-\infty}^{+\infty}xe^x\,dx=\int_{-\infty}^0xe^x\,dx+\int_0^{+\infty}xe^x\,dx.$$

If either $\int_{-\infty}^0xe^x\,dx$ or $\int_0^{+\infty}xe^x\,dx$ diverges, then $\int_{-\infty}^{+\infty}xe^x\,dx$ diverges. Compute each integral separately. For the first integral,

$$
\begin{aligned}\int_{-\infty}^0xe^x\,dx&=\lim_{t\to-\infty}\int_t^0xe^x\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to-\infty}(xe^x-e^x)\Big|_t^0&&\text{Use integration by parts to find the}\\[4pt]&&&\text{antiderivative. (Here }u=x\text{ and }dv=e^x\,dx.)\\[10pt]&=\lim_{t\to-\infty}(-1-te^t+e^t)&&\text{Evaluate the antiderivative.}\\[10pt]&=-1.&&\text{Evaluate the limit.}\end{aligned}
$$

Note: $\lim_{t\to-\infty}te^t$ is indeterminate of the form $0\cdot\infty.$ Thus,

$$\lim_{t\to-\infty}te^t=\lim_{t\to-\infty}\frac{t}{e^{-t}}=\lim_{t\to-\infty}\frac{-1}{e^{-t}}=\lim_{t\to-\infty}-e^t=0$$

by L’Hôpital’s Rule.

The first improper integral converges. For the second integral,

$$
\begin{aligned}\int_0^{+\infty}xe^x\,dx&=\lim_{t\to+\infty}\int_0^txe^x\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to+\infty}(xe^x-e^x)\Big|_0^t&&\text{Find the antiderivative.}\\[10pt]&=\lim_{t\to+\infty}(te^t-e^t+1)&&\text{Evaluate the antiderivative.}\\[10pt]&=\lim_{t\to+\infty}((t-1)e^t+1)&&\text{Rewrite. (}te^t-e^t\text{ is indeterminate.)}\\[10pt]&=+\infty.&&\text{Evaluate the limit.}\end{aligned}
$$

Thus, $\int_0^{+\infty}xe^x\,dx$ diverges. Since this integral diverges, $\int_{-\infty}^{+\infty}xe^x\,dx$ diverges as well.

{{< multiplechoice
  question="Consider $\int_{-3}^{+\infty}e^{-x}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="$\int_{-3}^{+\infty}e^{-x}\,dx=\lim_{t\to+\infty}\int_{-3}^te^{-x}\,dx$"
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_{-3}^{+\infty}e^{-x}\,dx$ converges. Enter its exact value."
  answer="e^{3}"
  answerForm="exact"
  answerDisplay="$e^3$"
  hint="Evaluate an antiderivative of $e^{-x}$ at $t$ and at $-3,$ and take care with the sign at the lower limit."
>}}
{{< /followup >}}

## Integrating a Discontinuous Integrand

Now let’s examine integrals of functions containing an infinite discontinuity in the interval over which the integration occurs. Consider an integral of the form $\int_a^bf(x)\,dx,$ where $f(x)$ is continuous over $[a,b)$ and discontinuous at $b.$ Since the function $f(x)$ is continuous over $[a,t]$ for all values of $t$ satisfying $a<t<b,$ the integral $\int_a^tf(x)\,dx$ is defined for all such values of $t.$ Thus, it makes sense to consider the values of $\int_a^tf(x)\,dx$ as $t$ approaches $b$ for $a<t<b.$ That is, we define $\int_a^bf(x)\,dx=\lim_{t\to b^-}\int_a^tf(x)\,dx,$ provided this limit exists. The three graphs below illustrate $\int_a^tf(x)\,dx$ as areas of regions for values of $t$ approaching $b.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"First of three graphs: a curve labeled f(x) lies just above the x-axis on the left and rises ever more steeply toward a dashed vertical line at x = b. The region under it from x = a to x = t is shaded, with t well to the left of b.","xMin":-2.15,"xMax":7.4,"yMin":-1.9,"yMax":6.3,"unit":28,"grid":false,"tickLabels":false,"rationals":[{"num":[1.74],"den":[4.02,-1],"from":-1.7,"to":3.7076,"arrows":false}],"areas":[{"top":{"rational":{"num":[1.74],"den":[4.02,-1]}},"from":1,"to":2.2}],"segments":[{"from":[1,0],"to":[1,0.5762]},{"from":[2.2,0],"to":[2.2,0.956]},{"from":[4.02,0],"to":[4.02,5.57],"dashed":true}],"xMarks":[{"at":1,"label":"a"},{"at":2.2,"label":"t"},{"at":4.02,"label":"b"}],"texts":[{"at":[2.0,4.05],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Second of three graphs: a curve labeled f(x) lies just above the x-axis on the left and rises ever more steeply toward a dashed vertical line at x = b. The region under it from x = a to x = t is shaded, with t closer to b.","xMin":-2.15,"xMax":7.4,"yMin":-1.9,"yMax":6.3,"unit":28,"grid":false,"tickLabels":false,"rationals":[{"num":[1.74],"den":[4.02,-1],"from":-1.7,"to":3.7076,"arrows":false}],"areas":[{"top":{"rational":{"num":[1.74],"den":[4.02,-1]}},"from":1,"to":2.9}],"segments":[{"from":[1,0],"to":[1,0.5762]},{"from":[2.9,0],"to":[2.9,1.5536]},{"from":[4.02,0],"to":[4.02,5.57],"dashed":true}],"xMarks":[{"at":1,"label":"a"},{"at":2.9,"label":"t"},{"at":4.02,"label":"b"}],"texts":[{"at":[2.0,4.05],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Third of three graphs: a curve labeled f(x) lies just above the x-axis on the left and rises ever more steeply toward a dashed vertical line at x = b. The region under it from x = a to x = t is shaded, with t just to the left of b, where the region is tall.","xMin":-2.15,"xMax":7.4,"yMin":-1.9,"yMax":6.3,"unit":28,"grid":false,"tickLabels":false,"rationals":[{"num":[1.74],"den":[4.02,-1],"from":-1.7,"to":3.7076,"arrows":false}],"areas":[{"top":{"rational":{"num":[1.74],"den":[4.02,-1]}},"from":1,"to":3.6}],"segments":[{"from":[1,0],"to":[1,0.5762]},{"from":[3.6,0],"to":[3.6,4.1429]},{"from":[4.02,0],"to":[4.02,5.57],"dashed":true}],"xMarks":[{"at":1,"label":"a"},{"at":3.6,"label":"t"},{"at":4.02,"label":"b"}],"texts":[{"at":[2.0,4.05],"text":"f(x)","italic":true}]}
{{< /apfigure >}}

*As $t$ approaches $b$ from the left, the value of the area from $a$ to $t$ approaches the area from $a$ to $b.$*

We use a similar approach to define $\int_a^bf(x)\,dx,$ where $f(x)$ is continuous over $(a,b]$ and discontinuous at $a.$ We now proceed with a formal definition.

{{< callout type="info" >}}
**Definition.**

1. Let $f(x)$ be continuous over $[a,b).$ Then,

   $$\int_a^bf(x)\,dx=\lim_{t\to b^-}\int_a^tf(x)\,dx.$$

2. Let $f(x)$ be continuous over $(a,b].$ Then,

   $$\int_a^bf(x)\,dx=\lim_{t\to a^+}\int_t^bf(x)\,dx.$$

   In each case, if the limit exists, then the improper integral is said to converge. If the limit does not exist, then the improper integral is said to diverge.

3. If $f(x)$ is continuous over $[a,b]$ except at a point $c$ in $(a,b),$ then

   $$\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx,$$

   provided both $\int_a^cf(x)\,dx$ and $\int_c^bf(x)\,dx$ converge. If either of these integrals diverges, then $\int_a^bf(x)\,dx$ diverges.
{{< /callout >}}

The following examples demonstrate the application of this definition.

### Example: Integrating a Discontinuous Integrand 1

Evaluate $\int_0^4\tfrac{1}{\sqrt{4-x}}\,dx,$ if possible. State whether the integral converges or diverges.

**Solution**

The function $f(x)=\tfrac{1}{\sqrt{4-x}}$ is continuous over $[0,4)$ and discontinuous at 4. Using the first equation from the definition, rewrite $\int_0^4\tfrac{1}{\sqrt{4-x}}\,dx$ as a limit:

$$
\begin{aligned}\int_0^4\tfrac{1}{\sqrt{4-x}}\,dx&=\lim_{t\to4^-}\int_0^t\tfrac{1}{\sqrt{4-x}}\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to4^-}\left(-2\sqrt{4-x}\right)\Big|_0^t&&\text{Find the antiderivative.}\\[10pt]&=\lim_{t\to4^-}\left(-2\sqrt{4-t}+4\right)&&\text{Evaluate the antiderivative.}\\[10pt]&=4.&&\text{Evaluate the limit.}\end{aligned}
$$

The improper integral converges.

### Example: Integrating a Discontinuous Integrand 2

Evaluate $\int_0^2x\ln x\,dx.$ State whether the integral converges or diverges.

**Solution**

Since $f(x)=x\ln x$ is continuous over $(0,2]$ and is discontinuous at zero, we can rewrite the integral in limit form using the second equation from the definition:

$$
\begin{aligned}\int_0^2x\ln x\,dx&=\lim_{t\to0^+}\int_t^2x\ln x\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to0^+}\left(\tfrac{1}{2}x^2\ln x-\tfrac{1}{4}x^2\right)\Big|_t^2&&\text{Evaluate }\int x\ln x\,dx\text{ using}\\[4pt]&&&\text{integration by parts with}\\[4pt]&&&u=\ln x\text{ and }dv=x\,dx.\\[10pt]&=\lim_{t\to0^+}\left(2\ln2-1-\tfrac{1}{2}t^2\ln t+\tfrac{1}{4}t^2\right)&&\text{Evaluate the antiderivative.}\\[10pt]&=2\ln2-1.&&\text{Evaluate the limit.}\end{aligned}
$$

$\lim_{t\to0^+}t^2\ln t$ is indeterminate. To evaluate it, rewrite as a quotient and apply L’Hôpital’s rule.

The improper integral converges.

### Example: Integrating a Discontinuous Integrand 3

Evaluate $\int_{-1}^1\tfrac{1}{x^3}\,dx.$ State whether the improper integral converges or diverges.

**Solution**

Since $f(x)=1/x^3$ is discontinuous at zero, using the third equation from the definition, we can write

$$\int_{-1}^1\frac{1}{x^3}\,dx=\int_{-1}^0\frac{1}{x^3}\,dx+\int_0^1\frac{1}{x^3}\,dx.$$

If either of the two integrals diverges, then the original integral diverges. Begin with $\int_{-1}^0\tfrac{1}{x^3}\,dx$:

$$
\begin{aligned}\int_{-1}^0\tfrac{1}{x^3}\,dx&=\lim_{t\to0^-}\int_{-1}^t\tfrac{1}{x^3}\,dx&&\text{Rewrite as a limit.}\\[10pt]&=\lim_{t\to0^-}\left(-\tfrac{1}{2x^2}\right)\Big|_{-1}^t&&\text{Find the antiderivative.}\\[10pt]&=\lim_{t\to0^-}\left(-\tfrac{1}{2t^2}+\tfrac{1}{2}\right)&&\text{Evaluate the antiderivative.}\\[10pt]&=-\infty.&&\text{Evaluate the limit.}\end{aligned}
$$

Therefore, $\int_{-1}^0\tfrac{1}{x^3}\,dx$ diverges. Since $\int_{-1}^0\tfrac{1}{x^3}\,dx$ diverges, $\int_{-1}^1\tfrac{1}{x^3}\,dx$ diverges.

{{< multiplechoice
  question="Consider $\int_0^2\tfrac{1}{x}\,dx.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Write $\int_0^2\tfrac{1}{x}\,dx$ in limit form using the second equation from the definition above."
>}}
converges
diverges
{{< /multiplechoice >}}

## A Comparison Theorem

It is not always easy or even possible to evaluate an improper integral directly; however, by comparing it with another carefully chosen integral, it may be possible to determine its convergence or divergence. To see this, consider two continuous functions $f(x)$ and $g(x)$ satisfying $0\le f(x)\le g(x)$ for $x\ge a$ (see the graph below). In this case, we may view integrals of these functions over intervals of the form $[a,t]$ as areas, so we have the relationship

$$0\le\int_a^tf(x)\,dx\le\int_a^tg(x)\,dx\ \text{ for }\ t\ge a.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two curves that fall from left to right and level off above the x-axis. The curve g(x) lies above the curve f(x) everywhere both are drawn. The positions x = a and, farther right, x = t are marked on the x-axis.","xMin":-0.8,"xMax":4.85,"yMin":-0.75,"yMax":2.8,"unit":60,"grid":false,"tickLabels":false,"rationals":[{"num":[0.8853],"den":[1,1.5031],"from":-0.4297,"to":4.5,"arrows":false},{"num":[2.2359,-1.2229,0.9137],"den":[1,0.1132,0.2858,0.5222],"from":-0.173,"to":4.5,"arrows":false}],"xMarks":[{"at":1,"label":"a"},{"at":3.21,"label":"t"}],"texts":[{"at":[0.19,1.17],"text":"g(x)","italic":true},{"at":[0.07,0.24],"text":"f(x)","italic":true},{"at":[-0.17,-0.22],"text":"0"}]}
{{< /apfigure >}}

*If $0\le f(x)\le g(x)$ for $x\ge a,$ then for $t\ge a,$ $\int_a^tf(x)\,dx\le\int_a^tg(x)\,dx.$*

Thus, if

$$\int_a^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_a^tf(x)\,dx=+\infty,$$

then $\int_a^{+\infty}g(x)\,dx=\lim_{t\to+\infty}\int_a^tg(x)\,dx=+\infty$ as well. That is, if the area of the region between the graph of $f(x)$ and the $x$-axis over $[a,+\infty)$ is infinite, then the area of the region between the graph of $g(x)$ and the $x$-axis over $[a,+\infty)$ is infinite too.

On the other hand, if $\int_a^{+\infty}g(x)\,dx=\lim_{t\to+\infty}\int_a^tg(x)\,dx=L$ for some real number $L,$ then $\int_a^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_a^tf(x)\,dx$ must converge to some value less than or equal to $L,$ since $\int_a^tf(x)\,dx$ increases as $t$ increases and $\int_a^tf(x)\,dx\le L$ for all $t\ge a.$

If the area of the region between the graph of $g(x)$ and the $x$-axis over $[a,+\infty)$ is finite, then the area of the region between the graph of $f(x)$ and the $x$-axis over $[a,+\infty)$ is also finite.

These conclusions are summarized in the following theorem.

{{< callout type="info" >}}
**A Comparison Theorem**

Let $f(x)$ and $g(x)$ be continuous over $[a,+\infty).$ Assume that $0\le f(x)\le g(x)$ for $x\ge a.$

i. If $\int_a^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_a^tf(x)\,dx=+\infty,$ then $\int_a^{+\infty}g(x)\,dx=\lim_{t\to+\infty}\int_a^tg(x)\,dx=+\infty.$

ii. If $\int_a^{+\infty}g(x)\,dx=\lim_{t\to+\infty}\int_a^tg(x)\,dx=L,$ where $L$ is a real number, then $\int_a^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_a^tf(x)\,dx=M$ for some real number $M\le L.$
{{< /callout >}}

### Example: Applying the Comparison Theorem 1

Use a comparison to show that $\int_1^{+\infty}\tfrac{1}{xe^x}\,dx$ converges.

**Solution**

We can see that

$$0\le\frac{1}{xe^x}\le\frac{1}{e^x}=e^{-x},$$

so if $\int_1^{+\infty}e^{-x}\,dx$ converges, then so does $\int_1^{+\infty}\tfrac{1}{xe^x}\,dx.$ To evaluate $\int_1^{+\infty}e^{-x}\,dx,$ first rewrite it as a limit:

$$
\begin{aligned}\int_1^{+\infty}e^{-x}\,dx&=\lim_{t\to+\infty}\int_1^te^{-x}\,dx\\[10pt]&=\lim_{t\to+\infty}\left(-e^{-x}\right)\Big|_1^t\\[10pt]&=\lim_{t\to+\infty}\left(-e^{-t}+e^{-1}\right)\\[10pt]&=e^{-1}.\end{aligned}
$$

Since $\int_1^{+\infty}e^{-x}\,dx$ converges, so does $\int_1^{+\infty}\tfrac{1}{xe^x}\,dx.$

### Example: Applying the Comparison Theorem 2

Use the comparison theorem to show that $\int_1^{+\infty}\tfrac{1}{x^p}\,dx$ diverges for all $p<1.$

**Solution**

For $p<1,$ $1/x\le1/(x^p)$ over $[1,+\infty).$ In the first example of this section, we showed that $\int_1^{+\infty}\tfrac{1}{x}\,dx=+\infty.$ Therefore, $\int_1^{+\infty}\tfrac{1}{x^p}\,dx$ diverges for all $p<1.$

{{< multiplechoice
  question="Use a comparison to show that $\int_e^{+\infty}\tfrac{\ln x}{x}\,dx$ diverges. Choose the statement that shows it."
  answer="$\tfrac{\ln x}{x}\ge\tfrac{1}{x}$ on $[e,+\infty),$ and $\int_e^{+\infty}\tfrac{1}{x}\,dx$ diverges"
  hint="Decide how large $\ln x$ is on $[e,+\infty),$ and then which part of the comparison theorem can give divergence."
>}}
$\tfrac{\ln x}{x}\le\ln x$ on $[e,+\infty),$ and $\int_e^{+\infty}\ln x\,dx$ diverges
$\tfrac{\ln x}{x}\le\tfrac{1}{x}$ on $[e,+\infty),$ and $\int_e^{+\infty}\tfrac{1}{x}\,dx$ diverges
$\tfrac{\ln x}{x}\ge\tfrac{1}{x}$ on $[e,+\infty),$ and $\int_e^{+\infty}\tfrac{1}{x}\,dx$ diverges
$\tfrac{\ln x}{x}\ge\tfrac{1}{x^2}$ on $[e,+\infty),$ and $\int_e^{+\infty}\tfrac{1}{x^2}\,dx$ converges
{{< /multiplechoice >}}

### Student Project: Laplace Transforms

In the last few chapters, we have looked at several ways to use integration for solving real-world problems. For this next project, we are going to explore a more advanced application of integration: integral transforms. Specifically, we describe the Laplace transform and some of its properties. The Laplace transform is used in engineering and physics to simplify the computations needed to solve some problems. It takes functions expressed in terms of time and *transforms* them to functions expressed in terms of frequency. It turns out that, in many cases, the computations needed to solve problems in the frequency domain are much simpler than those required in the time domain.

The Laplace transform is defined in terms of an integral as

$$L\{f(t)\}=F(s)=\int_0^{\infty}e^{-st}f(t)\,dt.$$

Note that the input to a Laplace transform is a function of time, $f(t),$ and the output is a function of frequency, $F(s).$ Although many real-world examples require the use of complex numbers (involving the imaginary number $i=\sqrt{-1}$), in this project we limit ourselves to functions of real numbers.

Let’s start with a simple example. Here we calculate the Laplace transform of $f(t)=t$ for $s>0.$ We have

$$L\{t\}=\int_0^{\infty}te^{-st}\,dt.$$

This is an improper integral, so we express it in terms of a limit, which gives

$$L\{t\}=\int_0^{\infty}te^{-st}\,dt=\lim_{z\to\infty}\int_0^zte^{-st}\,dt.$$

Now we use integration by parts to evaluate the integral. Note that we are integrating with respect to $t,$ so we treat the variable $s$ as a constant. We have

$$
\begin{aligned}u&=t&\qquad dv&=e^{-st}\,dt\\[4pt]du&=dt&\qquad v&=-\tfrac{1}{s}e^{-st}.\end{aligned}
$$

Then we obtain

$$
\begin{aligned}\lim_{z\to\infty}\int_0^zte^{-st}\,dt&=\lim_{z\to\infty}\left[\left[-\tfrac{t}{s}e^{-st}\right]\Big|_0^z+\tfrac{1}{s}\int_0^ze^{-st}\,dt\right]\\[10pt]&=\lim_{z\to\infty}\left[\left[-\tfrac{z}{s}e^{-sz}+\tfrac{0}{s}e^{-0s}\right]+\tfrac{1}{s}\int_0^ze^{-st}\,dt\right]\\[10pt]&=\lim_{z\to\infty}\left[\left[-\tfrac{z}{s}e^{-sz}+0\right]-\tfrac{1}{s}\left[\tfrac{e^{-st}}{s}\right]\Big|_0^z\right]\\[10pt]&=\lim_{z\to\infty}\left[\left[-\tfrac{z}{s}e^{-sz}\right]-\tfrac{1}{s^2}\left[e^{-sz}-1\right]\right]\\[10pt]&=\lim_{z\to\infty}\left[-\tfrac{z}{se^{sz}}\right]-\lim_{z\to\infty}\left[\tfrac{1}{s^2e^{sz}}\right]+\lim_{z\to\infty}\tfrac{1}{s^2}\\[10pt]&=0-0+\tfrac{1}{s^2}\\[4pt]&=\tfrac{1}{s^2}.\end{aligned}
$$

*Source note:* the source does not say that $s>0.$ The two limits that are $0$ here are $0$ only then; for $s\le0$ the integral diverges.

1. Calculate the Laplace transform of $f(t)=1.$
2. Calculate the Laplace transform of $f(t)=e^{-3t}.$
3. Calculate the Laplace transform of $f(t)=t^2.$ (Note, you will have to integrate by parts twice.)

Laplace transforms are often used to solve differential equations. Differential equations are not covered in detail until later in this book; but, for now, let’s look at the relationship between the Laplace transform of a function and the Laplace transform of its derivative.

Let’s start with the definition of the Laplace transform. We have

$$L\{f(t)\}=\int_0^{\infty}e^{-st}f(t)\,dt=\lim_{z\to\infty}\int_0^ze^{-st}f(t)\,dt.$$

4. Use integration by parts to evaluate $\lim_{z\to\infty}\int_0^ze^{-st}f(t)\,dt.$ (Let $u=f(t)$ and $dv=e^{-st}\,dt.$)

After integrating by parts and evaluating the limit, you should see that

$$L\{f(t)\}=\frac{f(0)}{s}+\frac{1}{s}\left[L\{f'(t)\}\right].$$

Then,

$$L\{f'(t)\}=sL\{f(t)\}-f(0).$$

Thus, differentiation in the time domain simplifies to multiplication by $s$ in the frequency domain.

The final thing we look at in this project is how the Laplace transforms of $f(t)$ and its antiderivative are related. Let $g(t)=\int_0^tf(u)\,du.$ Then,

$$L\{g(t)\}=\int_0^{\infty}e^{-st}g(t)\,dt=\lim_{z\to\infty}\int_0^ze^{-st}g(t)\,dt.$$

5. Use integration by parts to evaluate $\lim_{z\to\infty}\int_0^ze^{-st}g(t)\,dt.$ (Let $u=g(t)$ and $dv=e^{-st}\,dt.$ Note that, by the way we have defined $g(t),$ $du=f(t)\,dt.$)

As you might expect, you should see that

$$L\{g(t)\}=\frac{1}{s}\cdot L\{f(t)\}.$$

Integration in the time domain simplifies to division by $s$ in the frequency domain.

## Key concepts

- Integrals of functions over infinite intervals are defined in terms of limits.
- Integrals of functions over an interval for which the function has a discontinuity at an endpoint may be defined in terms of limits.
- The convergence or divergence of an improper integral may be determined by comparing it with the value of an improper integral for which the convergence or divergence is known.

## Key equations

| | |
| :--- | :--- |
| **Improper integrals** | $\int_a^{+\infty}f(x)\,dx=\lim\limits_{t\to+\infty}\int_a^tf(x)\,dx$ |
| | $\int_{-\infty}^bf(x)\,dx=\lim\limits_{t\to-\infty}\int_t^bf(x)\,dx$ |
| | $\int_{-\infty}^{+\infty}f(x)\,dx=\int_{-\infty}^0f(x)\,dx+\int_0^{+\infty}f(x)\,dx$ |

## Key terms

- **improper integral** — an integral over an infinite interval or an integral of a function containing an infinite discontinuity on the interval; an improper integral is defined in terms of a limit. The improper integral converges if this limit is a finite real number; otherwise, the improper integral diverges

## Practice

### Evaluate an integral over an infinite interval

{{< multiplechoice
  question="Consider $\int_1^{\infty}xe^{-x}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Write the integral as a limit (as a sum of two integrals if both limits of integration are infinite), find an antiderivative, and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_1^{\infty}xe^{-x}\,dx$ converges. Enter its exact value."
  answer="\frac{2}{e}"
  answerForm="exact"
  answerDisplay="$\tfrac{2}{e}$"
  hint="Integrate by parts with $u=x,$ and use L’Hôpital’s rule for the term that is indeterminate at the upper limit."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_0^{\infty}e^{-x}\cos x\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Write the integral as a limit (as a sum of two integrals if both limits of integration are infinite), find an antiderivative, and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_0^{\infty}e^{-x}\cos x\,dx$ converges. Enter its value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Integrate by parts twice and solve for the original integral before you take the limit."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_0^{\infty}\sin x\,dx.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Write the integral as a limit (as a sum of two integrals if both limits of integration are infinite), find an antiderivative, and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_{-\infty}^{\infty}\tfrac{1}{x^2+1}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Write the integral as a limit (as a sum of two integrals if both limits of integration are infinite), find an antiderivative, and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_{-\infty}^{\infty}\tfrac{1}{x^2+1}\,dx$ converges. Enter its exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="The antiderivative is an inverse trigonometric function; recall what it approaches at each end of the number line."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_{-\infty}^{\infty}\tfrac{x}{(x^2+1)^2}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Write the integral as a limit (as a sum of two integrals if both limits of integration are infinite), find an antiderivative, and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_{-\infty}^{\infty}\tfrac{x}{(x^2+1)^2}\,dx$ converges. Enter its value."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Substitute $u=x^2+1,$ and evaluate the integrals over $(-\infty,0]$ and $[0,\infty)$ separately."
>}}
{{< /followup >}}

{{< fillin
  question="Evaluate $\int_2^{\infty}\tfrac{dx}{(x^2-1)^{3/2}}.$ Enter the exact value."
  answer="-1+\frac{2}{\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$-1+\tfrac{2}{\sqrt{3}}$"
  hint="Use the trigonometric substitution $x=\sec\theta,$ and write the antiderivative in terms of $x$ before you take the limit."
>}}

{{< fillin
  question="Find the area of the region bounded by the curve $y=\tfrac{7}{x^2},$ the $x$-axis, and on the left by $x=1.$"
  answer="7"
  answerForm="decimal"
  answerDisplay="$7$"
  hint="The region has no boundary on the right, so the upper limit of integration is infinite."
>}}

{{< fillin
  question="Find the area under $y=\tfrac{5}{1+x^2}$ in the first quadrant. Enter the exact value."
  answer="\frac{5\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{5\pi}{2}$"
  hint="Decide which values of $x$ the first quadrant covers, and recall the integral that gives an inverse tangent."
>}}

{{< fillin
  question="Find the volume of the solid generated by revolving about the $y$-axis the region under the curve $y=6e^{-2x}$ in the first quadrant. Enter the exact value."
  answer="3\pi"
  answerForm="single-term"
  answerDisplay="$3\pi$"
  hint="Use the shell method, then integrate by parts."
>}}

{{< fillin
  question="A non-negative function is a **probability density function** if it satisfies the following definition: $\int_{-\infty}^{\infty}f(t)\,dt=1.$ The probability that a random variable $x$ lies between $a$ and $b$ is given by $P(a\le x\le b)=\int_a^bf(t)\,dt.$ The function $f(x)=\begin{cases}0&\text{if }x<0\\7e^{-7x}&\text{if }x\ge0\end{cases}$ is a probability density function. Find the probability that $x$ is between 0 and 0.3. Round to four decimal places."
  answer="0.8775"
  answerForm="decimal"
  answerDisplay="$0.8775$"
  hint="Use the piece of the function that applies between the two given numbers, and round only at the end."
>}}

The **Laplace transform** of a continuous function over the interval $[0,\infty)$ is defined by $F(s)=\int_0^{\infty}e^{-sx}f(x)\,dx$ (see the Student Project). This definition is used to solve some important initial-value problems in differential equations, as discussed later. The domain of $F$ is the set of all real numbers $s$ such that the improper integral converges.

{{< fillin
  question="Find the Laplace transform $F$ of $f(x)=1$ for $s>0.$ Enter $F(s)$ in terms of $s.$"
  answer="\frac{1}{s}"
  answerForm="single-fraction reduced-fraction"
  answerDisplay="$\tfrac{1}{s}$"
  hint="Treat $s$ as a constant while you integrate with respect to $x,$ and use $s>0$ when you take the limit."
>}}

{{< fillin
  question="Find the Laplace transform $F$ of $f(x)=\cos(2x)$ for $s>0.$ Enter $F(s)$ in terms of $s.$"
  answer="\frac{s}{s^{2}+4}"
  answerForm="single-fraction reduced-fraction"
  answerDisplay="$\tfrac{s}{s^2+4}$"
  hint="Integrate by parts twice with $s$ held constant, then solve for the original integral."
>}}

### Evaluate an integral over a closed interval with an infinite discontinuity within the interval

{{< multiplechoice
  question="Consider $\int_2^4\tfrac{dx}{(x-3)^2}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_0^2\tfrac{1}{\sqrt{4-x^2}}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_0^2\tfrac{1}{\sqrt{4-x^2}}\,dx$ converges. Enter its exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="The antiderivative is an inverse trigonometric function of $\tfrac{x}{2}.$"
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_0^1\tfrac{\ln x}{\sqrt{x}}\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_0^1\tfrac{\ln x}{\sqrt{x}}\,dx$ converges. Enter its value."
  answer="-4"
  answerForm="decimal"
  answerDisplay="$-4$"
  hint="Integrate by parts with $u=\ln x,$ and use L’Hôpital’s rule for the term that is indeterminate at the lower limit."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_{-2}^2\tfrac{dx}{(1+x)^2}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_0^1\tfrac{dx}{\sqrt[3]{x}}.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_0^1\tfrac{dx}{\sqrt[3]{x}}$ converges. Enter its value."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$1.5$"
  hint="Write the integrand as a power of $x$ and use the power rule."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_{-1}^2\tfrac{dx}{x^3}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_0^3\tfrac{1}{x-1}\,dx.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_3^5\tfrac{5}{(x-4)^2}\,dx.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_0^1\tfrac{dx}{x^{\pi}}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_{-1}^1\tfrac{dx}{\sqrt{1-x^2}}.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_{-1}^1\tfrac{dx}{\sqrt{1-x^2}}$ converges. Enter its exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="The integrand is undefined at both endpoints, so split the interval at a point between them."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Consider $\int_0^1\tfrac{dx}{1-x}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider $\int_0^e\ln(x)\,dx.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Find where in the interval the integrand is undefined. Write the integral as a limit there (as a sum of two integrals if that point is inside the interval, or if there is one at each end), and see whether the limit exists."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="$\int_0^e\ln(x)\,dx$ converges. Enter its value."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Integrate by parts with $dv=dx,$ and evaluate the antiderivative at both limits."
>}}
{{< /followup >}}

{{< fillin
  question="Evaluate the improper integral $\int_0^9\tfrac{dx}{\sqrt{9-x}}.$"
  answer="6"
  answerForm="decimal"
  answerDisplay="$6$"
  hint="Substitute for the expression under the radical, and take a one-sided limit at the endpoint where the integrand is undefined."
>}}

{{< fillin
  question="Evaluate the improper integral $\int_0^3\tfrac{dx}{\sqrt{9-x^2}}.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="Compare the integrand with the derivative of an inverse trigonometric function."
>}}

{{< fillin
  question="Evaluate the improper integral $\int_0^4x\ln(4x)\,dx.$ Enter the exact value."
  answer="8\ln(16)-4"
  answerForm="exact"
  answerDisplay="$8\ln(16)-4$"
  hint="Integrate by parts with $u=\ln(4x),$ and use L’Hôpital’s rule for the limit at the lower endpoint."
>}}

{{< fillin
  question="Evaluate $\int_{0.5}^1\tfrac{dx}{\sqrt{1-x^2}}.$ (Be careful!) Round to three decimal places."
  answer="1.047"
  answerForm="decimal"
  answerDisplay="$1.047$"
  hint="Find where in the interval the integrand is undefined, take the limit there, and round only at the end."
>}}

### Use the comparison theorem to determine whether a definite integral is convergent

{{< multiplechoice
  question="Without integrating, determine whether the integral $\int_1^{\infty}\tfrac{1}{\sqrt{x^3+1}}\,dx$ converges or diverges by comparing the function $f(x)=\tfrac{1}{\sqrt{x^3+1}}$ with $g(x)=\tfrac{1}{\sqrt{x^3}}.$ Does the integral converge or diverge?"
  answer="converges"
  hint="Decide which function is larger on the interval, then whether the integral of the simpler one converges, and see which part of the comparison theorem applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the convergence of $\int_1^{\infty}\tfrac{dx}{\sqrt{x}+1}$ by comparison with $\int_1^{\infty}\tfrac{dx}{2\sqrt{x}}.$ Does the integral converge or diverge?"
  answer="diverges"
  hint="Decide which function is larger on the interval, then whether the integral of the simpler one converges, and see which part of the comparison theorem applies."
>}}
converges
diverges
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use a comparison to determine whether $\int_1^{\infty}\tfrac{dx}{x^2+\sqrt{x}}$ converges or diverges. Choose the statement that settles it."
  answer="$\tfrac{1}{x^2+\sqrt{x}}\le\tfrac{1}{x^2}$ on $[1,\infty),$ and $\int_1^{\infty}\tfrac{1}{x^2}\,dx$ converges"
  hint="Check each inequality on the interval, and then whether the comparison theorem draws a conclusion from a bound on that side."
>}}
$\tfrac{1}{x^2+\sqrt{x}}\le\tfrac{1}{\sqrt{x}}$ on $[1,\infty),$ and $\int_1^{\infty}\tfrac{1}{\sqrt{x}}\,dx$ diverges
$\tfrac{1}{x^2+\sqrt{x}}\le\tfrac{1}{x^2}$ on $[1,\infty),$ and $\int_1^{\infty}\tfrac{1}{x^2}\,dx$ converges
$\tfrac{1}{x^2+\sqrt{x}}\ge\tfrac{1}{\sqrt{x}}$ on $[1,\infty),$ and $\int_1^{\infty}\tfrac{1}{\sqrt{x}}\,dx$ diverges
$\tfrac{1}{x^2+\sqrt{x}}\ge\tfrac{1}{2x^2}$ on $[1,\infty),$ and $\int_1^{\infty}\tfrac{1}{2x^2}\,dx$ converges
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 3.7: Improper Integrals](https://openstax.org/books/calculus-volume-2/pages/3-7-improper-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source graphs are recreated as apfigure specs on the source windows; the curves the source draws without a formula are fitted to one, and the photograph of a busy intersection is omitted. The definitions’ equation numbers are dropped, and cross-references to numbered examples, figures, and equations, one of them in a checkpoint’s hint, are reworded to name the thing or point to it in place. Examples that share a title are numbered. In the examples on $xe^x$ and $x\ln x$ the remark on an indeterminate limit, which the source sets beside the last step, follows the calculation, and in the second of them a long display is broken across lines. The last paragraph of the example on traffic accidents is corrected to agree with its own calculation, and the variable under the first limit of the example on $\tfrac{1}{x^2+4}$ is corrected; the comma that ends the formula for $P(x>a)$ is a period here, and one is added at the end of the calculation that follows it; a period inside the long display of the example on $x\ln x$ is dropped, and a misplaced comma in the project on Laplace transforms is moved. The project’s first transform is stated for $s>0.$ Each checkpoint is an interactive component: a checkpoint that asks for a value and for convergence asks first whether the integral converges and then, where it does, for the value, and the comparison checkpoint asks which comparison shows the result, its hint replaced because the source’s hint states the inequality asked for. Selected end-of-section exercises are adapted into interactive practice in the same way: an exercise whose instructions allow for divergence asks first whether the integral converges. The circumference exercise, for which the source prints no model answer, is not asked, and one item in the comparison group was written for this page. The instruction that every integral of its set has an infinite discontinuity is left out, because some of them do not. The exercises on Laplace transforms state the values of $s$ instead of asking for the domain, the probability exercise carries the definition and the density from the exercise before it, the lower limit the source prints as .5 is written 0.5, and instructions to enter an exact value or to round are added.</small>
