---
title: Linear Approximations and Differentials
description: >-
  The linear approximation of a function at a point, differentials and the change they estimate, and propagated, relative, and percentage error — adapted from OpenStax Calculus Volume 1, Section 4.2.
source_section: "4.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the linear approximation to a function at a point.
- Write the linearization of a given function.
- Draw a graph that illustrates the use of differentials to approximate the change in a quantity.
- Calculate the relative error and percentage error in using a differential approximation.
{{< /callout >}}

We have just seen how derivatives allow us to compare related quantities that are changing over time. In this section, we examine another application of derivatives: the ability to approximate functions locally by linear functions. Linear functions are the easiest functions with which to work, so they provide a useful tool for approximating function values. In addition, the ideas presented in this section are generalized later in the text when we study how to approximate functions by higher-degree polynomials (see [Power Series](/math/calculus-volume-2/06-power-series/)).

## Linear Approximation of a Function at a Point

Consider a function $f$ that is differentiable at a point $x=a.$ Recall that the tangent line to the graph of $f$ at $a$ is given by the equation

$$y=f(a)+f'(a)(x-a).$$

For example, consider the function $f(x)=\tfrac{1}{x}$ at $a=2.$ Since $f$ is differentiable at $x=2$ and $f'(x)=-\tfrac{1}{x^2},$ we see that $f'(2)=-\tfrac{1}{4}.$ Therefore, the tangent line to the graph of $f$ at $a=2$ is given by the equation

$$y=\tfrac{1}{2}-\tfrac{1}{4}(x-2).$$

Graph (a) of the figure below shows a graph of $f(x)=\tfrac{1}{x}$ along with the tangent line to $f$ at $x=2.$ Note that for $x$ near 2, the graph of the tangent line is close to the graph of $f.$ As a result, we can use the equation of the tangent line to approximate $f(x)$ for $x$ near 2. For example, if $x=2.1,$ the $y$ value of the corresponding point on the tangent line is

$$y=\tfrac{1}{2}-\tfrac{1}{4}(2.1-2)=0.475.$$

The actual value of $f(2.1)$ is given by

$$f(2.1)=\tfrac{1}{2.1}\approx0.47619.$$

Therefore, the tangent line gives us a fairly good approximation of $f(2.1)$ (graph (b) of the figure below). However, note that for values of $x$ far from 2, the equation of the tangent line does not give us a good approximation. For example, if $x=10,$ the $y$-value of the corresponding point on the tangent line is

$$y=\tfrac{1}{2}-\tfrac{1}{4}(10-2)=\tfrac{1}{2}-2=-1.5,$$

whereas the value of the function at $x=10$ is $f(10)=0.1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = 1/x for x from 0.25 to 7, falling steeply from (0.25, 4) and leveling off toward the x-axis, with the tangent line y = 1/2 − (1/4)(x − 2) running from (−1, 1.25) down to (7, −0.75) and touching the curve at the marked point (2, 0.5). A small box is drawn around the point of tangency.","caption":"(a)","xMin":-1.5,"xMax":7.6,"yMin":-2.5,"yMax":4.5,"unit":28,"grid":false,"tickLabels":true,"curves":[{"kind":"reciprocal","from":0.25,"to":7,"arrows":false}],"segments":[{"from":[-1,1.25],"to":[7,-0.75]}],"polylines":[{"through":[[1.46,0.14],[2.54,0.14],[2.54,0.89],[1.46,0.89],[1.46,0.14]]}],"points":[{"at":[2,0.5]}],"texts":[{"at":[1.25,3],"text":"f(x) = 1/x","italic":true},{"at":[4.6,-1.35],"text":"y = 1/2 − (1/4)(x − 2)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a close-up with the x-axis numbered from 2.08 to 2.13 and the y-axis from 0.44 to 0.49. The graph of f(x) = 1/x and the tangent line y = 1/2 − (1/4)(x − 2) both fall gently from left to right, the curve just above the line, and a vertical line rises at x = 2.1 to just below them. The point (2.1, 0.47619) on the curve is labeled actual value of f(2.1), and the point (2.1, 0.475) on the tangent line is labeled approximate value of f(2.1). Further labels point to the graph of the function and to the tangent line at x = 2.","caption":"(b)","xMin":2.08,"xMax":2.137,"yMin":0.44,"yMax":0.4915,"xUnit":5500,"yUnit":5500,"grid":false,"tickLabels":true,"xTickStep":0.01,"yTickStep":0.005,"xMarks":[{"at":2.085},{"at":2.095},{"at":2.105},{"at":2.115},{"at":2.125}],"curves":[{"kind":"reciprocal","from":2.08,"to":2.1165,"arrows":false}],"segments":[{"from":[2.08,0.48],"to":[2.13,0.4675]},{"from":[2.1,0.44],"to":[2.1,0.4697]},{"from":[2.0965,0.4832],"to":[2.0995,0.4775],"arrows":"end"},{"from":[2.0915,0.4678],"to":[2.094,0.4722],"arrows":"end"},{"from":[2.1255,0.4838],"to":[2.1185,0.4728],"arrows":"end"},{"from":[2.1205,0.4578],"to":[2.1275,0.4672],"arrows":"end"}],"points":[{"at":[2.1,0.47619],"label":"(2.1, 0.47619)","labelSide":"ne"},{"at":[2.1,0.475],"label":"(2.1, 0.475)","labelSide":"w"}],"texts":[{"at":[2.0955,0.4882],"text":"Actual value of","anchor":"middle"},{"at":[2.0955,0.4853],"text":"f(2.1)","italic":true,"anchor":"middle"},{"at":[2.0905,0.4657],"text":"Approximate","anchor":"middle"},{"at":[2.0905,0.4628],"text":"value of \\mathit{f}(2.1)","anchor":"middle"},{"at":[2.1265,0.4888],"text":"Graph of","anchor":"middle"},{"at":[2.1265,0.4859],"text":"function","anchor":"middle"},{"at":[2.119,0.4555],"text":"Tangent line","anchor":"middle"},{"at":[2.119,0.4526],"text":"at \\mathit{x} = 2","anchor":"middle"},{"at":[2.1255,0.4772],"text":"f(x) = 1/x","italic":true},{"at":[2.1015,0.4648],"text":"y = 1/2 − (1/4)(x − 2)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a) The tangent line to $f(x)=1/x$ at $x=2$ provides a good approximation to $f$ for $x$ near 2. (b) At $x=2.1,$ the value of $y$ on the tangent line to $f(x)=1/x$ is 0.475. The actual value of $f(2.1)$ is $1/2.1,$ which is approximately 0.47619.*

*Source note:* the source's close-up panel labels its fourth numbered tick 2.13; that tick stands at 2.12 and is labeled so here.

In general, for a differentiable function $f,$ the equation of the tangent line to $f$ at $x=a$ can be used to approximate $f(x)$ for $x$ near $a.$ Therefore, we can write

$$f(x)\approx f(a)+f'(a)(x-a)\quad\text{for }x\text{ near }a.$$

We call the linear function

$$L(x)=f(a)+f'(a)(x-a)$$

the **linear approximation**, or **tangent line approximation**, of $f$ at $x=a.$ This function $L$ is also known as the **linearization** of $f$ at $x=a.$

To show how useful the linear approximation can be, we look at how to find the linear approximation for $f(x)=\sqrt{x}$ at $x=9.$

### Example: Linear Approximation of $\sqrt{x}$

Find the linear approximation of $f(x)=\sqrt{x}$ at $x=9$ and use the approximation to estimate $\sqrt{9.1}.$

**Solution**

Since we are looking for the linear approximation at $x=9,$ using the equation for $L(x)$ above we know the linear approximation is given by

$$L(x)=f(9)+f'(9)(x-9).$$

We need to find $f(9)$ and $f'(9).$

$$\begin{array}{lcl}f(x)=\sqrt{x}&\Rightarrow&f(9)=\sqrt{9}=3\\[4pt] f'(x)=\tfrac{1}{2\sqrt{x}}&\Rightarrow&f'(9)=\tfrac{1}{2\sqrt{9}}=\tfrac{1}{6}\end{array}$$

Therefore, the linear approximation is given by

$$L(x)=3+\tfrac{1}{6}(x-9).$$

Using the linear approximation, we can estimate $\sqrt{9.1}$ by writing

$$\sqrt{9.1}=f(9.1)\approx L(9.1)=3+\tfrac{1}{6}(9.1-9)\approx3.0167.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √x for x from 0 to 16, rising from the origin and bending to the right, with its tangent line L(x) = (1/6)x + 3/2 running from about (−1.9, 1.18) to (16, 4.17) and touching the curve at the marked point (9, 3). Near x = 9 the line and the curve nearly coincide.","xMin":-2.5,"xMax":17,"yMin":-1.5,"yMax":7,"unit":22,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"curves":[{"kind":"sqrt","from":0,"to":16,"arrows":false}],"segments":[{"from":[-1.9,1.1833],"to":[16,4.1667]}],"points":[{"at":[9,3],"label":"(9, 3)","labelSide":"nw"}],"texts":[{"at":[13,5.5],"text":"L(x) = (1/6)x + 3/2","italic":true},{"at":[14,2.5],"text":"f(x) = √x","italic":true}]}
{{< /apfigure >}}

*The local linear approximation to $f(x)=\sqrt{x}$ at $x=9$ provides an approximation to $f$ for $x$ near 9.*

**Analysis**

Using a calculator, the value of $\sqrt{9.1}$ to four decimal places is 3.0166. The value given by the linear approximation, 3.0167, is very close to the value obtained with a calculator, so it appears that using this linear approximation is a good way to estimate $\sqrt{x},$ at least for $x$ near $9.$ At the same time, it may seem odd to use a linear approximation when we can just push a few buttons on a calculator to evaluate $\sqrt{9.1}.$ However, how does the calculator evaluate $\sqrt{9.1}?$ The calculator uses an approximation! In fact, calculators and computers use approximations all the time to evaluate mathematical expressions; they just use higher-degree approximations.

{{< fillin
  question="Find the local linear approximation to $f(x)=\sqrt[3]{x}$ at $x=8.$ Enter $L(x)$ with exact coefficients."
  answer="2+\frac{1}{12}(x-8)"
  answerDisplay="$L(x)=2+\tfrac{1}{12}(x-8)$"
  hint="$L(x)=f(a)+f'(a)(x-a)$"
>}}

{{< fillin
  question="Use the local linear approximation to $f(x)=\sqrt[3]{x}$ at $x=8$ to approximate $\sqrt[3]{8.1}$ to five decimal places. Enter the value the linear approximation gives."
  answer="2.00833"
  answerForm="decimal"
  answerDisplay="$\sqrt[3]{8.1}\approx L(8.1)\approx2.00833$"
  hint="Evaluate the linear approximation at $x=8.1,$ not the cube root itself."
>}}

### Example: Linear Approximation of $\sin x$

Find the linear approximation of $f(x)=\sin x$ at $x=\tfrac{\pi}{3}$ and use it to approximate $\sin(62^\circ).$

**Solution**

First we note that since $\tfrac{\pi}{3}$ rad is equivalent to $60^\circ,$ using the linear approximation at $x=\pi/3$ seems reasonable. The linear approximation is given by

$$L(x)=f\left(\tfrac{\pi}{3}\right)+f'\left(\tfrac{\pi}{3}\right)\left(x-\tfrac{\pi}{3}\right).$$

We see that

$$\begin{array}{lcl}f(x)=\sin x&\Rightarrow&f\left(\tfrac{\pi}{3}\right)=\sin\left(\tfrac{\pi}{3}\right)=\tfrac{\sqrt{3}}{2}\\[4pt] f'(x)=\cos x&\Rightarrow&f'\left(\tfrac{\pi}{3}\right)=\cos\left(\tfrac{\pi}{3}\right)=\tfrac{1}{2}\end{array}$$

Therefore, the linear approximation of $f$ at $x=\pi/3$ is given by

$$L(x)=\tfrac{\sqrt{3}}{2}+\tfrac{1}{2}\left(x-\tfrac{\pi}{3}\right).$$

To estimate $\sin(62^\circ)$ using $L,$ we must first convert $62^\circ$ to radians. We have $62^\circ=\tfrac{62\pi}{180}$ radians, so the estimate for $\sin(62^\circ)$ is given by

$$\begin{aligned}\sin(62^\circ)=f\left(\tfrac{62\pi}{180}\right)\approx L\left(\tfrac{62\pi}{180}\right)&=\tfrac{\sqrt{3}}{2}+\tfrac{1}{2}\left(\tfrac{62\pi}{180}-\tfrac{\pi}{3}\right)\\[6pt]&=\tfrac{\sqrt{3}}{2}+\tfrac{1}{2}\left(\tfrac{2\pi}{180}\right)=\tfrac{\sqrt{3}}{2}+\tfrac{\pi}{180}\approx0.88348.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = sin(x) for x from −1 to 5, with its tangent line y = √3/2 + (1/2)(x − π/3) touching it at the marked point (π/3, √3/2). The line rises from about (−1, −0.15) to about (3.3, 2). The sine curve rises from about (−1, −0.83) to its peak near x = 1.57, then falls through the x-axis near 3.14 toward −1 near x = 5.","xMin":-1.5,"xMax":5.5,"yMin":-1.5,"yMax":2.5,"unit":50,"grid":false,"tickLabels":true,"curves":[{"kind":"sine","from":-0.98,"to":5.02,"arrows":false}],"segments":[{"from":[-0.98,-0.1476],"to":[3.31,1.9974]}],"points":[{"at":[1.0472,0.866],"label":"(π/3, √3/2)","labelSide":"n","labelNudge":[-14,-10]}],"texts":[{"at":[3.6,0.45],"text":"f(x) = sin(x)","italic":true},{"at":[4.2,1.75],"text":"y = √3/2 + (1/2)(x − π/3)","italic":true}]}
{{< /apfigure >}}

*The linear approximation to $f(x)=\sin x$ at $x=\pi/3$ provides an approximation to $\sin x$ for $x$ near $\pi/3.$*

{{< fillin
  question="Find the linear approximation for $f(x)=\cos x$ at $x=\tfrac{\pi}{2}.$ Enter $L(x)$ with exact coefficients."
  answer="-x+\frac{\pi}{2}"
  answerForm="no-like-terms"
  answerDisplay="$L(x)=-x+\tfrac{\pi}{2}$"
  hint="$L(x)=f(a)+f'(a)(x-a)$"
>}}

Linear approximations may be used in estimating roots and powers. In the next example, we find the linear approximation for $f(x)=(1+x)^n$ at $x=0,$ which can be used to estimate roots and powers for real numbers near 1. The same idea can be extended to a function of the form $f(x)=(m+x)^n$ to estimate roots and powers near a different number $m.$

### Example: Approximating Roots and Powers

Find the linear approximation of $f(x)=(1+x)^n$ at $x=0.$ Use this approximation to estimate $(1.01)^3.$

**Solution**

The linear approximation at $x=0$ is given by

$$L(x)=f(0)+f'(0)(x-0).$$

Because

$$\begin{array}{lcl}f(x)=(1+x)^n&\Rightarrow&f(0)=1\\[4pt] f'(x)=n(1+x)^{n-1}&\Rightarrow&f'(0)=n,\end{array}$$

the linear approximation is given by

$$L(x)=1+n(x-0)=1+nx.$$

We can approximate $(1.01)^3$ by evaluating $L(0.01)$ when $n=3.$ We conclude that

$$(1.01)^3=f(0.01)\approx L(0.01)=1+3(0.01)=1.03.$$

*Source note:* the source writes $(1.01)^3=f(1.01);$ since $f(x)=(1+x)^3,$ it reads $f(0.01)$ here.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = (1 + x)³ for x from about −2 to 0.4, an S-shaped curve that rises from about (−2, −0.94), flattens at (−1, 0), and climbs steeply through (0, 1), with the line L(x) = 1 + 3x running from (−0.67, −1) to about (0.65, 2.95) and touching the curve at the marked point (0, 1). A small box is drawn around the point of tangency.","caption":"(a)","xMin":-2.3,"xMax":2.4,"yMin":-1.4,"yMax":3.3,"unit":55,"grid":false,"tickLabels":true,"polynomials":[{"coeffs":[1,3,3,1],"from":-1.98,"to":0.43,"arrows":false}],"segments":[{"from":[-0.6667,-1],"to":[0.65,2.95]}],"polylines":[{"through":[[-0.27,0.8],[0.29,0.8],[0.29,1.22],[-0.27,1.22],[-0.27,0.8]]}],"points":[{"at":[0,1],"label":"(0, 1)","labelSide":"ne","labelNudge":[12,-6]}],"texts":[{"at":[1.05,2.7],"text":"L(x) = 1 + 3x","italic":true},{"at":[-1.5,0.7],"text":"f(x) = (1 + x)³","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a close-up with the x-axis numbered from 0.008 to 0.012 and the y-axis from 1.028 to 1.032. The graph of f(x) = (1 + x)³ and the line L(x) = 1 + 3x rise steeply side by side, the curve just to the left of the line. The point (0.01, 1.030301) on the curve and the point (0.01, 1.03) on the line are marked.","caption":"(b)","xMin":0.008,"xMax":0.0122,"yMin":1.028,"yMax":1.0322,"xUnit":55000,"yUnit":55000,"xTickGrouping":false,"yTickGrouping":false,"grid":false,"tickLabels":true,"xTickStep":0.001,"yTickStep":0.0005,"xMarks":[{"at":0.0085},{"at":0.0095},{"at":0.0105},{"at":0.0115}],"polynomials":[{"coeffs":[1,3,3,1],"from":0.00923,"to":0.0107,"arrows":false}],"segments":[{"from":[0.009333,1.028],"to":[0.010733,1.0322]}],"points":[{"at":[0.01,1.030301],"label":"(0.01, 1.030301)","labelSide":"w"},{"at":[0.01,1.03],"label":"(0.01, 1.03)","labelSide":"e"}],"texts":[{"at":[0.0099,1.0316],"text":"f(x) = (1 + x)³","italic":true,"anchor":"end"},{"at":[0.0113,1.0312],"text":"L(x) = 1 + 3x","italic":true}]}
{{< /apfigure >}}

*(a) The linear approximation of $f(x)$ at $x=0$ is $L(x).$ (b) The actual value of $1.01^3$ is 1.030301. The linear approximation of $f(x)$ at $x=0$ estimates $1.01^3$ to be 1.03.*

{{< fillin
  question="Find the linear approximation of $f(x)=(1+x)^4$ at $x=0$ without using the result from the preceding example."
  answer="1+4x"
  answerDisplay="$L(x)=1+4x$"
  hint="$f'(x)=4(1+x)^3$"
>}}

## Differentials

We have seen that linear approximations can be used to estimate function values. They can also be used to estimate the amount a function value changes as a result of a small change in the input. To discuss this more formally, we define a related concept: **differentials**. Differentials provide us with a way of estimating the amount a function changes as a result of a small change in input values.

When we first looked at derivatives, we used the Leibniz notation $dy/dx$ to represent the derivative of $y$ with respect to $x.$ Although we used the expressions $dy$ and $dx$ in this notation, they did not have meaning on their own. Here we see a meaning to the expressions $dy$ and $dx.$ Suppose $y=f(x)$ is a differentiable function. Let $dx$ be an independent variable that can be assigned any nonzero real number, and define the dependent variable $dy$ by

$$dy=f'(x)dx.$$

It is important to notice that $dy$ is a function of both $x$ and $dx.$ The expressions $dy$ and $dx$ are called *differentials*. We can divide both sides of the equation $dy=f'(x)dx$ by $dx,$ which yields

$$\tfrac{dy}{dx}=f'(x).$$

This is the familiar expression we have used to denote a derivative. The equation $dy=f'(x)dx$ is known as the **differential form** of the equation $\tfrac{dy}{dx}=f'(x).$

### Example: Computing differentials

For each of the following functions, find $dy$ and evaluate when $x=3$ and $dx=0.1.$

a. $y=x^2+2x$

b. $y=\cos x$

**Solution**

The key step is calculating the derivative. When we have that, we can obtain $dy$ directly.

a. Since $f(x)=x^2+2x,$ we know $f'(x)=2x+2,$ and therefore

$$dy=(2x+2)dx.$$

When $x=3$ and $dx=0.1,$

$$dy=(2\cdot3+2)(0.1)=0.8.$$

b. Since $f(x)=\cos x,$ $f'(x)=-\sin(x).$ This gives us

$$dy=-\sin x\,dx.$$

When $x=3$ and $dx=0.1,$

$$dy=-\sin(3)(0.1)=-0.1\sin(3).$$

{{< fillin
  question="For $y=e^{x^2},$ find $dy.$"
  answer="2xe^{x^{2}}dx"
  answerForm="differential"
  answerDisplay="$dy=2xe^{x^2}dx$"
  hint="$dy=f'(x)dx$"
>}}

We now connect differentials to linear approximations. Differentials can be used to estimate the change in the value of a function resulting from a small change in input values. Consider a function $f$ that is differentiable at point $a.$ Suppose the input $x$ changes by a small amount. We are interested in how much the output $y$ changes. If $x$ changes from $a$ to $a+dx,$ then the change in $x$ is $dx$ (also denoted $\Delta x),$ and the change in $y$ is given by

$$\Delta y=f(a+dx)-f(a).$$

Instead of calculating the exact change in $y,$ however, it is often easier to approximate the change in $y$ by using a linear approximation. For $x$ near $a,$ $f(x)$ can be approximated by the linear approximation

$$L(x)=f(a)+f'(a)(x-a).$$

Therefore, if $dx$ is small,

$$f(a+dx)\approx L(a+dx)=f(a)+f'(a)(a+dx-a).$$

That is,

$$f(a+dx)-f(a)\approx L(a+dx)-f(a)=f'(a)dx.$$

In other words, the actual change in the function $f$ if $x$ increases from $a$ to $a+dx$ is approximately the difference between $L(a+dx)$ and $f(a),$ where $L(x)$ is the linear approximation of $f$ at $a.$ By definition of $L(x),$ this difference is equal to $f'(a)dx.$ In summary,

$$\Delta y=f(a+dx)-f(a)\approx L(a+dx)-f(a)=f'(a)dx=dy.$$

Therefore, we can use the differential $dy=f'(a)dx$ to approximate the change in $y$ if $x$ increases from $x=a$ to $x=a+dx.$ We can see this in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = f(x) that runs flat along the x-axis from just left of the origin and then bends upward, with its tangent line y = L(x) touching it at the marked point (a, f(a)). The x-axis is marked at a and at a + dx, with dashed verticals from those marks and a dashed double arrow between them labeled dx. Above a + dx the point (a + dx, f(a + dx)) on the curve and the point (a + dx, L(a + dx)) on the tangent line are marked; the line lies below the curve there. Dashed horizontals run right from f(a), from L(a + dx), and from f(a + dx). A dashed double arrow from the height f(a) up to L(a + dx) is labeled dy = f′(a)dx, and a longer dashed double arrow farther right, from f(a) up to f(a + dx), is labeled Δy = f(a + dx) − f(a).","xMin":-1.2,"xMax":14,"yMin":-1,"yMax":6.3,"unit":30,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0,0,0.09591224,-0.00068072],"from":0,"to":7.9,"arrows":false}],"segments":[{"from":[-0.9,0],"to":[0,0]},{"from":[1.17,-0.613],"to":[9,5.2078]},{"from":[4.05,0],"to":[4.05,1.528],"dashed":true},{"from":[6.4,0],"to":[6.4,3.7501],"dashed":true},{"from":[4.05,1.528],"to":[9.7,1.528],"dashed":true},{"from":[6.4,3.7501],"to":[9.7,3.7501],"dashed":true},{"from":[6.4,3.275],"to":[7.3,3.275],"dashed":true},{"from":[4.05,1.15],"to":[6.4,1.15],"dashed":true,"arrows":true},{"from":[6.9,1.528],"to":[6.9,3.275],"dashed":true,"arrows":true},{"from":[9.7,1.528],"to":[9.7,3.7501],"dashed":true,"arrows":true}],"points":[{"at":[4.05,1.528],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"nw"},{"at":[6.4,3.7501],"label":"(\\mathit{a} + \\mathit{dx}, \\mathit{f}(\\mathit{a} + \\mathit{dx}))","labelSide":"w","labelNudge":[-4,-14]},{"at":[6.4,3.275],"label":"(\\mathit{a} + \\mathit{dx}, \\mathit{L}(\\mathit{a} + \\mathit{dx}))","labelSide":"w","labelNudge":[-20,0]}],"xMarks":[{"at":4.05,"label":"a"},{"at":6.4,"label":"a + dx"}],"texts":[{"at":[5.225,0.65],"text":"dx","italic":true,"anchor":"middle"},{"at":[7.05,2.3],"text":"dy = f′(a)dx","italic":true,"anchor":"start","fontSize":11},{"at":[10.05,2.55],"text":"Δy = f(a + dx) − f(a)","italic":true,"anchor":"start"},{"at":[6.1,5.1],"text":"y = f(x)","italic":true,"anchor":"middle"},{"at":[10.4,4.9],"text":"y = L(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The differential $dy=f'(a)dx$ is used to approximate the actual change in $y$ if $x$ increases from $a$ to $a+dx.$*

We now take a look at how to use differentials to approximate the change in the value of the function that results from a small change in the value of the input. Note the calculation with differentials is much simpler than calculating actual values of functions and the result is very close to what we would obtain with the more exact calculation.

### Example: Approximating Change with Differentials

Let $y=x^2+2x.$ Compute $\Delta y$ and $dy$ at $x=3$ if $dx=0.1.$

**Solution**

The actual change in $y$ if $x$ changes from $x=3$ to $x=3.1$ is given by

$$\Delta y=f(3.1)-f(3)=[(3.1)^2+2(3.1)]-[3^2+2(3)]=0.81.$$

The approximate change in $y$ is given by $dy=f'(3)dx.$ Since $f'(x)=2x+2,$ we have

$$dy=f'(3)dx=(2(3)+2)(0.1)=0.8.$$

{{< fillin
  question="For $y=x^2+2x,$ find $\Delta y$ at $x=3$ if $dx=0.2.$"
  answer="1.64"
  answerForm="decimal-or-fraction"
  answerDisplay="$\Delta y=1.64$"
  hint="$\Delta y=f(3.2)-f(3)$"
>}}

{{< fillin
  question="For $y=x^2+2x,$ find $dy$ at $x=3$ if $dx=0.2.$"
  answer="1.6"
  answerForm="decimal-or-fraction"
  answerDisplay="$dy=1.6$"
  hint="$dy=f'(3)dx$"
>}}

## Calculating the Amount of Error

Any type of measurement is prone to a certain amount of error. In many applications, certain quantities are calculated based on measurements. For example, the area of a circle is calculated by measuring the radius of the circle. An error in the measurement of the radius leads to an error in the computed value of the area. Here we examine this type of error and study how differentials can be used to estimate the error.

Consider a function $f$ with an input that is a measured quantity. Suppose the exact value of the measured quantity is $a,$ but the measured value is $a+dx.$ We say the measurement error is $dx$ (or $\Delta x).$ As a result, an error occurs in the calculated quantity $f(x).$ This type of error is known as a **propagated error** and is given by

$$\Delta y=f(a+dx)-f(a).$$

Since all measurements are prone to some degree of error, we do not know the exact value of a measured quantity, so we cannot calculate the propagated error exactly. However, given an estimate of the accuracy of a measurement, we can use differentials to approximate the propagated error $\Delta y.$ Specifically, if $f$ is a differentiable function at $a,$ the propagated error is

$$\Delta y\approx dy=f'(a)dx.$$

Unfortunately, we do not know the exact value $a.$ However, we can use the measured value $a+dx,$ and estimate

$$\Delta y\approx dy\approx f'(a+dx)dx.$$

In the next example, we look at how differentials can be used to estimate the error in calculating the volume of a box if we assume the measurement of the side length is made with a certain amount of accuracy.

### Example: Volume of a Cube

Suppose the side length of a cube is measured to be 5 cm with an accuracy of 0.1 cm.

a. Use differentials to estimate the error in the computed volume of the cube.

b. Compute the volume of the cube if the side length is (i) 4.9 cm and (ii) 5.1 cm to compare the estimated error with the actual potential error.

**Solution**

a. The measurement of the side length is accurate to within $\pm0.1$ cm. Therefore,

$$-0.1\le dx\le0.1.$$

The volume of a cube is given by $V=x^3,$ which leads to

$$dV=3x^2dx.$$

Using the measured side length of 5 cm, we can estimate that

$$-3(5)^2(0.1)\le dV\le3(5)^2(0.1).$$

Therefore,

$$-7.5\le dV\le7.5.$$

b. If the side length is actually 4.9 cm, then the volume of the cube is

$$V(4.9)=(4.9)^3=117.649\text{ cm}^3.$$

If the side length is actually 5.1 cm, then the volume of the cube is

$$V(5.1)=(5.1)^3=132.651\text{ cm}^3.$$

Therefore, the actual volume of the cube is between 117.649 and 132.651. Since the side length is measured to be 5 cm, the computed volume is $V(5)=5^3=125.$ Therefore, the error in the computed volume is

$$117.649-125\le\Delta V\le132.651-125.$$

That is,

$$-7.351\le\Delta V\le7.651.$$

We see the estimated error $dV$ is relatively close to the actual potential error in the computed volume.

{{< fillin
  question="Estimate the error in the computed volume of a cube if the side length is measured to be 6 cm with an accuracy of 0.2 cm. Enter the bound on the error in cubic centimeters."
  answer="21.6"
  answerForm="decimal-or-fraction"
  answerDisplay="The volume measurement is accurate to within $21.6\text{ cm}^3.$"
  hint="$dV=3x^2dx$"
>}}

The measurement error $dx$ $(=\Delta x)$ and the propagated error $\Delta y$ are absolute errors. We are typically interested in the size of an error relative to the size of the quantity being measured or calculated. Given an absolute error $\Delta q$ for a particular quantity, we define the **relative error** as $\tfrac{\Delta q}{q},$ where $q$ is the actual value of the quantity. The **percentage error** is the relative error expressed as a percentage. For example, if we measure the height of a ladder to be 63 in. when the actual height is 62 in., the absolute error is 1 in. but the relative error is $\tfrac{1}{62}\approx0.016,$ or $1.6\%.$ By comparison, if we measure the width of a piece of cardboard to be 8.25 in. when the actual width is 8 in., our absolute error is $\tfrac{1}{4}$ in., whereas the relative error is $\tfrac{0.25}{8}=\tfrac{1}{32},$ or $3.1\%.$ Therefore, the percentage error in the measurement of the cardboard is larger, even though 0.25 in. is less than 1 in.

### Example: Relative and Percentage Error

An astronaut using a camera measures the radius of Earth as 4,000 mi with an error of $\pm80$ mi. Let’s use differentials to estimate the relative and percentage error of using this radius measurement to calculate the volume of Earth, assuming the planet is a perfect sphere.

**Solution**

If the measurement of the radius is accurate to within $\pm80,$ we have

$$-80\le dr\le80.$$

Since the volume of a sphere is given by $V=\left(\tfrac{4}{3}\right)\pi r^3,$ we have

$$dV=4\pi r^2dr.$$

Using the measured radius of 4,000 mi, we can estimate

$$-4\pi(4{,}000)^2(80)\le dV\le4\pi(4{,}000)^2(80).$$

To estimate the relative error, consider $\tfrac{dV}{V}.$ Since we do not know the exact value of the volume $V,$ use the measured radius $r=4{,}000\text{ mi}$ to estimate $V.$ We obtain $V\approx\left(\tfrac{4}{3}\right)\pi(4{,}000)^3.$ Therefore the relative error satisfies

$$\tfrac{-4\pi(4{,}000)^2(80)}{4\pi(4{,}000)^3/3}\le\tfrac{dV}{V}\le\tfrac{4\pi(4{,}000)^2(80)}{4\pi(4{,}000)^3/3},$$

which simplifies to

$$-0.06\le\tfrac{dV}{V}\le0.06.$$

The relative error is 0.06 and the percentage error is $6\%.$

{{< fillin
  question="Determine the percentage error in the computed volume of Earth if its radius is measured to be 3,950 mi with an error of $\pm100$ mi. Round to 1 decimal place. Enter the percentage, including the % sign."
  answer="7.6\%"
  answerForm="percent"
  answerDisplay="$7.6\%$"
  hint="Use the fact that $dV=4\pi r^2dr$ to find $dV/V.$"
>}}

## Key concepts

- A differentiable function $y=f(x)$ can be approximated at $a$ by the linear function $L(x)=f(a)+f'(a)(x-a).$
- For a function $y=f(x),$ if $x$ changes from $a$ to $a+dx,$ then $dy=f'(x)dx$ is an approximation for the change in $y.$ The actual change in $y$ is $\Delta y=f(a+dx)-f(a).$
- A measurement error $dx$ can lead to an error in a calculated quantity $f(x).$ The error in the calculated quantity is known as the **propagated error**. The propagated error can be estimated by $dy\approx f'(x)dx.$
- To estimate the relative error of a particular quantity $q,$ we estimate $\tfrac{\Delta q}{q}.$

## Key equations

| | |
| :--- | :--- |
| **Linear approximation** | $L(x)=f(a)+f'(a)(x-a)$ |
| **A differential** | $dy=f'(x)dx.$ |

## Key terms

- **differential** — the differential $dx$ is an independent variable that can be assigned any nonzero real number; the differential $dy$ is defined to be $dy=f'(x)dx$
- **differential form** — given a differentiable function $y=f(x),$ the equation $dy=f'(x)dx$ is the differential form of the derivative of $y$ with respect to $x$
- **linear approximation** — the linear function $L(x)=f(a)+f'(a)(x-a)$ is the linear approximation of $f$ at $x=a$
- **percentage error** — the relative error expressed as a percentage
- **propagated error** — the error that results in a calculated quantity $f(x)$ resulting from a measurement error $dx$
- **relative error** — given an absolute error $\Delta q$ for a particular quantity, $\tfrac{\Delta q}{q}$ is the relative error.
- **tangent line approximation (linearization)** — since the linear approximation of $f$ at $x=a$ is defined using the equation of the tangent line, the linear approximation of $f$ at $x=a$ is also known as the tangent line approximation to $f$ at $x=a$

*Source note:* the source's entry for differential form reads “given a differentiable function $y=f'(x)$”; the function is $y=f(x),$ as in the section's definition of the differential, and the entry is written so here.

## Practice

### Describe the linear approximation to a function at a point

{{< multiplechoice
  question="Determine the necessary conditions such that the linear approximation function is constant. Choose the condition."
  answer="$f'(a)=0$"
  hint="Write out $L(x)=f(a)+f'(a)(x-a)$ and check, for each condition, whether the value of $L$ still depends on $x.$"
>}}
$f(a)=0$
$f'(a)=0$
$f'(a)=1$
$f''(a)=0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="When is the linear approximation exact?"
  answer="when $y=f(x)$ is linear or constant"
  hint="Under each condition, compare the graph of $f$ with its tangent line at $a:$ exact means equal at every $x,$ not only near $a.$"
>}}
when $y=f(x)$ is differentiable at $a$
when $x$ is close to $a$
when $y=f(x)$ is linear or constant
when $y=f(x)$ is approximately linear near $a$
{{< /multiplechoice >}}

For the following exercises, compute the values given within 0.01 by deciding on the appropriate $f(x)$ and $a,$ and evaluating $L(x)=f(a)+f'(a)(x-a).$ Check your answer using a calculator.

{{< fillin
  question="$\sin(0.02).$ Enter the value the linear approximation gives."
  answer="0.02"
  answerForm="decimal-or-fraction"
  answerDisplay="$\sin(0.02)\approx0.02$"
  hint="Take $f(x)=\sin x$ and choose a nearby $a$ at which $\sin a$ and $\cos a$ are known exactly."
>}}

{{< fillin
  question="$(15.99)^{1/4}.$ Enter the value the linear approximation gives."
  answer="1.9996875"
  answerForm="decimal-or-fraction"
  answerDisplay="$(15.99)^{1/4}\approx1.9996875$"
  hint="Take $f(x)=x^{1/4}$ and choose a nearby $a$ whose fourth root is a whole number."
>}}

{{< fillin
  question="$\sin(3.14).$ Enter the value the linear approximation gives. Round to 6 decimal places."
  answer="0.001593"
  answerForm="decimal"
  answerDisplay="$\sin(3.14)\approx0.001593$"
  hint="Take $f(x)=\sin x$ and choose the nearby $a$ at which $\sin a$ and $\cos a$ are known exactly."
>}}

### Write the linearization of a given function

For the following exercises, find the linear approximation $L(x)$ to $y=f(x)$ near $x=a$ for the function.

{{< fillin
  question="$f(x)=\sin x,$ $a=\tfrac{\pi}{2}$"
  answer="1+0x"
  answerDisplay="$L(x)=1$"
  hint="Find $f(a)$ and $f'(a),$ then substitute them into $L(x)=f(a)+f'(a)(x-a).$"
>}}

{{< fillin
  question="$f(x)=\sin^2x,$ $a=0$"
  answer="0x"
  answerDisplay="$L(x)=0$"
  hint="Find $f(a)$ and $f'(a)$ (the chain rule gives $f'$), then substitute them into $L(x)=f(a)+f'(a)(x-a).$"
>}}

For the following exercises, determine the appropriate $f(x)$ and $a,$ and evaluate $L(x)=f(a)+f'(a)(x-a).$ Calculate the numerical error in the linear approximations that follow.

{{< fillin
  question="$\cos(0.01).$ Enter the value the linear approximation gives."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$\cos(0.01)\approx1$"
  hint="Take $f(x)=\cos x$ and choose a nearby $a$ at which $\cos a$ and $\sin a$ are known exactly."
>}}

{{< fillin
  question="$\cos(0.01).$ Enter the numerical error, the distance between the linear approximation and the calculator value of $\cos(0.01).$ Round to 5 decimal places."
  answer="0.00005"
  answerForm="decimal"
  answerDisplay="error $\approx0.00005$"
  hint="Subtract the calculator value from the value the linear approximation gives, and take its size."
>}}

{{< fillin
  question="$(1.01)^{-3}.$ Enter the value the linear approximation gives."
  answer="0.97"
  answerForm="decimal-or-fraction"
  answerDisplay="$(1.01)^{-3}\approx0.97$"
  hint="Take $f(x)=(1+x)^{-3}$ at $a=0,$ or $f(x)=x^{-3}$ at $a=1.$"
>}}

{{< fillin
  question="$(1.01)^{-3}.$ Enter the numerical error, the distance between the linear approximation and the calculator value of $(1.01)^{-3}.$ Round to 4 decimal places."
  answer="0.0006"
  answerForm="decimal"
  answerDisplay="error $\approx0.0006$"
  hint="Subtract the value the linear approximation gives from the calculator value, and take its size."
>}}

{{< fillin
  question="$\sqrt{8.99}.$ Enter the exact value the linear approximation gives, as a fraction."
  answer="\frac{1799}{600}"
  answerForm="fraction lowest-terms"
  answerDisplay="$\sqrt{8.99}\approx3-\tfrac{1}{600}=\tfrac{1{,}799}{600}$"
  hint="Take $f(x)=\sqrt{x}$ and choose a nearby $a$ that is a perfect square."
>}}

{{< fillin
  question="$\sqrt{8.99}.$ Enter the numerical error, the distance between the linear approximation and the calculator value of $\sqrt{8.99},$ in scientific notation with four significant figures."
  answer="4.632\times10^{-7}"
  answerForm="scientific-notation"
  answerDisplay="error $\approx4.632\times10^{-7}$"
  hint="Subtract the calculator value from the value the linear approximation gives, carrying enough decimal places to see where they differ."
>}}

### Draw a graph that illustrates the use of differentials to approximate the change in a quantity

For the following exercises, find the differential of the function.

{{< fillin
  question="$y=x\cos x$"
  answer="(\cos x-x\sin x)dx"
  answerForm="differential"
  answerDisplay="$dy=(\cos x-x\sin x)dx$"
  hint="Use the product rule to find $\tfrac{dy}{dx},$ then write $dy=f'(x)dx.$"
>}}

{{< fillin
  question="$y=\tfrac{x^2+2}{x-1}$"
  answer="(\frac{x^{2}-2x-2}{(x-1)^{2}})dx"
  answerForm="differential"
  answerDisplay="$dy=\left(\tfrac{x^2-2x-2}{(x-1)^2}\right)dx$"
  hint="Use the quotient rule to find $\tfrac{dy}{dx},$ then write $dy=f'(x)dx.$"
>}}

For the following exercises, find the differential and evaluate for the given $x$ and $dx.$

{{< fillin
  question="$y=\tfrac{1}{x+1},$ $x=1,$ $dx=0.25.$ Find the differential $dy.$ Enter $dy$ in terms of $x$ and $dx.$"
  answer="-\frac{1}{(x+1)^{2}}dx"
  answerForm="differential"
  answerDisplay="$dy=-\tfrac{1}{(x+1)^2}dx$"
  hint="Differentiate $y,$ then write $dy=f'(x)dx.$"
>}}

{{< fillin
  question="$y=\tfrac{1}{x+1},$ $x=1,$ $dx=0.25.$ Evaluate $dy$ for the given $x$ and $dx.$"
  answer="-\frac{1}{16}"
  answerForm="decimal-or-fraction"
  answerDisplay="$dy=-\tfrac{1}{16}$"
  hint="Substitute the given $x$ and $dx$ into the differential."
>}}

{{< fillin
  question="$y=\tfrac{3x^2+2}{\sqrt{x+1}},$ $x=0,$ $dx=0.1.$ Find the differential $dy.$ Enter $dy$ in terms of $x$ and $dx.$"
  answer="\frac{9x^{2}+12x-2}{2(x+1)^{3/2}}dx"
  answerForm="differential"
  answerDisplay="$dy=\tfrac{9x^2+12x-2}{2(x+1)^{3/2}}dx$"
  hint="Use the quotient rule, writing $\sqrt{x+1}$ as $(x+1)^{1/2},$ then write $dy=f'(x)dx.$"
>}}

{{< fillin
  question="$y=\tfrac{3x^2+2}{\sqrt{x+1}},$ $x=0,$ $dx=0.1.$ Evaluate $dy$ for the given $x$ and $dx.$"
  answer="-0.1"
  answerForm="decimal-or-fraction"
  answerDisplay="$dy=-0.1$"
  hint="Substitute the given $x$ and $dx$ into the differential."
>}}

{{< fillin
  question="$y=x^3+2x+\tfrac{1}{x},$ $x=1,$ $dx=0.05.$ Find the differential $dy.$ Enter $dy$ in terms of $x$ and $dx.$"
  answer="(3x^{2}+2-\frac{1}{x^{2}})dx"
  answerForm="differential"
  answerDisplay="$dy=\left(3x^2+2-\tfrac{1}{x^2}\right)dx$"
  hint="Differentiate $y$ term by term, writing $\tfrac{1}{x}$ as $x^{-1},$ then write $dy=f'(x)dx.$"
>}}

{{< fillin
  question="$y=x^3+2x+\tfrac{1}{x},$ $x=1,$ $dx=0.05.$ Evaluate $dy$ for the given $x$ and $dx.$"
  answer="0.2"
  answerForm="decimal-or-fraction"
  answerDisplay="$dy=0.2$"
  hint="Substitute the given $x$ and $dx$ into the differential."
>}}

For the following exercises, find the change in volume $dV$ or in surface area $dA.$

{{< fillin
  question="$dA$ if the sides of a cube change from $x$ to $x+dx.$"
  answer="12xdx"
  answerForm="differential"
  answerDisplay="$dA=12x\,dx$"
  hint="Write the surface area of a cube with side $x$ as a function of $x,$ then use $dA=A'(x)dx.$"
>}}

{{< fillin
  question="$dV$ if a circular cylinder of height 3 changes from $r=2$ to $r=1.9\text{ cm}.$ Enter the exact value in cubic centimeters."
  answer="-1.2\pi"
  answerForm="no-like-terms"
  answerDisplay="$dV=-1.2\pi\text{ cm}^3$"
  hint="Write the volume of the cylinder as a function of $r$ alone, then use $dV=V'(r)dr$ with $dr$ the change in the radius."
>}}

{{< fillin
  question="A pool has a rectangular base of 10 ft by 20 ft and a depth of 6 ft. What is the change in volume if you only fill it up to 5.5 ft? Enter the change in volume in cubic feet, negative if the volume decreases."
  answer="-100"
  answerForm="decimal-or-fraction"
  answerDisplay="$-100\text{ ft}^3$"
  hint="Write the volume of water as a function of the depth $h,$ then use $dV=V'(h)dh$ with $dh$ the change in depth."
>}}

### Calculate the relative error and percentage error in using a differential approximation

{{< fillin
  question="The radius of a circle is measured to be 20 cm with an error of $\pm0.5$ cm. Use differentials to estimate the relative error in the computed area of the circle."
  answer="0.05"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{dA}{A}\approx0.05$"
  hint="Find $dA$ for the area $A=\pi r^2,$ then divide it by $A$ at the measured radius."
>}}

{{< fillin
  question="The side length of a cube is measured to be 4 in. with an error of $\pm0.02$ in. Use differentials to estimate the percentage error in the computed volume of the cube. Enter the percentage, including the % sign."
  answer="1.5\%"
  answerForm="percent"
  answerDisplay="$1.5\%$"
  hint="Estimate $\tfrac{dV}{V}$ at the measured side length, then express that relative error as a percentage."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.2: Linear Approximations and Differentials](https://openstax.org/books/calculus-volume-1/pages/4-2-linear-approximations-and-differentials) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec, and the curve of the differential figure is fitted to a formula read off the source art. In the two close-up panels the axis break is drawn as an unbroken axis, the arrow joining the box in each panel (a) to its close-up is dropped, and the close-up of $(1+x)^3$ numbers its $x$-axis at thousandths where the source labels the half-thousandths; the close-up of $1/x$ labels a tick the source mislabels (a note marks it). The label “Tangent line of $x=2$” in the close-up of $1/x$ reads “at $x=2.$” The equation numbers are dropped, and cross-references to numbered figures and equations are reworded to point to them in place; three sentences that cite the example's figure where the equation after them is meant (“the linear approximation is given by Figure 4.8.”) end at the equation. The glossary entry for differential form, which names the function $y=f'(x),$ is written with $y=f(x)$ (a note marks it). Each checkpoint is an interactive component; the linear approximation and the value of the cube root, and $\Delta y$ and $dy,$ are asked as separate items, and the checkpoint on the radius of Earth says that the percentage error is that of the computed volume, as its hint shows. The link to the later chapter on power series goes to this site’s own chapter, and $\tfrac{1}{62}$ is written $\approx0.016$ where the source has an equals sign. Selected end-of-section exercises are adapted into interactive practice; the [T] technology marker is dropped. The condition for a constant linear approximation and the case in which the approximation is exact are asked as multiple choice, and the graphs the source asks for as proof are not asked. Instructions to round or to enter an exact value, a fraction, scientific notation, a unit, or the sign of a change are added, and the numerical error is asked as the distance between the approximation and the calculator value. The exercise on the linear approximation of $1/x$ at $2,$ which repeats the section's opening example, and the exercise on $dV$ for a sphere, which the relative-error example works, are not used. The last objective, which no exercise with a printed answer serves, takes two items written from the section's relative and percentage error. Numbers of four or more digits are written with a comma.</small>
