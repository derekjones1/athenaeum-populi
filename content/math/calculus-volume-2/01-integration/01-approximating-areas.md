---
title: Approximating Areas
description: >-
  Sigma notation and the sums of powers of integers, left- and
  right-endpoint approximations of the area under a curve, and Riemann sums
  with upper and lower sums — adapted from OpenStax Calculus Volume 2,
  Section 1.1.
source_section: "1.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use sigma (summation) notation to calculate sums and powers of integers.
- Use the sum of rectangular areas to approximate the area under a curve.
- Use Riemann sums to approximate area.
{{< /callout >}}

Archimedes was fascinated with calculating the areas of various shapes—in other words, the amount of space enclosed by the shape. He used a process that has come to be known as the *method of exhaustion*, which used smaller and smaller shapes, the areas of which could be calculated exactly, to fill an irregular region and thereby obtain closer and closer approximations to the total area. In this process, an area bounded by curves is filled with rectangles, triangles, and shapes with exact area formulas. These areas are then summed to approximate the area of the curved region.

In this section, we develop techniques to approximate the area between a curve, defined by a function $f(x),$ and the $x$-axis on a closed interval $[a,b].$ Like Archimedes, we first approximate the area under the curve using shapes of known area (namely, rectangles). By using smaller and smaller rectangles, we get closer and closer approximations to the area. Taking a limit allows us to calculate the exact area under the curve.

Let’s start by introducing some notation to make the calculations easier. We then consider the case when $f(x)$ is continuous and nonnegative. Later in the chapter, we relax some of these restrictions and develop techniques that apply in more general cases.

## Sigma (Summation) Notation

As mentioned, we will use shapes of known area to approximate the area of an irregular region bounded by curves. This process often requires adding up long strings of numbers. To make it easier to write down these lengthy sums, we look at some new notation here, called **sigma notation** (also known as **summation notation**). The Greek capital letter $\Sigma,$ sigma, is used to express long sums of values in a compact form. For example, if we want to add all the integers from 1 to 20 without sigma notation, we have to write

$$\begin{aligned}&1+2+3+4+5+6+7+8+9+10\\&\quad+11+12+13+14+15+16+17+18+19+20.\end{aligned}$$

We could probably skip writing a couple of terms and write

$$1+2+3+4+\cdots+19+20,$$

which is better, but still cumbersome. With sigma notation, we write this sum as

$$\sum_{i=1}^{20}i,$$

which is much more compact.

Typically, sigma notation is presented in the form

$$\sum_{i=1}^{n}a_i$$

where $a_i$ describes the terms to be added, and the $i$ is called the *index*. Each term is evaluated, then we sum all the values, beginning with the value when $i=1$ and ending with the value when $i=n.$ For example, an expression like $\sum_{i=2}^{7}s_i$ is interpreted as $s_2+s_3+s_4+s_5+s_6+s_7.$ Note that the index is used only to keep track of the terms to be added; it does not factor into the calculation of the sum itself. The index is therefore called a *dummy variable*. We can use any letter we like for the index. Typically, mathematicians use $i,$ $j,$ $k,$ $m,$ and $n$ for indices.

Let’s try a couple of examples of using sigma notation.

### Example: Using Sigma Notation

a. Write in sigma notation and evaluate the sum of terms $3^i$ for $i=1,2,3,4,5.$

b. Write the sum in sigma notation:

$$1+\tfrac{1}{4}+\tfrac{1}{9}+\tfrac{1}{16}+\tfrac{1}{25}.$$

**Solution**

a. Write

$$\begin{aligned}\sum_{i=1}^{5}3^i&=3+3^2+3^3+3^4+3^5\\&=363.\end{aligned}$$

b. The denominator of each term is a perfect square. Using sigma notation, this sum can be written as $\sum_{i=1}^{5}\tfrac{1}{i^2}.$

{{< fillin
  question="Write in sigma notation and evaluate the sum of terms $2^i$ for $i=3,4,5,6.$ Enter the sum in sigma notation."
  answer="\sum_{i=3}^{6}2^{i}"
  answerForm="summation"
  answerDisplay="$\sum_{i=3}^{6}2^i$"
  hint="Use the solving steps in the example above as a guide."
>}}

{{< fillin
  question="Write in sigma notation and evaluate the sum of terms $2^i$ for $i=3,4,5,6.$ Enter the value of the sum."
  answer="120"
  answerForm="decimal"
  hint="Use the solving steps in the example above as a guide."
>}}

The properties associated with the summation process are given in the following rule.

{{< callout type="info" >}}
**Rule: Properties of Sigma Notation**

Let $a_1,a_2,\ldots,a_n$ and $b_1,b_2,\ldots,b_n$ represent two sequences of terms and let $c$ be a constant. The following properties hold for all positive integers $n$ and for integers $m,$ with $1\le m\le n.$

1. $\displaystyle\sum_{i=1}^{n}c=nc$
2. $\displaystyle\sum_{i=1}^{n}ca_i=c\sum_{i=1}^{n}a_i$
3. $\displaystyle\sum_{i=1}^{n}(a_i+b_i)=\sum_{i=1}^{n}a_i+\sum_{i=1}^{n}b_i$
4. $\displaystyle\sum_{i=1}^{n}(a_i-b_i)=\sum_{i=1}^{n}a_i-\sum_{i=1}^{n}b_i$
5. $\displaystyle\sum_{i=1}^{n}a_i=\sum_{i=1}^{m}a_i+\sum_{i=m+1}^{n}a_i$
{{< /callout >}}

**Proof**

We prove properties 2. and 3. here, and leave proof of the other properties to the Exercises.

2\. We have

$$\begin{aligned}\sum_{i=1}^{n}ca_i&=ca_1+ca_2+ca_3+\cdots+ca_n\\&=c(a_1+a_2+a_3+\cdots+a_n)\\&=c\sum_{i=1}^{n}a_i.\end{aligned}$$

3\. We have

$$\begin{aligned}\sum_{i=1}^{n}(a_i+b_i)&=(a_1+b_1)+(a_2+b_2)+(a_3+b_3)+\cdots+(a_n+b_n)\\&=(a_1+a_2+a_3+\cdots+a_n)+(b_1+b_2+b_3+\cdots+b_n)\\&=\sum_{i=1}^{n}a_i+\sum_{i=1}^{n}b_i.\end{aligned}$$

□

A few more formulas for frequently found functions simplify the summation process further. These are shown in the next rule, for **sums and powers of integers**, and we use them in the next set of examples.

{{< callout type="info" >}}
**Rule: Sums and Powers of Integers**

1. The sum of $n$ integers is given by

   $$\sum_{i=1}^{n}i=1+2+\cdots+n=\tfrac{n(n+1)}{2}.$$

2. The sum of consecutive integers squared is given by

   $$\sum_{i=1}^{n}i^2=1^2+2^2+\cdots+n^2=\tfrac{n(n+1)(2n+1)}{6}.$$

3. The sum of consecutive integers cubed is given by

   $$\sum_{i=1}^{n}i^3=1^3+2^3+\cdots+n^3=\tfrac{n^2(n+1)^2}{4}.$$
{{< /callout >}}

### Example: Evaluation Using Sigma Notation

Write using sigma notation and evaluate:

a. The sum of the terms $(i-3)^2$ for $i=1,2,\ldots,200.$

b. The sum of the terms $(i^3-i^2)$ for $i=1,2,3,4,5,6.$

**Solution**

a. Multiplying out $(i-3)^2,$ we can break the expression into three terms.

$$\begin{aligned}\sum_{i=1}^{200}(i-3)^2&=\sum_{i=1}^{200}(i^2-6i+9)\\&=\sum_{i=1}^{200}i^2-\sum_{i=1}^{200}6i+\sum_{i=1}^{200}9\\&=\sum_{i=1}^{200}i^2-6\sum_{i=1}^{200}i+\sum_{i=1}^{200}9\\&=\tfrac{200(200+1)(400+1)}{6}-6\left[\tfrac{200(200+1)}{2}\right]+9(200)\\&=2{,}686{,}700-120{,}600+1{,}800\\&=2{,}567{,}900\end{aligned}$$

b. Use sigma notation property 4 and the rules for the sum of squared terms and the sum of cubed terms.

$$\begin{aligned}\sum_{i=1}^{6}(i^3-i^2)&=\sum_{i=1}^{6}i^3-\sum_{i=1}^{6}i^2\\&=\tfrac{6^2(6+1)^2}{4}-\tfrac{6(6+1)(2(6)+1)}{6}\\&=\tfrac{1{,}764}{4}-\tfrac{546}{6}\\&=350\end{aligned}$$

{{< fillin
  question="Find the sum of the values of $4+3i$ for $i=1,2,\ldots,100.$"
  answer="15550"
  answerForm="decimal"
  answerDisplay="$15{,}550$"
  hint="Use the properties of sigma notation to solve the problem."
>}}

### Example: Finding the Sum of the Function Values

Find the sum of the values of $f(x)=x^3$ over the integers $1,2,3,\ldots,10.$

**Solution**

Using the formula, we have

$$\begin{aligned}\sum_{i=1}^{10}i^3&=\tfrac{(10)^2(10+1)^2}{4}\\&=\tfrac{100(121)}{4}\\&=3{,}025.\end{aligned}$$

{{< fillin
  question="Evaluate the sum indicated by the notation $\sum_{k=1}^{20}(2k+1).$"
  answer="440"
  answerForm="decimal"
  hint="Use the rule on sum and powers of integers."
>}}

## Approximating Area

Now that we have the necessary notation, we return to the problem at hand: approximating the area under a curve. Let $f(x)$ be a continuous, nonnegative function defined on the closed interval $[a,b].$ We want to approximate the area $A$ bounded by $f(x)$ above, the $x$-axis below, the line $x=a$ on the left, and the line $x=b$ on the right (the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve f(x) above the x-axis from x = a to x = b, with a filled dot at each end. It starts at its highest point at a, falls to a low point a little before b, and rises again to b. The region between the curve and the x-axis from a to b is shaded and labeled A.","xMin":0,"xMax":5.2,"yMin":0,"yMax":5.4,"unit":40,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[2.65641,2.07376,0.05362,-1.15969,0.42109,-0.04166],"from":1,"to":4,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[2.65641,2.07376,0.05362,-1.15969,0.42109,-0.04166]}},"from":1,"to":4}],"points":[{"at":[1,4.00353]},{"at":[4,2.72841]}],"texts":[{"at":[3.25,2.75],"text":"f(x)","italic":true},{"at":[2.55,1.2],"text":"A","italic":true}],"xMarks":[{"at":1,"label":"a"},{"at":4,"label":"b"}]}
{{< /apfigure >}}

*An area (shaded region) bounded by the curve $f(x)$ at top, the $x$-axis at bottom, the line $x=a$ to the left, and the line $x=b$ at right.*

How do we approximate the area under this curve? The approach is a geometric one. By dividing a region into many small shapes that have known area formulas, we can sum these areas and obtain a reasonable estimate of the true area. We begin by dividing the interval $[a,b]$ into $n$ subintervals of equal width, $\tfrac{b-a}{n}.$ We do this by selecting equally spaced points $x_0,x_1,x_2,\ldots,x_n$ with $x_0=a,$ $x_n=b,$ and

$$x_i-x_{i-1}=\tfrac{b-a}{n}$$

for $i=1,2,3,\ldots,n.$

We denote the width of each subinterval with the notation $\Delta x,$ so $\Delta x=\tfrac{b-a}{n}$ and

$$x_i=x_0+i\Delta x$$

for $i=1,2,3,\ldots,n.$ This notion of dividing an interval $[a,b]$ into subintervals by selecting points from within the interval is used quite often in approximating the area under a curve, so let’s define some relevant terminology.

{{< callout type="info" >}}
**Definition.** A set of points $P=\{x_i\}$ for $i=0,1,2,\ldots,n$ with $a=x_0<x_1<x_2<\cdots<x_n=b,$ which divides the interval $[a,b]$ into subintervals of the form $[x_0,x_1],[x_1,x_2],\ldots,[x_{n-1},x_n]$ is called a **partition** of $[a,b].$ If the subintervals all have the same width, the set of points forms a **regular partition** of the interval $[a,b].$
{{< /callout >}}

We can use this regular partition as the basis of a method for estimating the area under the curve. We next examine two methods: the left-endpoint approximation and the right-endpoint approximation.

{{< callout type="info" >}}
**Rule: Left-Endpoint Approximation**

On each subinterval $[x_{i-1},x_i]$ (for $i=1,2,3,\ldots,n$), construct a rectangle with width $\Delta x$ and height equal to $f(x_{i-1}),$ which is the function value at the left endpoint of the subinterval. Then the area of this rectangle is $f(x_{i-1})\Delta x.$ Adding the areas of all these rectangles, we get an approximate value for $A$ (the figure below). We use the notation $L_n$ to denote that this is a **left-endpoint approximation** of $A$ using $n$ subintervals.

$$\begin{aligned}A\approx L_n&=f(x_0)\Delta x+f(x_1)\Delta x+\cdots+f(x_{n-1})\Delta x\\&=\sum_{i=1}^{n}f(x_{i-1})\Delta x\end{aligned}$$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"An upward-opening parabola whose lowest point is on the y-axis, above the x-axis. The interval from a = x₀ at the origin to b = xₙ is divided into four subintervals of equal width, and a shaded rectangle stands on each; each rectangle's height is the value of the function at the left endpoint of its subinterval. Arrows from the words “Left endpoints” point to dots at those endpoints on the x-axis.","xMin":-2.4,"xMax":6.6,"yMin":0,"yMax":5.6,"unit":40,"grid":false,"tickLabels":false,"quadratics":[{"a":0.1,"b":0,"c":3,"from":-2.1,"to":4.55,"arrows":false}],"polylines":[{"through":[[0,0],[0,3.0],[1,3.0],[1,0]]},{"through":[[1,0],[1,3.1],[2,3.1],[2,0]]},{"through":[[2,0],[2,3.4],[3,3.4],[3,0]]},{"through":[[3,0],[3,3.9],[4,3.9],[4,0]]}],"areas":[{"top":3.0,"from":0,"to":1},{"top":3.1,"from":1,"to":2},{"top":3.4,"from":2,"to":3},{"top":3.9,"from":3,"to":4}],"points":[{"at":[0,0]},{"at":[1,0]},{"at":[2,0]},{"at":[3,0]}],"segments":[{"from":[4.55,1.75],"to":[0.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[1.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[2.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[3.06,0.12],"arrows":"end"}],"texts":[{"at":[4.65,2.05],"text":"Left endpoints","anchor":"start"}],"xMarks":[{"at":0,"label":"a = x₀"},{"at":3,"label":"xₙ₋₁"},{"at":4,"label":"b = xₙ"}]}
{{< /apfigure >}}

*In the left-endpoint approximation of area under a curve, the height of each rectangle is determined by the function value at the left of each subinterval.*

The second method for approximating area under a curve is the right-endpoint approximation. It is almost the same as the left-endpoint approximation, but now the heights of the rectangles are determined by the function values at the right of each subinterval.

{{< callout type="info" >}}
**Rule: Right-Endpoint Approximation**

Construct a rectangle on each subinterval $[x_{i-1},x_i],$ only this time the height of the rectangle is determined by the function value $f(x_i)$ at the right endpoint of the subinterval. Then, the area of each rectangle is $f(x_i)\Delta x$ and the approximation for $A$ is given by

$$\begin{aligned}A\approx R_n&=f(x_1)\Delta x+f(x_2)\Delta x+\cdots+f(x_n)\Delta x\\&=\sum_{i=1}^{n}f(x_i)\Delta x.\end{aligned}$$

The notation $R_n$ indicates this is a **right-endpoint approximation** for $A$ (the figure below).
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"An upward-opening parabola whose lowest point is on the y-axis, above the x-axis. The interval from a = x₀ at the origin to b = xₙ is divided into four subintervals of equal width, and a shaded rectangle stands on each; each rectangle's height is the value of the function at the right endpoint of its subinterval. Arrows from the words “Right endpoints” point to dots at those endpoints on the x-axis.","xMin":-2.4,"xMax":6.6,"yMin":0,"yMax":5.6,"unit":40,"grid":false,"tickLabels":false,"quadratics":[{"a":0.1,"b":0,"c":3,"from":-2.1,"to":4.55,"arrows":false}],"polylines":[{"through":[[0,0],[0,3.1],[1,3.1],[1,0]]},{"through":[[1,0],[1,3.4],[2,3.4],[2,0]]},{"through":[[2,0],[2,3.9],[3,3.9],[3,0]]},{"through":[[3,0],[3,4.6],[4,4.6],[4,0]]}],"areas":[{"top":3.1,"from":0,"to":1},{"top":3.4,"from":1,"to":2},{"top":3.9,"from":2,"to":3},{"top":4.6,"from":3,"to":4}],"points":[{"at":[1,0]},{"at":[2,0]},{"at":[3,0]},{"at":[4,0]}],"segments":[{"from":[4.55,1.75],"to":[1.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[2.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[3.06,0.12],"arrows":"end"},{"from":[4.55,1.75],"to":[4.06,0.12],"arrows":"end"}],"texts":[{"at":[4.65,2.05],"text":"Right endpoints","anchor":"start"}],"xMarks":[{"at":0,"label":"a = x₀"},{"at":3,"label":"xₙ₋₁"},{"at":4,"label":"b = xₙ"}]}
{{< /apfigure >}}

*In the right-endpoint approximation of area under a curve, the height of each rectangle is determined by the function value at the right of each subinterval. Note that the right-endpoint approximation differs from the left-endpoint approximation in the figure before it.*

The graphs below represent the curve $f(x)=\tfrac{x^2}{2}.$ In graph (a) we divide the region represented by the interval $[0,3]$ into six subintervals, each of width 0.5. Thus, $\Delta x=0.5.$ We then form six rectangles by drawing vertical lines perpendicular to $x_{i-1},$ the left endpoint of each subinterval. We determine the height of each rectangle by calculating $f(x_{i-1})$ for $i=1,2,3,4,5,6.$ The intervals are $[0,0.5],$ $[0.5,1],$ $[1,1.5],$ $[1.5,2],$ $[2,2.5],$ $[2.5,3].$ We find the area of each rectangle by multiplying the height by the width. Then, the sum of the rectangular areas approximates the area between $f(x)$ and the $x$-axis. When the left endpoints are used to calculate height, we have a left-endpoint approximation. Thus,

$$\begin{aligned}A\approx L_6&=\sum_{i=1}^{6}f(x_{i-1})\Delta x\\&=f(x_0)\Delta x+f(x_1)\Delta x+f(x_2)\Delta x\\&\quad+f(x_3)\Delta x+f(x_4)\Delta x+f(x_5)\Delta x\\&=f(0)0.5+f(0.5)0.5+f(1)0.5+f(1.5)0.5+f(2)0.5+f(2.5)0.5\\&=(0)0.5+(0.125)0.5+(0.5)0.5+(1.125)0.5+(2)0.5+(3.125)0.5\\&=0+0.0625+0.25+0.5625+1+1.5625\\&=3.4375.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the curve y = f(x), the parabola y = x²/2, from just left of the origin to x = 3. Six shaded rectangles of width Δx = 0.5 stand on the subintervals from 0 to 3, whose endpoints are labeled x₀ through x₆; each rectangle's height is the value of the function at the left endpoint of its subinterval, so the rectangles lie below the curve. The width of the rectangle over [1.5, 2] is marked Δx.","caption":"(a)","xMin":-0.7,"xMax":3.7,"yMin":-0.7,"yMax":5.1,"xUnit":70,"yUnit":40,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"quadratics":[{"a":0.5,"b":0,"c":0,"from":-0.5,"to":3.06,"arrows":false}],"polylines":[{"through":[[0.5,0],[0.5,0.125],[1.0,0.125],[1.0,0]]},{"through":[[1.0,0],[1.0,0.5],[1.5,0.5],[1.5,0]]},{"through":[[1.5,0],[1.5,1.125],[2.0,1.125],[2.0,0]]},{"through":[[2.0,0],[2.0,2.0],[2.5,2.0],[2.5,0]]},{"through":[[2.5,0],[2.5,3.125],[3.0,3.125],[3.0,0]]}],"areas":[{"top":0.125,"from":0.5,"to":1.0},{"top":0.5,"from":1.0,"to":1.5},{"top":1.125,"from":1.5,"to":2.0},{"top":2.0,"from":2.0,"to":2.5},{"top":3.125,"from":2.5,"to":3.0}],"segments":[{"from":[1.5,0.22],"to":[2,0.22],"arrows":true}],"texts":[{"at":[0.0,0],"text":"x₀","italic":true,"dx":7,"dy":40},{"at":[0.5,0],"text":"x₁","italic":true,"dy":40},{"at":[1.0,0],"text":"x₂","italic":true,"dy":40},{"at":[1.5,0],"text":"x₃","italic":true,"dy":40},{"at":[2.0,0],"text":"x₄","italic":true,"dy":40},{"at":[2.5,0],"text":"x₅","italic":true,"dy":40},{"at":[3.0,0],"text":"x₆","italic":true,"dy":40},{"at":[1.75,0.55],"text":"Δx","italic":true},{"at":[2.2,4.75],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the curve y = f(x), the parabola y = x²/2, from just left of the origin to x = 3. Six shaded rectangles of width Δx = 0.5 stand on the subintervals from 0 to 3, whose endpoints are labeled x₀ through x₆; each rectangle's height is the value of the function at the right endpoint of its subinterval, so the rectangles lie above the curve. The width of the rectangle over [1.5, 2] is marked Δx.","caption":"(b)","xMin":-0.7,"xMax":3.7,"yMin":-0.7,"yMax":5.1,"xUnit":70,"yUnit":40,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"quadratics":[{"a":0.5,"b":0,"c":0,"from":-0.5,"to":3.06,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,0.125],[0.5,0.125],[0.5,0]]},{"through":[[0.5,0],[0.5,0.5],[1.0,0.5],[1.0,0]]},{"through":[[1.0,0],[1.0,1.125],[1.5,1.125],[1.5,0]]},{"through":[[1.5,0],[1.5,2.0],[2.0,2.0],[2.0,0]]},{"through":[[2.0,0],[2.0,3.125],[2.5,3.125],[2.5,0]]},{"through":[[2.5,0],[2.5,4.5],[3.0,4.5],[3.0,0]]}],"areas":[{"top":0.125,"from":0.0,"to":0.5},{"top":0.5,"from":0.5,"to":1.0},{"top":1.125,"from":1.0,"to":1.5},{"top":2.0,"from":1.5,"to":2.0},{"top":3.125,"from":2.0,"to":2.5},{"top":4.5,"from":2.5,"to":3.0}],"segments":[{"from":[1.5,0.22],"to":[2,0.22],"arrows":true}],"texts":[{"at":[0.0,0],"text":"x₀","italic":true,"dx":7,"dy":40},{"at":[0.5,0],"text":"x₁","italic":true,"dy":40},{"at":[1.0,0],"text":"x₂","italic":true,"dy":40},{"at":[1.5,0],"text":"x₃","italic":true,"dy":40},{"at":[2.0,0],"text":"x₄","italic":true,"dy":40},{"at":[2.5,0],"text":"x₅","italic":true,"dy":40},{"at":[3.0,0],"text":"x₆","italic":true,"dy":40},{"at":[1.75,0.55],"text":"Δx","italic":true},{"at":[2.2,4.75],"text":"y = f(x)","italic":true}]}
{{< /apfigure >}}

*Methods of approximating the area under a curve by using (a) the left endpoints and (b) the right endpoints.*

In graph (b), we draw vertical lines perpendicular to $x_i$ such that $x_i$ is the right endpoint of each subinterval, and calculate $f(x_i)$ for $i=1,2,3,4,5,6.$ We multiply each $f(x_i)$ by $\Delta x$ to find the rectangular areas, and then add them. This is a right-endpoint approximation of the area under $f(x).$ Thus,

$$\begin{aligned}A\approx R_6&=\sum_{i=1}^{6}f(x_i)\Delta x\\&=f(x_1)\Delta x+f(x_2)\Delta x+f(x_3)\Delta x\\&\quad+f(x_4)\Delta x+f(x_5)\Delta x+f(x_6)\Delta x\\&=f(0.5)0.5+f(1)0.5+f(1.5)0.5+f(2)0.5+f(2.5)0.5+f(3)0.5\\&=(0.125)0.5+(0.5)0.5+(1.125)0.5+(2)0.5+(3.125)0.5+(4.5)0.5\\&=0.0625+0.25+0.5625+1+1.5625+2.25\\&=5.6875.\end{aligned}$$

### Example: Approximating the Area Under a Curve

Use both left-endpoint and right-endpoint approximations to approximate the area under the curve of $f(x)=x^2$ on the interval $[0,2];$ use $n=4.$

**Solution**

First, divide the interval $[0,2]$ into $n$ equal subintervals. Using $n=4,$ $\Delta x=\tfrac{(2-0)}{4}=0.5.$ This is the width of each rectangle. The intervals $[0,0.5],$ $[0.5,1],$ $[1,1.5],$ $[1.5,2]$ are shown in the figure below. Using a left-endpoint approximation, the heights are $f(0)=0,$ $f(0.5)=0.25,$ $f(1)=1,$ $f(1.5)=2.25.$ Then,

$$\begin{aligned}L_4&=f(x_0)\Delta x+f(x_1)\Delta x+f(x_2)\Delta x+f(x_3)\Delta x\\&=0(0.5)+0.25(0.5)+1(0.5)+2.25(0.5)\\&=1.75.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² from just left of the origin to a little past x = 2. Rectangles of width Δx = 0.5 stand on [0.5, 1], [1, 1.5], and [1.5, 2], with heights 0.25, 1, and 2.25, the function's values at their left endpoints; the subinterval [0, 0.5] has height 0, and the rectangles lie below the curve. Each rectangle's width is marked Δx.","xMin":-0.4,"xMax":2.4,"yMin":-0.6,"yMax":5.2,"xUnit":110,"yUnit":60,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"quadratics":[{"a":1,"b":0,"c":0,"from":-0.3,"to":2.25,"arrows":false}],"polylines":[{"through":[[0.5,0],[0.5,0.25],[1.0,0.25],[1.0,0]]},{"through":[[1,0],[1,1],[1.5,1],[1.5,0]]},{"through":[[1.5,0],[1.5,2.25],[2.0,2.25],[2.0,0]]}],"areas":[{"top":0.25,"from":0.5,"to":1.0},{"top":1,"from":1,"to":1.5},{"top":2.25,"from":1.5,"to":2.0}],"segments":[{"from":[0.53,0.08],"to":[0.97,0.08],"arrows":true},{"from":[1.03,0.08],"to":[1.47,0.08],"arrows":true},{"from":[1.53,0.08],"to":[1.97,0.08],"arrows":true}],"texts":[{"at":[0.75,0.3],"text":"Δx","italic":true},{"at":[1.25,0.3],"text":"Δx","italic":true},{"at":[1.75,0.3],"text":"Δx","italic":true},{"at":[1.6,4.8],"text":"f(x) = x²","italic":true}]}
{{< /apfigure >}}

*The graph shows the left-endpoint approximation of the area under $f(x)=x^2$ from 0 to 2.*

The right-endpoint approximation is shown in the figure below. The intervals are the same, $\Delta x=0.5,$ but now use the right endpoint to calculate the height of the rectangles. We have

$$\begin{aligned}R_4&=f(x_1)\Delta x+f(x_2)\Delta x+f(x_3)\Delta x+f(x_4)\Delta x\\&=0.25(0.5)+1(0.5)+2.25(0.5)+4(0.5)\\&=3.75.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² from just left of the origin to a little past x = 2. Four rectangles of width Δx = 0.5 stand on [0, 0.5], [0.5, 1], [1, 1.5], and [1.5, 2], with heights 0.25, 1, 2.25, and 4, the function's values at their right endpoints; the rectangles rise above the curve. Each rectangle's width is marked Δx.","xMin":-0.4,"xMax":2.4,"yMin":-0.6,"yMax":5.2,"xUnit":110,"yUnit":60,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"quadratics":[{"a":1,"b":0,"c":0,"from":-0.3,"to":2.25,"arrows":false}],"polylines":[{"through":[[0,0],[0,0.25],[0.5,0.25],[0.5,0]]},{"through":[[0.5,0],[0.5,1.0],[1.0,1.0],[1.0,0]]},{"through":[[1,0],[1,2.25],[1.5,2.25],[1.5,0]]},{"through":[[1.5,0],[1.5,4.0],[2.0,4.0],[2.0,0]]}],"areas":[{"top":0.25,"from":0,"to":0.5},{"top":1.0,"from":0.5,"to":1.0},{"top":2.25,"from":1,"to":1.5},{"top":4.0,"from":1.5,"to":2.0}],"segments":[{"from":[0.03,0.08],"to":[0.47,0.08],"arrows":true},{"from":[0.53,0.08],"to":[0.97,0.08],"arrows":true},{"from":[1.03,0.08],"to":[1.47,0.08],"arrows":true},{"from":[1.53,0.08],"to":[1.97,0.08],"arrows":true}],"texts":[{"at":[0.25,0.3],"text":"Δx","italic":true},{"at":[0.75,0.3],"text":"Δx","italic":true},{"at":[1.25,0.3],"text":"Δx","italic":true},{"at":[1.75,0.3],"text":"Δx","italic":true},{"at":[1.0,3.6],"text":"f(x) = x²","italic":true}]}
{{< /apfigure >}}

*The graph shows the right-endpoint approximation of the area under $f(x)=x^2$ from 0 to 2.*

The left-endpoint approximation is 1.75; the right-endpoint approximation is 3.75.

{{< fillin
  question="Sketch left-endpoint and right-endpoint approximations for $f(x)=\tfrac{1}{x}$ on $[1,2];$ use $n=4.$ Approximate the area using both methods. Enter the left-endpoint approximation. Round to four decimal places."
  answer="0.7595"
  answerForm="decimal"
  hint="Follow the solving strategy in the example above step-by-step."
>}}

{{< fillin
  question="Sketch left-endpoint and right-endpoint approximations for $f(x)=\tfrac{1}{x}$ on $[1,2];$ use $n=4.$ Approximate the area using both methods. Enter the right-endpoint approximation. Round to four decimal places."
  answer="0.6345"
  answerForm="decimal"
  hint="Follow the solving strategy in the example above step-by-step."
>}}

Looking at the graphs of $f(x)=\tfrac{x^2}{2}$ and the graphs in the example above, we can see that when we use a small number of intervals, neither the left-endpoint approximation nor the right-endpoint approximation is a particularly accurate estimate of the area under the curve. However, it seems logical that if we increase the number of points in our partition, our estimate of $A$ will improve. We will have more rectangles, but each rectangle will be thinner, so we will be able to fit the rectangles to the curve more precisely.

We can demonstrate the improved approximation obtained through smaller intervals with an example. Let’s explore the idea of increasing $n,$ first in a left-endpoint approximation with four rectangles, then eight rectangles, and finally 32 rectangles. Then, let’s do the same thing in a right-endpoint approximation, using the same sets of intervals, of the same curved region. The figure below shows the area of the region under the curve $f(x)=(x-1)^3+4$ on the interval $[0,2]$ using a left-endpoint approximation where $n=4.$ The width of each rectangle is

$$\Delta x=\tfrac{2-0}{4}=\tfrac{1}{2}.$$

The area is approximated by the summed areas of the rectangles, or

$$\begin{aligned}L_4&=f(0)(0.5)+f(0.5)(0.5)+f(1)(0.5)+f(1.5)0.5\\&=7.5.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to b = x₄ = 2 is divided into four subintervals of width Δx, and on each stands a shaded rectangle whose height is the function's value at its left endpoint; the rectangles lie below the curve.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.0],[0.5,3.0],[0.5,0]]},{"through":[[0.5,0],[0.5,3.875],[1.0,3.875],[1.0,0]]},{"through":[[1.0,0],[1.0,4.0],[1.5,4.0],[1.5,0]]},{"through":[[1.5,0],[1.5,4.125],[2.0,4.125],[2.0,0]]}],"areas":[{"top":3.0,"from":0.0,"to":0.5},{"top":3.875,"from":0.5,"to":1.0},{"top":4.0,"from":1.0,"to":1.5},{"top":4.125,"from":1.5,"to":2.0}],"segments":[{"from":[0.03,0.35],"to":[0.47,0.35],"arrows":true},{"from":[0.53,0.35],"to":[0.97,0.35],"arrows":true},{"from":[1.03,0.35],"to":[1.47,0.35],"arrows":true},{"from":[1.53,0.35],"to":[1.97,0.35],"arrows":true}],"texts":[{"at":[0.25,0.95],"text":"Δx","italic":true},{"at":[0.75,0.95],"text":"Δx","italic":true},{"at":[1.25,0.95],"text":"Δx","italic":true},{"at":[1.75,0.95],"text":"Δx","italic":true},{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}],"xMarks":[{"at":0.5,"label":"x₁"},{"at":1,"label":"x₂"},{"at":1.5,"label":"x₃"},{"at":2,"label":"b = x₄"}]}
{{< /apfigure >}}

*With a left-endpoint approximation and dividing the region from $a$ to $b$ into four equal intervals, the area under the curve is approximately equal to the sum of the areas of the rectangles.*

The figure below shows the same curve divided into eight subintervals. Comparing the graph with four rectangles in the figure above with this graph with eight rectangles, we can see there appears to be less white space under the curve when $n=8.$ This white space is area under the curve we are unable to include using our approximation. The area of the rectangles is

$$\begin{aligned}L_8&=f(0)(0.25)+f(0.25)(0.25)+f(0.5)(0.25)+f(0.75)(0.25)\\&\quad+f(1)(0.25)+f(1.25)(0.25)+f(1.5)(0.25)+f(1.75)(0.25)\\&=7.75.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to b = x₈ = 2 is divided into eight subintervals of equal width, and on each stands a shaded rectangle whose height is the function's value at its left endpoint; the rectangles lie below the curve.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.0],[0.25,3.0],[0.25,0]]},{"through":[[0.25,0],[0.25,3.57812],[0.5,3.57812],[0.5,0]]},{"through":[[0.5,0],[0.5,3.875],[0.75,3.875],[0.75,0]]},{"through":[[0.75,0],[0.75,3.98438],[1.0,3.98438],[1.0,0]]},{"through":[[1.0,0],[1.0,4.0],[1.25,4.0],[1.25,0]]},{"through":[[1.25,0],[1.25,4.01562],[1.5,4.01562],[1.5,0]]},{"through":[[1.5,0],[1.5,4.125],[1.75,4.125],[1.75,0]]},{"through":[[1.75,0],[1.75,4.42188],[2.0,4.42188],[2.0,0]]}],"areas":[{"top":3.0,"from":0.0,"to":0.25},{"top":3.57812,"from":0.25,"to":0.5},{"top":3.875,"from":0.5,"to":0.75},{"top":3.98438,"from":0.75,"to":1.0},{"top":4.0,"from":1.0,"to":1.25},{"top":4.01562,"from":1.25,"to":1.5},{"top":4.125,"from":1.5,"to":1.75},{"top":4.42188,"from":1.75,"to":2.0}],"segments":[],"texts":[{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}],"xMarks":[{"at":0.25,"label":"x₁"},{"at":0.5,"label":"x₂"},{"at":0.75,"label":"x₃"},{"at":1.0,"label":"x₄"},{"at":1.25,"label":"x₅"},{"at":1.5,"label":"x₆"},{"at":1.75,"label":"x₇"},{"at":2,"label":"b = x₈"}]}
{{< /apfigure >}}

*The region under the curve is divided into $n=8$ rectangular areas of equal width for a left-endpoint approximation.*

The graph below shows the same function with 32 rectangles inscribed under the curve. There appears to be little white space left. The area occupied by the rectangles is

$$\begin{aligned}L_{32}&=f(0)(0.0625)+f(0.0625)(0.0625)+f(0.125)(0.0625)\\&\quad+\cdots+f(1.9375)(0.0625)\\&=7.9375.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to b = x₃₂ = 2 is divided into 32 thin subintervals of equal width, and on each stands a shaded rectangle whose height is the function's value at its left endpoint; the rectangles nearly fill the region under the curve. Arrows point to x₃₁ and b = x₃₂ on the x-axis.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.0],[0.0625,3.0],[0.0625,0]]},{"through":[[0.0625,0],[0.0625,3.17603],[0.125,3.17603],[0.125,0]]},{"through":[[0.125,0],[0.125,3.33008],[0.1875,3.33008],[0.1875,0]]},{"through":[[0.1875,0],[0.1875,3.46362],[0.25,3.46362],[0.25,0]]},{"through":[[0.25,0],[0.25,3.57812],[0.3125,3.57812],[0.3125,0]]},{"through":[[0.3125,0],[0.3125,3.67505],[0.375,3.67505],[0.375,0]]},{"through":[[0.375,0],[0.375,3.75586],[0.4375,3.75586],[0.4375,0]]},{"through":[[0.4375,0],[0.4375,3.82202],[0.5,3.82202],[0.5,0]]},{"through":[[0.5,0],[0.5,3.875],[0.5625,3.875],[0.5625,0]]},{"through":[[0.5625,0],[0.5625,3.91626],[0.625,3.91626],[0.625,0]]},{"through":[[0.625,0],[0.625,3.94727],[0.6875,3.94727],[0.6875,0]]},{"through":[[0.6875,0],[0.6875,3.96948],[0.75,3.96948],[0.75,0]]},{"through":[[0.75,0],[0.75,3.98438],[0.8125,3.98438],[0.8125,0]]},{"through":[[0.8125,0],[0.8125,3.99341],[0.875,3.99341],[0.875,0]]},{"through":[[0.875,0],[0.875,3.99805],[0.9375,3.99805],[0.9375,0]]},{"through":[[0.9375,0],[0.9375,3.99976],[1.0,3.99976],[1.0,0]]},{"through":[[1.0,0],[1.0,4.0],[1.0625,4.0],[1.0625,0]]},{"through":[[1.0625,0],[1.0625,4.00024],[1.125,4.00024],[1.125,0]]},{"through":[[1.125,0],[1.125,4.00195],[1.1875,4.00195],[1.1875,0]]},{"through":[[1.1875,0],[1.1875,4.00659],[1.25,4.00659],[1.25,0]]},{"through":[[1.25,0],[1.25,4.01562],[1.3125,4.01562],[1.3125,0]]},{"through":[[1.3125,0],[1.3125,4.03052],[1.375,4.03052],[1.375,0]]},{"through":[[1.375,0],[1.375,4.05273],[1.4375,4.05273],[1.4375,0]]},{"through":[[1.4375,0],[1.4375,4.08374],[1.5,4.08374],[1.5,0]]},{"through":[[1.5,0],[1.5,4.125],[1.5625,4.125],[1.5625,0]]},{"through":[[1.5625,0],[1.5625,4.17798],[1.625,4.17798],[1.625,0]]},{"through":[[1.625,0],[1.625,4.24414],[1.6875,4.24414],[1.6875,0]]},{"through":[[1.6875,0],[1.6875,4.32495],[1.75,4.32495],[1.75,0]]},{"through":[[1.75,0],[1.75,4.42188],[1.8125,4.42188],[1.8125,0]]},{"through":[[1.8125,0],[1.8125,4.53638],[1.875,4.53638],[1.875,0]]},{"through":[[1.875,0],[1.875,4.66992],[1.9375,4.66992],[1.9375,0]]},{"through":[[1.9375,0],[1.9375,4.82397],[2.0,4.82397],[2.0,0]]}],"areas":[{"top":3.0,"from":0.0,"to":0.0625},{"top":3.17603,"from":0.0625,"to":0.125},{"top":3.33008,"from":0.125,"to":0.1875},{"top":3.46362,"from":0.1875,"to":0.25},{"top":3.57812,"from":0.25,"to":0.3125},{"top":3.67505,"from":0.3125,"to":0.375},{"top":3.75586,"from":0.375,"to":0.4375},{"top":3.82202,"from":0.4375,"to":0.5},{"top":3.875,"from":0.5,"to":0.5625},{"top":3.91626,"from":0.5625,"to":0.625},{"top":3.94727,"from":0.625,"to":0.6875},{"top":3.96948,"from":0.6875,"to":0.75},{"top":3.98438,"from":0.75,"to":0.8125},{"top":3.99341,"from":0.8125,"to":0.875},{"top":3.99805,"from":0.875,"to":0.9375},{"top":3.99976,"from":0.9375,"to":1.0},{"top":4.0,"from":1.0,"to":1.0625},{"top":4.00024,"from":1.0625,"to":1.125},{"top":4.00195,"from":1.125,"to":1.1875},{"top":4.00659,"from":1.1875,"to":1.25},{"top":4.01562,"from":1.25,"to":1.3125},{"top":4.03052,"from":1.3125,"to":1.375},{"top":4.05273,"from":1.375,"to":1.4375},{"top":4.08374,"from":1.4375,"to":1.5},{"top":4.125,"from":1.5,"to":1.5625},{"top":4.17798,"from":1.5625,"to":1.625},{"top":4.24414,"from":1.625,"to":1.6875},{"top":4.32495,"from":1.6875,"to":1.75},{"top":4.42188,"from":1.75,"to":1.8125},{"top":4.53638,"from":1.8125,"to":1.875},{"top":4.66992,"from":1.875,"to":1.9375},{"top":4.82397,"from":1.9375,"to":2.0}],"segments":[{"from":[1.76,-0.85],"to":[1.925,-0.08],"arrows":"end"},{"from":[2.2,-0.85],"to":[2.015,-0.08],"arrows":"end"}],"texts":[{"at":[1.7,-1.3],"text":"x₃₁","italic":true},{"at":[2.3,-1.3],"text":"b = x₃₂","italic":true},{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}]}
{{< /apfigure >}}

*Here, 32 rectangles are inscribed under the curve for a left-endpoint approximation.*

We can carry out a similar process for the right-endpoint approximation method. A right-endpoint approximation of the same curve, using four rectangles (the figure below), yields an area

$$\begin{aligned}R_4&=f(0.5)(0.5)+f(1)(0.5)+f(1.5)(0.5)+f(2)(0.5)\\&=8.5.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to x₄ = 2 is divided into four subintervals of width Δx, and on each stands a shaded rectangle whose height is the function's value at its right endpoint; the rectangles rise above the curve.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.875],[0.5,3.875],[0.5,0]]},{"through":[[0.5,0],[0.5,4.0],[1.0,4.0],[1.0,0]]},{"through":[[1.0,0],[1.0,4.125],[1.5,4.125],[1.5,0]]},{"through":[[1.5,0],[1.5,5.0],[2.0,5.0],[2.0,0]]}],"areas":[{"top":3.875,"from":0.0,"to":0.5},{"top":4.0,"from":0.5,"to":1.0},{"top":4.125,"from":1.0,"to":1.5},{"top":5.0,"from":1.5,"to":2.0}],"segments":[{"from":[0.03,0.35],"to":[0.47,0.35],"arrows":true},{"from":[0.53,0.35],"to":[0.97,0.35],"arrows":true},{"from":[1.03,0.35],"to":[1.47,0.35],"arrows":true},{"from":[1.53,0.35],"to":[1.97,0.35],"arrows":true}],"texts":[{"at":[0.25,0.95],"text":"Δx","italic":true},{"at":[0.75,0.95],"text":"Δx","italic":true},{"at":[1.25,0.95],"text":"Δx","italic":true},{"at":[1.75,0.95],"text":"Δx","italic":true},{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}],"xMarks":[{"at":0.5,"label":"x₁"},{"at":1,"label":"x₂"},{"at":1.5,"label":"x₃"},{"at":2,"label":"x₄"}]}
{{< /apfigure >}}

*Now we divide the area under the curve into four equal subintervals for a right-endpoint approximation.*

Dividing the region over the interval $[0,2]$ into eight rectangles results in $\Delta x=\tfrac{2-0}{8}=0.25.$ The graph is shown below. The area is

$$\begin{aligned}R_8&=f(0.25)(0.25)+f(0.5)(0.25)+f(0.75)(0.25)+f(1)(0.25)\\&\quad+f(1.25)(0.25)+f(1.5)(0.25)+f(1.75)(0.25)+f(2)(0.25)\\&=8.25.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to b = x₈ = 2 is divided into eight subintervals of equal width, and on each stands a shaded rectangle whose height is the function's value at its right endpoint; the rectangles rise above the curve.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.57812],[0.25,3.57812],[0.25,0]]},{"through":[[0.25,0],[0.25,3.875],[0.5,3.875],[0.5,0]]},{"through":[[0.5,0],[0.5,3.98438],[0.75,3.98438],[0.75,0]]},{"through":[[0.75,0],[0.75,4.0],[1.0,4.0],[1.0,0]]},{"through":[[1.0,0],[1.0,4.01562],[1.25,4.01562],[1.25,0]]},{"through":[[1.25,0],[1.25,4.125],[1.5,4.125],[1.5,0]]},{"through":[[1.5,0],[1.5,4.42188],[1.75,4.42188],[1.75,0]]},{"through":[[1.75,0],[1.75,5.0],[2.0,5.0],[2.0,0]]}],"areas":[{"top":3.57812,"from":0.0,"to":0.25},{"top":3.875,"from":0.25,"to":0.5},{"top":3.98438,"from":0.5,"to":0.75},{"top":4.0,"from":0.75,"to":1.0},{"top":4.01562,"from":1.0,"to":1.25},{"top":4.125,"from":1.25,"to":1.5},{"top":4.42188,"from":1.5,"to":1.75},{"top":5.0,"from":1.75,"to":2.0}],"segments":[],"texts":[{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}],"xMarks":[{"at":0.25,"label":"x₁"},{"at":0.5,"label":"x₂"},{"at":0.75,"label":"x₃"},{"at":1.0,"label":"x₄"},{"at":1.25,"label":"x₅"},{"at":1.5,"label":"x₆"},{"at":1.75,"label":"x₇"},{"at":2,"label":"b = x₈"}]}
{{< /apfigure >}}

*Here we use right-endpoint approximation for a region divided into eight equal subintervals.*

Last, the right-endpoint approximation with $n=32$ is close to the actual area (the figure below). The area is approximately

$$\begin{aligned}R_{32}&=f(0.0625)(0.0625)+f(0.125)(0.0625)+f(0.1875)(0.0625)\\&\quad+\cdots+f(2)(0.0625)\\&=8.0625.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = f(x) = (x − 1)³ + 4, rising from below the x-axis, leveling off around x = 1, and rising again. The interval from a = x₀ = 0 to b = x₃₂ = 2 is divided into 32 thin subintervals of equal width, and on each stands a shaded rectangle whose height is the function's value at its right endpoint; the rectangles just cover the region under the curve. Arrows point to x₃₁ and b = x₃₂ on the x-axis.","xMin":-0.9,"xMax":2.55,"yMin":-1.6,"yMax":6.2,"xUnit":120,"yUnit":30,"grid":false,"tickLabels":false,"cubics":[{"a":1,"b":-3,"c":3,"d":3,"from":-0.68,"to":2.16,"arrows":false}],"polylines":[{"through":[[0.0,0],[0.0,3.17603],[0.0625,3.17603],[0.0625,0]]},{"through":[[0.0625,0],[0.0625,3.33008],[0.125,3.33008],[0.125,0]]},{"through":[[0.125,0],[0.125,3.46362],[0.1875,3.46362],[0.1875,0]]},{"through":[[0.1875,0],[0.1875,3.57812],[0.25,3.57812],[0.25,0]]},{"through":[[0.25,0],[0.25,3.67505],[0.3125,3.67505],[0.3125,0]]},{"through":[[0.3125,0],[0.3125,3.75586],[0.375,3.75586],[0.375,0]]},{"through":[[0.375,0],[0.375,3.82202],[0.4375,3.82202],[0.4375,0]]},{"through":[[0.4375,0],[0.4375,3.875],[0.5,3.875],[0.5,0]]},{"through":[[0.5,0],[0.5,3.91626],[0.5625,3.91626],[0.5625,0]]},{"through":[[0.5625,0],[0.5625,3.94727],[0.625,3.94727],[0.625,0]]},{"through":[[0.625,0],[0.625,3.96948],[0.6875,3.96948],[0.6875,0]]},{"through":[[0.6875,0],[0.6875,3.98438],[0.75,3.98438],[0.75,0]]},{"through":[[0.75,0],[0.75,3.99341],[0.8125,3.99341],[0.8125,0]]},{"through":[[0.8125,0],[0.8125,3.99805],[0.875,3.99805],[0.875,0]]},{"through":[[0.875,0],[0.875,3.99976],[0.9375,3.99976],[0.9375,0]]},{"through":[[0.9375,0],[0.9375,4.0],[1.0,4.0],[1.0,0]]},{"through":[[1.0,0],[1.0,4.00024],[1.0625,4.00024],[1.0625,0]]},{"through":[[1.0625,0],[1.0625,4.00195],[1.125,4.00195],[1.125,0]]},{"through":[[1.125,0],[1.125,4.00659],[1.1875,4.00659],[1.1875,0]]},{"through":[[1.1875,0],[1.1875,4.01562],[1.25,4.01562],[1.25,0]]},{"through":[[1.25,0],[1.25,4.03052],[1.3125,4.03052],[1.3125,0]]},{"through":[[1.3125,0],[1.3125,4.05273],[1.375,4.05273],[1.375,0]]},{"through":[[1.375,0],[1.375,4.08374],[1.4375,4.08374],[1.4375,0]]},{"through":[[1.4375,0],[1.4375,4.125],[1.5,4.125],[1.5,0]]},{"through":[[1.5,0],[1.5,4.17798],[1.5625,4.17798],[1.5625,0]]},{"through":[[1.5625,0],[1.5625,4.24414],[1.625,4.24414],[1.625,0]]},{"through":[[1.625,0],[1.625,4.32495],[1.6875,4.32495],[1.6875,0]]},{"through":[[1.6875,0],[1.6875,4.42188],[1.75,4.42188],[1.75,0]]},{"through":[[1.75,0],[1.75,4.53638],[1.8125,4.53638],[1.8125,0]]},{"through":[[1.8125,0],[1.8125,4.66992],[1.875,4.66992],[1.875,0]]},{"through":[[1.875,0],[1.875,4.82397],[1.9375,4.82397],[1.9375,0]]},{"through":[[1.9375,0],[1.9375,5.0],[2.0,5.0],[2.0,0]]}],"areas":[{"top":3.17603,"from":0.0,"to":0.0625},{"top":3.33008,"from":0.0625,"to":0.125},{"top":3.46362,"from":0.125,"to":0.1875},{"top":3.57812,"from":0.1875,"to":0.25},{"top":3.67505,"from":0.25,"to":0.3125},{"top":3.75586,"from":0.3125,"to":0.375},{"top":3.82202,"from":0.375,"to":0.4375},{"top":3.875,"from":0.4375,"to":0.5},{"top":3.91626,"from":0.5,"to":0.5625},{"top":3.94727,"from":0.5625,"to":0.625},{"top":3.96948,"from":0.625,"to":0.6875},{"top":3.98438,"from":0.6875,"to":0.75},{"top":3.99341,"from":0.75,"to":0.8125},{"top":3.99805,"from":0.8125,"to":0.875},{"top":3.99976,"from":0.875,"to":0.9375},{"top":4.0,"from":0.9375,"to":1.0},{"top":4.00024,"from":1.0,"to":1.0625},{"top":4.00195,"from":1.0625,"to":1.125},{"top":4.00659,"from":1.125,"to":1.1875},{"top":4.01562,"from":1.1875,"to":1.25},{"top":4.03052,"from":1.25,"to":1.3125},{"top":4.05273,"from":1.3125,"to":1.375},{"top":4.08374,"from":1.375,"to":1.4375},{"top":4.125,"from":1.4375,"to":1.5},{"top":4.17798,"from":1.5,"to":1.5625},{"top":4.24414,"from":1.5625,"to":1.625},{"top":4.32495,"from":1.625,"to":1.6875},{"top":4.42188,"from":1.6875,"to":1.75},{"top":4.53638,"from":1.75,"to":1.8125},{"top":4.66992,"from":1.8125,"to":1.875},{"top":4.82397,"from":1.875,"to":1.9375},{"top":5.0,"from":1.9375,"to":2.0}],"segments":[{"from":[1.76,-0.85],"to":[1.925,-0.08],"arrows":"end"},{"from":[2.2,-0.85],"to":[2.015,-0.08],"arrows":"end"}],"texts":[{"at":[1.7,-1.3],"text":"x₃₁","italic":true},{"at":[2.3,-1.3],"text":"b = x₃₂","italic":true},{"at":[1.55,5.75],"text":"y = f(x)","italic":true},{"at":[0,0],"text":"a = x₀","italic":true,"anchor":"end","dx":-6,"dy":18,"fontSize":14}]}
{{< /apfigure >}}

*The region is divided into 32 equal subintervals for a right-endpoint approximation.*

Based on these figures and calculations, it appears we are on the right track; the rectangles appear to approximate the area under the curve better as $n$ gets larger. Furthermore, as $n$ increases, both the left-endpoint and right-endpoint approximations appear to approach an area of 8 square units. The table below shows a numerical comparison of the left- and right-endpoint methods. The idea that the approximations of the area under the curve get better and better as $n$ gets larger and larger is very important, and we now explore this idea in more detail.

| Values of $n$ | Approximate Area $L_n$ | Approximate Area $R_n$ |
| :--- | :--- | :--- |
| $n=4$ | 7.5 | 8.5 |
| $n=8$ | 7.75 | 8.25 |
| $n=32$ | 7.94 | 8.06 |

*Converging Values of Left- and Right-Endpoint Approximations as $n$ Increases*

## Forming Riemann Sums

So far we have been using rectangles to approximate the area under a curve. The heights of these rectangles have been determined by evaluating the function at either the right or left endpoints of the subinterval $[x_{i-1},x_i].$ In reality, there is no reason to restrict evaluation of the function to one of these two points only. We could evaluate the function at any point $x_i^*$ in the subinterval $[x_{i-1},x_i],$ and use $f(x_i^*)$ as the height of our rectangle. This gives us an estimate for the area of the form

$$A\approx\sum_{i=1}^{n}f(x_i^*)\Delta x.$$

A sum of this form is called a Riemann sum, named for the 19th-century mathematician Bernhard Riemann, who developed the idea.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be defined on a closed interval $[a,b]$ and let $P$ be a regular partition of $[a,b].$ Let $\Delta x$ be the width of each subinterval $[x_{i-1},x_i]$ and for each $i,$ let $x_i^*$ be any point in $[x_{i-1},x_i].$ A **Riemann sum** is defined for $f(x)$ as

$$\sum_{i=1}^{n}f(x_i^*)\Delta x.$$
{{< /callout >}}

Recall that with the left- and right-endpoint approximations, the estimates seem to get better and better as $n$ gets larger and larger. The same thing happens with Riemann sums. Riemann sums give better approximations for larger values of $n.$ We are now ready to define the area under a curve in terms of Riemann sums.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be a continuous, nonnegative function on an interval $[a,b],$ and let $\sum_{i=1}^{n}f(x_i^*)\Delta x$ be a Riemann sum for $f(x).$ Then, the **area under the curve** $y=f(x)$ on $[a,b]$ is given by

$$A=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x.$$
{{< /callout >}}

See a [graphical demonstration](http://www.openstax.org/l/20_riemannsums) of the construction of a Riemann sum.

Some subtleties here are worth discussing. First, note that taking the limit of a sum is a little different from taking the limit of a function $f(x)$ as $x$ goes to infinity. Limits of sums are discussed in detail in the chapter on [Sequences and Series](/math/calculus-volume-2/05-sequences-and-series/); however, for now we can assume that the computational techniques we used to compute limits of functions can also be used to calculate limits of sums.

Second, we must consider what to do if the expression converges to different limits for different choices of $\{x_i^*\}.$ Fortunately, this does not happen. Although the proof is beyond the scope of this text, it can be shown that if $f(x)$ is continuous on the closed interval $[a,b],$ then $\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x$ exists and is unique (in other words, it does not depend on the choice of $\{x_i^*\}$).

We look at some examples shortly. But, before we do, let’s take a moment and talk about some specific choices for $\{x_i^*\}.$ Although any choice for $\{x_i^*\}$ gives us an estimate of the area under the curve, we don’t necessarily know whether that estimate is too high (overestimate) or too low (underestimate). If it is important to know whether our estimate is high or low, we can select our value for $\{x_i^*\}$ to guarantee one result or the other.

If we want an overestimate, for example, we can choose $\{x_i^*\}$ such that for $i=1,2,3,\ldots,n,$ $f(x_i^*)\ge f(x)$ for all $x\in[x_{i-1},x_i].$ In other words, we choose $\{x_i^*\}$ so that for $i=1,2,3,\ldots,n,$ $f(x_i^*)$ is the maximum function value on the interval $[x_{i-1},x_i].$ If we select $\{x_i^*\}$ in this way, then the Riemann sum $\sum_{i=1}^{n}f(x_i^*)\Delta x$ is called an **upper sum**. Similarly, if we want an underestimate, we can choose $\{x_i^*\}$ so that for $i=1,2,3,\ldots,n,$ $f(x_i^*)$ is the minimum function value on the interval $[x_{i-1},x_i].$ In this case, the associated Riemann sum is called a **lower sum**. Note that if $f(x)$ is either increasing or decreasing throughout the interval $[a,b],$ then the maximum and minimum values of the function occur at the endpoints of the subintervals, so the upper and lower sums are just the same as the left- and right-endpoint approximations.

### Example: Finding Lower and Upper Sums

Find a lower sum for $f(x)=10-x^2$ on $[1,2];$ let $n=4$ subintervals.

**Solution**

With $n=4$ over the interval $[1,2],$ $\Delta x=\tfrac{1}{4}.$ We can list the intervals as $[1,1.25],[1.25,1.5],[1.5,1.75],[1.75,2].$ Because the function is decreasing over the interval $[1,2],$ the figure below shows that a lower sum is obtained by using the right endpoints.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The downward-opening parabola f(x) = 10 − x² from (0, 10) on the y-axis to a little past x = 2. The interval [1, 2] is divided into four subintervals with endpoints a = x₀ = 1, x₁, x₂, x₃, and x₄ = 2, and on each stands a shaded rectangle whose height is the function's value at its right endpoint, so each rectangle lies below the curve.","xMin":-0.5,"xMax":2.6,"yMin":-1.8,"yMax":11.8,"xUnit":110,"yUnit":15,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":5,"quadratics":[{"a":-1,"b":0,"c":10,"from":0,"to":2.25,"arrows":false}],"polylines":[{"through":[[1,0],[1,8.4375],[1.25,8.4375],[1.25,0]]},{"through":[[1.25,0],[1.25,7.75],[1.5,7.75],[1.5,0]]},{"through":[[1.5,0],[1.5,6.9375],[1.75,6.9375],[1.75,0]]},{"through":[[1.75,0],[1.75,6.0],[2.0,6.0],[2.0,0]]}],"areas":[{"top":8.4375,"from":1,"to":1.25},{"top":7.75,"from":1.25,"to":1.5},{"top":6.9375,"from":1.5,"to":1.75},{"top":6.0,"from":1.75,"to":2.0}],"texts":[{"at":[1.07,0],"text":"a = x₀","italic":true,"dy":40,"anchor":"end"},{"at":[1.25,0],"text":"x₁","italic":true,"dy":40},{"at":[1.5,0],"text":"x₂","italic":true,"dy":40},{"at":[1.75,0],"text":"x₃","italic":true,"dy":40},{"at":[2.0,0],"text":"x₄","italic":true,"dy":40},{"at":[1.05,10.8],"text":"f(x) = 10 − x²","italic":true}]}
{{< /apfigure >}}

*The graph of $f(x)=10-x^2$ is set up for a right-endpoint approximation of the area bounded by the curve and the $x$-axis on $[1,2],$ and it shows a lower sum.*

The Riemann sum is

$$\begin{aligned}\sum_{k=1}^{4}(10-x_k^2)(0.25)&=0.25[10-(1.25)^2+10-(1.5)^2+10-(1.75)^2+10-(2)^2]\\&=0.25[8.4375+7.75+6.9375+6]\\&=7.28.\end{aligned}$$

The area of 7.28 is a lower sum and an underestimate.

{{< fillin
  question="Find an upper sum for $f(x)=10-x^2$ on $[1,2];$ let $n=4.$ Enter the exact value."
  answer="8.03125"
  answerForm="decimal-or-fraction"
  hint="$f(x)$ is decreasing on $[1,2],$ so the maximum function values occur at the left endpoints of the subintervals."
>}}

### Example: Finding Lower and Upper Sums for $f(x)=\sin x$

Find a lower sum for $f(x)=\sin x$ over the interval $[a,b]=\left[0,\tfrac{\pi}{2}\right];$ let $n=6.$

**Solution**

Let’s first look at the graph below to get a better idea of the area of interest.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The curve y = sin x from a little left of the origin to a little past π, rising from the origin to its peak of 1 at π/2 and falling to the x-axis at π. The interval from 0 to π/2 is divided into six subintervals of width π/12, and on each stands a shaded rectangle whose height is the value of sin x at its left endpoint; the first has height 0, and the rectangles lie below the curve.","xMin":-0.2,"xMax":3.35,"yMin":-0.35,"yMax":1.25,"xUnit":200,"yUnit":170,"grid":false,"tickLabels":"y","yTickStep":1,"curves":[{"kind":"sine","from":-0.15,"to":3.3,"arrows":false}],"polylines":[{"through":[[0.2618,0],[0.2618,0.25882],[0.5236,0.25882],[0.5236,0]]},{"through":[[0.5236,0],[0.5236,0.5],[0.7854,0.5],[0.7854,0]]},{"through":[[0.7854,0],[0.7854,0.70711],[1.0472,0.70711],[1.0472,0]]},{"through":[[1.0472,0],[1.0472,0.86603],[1.309,0.86603],[1.309,0]]},{"through":[[1.309,0],[1.309,0.96593],[1.5708,0.96593],[1.5708,0]]}],"areas":[{"top":0.25882,"from":0.2618,"to":0.5236},{"top":0.5,"from":0.5236,"to":0.7854},{"top":0.70711,"from":0.7854,"to":1.0472},{"top":0.86603,"from":1.0472,"to":1.309},{"top":0.96593,"from":1.309,"to":1.5708}],"texts":[{"at":[0.95,1.08],"text":"y = sin x","italic":true}],"xMarks":[{"at":0.2618,"label":"π/12","italic":false},{"at":0.5236,"label":"π/6","italic":false},{"at":0.7854,"label":"π/4","italic":false},{"at":1.0472,"label":"π/3","italic":false},{"at":1.309,"label":"5π/12","italic":false},{"at":1.5708,"label":"π/2","italic":false},{"at":3.14159,"label":"π","italic":false}]}
{{< /apfigure >}}

*The graph of $y=\sin x$ is divided into six regions: $\Delta x=\tfrac{\pi/2}{6}=\tfrac{\pi}{12}.$*

The intervals are $\left[0,\tfrac{\pi}{12}\right],\left[\tfrac{\pi}{12},\tfrac{\pi}{6}\right],\left[\tfrac{\pi}{6},\tfrac{\pi}{4}\right],\left[\tfrac{\pi}{4},\tfrac{\pi}{3}\right],\left[\tfrac{\pi}{3},\tfrac{5\pi}{12}\right],$ and $\left[\tfrac{5\pi}{12},\tfrac{\pi}{2}\right].$ Note that $f(x)=\sin x$ is increasing on the interval $\left[0,\tfrac{\pi}{2}\right],$ so a left-endpoint approximation gives us the lower sum. A left-endpoint approximation is the Riemann sum $\sum_{i=0}^{5}\sin x_i\left(\tfrac{\pi}{12}\right).$ We have

$$\begin{aligned}A&\approx\sin(0)\left(\tfrac{\pi}{12}\right)+\sin\left(\tfrac{\pi}{12}\right)\left(\tfrac{\pi}{12}\right)+\sin\left(\tfrac{\pi}{6}\right)\left(\tfrac{\pi}{12}\right)\\&\quad+\sin\left(\tfrac{\pi}{4}\right)\left(\tfrac{\pi}{12}\right)+\sin\left(\tfrac{\pi}{3}\right)\left(\tfrac{\pi}{12}\right)+\sin\left(\tfrac{5\pi}{12}\right)\left(\tfrac{\pi}{12}\right)\\&=0.863.\end{aligned}$$

{{< fillin
  question="Using the function $f(x)=\sin x$ over the interval $\left[0,\tfrac{\pi}{2}\right],$ find an upper sum; let $n=6.$ Round to three decimal places."
  answer="1.125"
  answerForm="decimal"
  hint="Follow the steps from the example above."
>}}

## Key concepts

- The use of sigma (summation) notation of the form $\sum_{i=1}^{n}a_i$ is useful for expressing long sums of values in compact form.
- For a continuous function defined over an interval $[a,b],$ the process of dividing the interval into $n$ equal parts, extending a rectangle to the graph of the function, calculating the areas of the series of rectangles, and then summing the areas yields an approximation of the area of that region.
- The width of each rectangle is $\Delta x=\tfrac{b-a}{n}.$
- Riemann sums are expressions of the form $\sum_{i=1}^{n}f(x_i^*)\Delta x,$ and can be used to estimate the area under the curve $y=f(x).$ Left- and right-endpoint approximations are special kinds of Riemann sums where the values of $\{x_i^*\}$ are chosen to be the left or right endpoints of the subintervals, respectively.
- Riemann sums allow for much flexibility in choosing the set of points $\{x_i^*\}$ at which the function is evaluated, often with an eye to obtaining a lower sum or an upper sum.

## Key equations

| | |
| :--- | :--- |
| **Properties of Sigma Notation** | $\sum_{i=1}^{n}c=nc$ |
| | $\sum_{i=1}^{n}ca_i=c\sum_{i=1}^{n}a_i$ |
| | $\sum_{i=1}^{n}(a_i+b_i)=\sum_{i=1}^{n}a_i+\sum_{i=1}^{n}b_i$ |
| | $\sum_{i=1}^{n}(a_i-b_i)=\sum_{i=1}^{n}a_i-\sum_{i=1}^{n}b_i$ |
| | $\sum_{i=1}^{n}a_i=\sum_{i=1}^{m}a_i+\sum_{i=m+1}^{n}a_i$ |
| **Sums and Powers of Integers** | $\sum_{i=1}^{n}i=1+2+\cdots+n=\tfrac{n(n+1)}{2}$ |
| | $\sum_{i=1}^{n}i^2=1^2+2^2+\cdots+n^2=\tfrac{n(n+1)(2n+1)}{6}$ |
| | $\sum_{i=1}^{n}i^3=1^3+2^3+\cdots+n^3=\tfrac{n^2(n+1)^2}{4}$ |
| **Left-Endpoint Approximation** | $A\approx L_n=f(x_0)\Delta x+f(x_1)\Delta x+\cdots+f(x_{n-1})\Delta x=\sum_{i=1}^{n}f(x_{i-1})\Delta x$ |
| **Right-Endpoint Approximation** | $A\approx R_n=f(x_1)\Delta x+f(x_2)\Delta x+\cdots+f(x_n)\Delta x=\sum_{i=1}^{n}f(x_i)\Delta x$ |

*Source note:* the source’s table starts the sum of cubes at $i=0;$ the terms written out start at $1^3,$ as in the rule above, so the sum starts at $i=1$ here. The value is the same.

## Key terms

- **left-endpoint approximation** — an approximation of the area under a curve computed by using the left endpoint of each subinterval to calculate the height of the vertical sides of each rectangle
- **lower sum** — a sum obtained by using the minimum value of $f(x)$ on each subinterval
- **partition** — a set of points that divides an interval into subintervals
- **regular partition** — a partition in which the subintervals all have the same width
- **Riemann sum** — an estimate of the area under the curve of the form $A\approx\sum_{i=1}^{n}f(x_i^*)\Delta x$
- **right-endpoint approximation** — an approximation of the area under a curve computed by using the right endpoint of each subinterval to calculate the height of the vertical sides of each rectangle
- **sigma notation** — (also, **summation notation**) the Greek letter sigma ($\Sigma$) indicates addition of the values; the values of the index above and below the sigma indicate where to begin the summation and where to end it
- **upper sum** — a sum obtained by using the maximum value of $f(x)$ on each subinterval

*Source note:* the source’s entry for right-endpoint approximation says the area approximated is that of the rectangles; it is the area under the curve, as the entry for left-endpoint approximation says, and the entry is written to match it here.

## Practice

### Use sigma (summation) notation to calculate sums and powers of integers

{{< multiplechoice
  question="State whether the given sums are equal or unequal: $\sum_{i=1}^{10}i$ and $\sum_{k=1}^{10}k.$"
  answer="equal"
  hint="Write out the terms each sum adds and compare them."
>}}
equal
not equal
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the given sums are equal or unequal: $\sum_{i=1}^{10}i$ and $\sum_{i=6}^{15}(i-5).$"
  answer="equal"
  hint="Write out the terms each sum adds and compare them."
>}}
equal
not equal
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the given sums are equal or unequal: $\sum_{i=1}^{10}i$ and $\sum_{j=0}^{9}(j+2).$"
  answer="not equal"
  hint="Write out the terms each sum adds and compare them."
>}}
equal
not equal
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the given sums are equal or unequal: $\sum_{i=1}^{10}i(i-1)$ and $\sum_{j=0}^{9}(j+1)j.$"
  answer="equal"
  hint="Write out the terms each sum adds and compare them."
>}}
equal
not equal
{{< /multiplechoice >}}

{{< multiplechoice
  question="State whether the given sums are equal or unequal: $\sum_{i=1}^{10}i(i-1)$ and $\sum_{k=1}^{10}(k^2-k).$"
  answer="equal"
  hint="Write out the terms each sum adds and compare them."
>}}
equal
not equal
{{< /multiplechoice >}}

{{< fillin
  question="Use the rules for sums of powers of integers to compute the sum $\sum_{i=5}^{10}i^2.$"
  answer="355"
  answerForm="decimal"
  hint="Find the sum of the squares from $1$ to $10,$ then take away the squares that come before $i=5.$"
>}}

Suppose that $\sum_{i=1}^{100}a_i=15$ and $\sum_{i=1}^{100}b_i=-12.$ In the following exercises, compute the sums.

{{< fillin
  question="$\sum_{i=1}^{100}(a_i-b_i)$"
  answer="27"
  answerForm="decimal"
  hint="Split the sum with the properties of sigma notation, then substitute the given sums."
>}}

{{< fillin
  question="$\sum_{i=1}^{100}(5a_i+4b_i)$"
  answer="27"
  answerForm="decimal"
  hint="Split the sum and pull each constant factor out of its sum, then substitute the given sums."
>}}

In the following exercises, use summation properties and formulas to rewrite and evaluate the sums.

{{< fillin
  question="$\sum_{j=1}^{50}(j^2-2j)$"
  answer="40375"
  answerForm="decimal"
  answerDisplay="$40{,}375$"
  hint="Split the sum into a sum of squares and a multiple of a sum of integers, then use the formulas for each."
>}}

{{< fillin
  question="$\sum_{k=1}^{25}\left[(2k)^2-100k\right]$"
  answer="-10400"
  answerForm="decimal"
  answerDisplay="$-10{,}400$"
  hint="Write $(2k)^2$ as $4k^2,$ split the sum, and use the formulas for the sum of squares and the sum of integers."
>}}

{{< multiplechoice
  question="Let $r_j$ denote the total rainfall in Portland on the $j$th day of the year in 2009. Interpret $\sum_{j=1}^{31}r_j.$"
  answer="the cumulative rainfall in Portland in January 2009"
  hint="Each term is one day’s rainfall: decide which days the index runs over, and what adding their rainfalls gives."
>}}
the average daily rainfall in Portland in January 2009
the cumulative rainfall in Portland in January 2009
the average daily rainfall in Portland in 2009
the cumulative rainfall in Portland in 2009
{{< /multiplechoice >}}

{{< fillin
  question="To help get in shape, Joe gets a new pair of running shoes. If Joe runs 1 mi each day in week 1 and adds $\tfrac{1}{10}$ mi to his daily routine each week, what is the total mileage on Joe’s shoes after 25 weeks? Enter the total in miles."
  answer="385"
  answerForm="decimal"
  hint="Write the distance Joe runs each day in week $i,$ multiply by the seven days of a week, and sum over the 25 weeks with the rules for sums."
>}}

The following table gives the approximate increase in sea level in inches over 20 years starting in the given year.

| Starting Year | 20-Year Change |
| :--- | :--- |
| 1870 | 0.3 |
| 1890 | 1.5 |
| 1910 | 0.2 |
| 1930 | 2.8 |
| 1950 | 0.7 |
| 1970 | 1.1 |
| 1990 | 1.5 |

*Approximate 20-Year Sea Level Increases, 1870–1990. Source: http://link.springer.com/article/10.1007%2Fs10712-011-9119-1*

{{< fillin
  question="Estimate the net change in mean sea level from 1870 to 2010. Enter the change in inches."
  answer="8.1"
  answerForm="decimal"
  hint="Each row covers twenty years; decide which rows together cover 1870 to 2010 and combine their changes."
>}}

The following table gives the percent growth of the U.S. population beginning in July of the year indicated.

| Year | % Change/Year |
| :--- | :--- |
| 2000 | 1.12 |
| 2001 | 0.99 |
| 2002 | 0.93 |
| 2003 | 0.86 |
| 2004 | 0.93 |
| 2005 | 0.93 |
| 2006 | 0.97 |
| 2007 | 0.96 |
| 2008 | 0.95 |
| 2009 | 0.88 |

*Annual Percentage Growth of U.S. Population, 2000–2009. Source: http://www.census.gov/popest/data.*

{{< fillin
  question="If the U.S. population was $281{,}421{,}906$ in July 2000, estimate the U.S. population in July 2010. Round only the final answer, to the nearest whole number."
  answer="309389957"
  answerForm="decimal"
  answerDisplay="$309{,}389{,}957$"
  hint="To obtain the population in July 2001, multiply the population in July 2000 by $1.0112$ to get $284{,}573{,}831.$"
>}}

### Use the sum of rectangular areas to approximate the area under a curve

Let $L_n$ denote the left-endpoint sum using $n$ subintervals and let $R_n$ denote the corresponding right-endpoint sum. In the following exercises, compute the indicated left and right sums for the given functions on the indicated interval.

{{< fillin
  question="$R_4$ for $g(x)=\cos(\pi x)$ on $[0,1]$"
  answer="-0.25"
  answerForm="decimal-or-fraction"
  hint="Find $\Delta x,$ evaluate $g$ at the right endpoint of each subinterval, and multiply the sum of those heights by $\Delta x.$"
>}}

{{< fillin
  question="$R_6$ for $f(x)=\tfrac{1}{x(x-1)}$ on $[2,5].$ Round to three decimal places."
  answer="0.372"
  answerForm="decimal"
  hint="Find $\Delta x,$ evaluate $f$ at the right endpoint of each subinterval, and multiply the sum of those heights by $\Delta x.$"
>}}

{{< fillin
  question="$L_4$ for $\tfrac{1}{x^2+1}$ on $[-2,2]$"
  answer="2.2"
  answerForm="decimal-or-fraction"
  answerDisplay="$L_4=2.20$"
  hint="Find $\Delta x,$ evaluate the function at the left endpoint of each subinterval, and multiply the sum of those heights by $\Delta x.$"
>}}

{{< fillin
  question="$L_8$ for $x^2-2x+1$ on $[0,2]$"
  answer="0.6875"
  answerForm="decimal-or-fraction"
  hint="Find $\Delta x,$ evaluate the function at the left endpoint of each subinterval, and multiply the sum of those heights by $\Delta x.$"
>}}

{{< fillin
  question="Compute the left and right Riemann sums—$L_6$ and $R_6,$ respectively—for $f(x)=(3-|3-x|)$ on $[0,6].$ Compute their average value and compare it with the area under the graph of $f.$ Enter $L_6.$"
  answer="9"
  answerForm="decimal-or-fraction"
  answerDisplay="$L_6=9.000$"
  hint="With $\Delta x=1,$ evaluate $f$ at the left endpoint of each subinterval and add the rectangle areas."
>}}

{{< fillin
  question="Compute the left and right Riemann sums—$L_6$ and $R_6,$ respectively—for $f(x)=(3-|3-x|)$ on $[0,6].$ Compute their average value and compare it with the area under the graph of $f.$ Enter $R_6.$"
  answer="9"
  answerForm="decimal-or-fraction"
  answerDisplay="$R_6=9.000$"
  hint="With $\Delta x=1,$ evaluate $f$ at the right endpoint of each subinterval and add the rectangle areas."
>}}

{{< fillin
  question="Compute the left and right Riemann sums—$L_6$ and $R_6,$ respectively—for $f(x)=\sqrt{9-(x-3)^2}$ on $[0,6]$ and compare their values. Enter $L_6.$ Round to five decimal places."
  answer="13.12899"
  answerForm="decimal"
  hint="With $\Delta x=1,$ evaluate $f$ at the left endpoint of each subinterval and add the rectangle areas."
>}}

{{< fillin
  question="Compute the left and right Riemann sums—$L_6$ and $R_6,$ respectively—for $f(x)=\sqrt{9-(x-3)^2}$ on $[0,6]$ and compare their values. Enter $R_6.$ Round to five decimal places."
  answer="13.12899"
  answerForm="decimal"
  hint="With $\Delta x=1,$ evaluate $f$ at the right endpoint of each subinterval and add the rectangle areas."
>}}

Express the following endpoint sums in sigma notation but do not evaluate them.

{{< fillin
  question="$L_{10}$ for $f(x)=\sqrt{4-x^2}$ on $[-2,2].$ Enter the sum in sigma notation."
  answer="\frac{4}{10}\sum_{i=1}^{10}\sqrt{4-(-2+4\frac{(i-1)}{10})^{2}}"
  answerForm="summation"
  answerDisplay="$L_{10}=\tfrac{4}{10}\sum_{i=1}^{10}\sqrt{4-\left(-2+4\tfrac{(i-1)}{10}\right)^2}$"
  hint="Write $\Delta x$ and the left endpoint of the $i$th subinterval in terms of $i,$ then put $f$ of that endpoint inside the sum."
>}}

{{< multiplechoice
  question="$R_{100}$ for $\ln x$ on $[1,e]$"
  answer="$R_{100}=\tfrac{e-1}{100}\sum_{i=1}^{100}\ln\left(1+(e-1)\tfrac{i}{100}\right)$"
  hint="Find $\Delta x$ from the length of the interval, then write the right endpoint of the $i$th subinterval in terms of $i.$"
>}}
$R_{100}=\tfrac{e-1}{100}\sum_{i=1}^{100}\ln\left(1+(e-1)\tfrac{i-1}{100}\right)$
$R_{100}=\tfrac{e}{100}\sum_{i=1}^{100}\ln\left(1+e\tfrac{i}{100}\right)$
$R_{100}=\tfrac{e-1}{100}\sum_{i=1}^{100}\ln\left(1+(e-1)\tfrac{i}{100}\right)$
$R_{100}=\tfrac{1}{100}\sum_{i=1}^{100}\ln\left(1+(e-1)\tfrac{i}{100}\right)$
{{< /multiplechoice >}}

### Use Riemann sums to approximate area

In the following exercises, graph the function then use a calculator or a computer program to evaluate the following left and right endpoint sums. If the two agree, say "neither."

{{< fillin
  question="$L_{100}$ and $R_{100}$ for $y=x^2$ on the interval $[0,1].$ Enter $L_{100}.$"
  answer="0.32835"
  answerForm="decimal-or-fraction"
  hint="With $\Delta x=\tfrac{1}{100},$ the left endpoints are $\tfrac{i}{100}$ for $i=0$ to $99;$ the rule for the sum of squares finishes the sum."
>}}

{{< fillin
  question="$L_{100}$ and $R_{100}$ for $y=x^2$ on the interval $[0,1].$ Enter $R_{100}.$"
  answer="0.33835"
  answerForm="decimal-or-fraction"
  hint="With $\Delta x=\tfrac{1}{100},$ the right endpoints are $\tfrac{i}{100}$ for $i=1$ to $100;$ the rule for the sum of squares finishes the sum."
>}}

{{< multiplechoice
  question="$L_{100}$ and $R_{100}$ for $y=x^2$ on the interval $[0,1].$ Is the left endpoint sum an overestimate or an underestimate of the area?"
  answer="underestimate"
  hint="Decide whether the function rises or falls across the interval, and compare each rectangle’s height with the curve over its subinterval."
>}}
overestimate
underestimate
neither
{{< /multiplechoice >}}

{{< multiplechoice
  question="$L_{100}$ and $R_{100}$ for $y=x^3+2$ on the interval $[-1,1].$ Is the right endpoint sum an overestimate or an underestimate of the area?"
  answer="overestimate"
  hint="Decide whether the function rises or falls across the interval, and compare each rectangle’s height with the curve over its subinterval."
>}}
overestimate
underestimate
neither
{{< /multiplechoice >}}

{{< multiplechoice
  question="$L_{100}$ and $R_{100}$ for $y=e^{2x}$ on the interval $[-1,1].$ Is the left endpoint sum an overestimate or an underestimate of the area?"
  answer="underestimate"
  hint="Decide whether the function rises or falls across the interval, and compare each rectangle’s height with the curve over its subinterval."
>}}
overestimate
underestimate
neither
{{< /multiplechoice >}}

In the following exercises, estimate the areas under the curves by computing the left Riemann sums, $L_8.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A smooth curve on a grid from 0 to 8 horizontally and 0 to 6 vertically. It starts at (0, 3), falls through (1, 2) to a low point at (2, 1), rises through (3, 2), (4, 3), and (5, 4) to a high point at (6, 5), and falls through (7, 4) to (8, 3).","xMin":0,"xMax":8.4,"yMin":0,"yMax":6.3,"unit":34,"grid":true,"tickLabels":true,"polynomials":[{"coeffs":[3.0,-0.602,-1.086,0.98],"from":0.0,"to":0.5,"arrows":false},{"coeffs":[3.06,-1.194,0.562,-0.428],"from":0.5,"to":1.0,"arrows":false},{"coeffs":[1.034,4.766,-5.28,1.48],"from":1.0,"to":1.5,"arrows":false},{"coeffs":[3.176,-0.448,-1.184,0.432],"from":1.5,"to":2.0,"arrows":false},{"coeffs":[18.152,-21.792,8.928,-1.16],"from":2.0,"to":2.5,"arrows":false},{"coeffs":[17.552,-19.512,7.392,-0.872],"from":2.5,"to":3.0,"arrows":false},{"coeffs":[-8.8,6.912,-1.44,0.112],"from":3.0,"to":3.5,"arrows":false},{"coeffs":[0.216,-0.2,0.416,-0.048],"from":3.5,"to":4.0,"arrows":false},{"coeffs":[-29.352,22.008,-5.144,0.416],"from":4.0,"to":4.5,"arrows":false},{"coeffs":[29.13,-17.106,3.576,-0.232],"from":4.5,"to":5.0,"arrows":false},{"coeffs":[105.63,-61.306,12.076,-0.776],"from":5.0,"to":5.5,"arrows":false},{"coeffs":[219.128,-119.76,22.076,-1.344],"from":5.5,"to":6.0,"arrows":false},{"coeffs":[-546.232,259.488,-40.56,2.104],"from":6.0,"to":6.5,"arrows":false},{"coeffs":[30.565,-10.431,1.536,-0.084],"from":6.5,"to":7.0,"arrows":false},{"coeffs":[-289.111,125.985,-17.868,0.836],"from":7.0,"to":7.5,"arrows":false},{"coeffs":[446.864,-169.275,21.616,-0.924],"from":7.5,"to":8.0,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="Estimate the area under the curve in the graph above by computing the left Riemann sum $L_8.$"
  answer="24"
  answerForm="decimal"
  hint="Each of the eight subintervals has width 1: read the height of the curve at the left end of each one and add the rectangle areas."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A smooth curve on a grid from 0 to 8 horizontally and 0 to 9 vertically. It starts at (0, 3), rises through (1, 5) to a high point at (2, 7), dips to a low point at (3, 6), rises to a high point at (4, 8), falls through (5, 6) and (6, 5) to a low point at (7, 4), and rises to (8, 6).","xMin":0,"xMax":8.4,"yMin":0,"yMax":9.3,"unit":30,"grid":true,"tickLabels":true,"polynomials":[{"coeffs":[3.0,1.536,0.112,0.568],"from":0.0,"to":0.5,"arrows":false},{"coeffs":[2.924,1.7,0.368,0.008],"from":0.5,"to":1.0,"arrows":false},{"coeffs":[4.708,-3.236,4.888,-1.36],"from":1.0,"to":1.5,"arrows":false},{"coeffs":[12.088,-16.352,12.536,-2.816],"from":1.5,"to":2.0,"arrows":false},{"coeffs":[-47.12,71.896,-31.306,4.444],"from":2.0,"to":2.5,"arrows":false},{"coeffs":[-54.645,73.741,-29.17,3.776],"from":2.5,"to":3.0,"arrows":false},{"coeffs":[145.965,-127.427,38.072,-3.716],"from":3.0,"to":3.5,"arrows":false},{"coeffs":[252.736,-210.048,59.136,-5.48],"from":3.5,"to":4.0,"arrows":false},{"coeffs":[-212.032,148.8,-33.144,2.424],"from":4.0,"to":4.5,"arrows":false},{"coeffs":[-347.545,230.169,-49.232,3.468],"from":4.5,"to":5.0,"arrows":false},{"coeffs":[295.155,-156.911,28.476,-1.732],"from":5.0,"to":5.5,"arrows":false},{"coeffs":[289.226,-147.979,25.816,-1.508],"from":5.5,"to":6.0,"arrows":false},{"coeffs":[-478.942,234.365,-37.618,2.0],"from":6.0,"to":6.5,"arrows":false},{"coeffs":[-459.169,217.465,-33.822,1.744],"from":6.5,"to":7.0,"arrows":false},{"coeffs":[499.173,-194.527,25.216,-1.076],"from":7.0,"to":7.5,"arrows":false},{"coeffs":[870.648,-336.337,43.22,-1.836],"from":7.5,"to":8.0,"arrows":false}]}
{{< /apfigure >}}

{{< fillin
  question="Estimate the area under the curve in the graph above by computing the left Riemann sum $L_8.$"
  answer="44"
  answerForm="decimal"
  hint="Each of the eight subintervals has width 1: read the height of the curve at the left end of each one and add the rectangle areas."
>}}

{{< fillin
  question="Use a computer algebra system to compute the Riemann sum, $L_N,$ for $N=10,30,50$ for $f(x)=\tfrac{1}{\sqrt{1+x^2}}$ on $[-1,1].$ Enter $L_{10}.$ Round to four decimal places."
  answer="1.7604"
  answerForm="decimal"
  hint="With $N$ subintervals of $[-1,1],$ $\Delta x=\tfrac{2}{N}$ and the left endpoints are $-1+i\Delta x$ for $i=0$ to $N-1.$"
>}}

{{< fillin
  question="Use a computer algebra system to compute the Riemann sum, $L_N,$ for $N=10,30,50$ for $f(x)=\tfrac{1}{\sqrt{1+x^2}}$ on $[-1,1].$ Enter $L_{30}.$ Round to four decimal places."
  answer="1.7625"
  answerForm="decimal"
  hint="With $N$ subintervals of $[-1,1],$ $\Delta x=\tfrac{2}{N}$ and the left endpoints are $-1+i\Delta x$ for $i=0$ to $N-1.$"
>}}

In the following exercises, use a calculator or a computer program to evaluate the endpoint sums $R_N$ and $L_N$ for $N=1,10,100.$ How do these estimates compare with the exact answers, which you can find via geometry?

{{< fillin
  question="$y=\cos(\pi x)$ on the interval $[0,1].$ Enter $R_{10}.$"
  answer="-0.1"
  answerForm="decimal-or-fraction"
  hint="Pair the right endpoints symmetric about $x=\tfrac12,$ where the cosine values cancel, and see which term is left over."
>}}

{{< fillin
  question="$y=\cos(\pi x)$ on the interval $[0,1].$ Enter $L_{10}.$"
  answer="0.1"
  answerForm="decimal-or-fraction"
  hint="Pair the left endpoints symmetric about $x=\tfrac12,$ where the cosine values cancel, and see which term is left over."
>}}

{{< selfcheck question="Explain why, if $f(a)\ge0$ and $f$ is increasing on $[a,b],$ that the left endpoint estimate is a lower bound for the area below the graph of $f$ on $[a,b].$" hint="Compare one left-endpoint rectangle with the area under the graph over the same subinterval." >}}
If $[c,d]$ is a subinterval of $[a,b]$ under one of the left-endpoint sum rectangles, then the area of the rectangle contributing to the left-endpoint estimate is $f(c)(d-c).$ But, $f(c)\le f(x)$ for $c\le x\le d,$ so the area under the graph of $f$ between $c$ and $d$ is $f(c)(d-c)$ plus the area below the graph of $f$ but above the horizontal line segment at height $f(c),$ which is positive. As this is true for each left-endpoint sum interval, it follows that the left Riemann sum is less than or equal to the area below the graph of $f$ on $[a,b].$
===CHECKS===
the area of the rectangle contributing to the left-endpoint estimate
the area below the graph of f but above the horizontal line segment
this is true for each left-endpoint sum interval
the left Riemann sum is less than or equal to the area below the graph of f
{{< /selfcheck >}}

For each of the graphs below:

1. Obtain a lower bound $L(A)$ for the area enclosed by the curve by adding the areas of the squares *enclosed completely* by the curve.
2. Obtain an upper bound $U(A)$ for the area by adding to $L(A)$ the areas $B(A)$ of the squares *enclosed partially* by the curve.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph 1: a closed curve shaped like a four-leaved cross, symmetric about both axes, on a grid of squares one unit on a side from −3 to 3 on each axis. Its four rounded leaves reach the axes at (3, 0), (0, 3), (−3, 0), and (0, −3), and it pinches in to its four inner corners near (0.7, 0.7), (−0.7, 0.7), (−0.7, −0.7), and (0.7, −0.7). Each leaf is about 1.5 units wide at its widest.","caption":"Graph 1","xMin":-3,"xMax":3,"yMin":-3,"yMax":3,"unit":40,"grid":true,"gridStep":1,"tickLabels":true,"tickStep":1,"polylines":[{"through":[[3.0,0.0],[2.99928,0.02617],[2.99711,0.05231],[2.9935,0.07839],[2.98845,0.10436],[2.98197,0.1302],[2.97407,0.15586],[2.96476,0.18133],[2.95405,0.20657],[2.94196,0.23154],[2.92851,0.25621],[2.91371,0.28056],[2.89758,0.30455],[2.88016,0.32815],[2.86146,0.35134],[2.84151,0.37409],[2.82033,0.39637],[2.79796,0.41816],[2.77443,0.43943],[2.74977,0.46015],[2.72402,0.48032],[2.69721,0.4999],[2.66938,0.51887],[2.64056,0.53723],[2.6108,0.55494],[2.58014,0.572],[2.54862,0.5884],[2.51628,0.60411],[2.48317,0.61912],[2.44934,0.63344],[2.41481,0.64705],[2.37966,0.65994],[2.34391,0.67211],[2.30763,0.68355],[2.27085,0.69427],[2.23362,0.70426],[2.19601,0.71353],[2.15804,0.72207],[2.11978,0.7299],[2.08127,0.73702],[2.04256,0.74343],[2.0037,0.74915],[1.96475,0.7542],[1.92574,0.75857],[1.88673,0.76229],[1.84776,0.76537],[1.80888,0.76783],[1.77015,0.76968],[1.7316,0.77096],[1.69328,0.77167],[1.65524,0.77185],[1.61751,0.77151],[1.58015,0.77069],[1.54319,0.76941],[1.50668,0.76769],[1.47065,0.76557],[1.43514,0.76308],[1.40019,0.76024],[1.36583,0.75709],[1.3321,0.75367],[1.29904,0.75],[1.26666,0.74612],[1.23501,0.74207],[1.20411,0.73788],[1.17399,0.73359],[1.14466,0.72923],[1.11616,0.72484],[1.08851,0.72047],[1.06172,0.71614],[1.03581,0.71189],[1.0108,0.70777],[0.9867,0.70381],[0.96353,0.70004],[0.94129,0.69652],[0.91999,0.69326],[0.89964,0.69032],[0.88025,0.68773],[0.86181,0.68552],[0.84433,0.68373],[0.82781,0.68239],[0.81224,0.68155],[0.79762,0.68123],[0.78395,0.68147],[0.7712,0.6823],[0.75938,0.68375],[0.74848,0.68585],[0.73847,0.68864],[0.72935,0.69213],[0.72109,0.69635],[0.71368,0.70134],[0.70711,0.70711],[0.70134,0.71368],[0.69635,0.72109],[0.69213,0.72935],[0.68864,0.73847],[0.68585,0.74848],[0.68375,0.75938],[0.6823,0.7712],[0.68147,0.78395],[0.68123,0.79762],[0.68155,0.81224],[0.68239,0.82781],[0.68373,0.84433],[0.68552,0.86181],[0.68773,0.88025],[0.69032,0.89964],[0.69326,0.91999],[0.69652,0.94129],[0.70004,0.96353],[0.70381,0.9867],[0.70777,1.0108],[0.71189,1.03581],[0.71614,1.06172],[0.72047,1.08851],[0.72484,1.11616],[0.72923,1.14466],[0.73359,1.17399],[0.73788,1.20411],[0.74207,1.23501],[0.74612,1.26666],[0.75,1.29904],[0.75367,1.3321],[0.75709,1.36583],[0.76024,1.40019],[0.76308,1.43514],[0.76557,1.47065],[0.76769,1.50668],[0.76941,1.54319],[0.77069,1.58015],[0.77151,1.61751],[0.77185,1.65524],[0.77167,1.69328],[0.77096,1.7316],[0.76968,1.77015],[0.76783,1.80888],[0.76537,1.84776],[0.76229,1.88673],[0.75857,1.92574],[0.7542,1.96475],[0.74915,2.0037],[0.74343,2.04256],[0.73702,2.08127],[0.7299,2.11978],[0.72207,2.15804],[0.71353,2.19601],[0.70426,2.23362],[0.69427,2.27085],[0.68355,2.30763],[0.67211,2.34391],[0.65994,2.37966],[0.64705,2.41481],[0.63344,2.44934],[0.61912,2.48317],[0.60411,2.51628],[0.5884,2.54862],[0.572,2.58014],[0.55494,2.6108],[0.53723,2.64056],[0.51887,2.66938],[0.4999,2.69721],[0.48032,2.72402],[0.46015,2.74977],[0.43943,2.77443],[0.41816,2.79796],[0.39637,2.82033],[0.37409,2.84151],[0.35134,2.86146],[0.32815,2.88016],[0.30455,2.89758],[0.28056,2.91371],[0.25621,2.92851],[0.23154,2.94196],[0.20657,2.95405],[0.18133,2.96476],[0.15586,2.97407],[0.1302,2.98197],[0.10436,2.98845],[0.07839,2.9935],[0.05231,2.99711],[0.02617,2.99928],[0.0,3.0],[-0.02617,2.99928],[-0.05231,2.99711],[-0.07839,2.9935],[-0.10436,2.98845],[-0.1302,2.98197],[-0.15586,2.97407],[-0.18133,2.96476],[-0.20657,2.95405],[-0.23154,2.94196],[-0.25621,2.92851],[-0.28056,2.91371],[-0.30455,2.89758],[-0.32815,2.88016],[-0.35134,2.86146],[-0.37409,2.84151],[-0.39637,2.82033],[-0.41816,2.79796],[-0.43943,2.77443],[-0.46015,2.74977],[-0.48032,2.72402],[-0.4999,2.69721],[-0.51887,2.66938],[-0.53723,2.64056],[-0.55494,2.6108],[-0.572,2.58014],[-0.5884,2.54862],[-0.60411,2.51628],[-0.61912,2.48317],[-0.63344,2.44934],[-0.64705,2.41481],[-0.65994,2.37966],[-0.67211,2.34391],[-0.68355,2.30763],[-0.69427,2.27085],[-0.70426,2.23362],[-0.71353,2.19601],[-0.72207,2.15804],[-0.7299,2.11978],[-0.73702,2.08127],[-0.74343,2.04256],[-0.74915,2.0037],[-0.7542,1.96475],[-0.75857,1.92574],[-0.76229,1.88673],[-0.76537,1.84776],[-0.76783,1.80888],[-0.76968,1.77015],[-0.77096,1.7316],[-0.77167,1.69328],[-0.77185,1.65524],[-0.77151,1.61751],[-0.77069,1.58015],[-0.76941,1.54319],[-0.76769,1.50668],[-0.76557,1.47065],[-0.76308,1.43514],[-0.76024,1.40019],[-0.75709,1.36583],[-0.75367,1.3321],[-0.75,1.29904],[-0.74612,1.26666],[-0.74207,1.23501],[-0.73788,1.20411],[-0.73359,1.17399],[-0.72923,1.14466],[-0.72484,1.11616],[-0.72047,1.08851],[-0.71614,1.06172],[-0.71189,1.03581],[-0.70777,1.0108],[-0.70381,0.9867],[-0.70004,0.96353],[-0.69652,0.94129],[-0.69326,0.91999],[-0.69032,0.89964],[-0.68773,0.88025],[-0.68552,0.86181],[-0.68373,0.84433],[-0.68239,0.82781],[-0.68155,0.81224],[-0.68123,0.79762],[-0.68147,0.78395],[-0.6823,0.7712],[-0.68375,0.75938],[-0.68585,0.74848],[-0.68864,0.73847],[-0.69213,0.72935],[-0.69635,0.72109],[-0.70134,0.71368],[-0.70711,0.70711],[-0.71368,0.70134],[-0.72109,0.69635],[-0.72935,0.69213],[-0.73847,0.68864],[-0.74848,0.68585],[-0.75938,0.68375],[-0.7712,0.6823],[-0.78395,0.68147],[-0.79762,0.68123],[-0.81224,0.68155],[-0.82781,0.68239],[-0.84433,0.68373],[-0.86181,0.68552],[-0.88025,0.68773],[-0.89964,0.69032],[-0.91999,0.69326],[-0.94129,0.69652],[-0.96353,0.70004],[-0.9867,0.70381],[-1.0108,0.70777],[-1.03581,0.71189],[-1.06172,0.71614],[-1.08851,0.72047],[-1.11616,0.72484],[-1.14466,0.72923],[-1.17399,0.73359],[-1.20411,0.73788],[-1.23501,0.74207],[-1.26666,0.74612],[-1.29904,0.75],[-1.3321,0.75367],[-1.36583,0.75709],[-1.40019,0.76024],[-1.43514,0.76308],[-1.47065,0.76557],[-1.50668,0.76769],[-1.54319,0.76941],[-1.58015,0.77069],[-1.61751,0.77151],[-1.65524,0.77185],[-1.69328,0.77167],[-1.7316,0.77096],[-1.77015,0.76968],[-1.80888,0.76783],[-1.84776,0.76537],[-1.88673,0.76229],[-1.92574,0.75857],[-1.96475,0.7542],[-2.0037,0.74915],[-2.04256,0.74343],[-2.08127,0.73702],[-2.11978,0.7299],[-2.15804,0.72207],[-2.19601,0.71353],[-2.23362,0.70426],[-2.27085,0.69427],[-2.30763,0.68355],[-2.34391,0.67211],[-2.37966,0.65994],[-2.41481,0.64705],[-2.44934,0.63344],[-2.48317,0.61912],[-2.51628,0.60411],[-2.54862,0.5884],[-2.58014,0.572],[-2.6108,0.55494],[-2.64056,0.53723],[-2.66938,0.51887],[-2.69721,0.4999],[-2.72402,0.48032],[-2.74977,0.46015],[-2.77443,0.43943],[-2.79796,0.41816],[-2.82033,0.39637],[-2.84151,0.37409],[-2.86146,0.35134],[-2.88016,0.32815],[-2.89758,0.30455],[-2.91371,0.28056],[-2.92851,0.25621],[-2.94196,0.23154],[-2.95405,0.20657],[-2.96476,0.18133],[-2.97407,0.15586],[-2.98197,0.1302],[-2.98845,0.10436],[-2.9935,0.07839],[-2.99711,0.05231],[-2.99928,0.02617],[-3.0,0.0],[-2.99928,-0.02617],[-2.99711,-0.05231],[-2.9935,-0.07839],[-2.98845,-0.10436],[-2.98197,-0.1302],[-2.97407,-0.15586],[-2.96476,-0.18133],[-2.95405,-0.20657],[-2.94196,-0.23154],[-2.92851,-0.25621],[-2.91371,-0.28056],[-2.89758,-0.30455],[-2.88016,-0.32815],[-2.86146,-0.35134],[-2.84151,-0.37409],[-2.82033,-0.39637],[-2.79796,-0.41816],[-2.77443,-0.43943],[-2.74977,-0.46015],[-2.72402,-0.48032],[-2.69721,-0.4999],[-2.66938,-0.51887],[-2.64056,-0.53723],[-2.6108,-0.55494],[-2.58014,-0.572],[-2.54862,-0.5884],[-2.51628,-0.60411],[-2.48317,-0.61912],[-2.44934,-0.63344],[-2.41481,-0.64705],[-2.37966,-0.65994],[-2.34391,-0.67211],[-2.30763,-0.68355],[-2.27085,-0.69427],[-2.23362,-0.70426],[-2.19601,-0.71353],[-2.15804,-0.72207],[-2.11978,-0.7299],[-2.08127,-0.73702],[-2.04256,-0.74343],[-2.0037,-0.74915],[-1.96475,-0.7542],[-1.92574,-0.75857],[-1.88673,-0.76229],[-1.84776,-0.76537],[-1.80888,-0.76783],[-1.77015,-0.76968],[-1.7316,-0.77096],[-1.69328,-0.77167],[-1.65524,-0.77185],[-1.61751,-0.77151],[-1.58015,-0.77069],[-1.54319,-0.76941],[-1.50668,-0.76769],[-1.47065,-0.76557],[-1.43514,-0.76308],[-1.40019,-0.76024],[-1.36583,-0.75709],[-1.3321,-0.75367],[-1.29904,-0.75],[-1.26666,-0.74612],[-1.23501,-0.74207],[-1.20411,-0.73788],[-1.17399,-0.73359],[-1.14466,-0.72923],[-1.11616,-0.72484],[-1.08851,-0.72047],[-1.06172,-0.71614],[-1.03581,-0.71189],[-1.0108,-0.70777],[-0.9867,-0.70381],[-0.96353,-0.70004],[-0.94129,-0.69652],[-0.91999,-0.69326],[-0.89964,-0.69032],[-0.88025,-0.68773],[-0.86181,-0.68552],[-0.84433,-0.68373],[-0.82781,-0.68239],[-0.81224,-0.68155],[-0.79762,-0.68123],[-0.78395,-0.68147],[-0.7712,-0.6823],[-0.75938,-0.68375],[-0.74848,-0.68585],[-0.73847,-0.68864],[-0.72935,-0.69213],[-0.72109,-0.69635],[-0.71368,-0.70134],[-0.70711,-0.70711],[-0.70134,-0.71368],[-0.69635,-0.72109],[-0.69213,-0.72935],[-0.68864,-0.73847],[-0.68585,-0.74848],[-0.68375,-0.75938],[-0.6823,-0.7712],[-0.68147,-0.78395],[-0.68123,-0.79762],[-0.68155,-0.81224],[-0.68239,-0.82781],[-0.68373,-0.84433],[-0.68552,-0.86181],[-0.68773,-0.88025],[-0.69032,-0.89964],[-0.69326,-0.91999],[-0.69652,-0.94129],[-0.70004,-0.96353],[-0.70381,-0.9867],[-0.70777,-1.0108],[-0.71189,-1.03581],[-0.71614,-1.06172],[-0.72047,-1.08851],[-0.72484,-1.11616],[-0.72923,-1.14466],[-0.73359,-1.17399],[-0.73788,-1.20411],[-0.74207,-1.23501],[-0.74612,-1.26666],[-0.75,-1.29904],[-0.75367,-1.3321],[-0.75709,-1.36583],[-0.76024,-1.40019],[-0.76308,-1.43514],[-0.76557,-1.47065],[-0.76769,-1.50668],[-0.76941,-1.54319],[-0.77069,-1.58015],[-0.77151,-1.61751],[-0.77185,-1.65524],[-0.77167,-1.69328],[-0.77096,-1.7316],[-0.76968,-1.77015],[-0.76783,-1.80888],[-0.76537,-1.84776],[-0.76229,-1.88673],[-0.75857,-1.92574],[-0.7542,-1.96475],[-0.74915,-2.0037],[-0.74343,-2.04256],[-0.73702,-2.08127],[-0.7299,-2.11978],[-0.72207,-2.15804],[-0.71353,-2.19601],[-0.70426,-2.23362],[-0.69427,-2.27085],[-0.68355,-2.30763],[-0.67211,-2.34391],[-0.65994,-2.37966],[-0.64705,-2.41481],[-0.63344,-2.44934],[-0.61912,-2.48317],[-0.60411,-2.51628],[-0.5884,-2.54862],[-0.572,-2.58014],[-0.55494,-2.6108],[-0.53723,-2.64056],[-0.51887,-2.66938],[-0.4999,-2.69721],[-0.48032,-2.72402],[-0.46015,-2.74977],[-0.43943,-2.77443],[-0.41816,-2.79796],[-0.39637,-2.82033],[-0.37409,-2.84151],[-0.35134,-2.86146],[-0.32815,-2.88016],[-0.30455,-2.89758],[-0.28056,-2.91371],[-0.25621,-2.92851],[-0.23154,-2.94196],[-0.20657,-2.95405],[-0.18133,-2.96476],[-0.15586,-2.97407],[-0.1302,-2.98197],[-0.10436,-2.98845],[-0.07839,-2.9935],[-0.05231,-2.99711],[-0.02617,-2.99928],[-0.0,-3.0],[0.02617,-2.99928],[0.05231,-2.99711],[0.07839,-2.9935],[0.10436,-2.98845],[0.1302,-2.98197],[0.15586,-2.97407],[0.18133,-2.96476],[0.20657,-2.95405],[0.23154,-2.94196],[0.25621,-2.92851],[0.28056,-2.91371],[0.30455,-2.89758],[0.32815,-2.88016],[0.35134,-2.86146],[0.37409,-2.84151],[0.39637,-2.82033],[0.41816,-2.79796],[0.43943,-2.77443],[0.46015,-2.74977],[0.48032,-2.72402],[0.4999,-2.69721],[0.51887,-2.66938],[0.53723,-2.64056],[0.55494,-2.6108],[0.572,-2.58014],[0.5884,-2.54862],[0.60411,-2.51628],[0.61912,-2.48317],[0.63344,-2.44934],[0.64705,-2.41481],[0.65994,-2.37966],[0.67211,-2.34391],[0.68355,-2.30763],[0.69427,-2.27085],[0.70426,-2.23362],[0.71353,-2.19601],[0.72207,-2.15804],[0.7299,-2.11978],[0.73702,-2.08127],[0.74343,-2.04256],[0.74915,-2.0037],[0.7542,-1.96475],[0.75857,-1.92574],[0.76229,-1.88673],[0.76537,-1.84776],[0.76783,-1.80888],[0.76968,-1.77015],[0.77096,-1.7316],[0.77167,-1.69328],[0.77185,-1.65524],[0.77151,-1.61751],[0.77069,-1.58015],[0.76941,-1.54319],[0.76769,-1.50668],[0.76557,-1.47065],[0.76308,-1.43514],[0.76024,-1.40019],[0.75709,-1.36583],[0.75367,-1.3321],[0.75,-1.29904],[0.74612,-1.26666],[0.74207,-1.23501],[0.73788,-1.20411],[0.73359,-1.17399],[0.72923,-1.14466],[0.72484,-1.11616],[0.72047,-1.08851],[0.71614,-1.06172],[0.71189,-1.03581],[0.70777,-1.0108],[0.70381,-0.9867],[0.70004,-0.96353],[0.69652,-0.94129],[0.69326,-0.91999],[0.69032,-0.89964],[0.68773,-0.88025],[0.68552,-0.86181],[0.68373,-0.84433],[0.68239,-0.82781],[0.68155,-0.81224],[0.68123,-0.79762],[0.68147,-0.78395],[0.6823,-0.7712],[0.68375,-0.75938],[0.68585,-0.74848],[0.68864,-0.73847],[0.69213,-0.72935],[0.69635,-0.72109],[0.70134,-0.71368],[0.70711,-0.70711],[0.71368,-0.70134],[0.72109,-0.69635],[0.72935,-0.69213],[0.73847,-0.68864],[0.74848,-0.68585],[0.75938,-0.68375],[0.7712,-0.6823],[0.78395,-0.68147],[0.79762,-0.68123],[0.81224,-0.68155],[0.82781,-0.68239],[0.84433,-0.68373],[0.86181,-0.68552],[0.88025,-0.68773],[0.89964,-0.69032],[0.91999,-0.69326],[0.94129,-0.69652],[0.96353,-0.70004],[0.9867,-0.70381],[1.0108,-0.70777],[1.03581,-0.71189],[1.06172,-0.71614],[1.08851,-0.72047],[1.11616,-0.72484],[1.14466,-0.72923],[1.17399,-0.73359],[1.20411,-0.73788],[1.23501,-0.74207],[1.26666,-0.74612],[1.29904,-0.75],[1.3321,-0.75367],[1.36583,-0.75709],[1.40019,-0.76024],[1.43514,-0.76308],[1.47065,-0.76557],[1.50668,-0.76769],[1.54319,-0.76941],[1.58015,-0.77069],[1.61751,-0.77151],[1.65524,-0.77185],[1.69328,-0.77167],[1.7316,-0.77096],[1.77015,-0.76968],[1.80888,-0.76783],[1.84776,-0.76537],[1.88673,-0.76229],[1.92574,-0.75857],[1.96475,-0.7542],[2.0037,-0.74915],[2.04256,-0.74343],[2.08127,-0.73702],[2.11978,-0.7299],[2.15804,-0.72207],[2.19601,-0.71353],[2.23362,-0.70426],[2.27085,-0.69427],[2.30763,-0.68355],[2.34391,-0.67211],[2.37966,-0.65994],[2.41481,-0.64705],[2.44934,-0.63344],[2.48317,-0.61912],[2.51628,-0.60411],[2.54862,-0.5884],[2.58014,-0.572],[2.6108,-0.55494],[2.64056,-0.53723],[2.66938,-0.51887],[2.69721,-0.4999],[2.72402,-0.48032],[2.74977,-0.46015],[2.77443,-0.43943],[2.79796,-0.41816],[2.82033,-0.39637],[2.84151,-0.37409],[2.86146,-0.35134],[2.88016,-0.32815],[2.89758,-0.30455],[2.91371,-0.28056],[2.92851,-0.25621],[2.94196,-0.23154],[2.95405,-0.20657],[2.96476,-0.18133],[2.97407,-0.15586],[2.98197,-0.1302],[2.98845,-0.10436],[2.9935,-0.07839],[2.99711,-0.05231],[2.99928,-0.02617],[3.0,-0.0]]}]}
{{< /apfigure >}}

{{< fillin
  question="Graph 1: obtain a lower bound $L(A)$ for the area enclosed by the curve by adding the areas of the squares enclosed completely by the curve. Enter $L(A).$"
  answer="0"
  answerForm="decimal"
  hint="Count the grid squares that lie wholly inside the curve, and multiply the count by the area of one square, one unit on a side, which is $1.$"
>}}

{{< fillin
  question="Graph 1: obtain the areas $B(A)$ of the squares enclosed partially by the curve. Enter $B(A).$"
  answer="20"
  answerForm="decimal"
  hint="Count the grid squares the curve passes through, so that part of each lies inside it and part outside, and multiply the count by the area of one square, one unit on a side, which is $1.$"
>}}

{{< fillin
  question="Graph 1: obtain an upper bound $U(A)$ for the area by adding to $L(A)$ the areas $B(A)$ of the squares enclosed partially by the curve. Enter $U(A).$"
  answer="20"
  answerForm="decimal"
  hint="Add the lower bound and the areas of the partially enclosed squares."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph 2: a closed curve shaped like a four-leaved cross, symmetric about both axes, on a grid of squares half a unit on a side from −3 to 3 on each axis. Its four rounded leaves reach the axes at (3, 0), (0, 3), (−3, 0), and (0, −3), and it pinches in to its four inner corners near (0.7, 0.7), (−0.7, 0.7), (−0.7, −0.7), and (0.7, −0.7). Each leaf is about 1.5 units wide at its widest.","caption":"Graph 2","xMin":-3,"xMax":3,"yMin":-3,"yMax":3,"unit":40,"grid":true,"gridStep":0.5,"tickLabels":true,"tickStep":1,"polylines":[{"through":[[3.0,0.0],[2.99928,0.02617],[2.99711,0.05231],[2.9935,0.07839],[2.98845,0.10436],[2.98197,0.1302],[2.97407,0.15586],[2.96476,0.18133],[2.95405,0.20657],[2.94196,0.23154],[2.92851,0.25621],[2.91371,0.28056],[2.89758,0.30455],[2.88016,0.32815],[2.86146,0.35134],[2.84151,0.37409],[2.82033,0.39637],[2.79796,0.41816],[2.77443,0.43943],[2.74977,0.46015],[2.72402,0.48032],[2.69721,0.4999],[2.66938,0.51887],[2.64056,0.53723],[2.6108,0.55494],[2.58014,0.572],[2.54862,0.5884],[2.51628,0.60411],[2.48317,0.61912],[2.44934,0.63344],[2.41481,0.64705],[2.37966,0.65994],[2.34391,0.67211],[2.30763,0.68355],[2.27085,0.69427],[2.23362,0.70426],[2.19601,0.71353],[2.15804,0.72207],[2.11978,0.7299],[2.08127,0.73702],[2.04256,0.74343],[2.0037,0.74915],[1.96475,0.7542],[1.92574,0.75857],[1.88673,0.76229],[1.84776,0.76537],[1.80888,0.76783],[1.77015,0.76968],[1.7316,0.77096],[1.69328,0.77167],[1.65524,0.77185],[1.61751,0.77151],[1.58015,0.77069],[1.54319,0.76941],[1.50668,0.76769],[1.47065,0.76557],[1.43514,0.76308],[1.40019,0.76024],[1.36583,0.75709],[1.3321,0.75367],[1.29904,0.75],[1.26666,0.74612],[1.23501,0.74207],[1.20411,0.73788],[1.17399,0.73359],[1.14466,0.72923],[1.11616,0.72484],[1.08851,0.72047],[1.06172,0.71614],[1.03581,0.71189],[1.0108,0.70777],[0.9867,0.70381],[0.96353,0.70004],[0.94129,0.69652],[0.91999,0.69326],[0.89964,0.69032],[0.88025,0.68773],[0.86181,0.68552],[0.84433,0.68373],[0.82781,0.68239],[0.81224,0.68155],[0.79762,0.68123],[0.78395,0.68147],[0.7712,0.6823],[0.75938,0.68375],[0.74848,0.68585],[0.73847,0.68864],[0.72935,0.69213],[0.72109,0.69635],[0.71368,0.70134],[0.70711,0.70711],[0.70134,0.71368],[0.69635,0.72109],[0.69213,0.72935],[0.68864,0.73847],[0.68585,0.74848],[0.68375,0.75938],[0.6823,0.7712],[0.68147,0.78395],[0.68123,0.79762],[0.68155,0.81224],[0.68239,0.82781],[0.68373,0.84433],[0.68552,0.86181],[0.68773,0.88025],[0.69032,0.89964],[0.69326,0.91999],[0.69652,0.94129],[0.70004,0.96353],[0.70381,0.9867],[0.70777,1.0108],[0.71189,1.03581],[0.71614,1.06172],[0.72047,1.08851],[0.72484,1.11616],[0.72923,1.14466],[0.73359,1.17399],[0.73788,1.20411],[0.74207,1.23501],[0.74612,1.26666],[0.75,1.29904],[0.75367,1.3321],[0.75709,1.36583],[0.76024,1.40019],[0.76308,1.43514],[0.76557,1.47065],[0.76769,1.50668],[0.76941,1.54319],[0.77069,1.58015],[0.77151,1.61751],[0.77185,1.65524],[0.77167,1.69328],[0.77096,1.7316],[0.76968,1.77015],[0.76783,1.80888],[0.76537,1.84776],[0.76229,1.88673],[0.75857,1.92574],[0.7542,1.96475],[0.74915,2.0037],[0.74343,2.04256],[0.73702,2.08127],[0.7299,2.11978],[0.72207,2.15804],[0.71353,2.19601],[0.70426,2.23362],[0.69427,2.27085],[0.68355,2.30763],[0.67211,2.34391],[0.65994,2.37966],[0.64705,2.41481],[0.63344,2.44934],[0.61912,2.48317],[0.60411,2.51628],[0.5884,2.54862],[0.572,2.58014],[0.55494,2.6108],[0.53723,2.64056],[0.51887,2.66938],[0.4999,2.69721],[0.48032,2.72402],[0.46015,2.74977],[0.43943,2.77443],[0.41816,2.79796],[0.39637,2.82033],[0.37409,2.84151],[0.35134,2.86146],[0.32815,2.88016],[0.30455,2.89758],[0.28056,2.91371],[0.25621,2.92851],[0.23154,2.94196],[0.20657,2.95405],[0.18133,2.96476],[0.15586,2.97407],[0.1302,2.98197],[0.10436,2.98845],[0.07839,2.9935],[0.05231,2.99711],[0.02617,2.99928],[0.0,3.0],[-0.02617,2.99928],[-0.05231,2.99711],[-0.07839,2.9935],[-0.10436,2.98845],[-0.1302,2.98197],[-0.15586,2.97407],[-0.18133,2.96476],[-0.20657,2.95405],[-0.23154,2.94196],[-0.25621,2.92851],[-0.28056,2.91371],[-0.30455,2.89758],[-0.32815,2.88016],[-0.35134,2.86146],[-0.37409,2.84151],[-0.39637,2.82033],[-0.41816,2.79796],[-0.43943,2.77443],[-0.46015,2.74977],[-0.48032,2.72402],[-0.4999,2.69721],[-0.51887,2.66938],[-0.53723,2.64056],[-0.55494,2.6108],[-0.572,2.58014],[-0.5884,2.54862],[-0.60411,2.51628],[-0.61912,2.48317],[-0.63344,2.44934],[-0.64705,2.41481],[-0.65994,2.37966],[-0.67211,2.34391],[-0.68355,2.30763],[-0.69427,2.27085],[-0.70426,2.23362],[-0.71353,2.19601],[-0.72207,2.15804],[-0.7299,2.11978],[-0.73702,2.08127],[-0.74343,2.04256],[-0.74915,2.0037],[-0.7542,1.96475],[-0.75857,1.92574],[-0.76229,1.88673],[-0.76537,1.84776],[-0.76783,1.80888],[-0.76968,1.77015],[-0.77096,1.7316],[-0.77167,1.69328],[-0.77185,1.65524],[-0.77151,1.61751],[-0.77069,1.58015],[-0.76941,1.54319],[-0.76769,1.50668],[-0.76557,1.47065],[-0.76308,1.43514],[-0.76024,1.40019],[-0.75709,1.36583],[-0.75367,1.3321],[-0.75,1.29904],[-0.74612,1.26666],[-0.74207,1.23501],[-0.73788,1.20411],[-0.73359,1.17399],[-0.72923,1.14466],[-0.72484,1.11616],[-0.72047,1.08851],[-0.71614,1.06172],[-0.71189,1.03581],[-0.70777,1.0108],[-0.70381,0.9867],[-0.70004,0.96353],[-0.69652,0.94129],[-0.69326,0.91999],[-0.69032,0.89964],[-0.68773,0.88025],[-0.68552,0.86181],[-0.68373,0.84433],[-0.68239,0.82781],[-0.68155,0.81224],[-0.68123,0.79762],[-0.68147,0.78395],[-0.6823,0.7712],[-0.68375,0.75938],[-0.68585,0.74848],[-0.68864,0.73847],[-0.69213,0.72935],[-0.69635,0.72109],[-0.70134,0.71368],[-0.70711,0.70711],[-0.71368,0.70134],[-0.72109,0.69635],[-0.72935,0.69213],[-0.73847,0.68864],[-0.74848,0.68585],[-0.75938,0.68375],[-0.7712,0.6823],[-0.78395,0.68147],[-0.79762,0.68123],[-0.81224,0.68155],[-0.82781,0.68239],[-0.84433,0.68373],[-0.86181,0.68552],[-0.88025,0.68773],[-0.89964,0.69032],[-0.91999,0.69326],[-0.94129,0.69652],[-0.96353,0.70004],[-0.9867,0.70381],[-1.0108,0.70777],[-1.03581,0.71189],[-1.06172,0.71614],[-1.08851,0.72047],[-1.11616,0.72484],[-1.14466,0.72923],[-1.17399,0.73359],[-1.20411,0.73788],[-1.23501,0.74207],[-1.26666,0.74612],[-1.29904,0.75],[-1.3321,0.75367],[-1.36583,0.75709],[-1.40019,0.76024],[-1.43514,0.76308],[-1.47065,0.76557],[-1.50668,0.76769],[-1.54319,0.76941],[-1.58015,0.77069],[-1.61751,0.77151],[-1.65524,0.77185],[-1.69328,0.77167],[-1.7316,0.77096],[-1.77015,0.76968],[-1.80888,0.76783],[-1.84776,0.76537],[-1.88673,0.76229],[-1.92574,0.75857],[-1.96475,0.7542],[-2.0037,0.74915],[-2.04256,0.74343],[-2.08127,0.73702],[-2.11978,0.7299],[-2.15804,0.72207],[-2.19601,0.71353],[-2.23362,0.70426],[-2.27085,0.69427],[-2.30763,0.68355],[-2.34391,0.67211],[-2.37966,0.65994],[-2.41481,0.64705],[-2.44934,0.63344],[-2.48317,0.61912],[-2.51628,0.60411],[-2.54862,0.5884],[-2.58014,0.572],[-2.6108,0.55494],[-2.64056,0.53723],[-2.66938,0.51887],[-2.69721,0.4999],[-2.72402,0.48032],[-2.74977,0.46015],[-2.77443,0.43943],[-2.79796,0.41816],[-2.82033,0.39637],[-2.84151,0.37409],[-2.86146,0.35134],[-2.88016,0.32815],[-2.89758,0.30455],[-2.91371,0.28056],[-2.92851,0.25621],[-2.94196,0.23154],[-2.95405,0.20657],[-2.96476,0.18133],[-2.97407,0.15586],[-2.98197,0.1302],[-2.98845,0.10436],[-2.9935,0.07839],[-2.99711,0.05231],[-2.99928,0.02617],[-3.0,0.0],[-2.99928,-0.02617],[-2.99711,-0.05231],[-2.9935,-0.07839],[-2.98845,-0.10436],[-2.98197,-0.1302],[-2.97407,-0.15586],[-2.96476,-0.18133],[-2.95405,-0.20657],[-2.94196,-0.23154],[-2.92851,-0.25621],[-2.91371,-0.28056],[-2.89758,-0.30455],[-2.88016,-0.32815],[-2.86146,-0.35134],[-2.84151,-0.37409],[-2.82033,-0.39637],[-2.79796,-0.41816],[-2.77443,-0.43943],[-2.74977,-0.46015],[-2.72402,-0.48032],[-2.69721,-0.4999],[-2.66938,-0.51887],[-2.64056,-0.53723],[-2.6108,-0.55494],[-2.58014,-0.572],[-2.54862,-0.5884],[-2.51628,-0.60411],[-2.48317,-0.61912],[-2.44934,-0.63344],[-2.41481,-0.64705],[-2.37966,-0.65994],[-2.34391,-0.67211],[-2.30763,-0.68355],[-2.27085,-0.69427],[-2.23362,-0.70426],[-2.19601,-0.71353],[-2.15804,-0.72207],[-2.11978,-0.7299],[-2.08127,-0.73702],[-2.04256,-0.74343],[-2.0037,-0.74915],[-1.96475,-0.7542],[-1.92574,-0.75857],[-1.88673,-0.76229],[-1.84776,-0.76537],[-1.80888,-0.76783],[-1.77015,-0.76968],[-1.7316,-0.77096],[-1.69328,-0.77167],[-1.65524,-0.77185],[-1.61751,-0.77151],[-1.58015,-0.77069],[-1.54319,-0.76941],[-1.50668,-0.76769],[-1.47065,-0.76557],[-1.43514,-0.76308],[-1.40019,-0.76024],[-1.36583,-0.75709],[-1.3321,-0.75367],[-1.29904,-0.75],[-1.26666,-0.74612],[-1.23501,-0.74207],[-1.20411,-0.73788],[-1.17399,-0.73359],[-1.14466,-0.72923],[-1.11616,-0.72484],[-1.08851,-0.72047],[-1.06172,-0.71614],[-1.03581,-0.71189],[-1.0108,-0.70777],[-0.9867,-0.70381],[-0.96353,-0.70004],[-0.94129,-0.69652],[-0.91999,-0.69326],[-0.89964,-0.69032],[-0.88025,-0.68773],[-0.86181,-0.68552],[-0.84433,-0.68373],[-0.82781,-0.68239],[-0.81224,-0.68155],[-0.79762,-0.68123],[-0.78395,-0.68147],[-0.7712,-0.6823],[-0.75938,-0.68375],[-0.74848,-0.68585],[-0.73847,-0.68864],[-0.72935,-0.69213],[-0.72109,-0.69635],[-0.71368,-0.70134],[-0.70711,-0.70711],[-0.70134,-0.71368],[-0.69635,-0.72109],[-0.69213,-0.72935],[-0.68864,-0.73847],[-0.68585,-0.74848],[-0.68375,-0.75938],[-0.6823,-0.7712],[-0.68147,-0.78395],[-0.68123,-0.79762],[-0.68155,-0.81224],[-0.68239,-0.82781],[-0.68373,-0.84433],[-0.68552,-0.86181],[-0.68773,-0.88025],[-0.69032,-0.89964],[-0.69326,-0.91999],[-0.69652,-0.94129],[-0.70004,-0.96353],[-0.70381,-0.9867],[-0.70777,-1.0108],[-0.71189,-1.03581],[-0.71614,-1.06172],[-0.72047,-1.08851],[-0.72484,-1.11616],[-0.72923,-1.14466],[-0.73359,-1.17399],[-0.73788,-1.20411],[-0.74207,-1.23501],[-0.74612,-1.26666],[-0.75,-1.29904],[-0.75367,-1.3321],[-0.75709,-1.36583],[-0.76024,-1.40019],[-0.76308,-1.43514],[-0.76557,-1.47065],[-0.76769,-1.50668],[-0.76941,-1.54319],[-0.77069,-1.58015],[-0.77151,-1.61751],[-0.77185,-1.65524],[-0.77167,-1.69328],[-0.77096,-1.7316],[-0.76968,-1.77015],[-0.76783,-1.80888],[-0.76537,-1.84776],[-0.76229,-1.88673],[-0.75857,-1.92574],[-0.7542,-1.96475],[-0.74915,-2.0037],[-0.74343,-2.04256],[-0.73702,-2.08127],[-0.7299,-2.11978],[-0.72207,-2.15804],[-0.71353,-2.19601],[-0.70426,-2.23362],[-0.69427,-2.27085],[-0.68355,-2.30763],[-0.67211,-2.34391],[-0.65994,-2.37966],[-0.64705,-2.41481],[-0.63344,-2.44934],[-0.61912,-2.48317],[-0.60411,-2.51628],[-0.5884,-2.54862],[-0.572,-2.58014],[-0.55494,-2.6108],[-0.53723,-2.64056],[-0.51887,-2.66938],[-0.4999,-2.69721],[-0.48032,-2.72402],[-0.46015,-2.74977],[-0.43943,-2.77443],[-0.41816,-2.79796],[-0.39637,-2.82033],[-0.37409,-2.84151],[-0.35134,-2.86146],[-0.32815,-2.88016],[-0.30455,-2.89758],[-0.28056,-2.91371],[-0.25621,-2.92851],[-0.23154,-2.94196],[-0.20657,-2.95405],[-0.18133,-2.96476],[-0.15586,-2.97407],[-0.1302,-2.98197],[-0.10436,-2.98845],[-0.07839,-2.9935],[-0.05231,-2.99711],[-0.02617,-2.99928],[-0.0,-3.0],[0.02617,-2.99928],[0.05231,-2.99711],[0.07839,-2.9935],[0.10436,-2.98845],[0.1302,-2.98197],[0.15586,-2.97407],[0.18133,-2.96476],[0.20657,-2.95405],[0.23154,-2.94196],[0.25621,-2.92851],[0.28056,-2.91371],[0.30455,-2.89758],[0.32815,-2.88016],[0.35134,-2.86146],[0.37409,-2.84151],[0.39637,-2.82033],[0.41816,-2.79796],[0.43943,-2.77443],[0.46015,-2.74977],[0.48032,-2.72402],[0.4999,-2.69721],[0.51887,-2.66938],[0.53723,-2.64056],[0.55494,-2.6108],[0.572,-2.58014],[0.5884,-2.54862],[0.60411,-2.51628],[0.61912,-2.48317],[0.63344,-2.44934],[0.64705,-2.41481],[0.65994,-2.37966],[0.67211,-2.34391],[0.68355,-2.30763],[0.69427,-2.27085],[0.70426,-2.23362],[0.71353,-2.19601],[0.72207,-2.15804],[0.7299,-2.11978],[0.73702,-2.08127],[0.74343,-2.04256],[0.74915,-2.0037],[0.7542,-1.96475],[0.75857,-1.92574],[0.76229,-1.88673],[0.76537,-1.84776],[0.76783,-1.80888],[0.76968,-1.77015],[0.77096,-1.7316],[0.77167,-1.69328],[0.77185,-1.65524],[0.77151,-1.61751],[0.77069,-1.58015],[0.76941,-1.54319],[0.76769,-1.50668],[0.76557,-1.47065],[0.76308,-1.43514],[0.76024,-1.40019],[0.75709,-1.36583],[0.75367,-1.3321],[0.75,-1.29904],[0.74612,-1.26666],[0.74207,-1.23501],[0.73788,-1.20411],[0.73359,-1.17399],[0.72923,-1.14466],[0.72484,-1.11616],[0.72047,-1.08851],[0.71614,-1.06172],[0.71189,-1.03581],[0.70777,-1.0108],[0.70381,-0.9867],[0.70004,-0.96353],[0.69652,-0.94129],[0.69326,-0.91999],[0.69032,-0.89964],[0.68773,-0.88025],[0.68552,-0.86181],[0.68373,-0.84433],[0.68239,-0.82781],[0.68155,-0.81224],[0.68123,-0.79762],[0.68147,-0.78395],[0.6823,-0.7712],[0.68375,-0.75938],[0.68585,-0.74848],[0.68864,-0.73847],[0.69213,-0.72935],[0.69635,-0.72109],[0.70134,-0.71368],[0.70711,-0.70711],[0.71368,-0.70134],[0.72109,-0.69635],[0.72935,-0.69213],[0.73847,-0.68864],[0.74848,-0.68585],[0.75938,-0.68375],[0.7712,-0.6823],[0.78395,-0.68147],[0.79762,-0.68123],[0.81224,-0.68155],[0.82781,-0.68239],[0.84433,-0.68373],[0.86181,-0.68552],[0.88025,-0.68773],[0.89964,-0.69032],[0.91999,-0.69326],[0.94129,-0.69652],[0.96353,-0.70004],[0.9867,-0.70381],[1.0108,-0.70777],[1.03581,-0.71189],[1.06172,-0.71614],[1.08851,-0.72047],[1.11616,-0.72484],[1.14466,-0.72923],[1.17399,-0.73359],[1.20411,-0.73788],[1.23501,-0.74207],[1.26666,-0.74612],[1.29904,-0.75],[1.3321,-0.75367],[1.36583,-0.75709],[1.40019,-0.76024],[1.43514,-0.76308],[1.47065,-0.76557],[1.50668,-0.76769],[1.54319,-0.76941],[1.58015,-0.77069],[1.61751,-0.77151],[1.65524,-0.77185],[1.69328,-0.77167],[1.7316,-0.77096],[1.77015,-0.76968],[1.80888,-0.76783],[1.84776,-0.76537],[1.88673,-0.76229],[1.92574,-0.75857],[1.96475,-0.7542],[2.0037,-0.74915],[2.04256,-0.74343],[2.08127,-0.73702],[2.11978,-0.7299],[2.15804,-0.72207],[2.19601,-0.71353],[2.23362,-0.70426],[2.27085,-0.69427],[2.30763,-0.68355],[2.34391,-0.67211],[2.37966,-0.65994],[2.41481,-0.64705],[2.44934,-0.63344],[2.48317,-0.61912],[2.51628,-0.60411],[2.54862,-0.5884],[2.58014,-0.572],[2.6108,-0.55494],[2.64056,-0.53723],[2.66938,-0.51887],[2.69721,-0.4999],[2.72402,-0.48032],[2.74977,-0.46015],[2.77443,-0.43943],[2.79796,-0.41816],[2.82033,-0.39637],[2.84151,-0.37409],[2.86146,-0.35134],[2.88016,-0.32815],[2.89758,-0.30455],[2.91371,-0.28056],[2.92851,-0.25621],[2.94196,-0.23154],[2.95405,-0.20657],[2.96476,-0.18133],[2.97407,-0.15586],[2.98197,-0.1302],[2.98845,-0.10436],[2.9935,-0.07839],[2.99711,-0.05231],[2.99928,-0.02617],[3.0,-0.0]]}]}
{{< /apfigure >}}

{{< fillin
  question="Graph 2: obtain a lower bound $L(A)$ for the area enclosed by the curve by adding the areas of the squares enclosed completely by the curve. Enter $L(A).$"
  answer="9"
  answerForm="decimal"
  hint="Count the grid squares that lie wholly inside the curve, and multiply the count by the area of one square, half a unit on a side, which is $\tfrac14.$"
>}}

{{< fillin
  question="Graph 2: obtain the areas $B(A)$ of the squares enclosed partially by the curve. Enter $B(A).$"
  answer="11"
  answerForm="decimal"
  hint="Count the grid squares the curve passes through, so that part of each lies inside it and part outside, and multiply the count by the area of one square, half a unit on a side, which is $\tfrac14.$"
>}}

{{< fillin
  question="Graph 2: obtain an upper bound $U(A)$ for the area by adding to $L(A)$ the areas $B(A)$ of the squares enclosed partially by the curve. Enter $U(A).$"
  answer="20"
  answerForm="decimal"
  hint="Add the lower bound and the areas of the partially enclosed squares."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 1.1: Approximating Areas](https://openstax.org/books/calculus-volume-2/pages/1-1-approximating-areas) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source figure is recreated as an apfigure spec. The generic curve of the opening area figure is fitted to a quintic read off the source art; the parabola of the two endpoint-rule figures is drawn as $y=3+0.1x^2$ read off the art; the graphs of $f(x)=x^2/2,$ $x^2,$ $10-x^2,$ and $\sin x$ are drawn from their formulas; and the six figures of $f(x)=(x-1)^3+4$ are drawn from that formula at true scale, where the source art draws the curve lower than the formula places it and marks its $y$-axis with unnumbered ticks, which are omitted. The braces that mark $\Delta x$ are drawn as double-headed arrows, the side-by-side graphs (a) and (b) as two figures, and the two graphs of the left-$L_8$ exercises are fitted to piecewise cubics through the integer points the source art passes through. Cross-references to numbered figures, tables, examples, and equations are reworded to point to them in place, and the equation numbers are dropped. Each checkpoint is an interactive component: the first is asked as two fill-ins (the sum in sigma notation, then its value); a "Sketch" request is not asked; the two approximations of the fourth checkpoint are two fill-ins with a rounding instruction added; the upper sum of the fifth checkpoint is keyed at its exact value, which the source prints rounded to four decimal places; and the last carries a rounding instruction. In the key terms, "riemann sum" is capitalized. Selected end-of-section exercises with printed answers are adapted into interactive practice: the [T] technology markers are dropped; the explanations exercise 1’s answers give, the averages and comparisons exercises 21 and 23 ask for, the graphs, the comparison with the exact answers, $L_{100}$ and $R_{100}$ of exercises 31 and 33 (asked only as overestimate, underestimate, or neither), $L_{50}$ of exercise 47, and $R_1,$ $L_1,$ $R_{100},$ and $L_{100}$ of exercise 49 are not asked; exercise 57 is asked for its first two graphs, each drawn from the source art’s curve, the four-leaved $r=2+\cos 4\theta,$ on its own grid, and its third graph, on the quarter-unit grid, is not asked, so its instruction reads “For each of the graphs below” for the source’s “For each of the three graphs”; one author item is added to exercise 1's equal-or-unequal set so that the set does not key one verdict throughout; exercise 27's sigma-notation sum is asked as one multiple choice among complete sums; the overestimate-or-underestimate question of exercises 29, 31, and 33 is asked as one multiple choice each; and rounding instructions are added where the source rounds a computed value without saying so. A few slips are corrected: the example on evaluation with sigma notation names property 4, the number the rule gives it, where the source writes “iv.”; “as $n$ get larger” reads “as $n$ gets larger”; and the sum of cubes in the Key equations table and the key term for right-endpoint approximation are corrected, each with a source note at its place.</small>
