---
title: The Definite Integral
description: >-
  The definite integral as a limit of Riemann sums, its notation and when a
  function is integrable, net signed area and total area, the properties and
  comparison properties of definite integrals, and the average value of a
  function — adapted from OpenStax Calculus Volume 2, Section 1.2.
source_section: "1.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State the definition of the definite integral.
- Explain the terms integrand, limits of integration, and variable of integration.
- Explain when a function is integrable.
- Describe the relationship between the definite integral and net area.
- Use geometry and the properties of definite integrals to evaluate them.
- Calculate the average value of a function.
{{< /callout >}}

In the preceding section we defined the area under a curve in terms of Riemann sums:

$$A=\lim\limits_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x.$$

However, this definition came with restrictions. We required $f(x)$ to be continuous and nonnegative. Unfortunately, real-world problems don’t always meet these restrictions. In this section, we look at how to apply the concept of the area under the curve to a broader set of functions through the use of the definite integral.

## Definition and Notation

The definite integral generalizes the concept of the area under a curve. We lift the requirements that $f(x)$ be continuous and nonnegative, and define the definite integral as follows.

{{< callout type="info" >}}
**Definition.** If $f(x)$ is a function defined on an interval $[a,b],$ the **definite integral** of $f$ from $a$ to $b$ is given by

$$\int_{a}^{b}f(x)\,dx=\lim\limits_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x,$$

provided the limit exists. If this limit exists, the function $f(x)$ is said to be integrable on $[a,b],$ or is an **integrable function**.
{{< /callout >}}

The integral symbol in the previous definition should look familiar. We have seen similar notation in the chapter on [Applications of Derivatives](/math/calculus-volume-1/04-applications-of-derivatives/), where we used the indefinite integral symbol (without the $a$ and $b$ above and below) to represent an antiderivative. Although the notation for indefinite integrals may look similar to the notation for a definite integral, they are not the same. A definite integral is a number. An indefinite integral is a family of functions. Later in this chapter we examine how these concepts are related. However, close attention should always be paid to notation so we know whether we’re working with a definite integral or an indefinite integral.

Integral notation goes back to the late seventeenth century and is one of the contributions of Gottfried Wilhelm Leibniz, who is often considered to be the codiscoverer of calculus, along with Isaac Newton. The integration symbol $\int$ is an elongated S, suggesting sigma or summation. On a definite integral, above and below the integral symbol are the boundaries of the interval, $[a,b].$ The numbers $a$ and $b$ are $x$-values and are called the **limits of integration**; specifically, $a$ is the lower limit and $b$ is the upper limit. To clarify, we are using the word *limit* in two different ways in the context of the definite integral. First, we talk about the limit of a sum as $n\to\infty.$ Second, the boundaries of the region are called the *limits of integration*.

We call the function $f(x)$ the **integrand**, and the $dx$ indicates that $f(x)$ is a function with respect to $x,$ called the **variable of integration**. Note that, like the index in a sum, the variable of integration is a dummy variable, and has no impact on the computation of the integral. We could use any variable we like as the variable of integration:

$$\int_{a}^{b}f(x)\,dx=\int_{a}^{b}f(t)\,dt=\int_{a}^{b}f(u)\,du$$

Previously, we discussed the fact that if $f(x)$ is continuous on $[a,b],$ then the limit $\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x$ exists and is unique. This leads to the following theorem, which we state without proof.

{{< callout type="info" >}}
**Continuous Functions Are Integrable.** If $f(x)$ is continuous on $[a,b],$ then $f$ is integrable on $[a,b].$
{{< /callout >}}

Functions that are not continuous on $[a,b]$ may still be integrable, depending on the nature of the discontinuities. For example, functions continuous on a closed interval, apart from a finite number of jump discontinuities, are integrable.

It is also worth noting here that we have retained the use of a regular partition in the Riemann sums. This restriction is not strictly necessary. Any partition can be used to form a Riemann sum. However, if a nonregular partition is used to define the definite integral, it is not sufficient to take the limit as the number of subintervals goes to infinity. Instead, we must take the limit as the width of the largest subinterval goes to zero. This introduces a little more complex notation in our limits and makes the calculations more difficult without really gaining much additional insight, so we stick with regular partitions for the Riemann sums.

### Example: Evaluating an Integral Using the Definition

Use the definition of the definite integral to evaluate $\int_{0}^{2}x^2\,dx.$ Use a right-endpoint approximation to generate the Riemann sum.

**Solution**

We first want to set up a Riemann sum. Based on the limits of integration, we have $a=0$ and $b=2.$ For $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of $[0,2].$ Then

$$\Delta x=\tfrac{b-a}{n}=\tfrac{2}{n}.$$

Since we are using a right-endpoint approximation to generate Riemann sums, for each $i,$ we need to calculate the function value at the right endpoint of the interval $[x_{i-1},x_i].$ The right endpoint of the interval is $x_i,$ and since $P$ is a regular partition,

$$x_i=x_0+i\Delta x=0+i\left[\tfrac{2}{n}\right]=\tfrac{2i}{n}.$$

Thus, the function value at the right endpoint of the interval is

$$f(x_i)=x_i^2=\left(\tfrac{2i}{n}\right)^2=\tfrac{4i^2}{n^2}.$$

Then the Riemann sum takes the form

$$\sum_{i=1}^{n}f(x_i)\Delta x=\sum_{i=1}^{n}\left(\tfrac{4i^2}{n^2}\right)\tfrac{2}{n}=\sum_{i=1}^{n}\tfrac{8i^2}{n^3}=\tfrac{8}{n^3}\sum_{i=1}^{n}i^2.$$

Using the summation formula for $\sum_{i=1}^{n}i^2,$ we have

$$\begin{aligned}\sum_{i=1}^{n}f(x_i)\Delta x&=\tfrac{8}{n^3}\sum_{i=1}^{n}i^2\\[4pt]&=\tfrac{8}{n^3}\left[\tfrac{n(n+1)(2n+1)}{6}\right]\\[4pt]&=\tfrac{8}{n^3}\left[\tfrac{2n^3+3n^2+n}{6}\right]\\[4pt]&=\tfrac{16n^3+24n^2+8n}{6n^3}\\[4pt]&=\tfrac{8}{3}+\tfrac{4}{n}+\tfrac{8}{6n^2}.\end{aligned}$$

Now, to calculate the definite integral, we need to take the limit as $n\to\infty.$ We get

$$\begin{aligned}\int_{0}^{2}x^2\,dx&=\lim\limits_{n\to\infty}\sum_{i=1}^{n}f(x_i)\Delta x\\[10pt]&=\lim\limits_{n\to\infty}\left(\tfrac{8}{3}+\tfrac{4}{n}+\tfrac{8}{6n^2}\right)\\[10pt]&=\lim\limits_{n\to\infty}\left(\tfrac{8}{3}\right)+\lim\limits_{n\to\infty}\left(\tfrac{4}{n}\right)+\lim\limits_{n\to\infty}\left(\tfrac{8}{6n^2}\right)\\[10pt]&=\tfrac{8}{3}+0+0=\tfrac{8}{3}.\end{aligned}$$

{{< fillin
  question="Use the definition of the definite integral to evaluate $\int_{0}^{3}(2x-1)\,dx.$ Use a right-endpoint approximation to generate the Riemann sum."
  answer="6"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{0}^{3}(2x-1)\,dx=6$"
  hint="Use the solving strategy from the example Evaluating an Integral Using the Definition."
>}}

## Evaluating Definite Integrals

Evaluating definite integrals this way can be quite tedious because of the complexity of the calculations. Later in this chapter we develop techniques for evaluating definite integrals *without* taking limits of Riemann sums. However, for now, we can rely on the fact that definite integrals represent the area under the curve, and we can evaluate definite integrals by using geometric formulas to calculate that area. We do this to confirm that definite integrals do, indeed, represent areas, so we can then discuss what to do in the case of a curve of a function dropping below the $x$-axis.

### Example: Using Geometric Formulas to Calculate Definite Integrals

Use the formula for the area of a circle to evaluate $\int_{3}^{6}\sqrt{9-(x-3)^2}\,dx.$

**Solution**

The function describes a semicircle with radius 3. To find

$$\int_{3}^{6}\sqrt{9-(x-3)^2}\,dx,$$

we want to find the area under the curve over the interval $[3,6].$ The formula for the area of a circle is $A=\pi r^2.$ The area of a semicircle is just one-half the area of a circle, or $A=\left(\tfrac{1}{2}\right)\pi r^2.$ The shaded area in the graph below covers one-half of the semicircle, or $A=\left(\tfrac{1}{4}\right)\pi r^2.$ Thus,

$$\begin{aligned}\int_{3}^{6}\sqrt{9-(x-3)^2}\,dx&=\tfrac{1}{4}\pi(3)^2\\[4pt]&=\tfrac{9}{4}\pi\\[4pt]&\approx7.069.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(9 − (x − 3)²): the upper half of the circle of radius 3 centered at (3, 0), rising from (0, 0) to its top at (3, 3) and falling to (6, 0). The region under the curve and above the x-axis from x = 3 to x = 6, a quarter of the circle, is shaded.","xMin":-0.6,"xMax":6.9,"yMin":-0.6,"yMax":3.9,"unit":40,"grid":false,"tickLabels":true,"xTickStep":3,"yTickStep":3,"circles":[{"at":[3,0],"r":3,"from":0,"to":180}],"areas":[{"top":{"circle":{"at":[3,0],"r":3,"arc":"upper"}},"from":3,"to":6}],"texts":[{"at":[1.9,3.5],"text":"f(x) = √(9 − (x − 3)²)","italic":true}]}
{{< /apfigure >}}

*The value of the integral of the function $f(x)$ over the interval $[3,6]$ is the area of the shaded region.*

{{< fillin
  question="Use the formula for the area of a trapezoid to evaluate $\int_{2}^{4}(2x+3)\,dx.$"
  answer="18"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{2}^{4}(2x+3)\,dx=18$ square units"
  hint="Graph the function $f(x)$ and calculate the area under the function on the interval $[2,4].$"
>}}

## Area and the Definite Integral

When we defined the definite integral, we lifted the requirement that $f(x)$ be nonnegative. But how do we interpret “the area under the curve” when $f(x)$ is negative?

## Net Signed Area

Let us return to the Riemann sum. Consider, for example, the function $f(x)=2-2x^2$ (shown in the graph below) on the interval $[0,2].$ Use $n=8$ and choose $\{x_i^*\}$ as the left endpoint of each interval. Construct a rectangle on each subinterval of height $f(x_i^*)$ and width $\Delta x.$ When $f(x_i^*)$ is positive, the product $f(x_i^*)\Delta x$ represents the area of the rectangle, as before. When $f(x_i^*)$ is negative, however, the product $f(x_i^*)\Delta x$ represents the *negative* of the area of the rectangle. The Riemann sum then becomes

$$\begin{aligned}\sum_{i=1}^{8}f(x_i^*)\Delta x={}&(\text{Area of rectangles above the }x\text{-axis})\\&-(\text{Area of rectangles below the }x\text{-axis})\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 2 − 2x², a downward-opening parabola with vertex (0, 2), from (−1, 0) through (1, 0) down to (2, −6). Eight rectangles of width 0.25 stand on [0, 2], each as tall as the curve at its left endpoint: heights 2, 1.875, 1.5 and 0.875 above the x-axis on [0, 1], a rectangle of height 0 at x = 1, and depths 1.125, 2.5 and 4.125 below the x-axis on [1.25, 2].","xMin":-1.5,"xMax":2.5,"yMin":-6.6,"yMax":2.7,"xUnit":70,"yUnit":28,"grid":false,"tickLabels":true,"xTickStep":1,"xTickSides":[{"at":1,"side":"sw"}],"yTickStep":2,"yTickSides":[{"at":2,"side":"nw"}],"quadratics":[{"a":-2,"b":0,"c":2,"from":-1,"to":2,"arrows":false}],"areas":[{"top":2,"from":0,"to":0.25},{"top":1.875,"from":0.25,"to":0.5},{"top":1.5,"from":0.5,"to":0.75},{"top":0.875,"from":0.75,"to":1},{"top":-1.125,"from":1.25,"to":1.5},{"top":-2.5,"from":1.5,"to":1.75},{"top":-4.125,"from":1.75,"to":2}],"polylines":[{"through":[[0,0],[0,2],[0.25,2],[0.25,0]]},{"through":[[0.25,1.875],[0.5,1.875],[0.5,0]]},{"through":[[0.5,1.5],[0.75,1.5],[0.75,0]]},{"through":[[0.75,0.875],[1,0.875],[1,0]]},{"through":[[1.25,0],[1.25,-1.125],[1.5,-1.125],[1.5,0]]},{"through":[[1.5,0],[1.5,-2.5],[1.75,-2.5],[1.75,0]]},{"through":[[1.75,0],[1.75,-4.125],[2,-4.125],[2,0]]}]}
{{< /apfigure >}}

*For a function that is partly negative, the Riemann sum is the area of the rectangles above the $x$-axis less the area of the rectangles below the $x$-axis.*

Taking the limit as $n\to\infty,$ the Riemann sum approaches the area between the curve above the $x$-axis and the $x$-axis, less the area between the curve below the $x$-axis and the $x$-axis, as shown in the graph below. Then,

$$\begin{aligned}\int_{0}^{2}f(x)\,dx&=\lim\limits_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x\\[4pt]&=A_1-A_2.\end{aligned}$$

The quantity $A_1-A_2$ is called the **net signed area**.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 2 − 2x², a downward-opening parabola with vertex (0, 2) and x-intercepts −1 and 1, drawn from (−2, −6) to (2, −6). The region under the curve and above the x-axis from x = 0 to x = 1 is shaded and labeled A₁; the region above the curve and below the x-axis from x = 1 to x = 2 is shaded and labeled A₂, bounded on the right by a vertical segment at x = 2.","xMin":-2.6,"xMax":2.6,"yMin":-6.6,"yMax":2.7,"xUnit":55,"yUnit":26,"grid":false,"tickLabels":true,"xTickStep":1,"xTickSides":[{"at":-1,"side":"nw"},{"at":1,"side":"sw"}],"yTickStep":1,"yTickSides":[{"at":2,"side":"nw"}],"quadratics":[{"a":-2,"b":0,"c":2,"from":-2,"to":2,"arrows":false}],"areas":[{"top":{"quadratic":{"a":-2,"b":0,"c":2}},"from":0,"to":1},{"top":{"quadratic":{"a":-2,"b":0,"c":2}},"from":1,"to":2}],"segments":[{"from":[2,-6],"to":[2,0]}],"texts":[{"at":[0.35,0.55],"text":"A₁","italic":true},{"at":[1.6,-1.1],"text":"A₂","italic":true}]}
{{< /apfigure >}}

*In the limit, the definite integral equals area $A_1$ less area $A_2,$ or the net signed area.*

Notice that net signed area can be positive, negative, or zero. If the area above the $x$-axis is larger, the net signed area is positive. If the area below the $x$-axis is larger, the net signed area is negative. If the areas above and below the $x$-axis are equal, the net signed area is zero.

### Example: Finding the Net Signed Area

Find the net signed area between the curve of the function $f(x)=2x$ and the $x$-axis over the interval $[-3,3].$

**Solution**

The function produces a straight line that forms two triangles: one from $x=-3$ to $x=0$ and the other from $x=0$ to $x=3$ (see the graph below). Using the geometric formula for the area of a triangle, $A=\tfrac{1}{2}bh,$ the area of triangle $A_1,$ above the axis, is

$$A_1=\tfrac{1}{2}3(6)=9,$$

where 3 is the base and $2(3)=6$ is the height. The area of triangle $A_2,$ below the axis, is

$$A_2=\tfrac{1}{2}(3)(6)=9,$$

where 3 is the base and 6 is the height. Thus, the net area is

$$\int_{-3}^{3}2x\,dx=A_1-A_2=9-9=0.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line y = 2x through the origin, drawn from (−4.4, −8.8) to (4.4, 8.8). The triangle between the line and the x-axis from x = 0 to x = 3, above the axis with its right side the vertical segment from (3, 0) to (3, 6), is shaded and labeled A₁; the triangle from x = −3 to x = 0, below the axis with its left side the vertical segment from (−3, −6) to (−3, 0), is shaded and labeled A₂ by a leader line.","xMin":-7,"xMax":7,"yMin":-9.5,"yMax":9.5,"unit":14,"grid":false,"tickLabels":true,"xTickStep":3,"yTickStep":3,"yBareTicks":[-9,9],"segments":[{"from":[-4.4,-8.8],"to":[4.4,8.8]},{"from":[3,0],"to":[3,6]},{"from":[-3,-6],"to":[-3,0]},{"from":[-3.9,-3.4],"to":[-1.9,-1.9]}],"areas":[{"top":{"line":{"slope":2,"intercept":0}},"from":-3,"to":0},{"top":{"line":{"slope":2,"intercept":0}},"from":0,"to":3}],"texts":[{"at":[1.61,1.4],"text":"A₁","italic":true},{"at":[-4.7,-3.9],"text":"A₂","italic":true}]}
{{< /apfigure >}}

*The area above the curve and below the $x$-axis equals the area below the curve and above the $x$-axis.*

**Analysis**

If $A_1$ is the area above the $x$-axis and $A_2$ is the area below the $x$-axis, then the net area is $A_1-A_2.$ Since the areas of the two triangles are equal, the net area is zero.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line f(x) = x − 2, drawn from (−2, −4) to (8, 6), crossing the y-axis at −2 and the x-axis at 2. The triangle between the line and the x-axis from x = 0 to x = 2, below the axis, is shaded and labeled A₂ by a leader line; the triangle from x = 2 to x = 6, above the axis with its right side the vertical segment from (6, 0) to (6, 4), is shaded and labeled A₁.","xMin":-2.7,"xMax":8.7,"yMin":-4.7,"yMax":6.7,"unit":20,"grid":false,"tickLabels":true,"xTickStep":2,"xBareTicks":[8],"yTickStep":4,"segments":[{"from":[-2,-4],"to":[8,6]},{"from":[6,0],"to":[6,4]},{"from":[1.6,-2.1],"to":[0.8,-0.75]}],"areas":[{"top":{"line":{"slope":1,"intercept":-2}},"from":0,"to":2},{"top":{"line":{"slope":1,"intercept":-2}},"from":2,"to":6}],"texts":[{"at":[2.4,5.6],"text":"f(x) = x − 2","italic":true},{"at":[4.9,1.2],"text":"A₁","italic":true},{"at":[2.1,-2.6],"text":"A₂","italic":true}]}
{{< /apfigure >}}

{{< fillin
  question="Find the net signed area of $f(x)=x-2$ over the interval $[0,6],$ illustrated in the graph above."
  answer="6"
  answerForm="decimal-or-fraction"
  answerDisplay="$6$"
  hint="Use the solving method described in the example Finding the Net Signed Area."
>}}

## Total Area

One application of the definite integral is finding displacement when given a velocity function. If $v(t)$ represents the velocity of an object as a function of time, then the area under the curve tells us how far the object is from its original position. This is a very important application of the definite integral, and we examine it in more detail later in the chapter. For now, we’re just going to look at some basics to get a feel for how this works by studying constant velocities.

When velocity is a constant, the area under the curve is just velocity times time. This idea is already very familiar. If a car travels away from its starting position in a straight line at a speed of 70 mph for 2 hours, then it is 140 mi away from its original position (see the graph below). Using integral notation, we have

$$\int_{0}^{2}70\,dt=140.$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled t (hours), numbered from 0.2 to 2.2, and the vertical axis labeled v (mi/hr), numbered from 10 to 80. The region under the horizontal line v(t) = 70 from t = 0 to t = 2 is a shaded rectangle with its right side at t = 2.","xMin":0,"xMax":2.35,"yMin":0,"yMax":86,"xUnit":130,"yUnit":2.6,"grid":false,"tickLabels":true,"xTickStep":0.2,"yTickStep":10,"xLabel":"t (hours)","yLabel":"v (mi/hr)","areas":[{"top":70,"from":0,"to":2}],"polylines":[{"through":[[0,70],[2,70],[2,0]]}]}
{{< /apfigure >}}

*The area under the curve $v(t)=70$ tells us how far the car is from its starting point at a given time.*

In the context of displacement, net signed area allows us to take direction into account. If a car travels straight north at a speed of 60 mph for 2 hours, it is 120 mi north of its starting position. If the car then turns around and travels south at a speed of 40 mph for 3 hours, it will be back at its starting position (see the graph below). Again, using integral notation, we have

$$\begin{aligned}\int_{0}^{2}60\,dt+\int_{2}^{5}-40\,dt&=120-120\\[4pt]&=0.\end{aligned}$$

In this case the displacement is zero.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph with the horizontal axis labeled t (hours), numbered from 1 to 5 with unnumbered ticks at the half hours, and the vertical axis labeled v (mi/hr), numbered from −50 to 70. The horizontal line v(t) = 60 runs from t = 0 to t = 2 with the rectangle under it shaded; a vertical segment at t = 2 drops from 60 to −40; the horizontal line v(t) = −40 runs from t = 2 to t = 5 with the rectangle between it and the axis shaded, closed on the right at t = 5.","xMin":0,"xMax":5.95,"yMin":-56,"yMax":76,"xUnit":75,"yUnit":2.4,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":10,"xMarks":[{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5},{"at":4.5}],"xLabel":"t (hours)","yLabel":"v (mi/hr)","areas":[{"top":60,"from":0,"to":2},{"top":-40,"from":2,"to":5}],"polylines":[{"through":[[0,60],[2,60],[2,-40],[5,-40],[5,0]]}]}
{{< /apfigure >}}

*The area above the axis and the area below the axis are equal, so the net signed area is zero.*

Suppose we want to know how far the car travels overall, regardless of direction. In this case, we want to know the area between the curve and the $x$-axis, regardless of whether that area is above or below the axis. This is called the **total area**.

Graphically, it is easiest to think of calculating total area by adding the areas above the axis and the areas below the axis (rather than subtracting the areas below the axis, as we did with net signed area). To accomplish this mathematically, we use the absolute value function. Thus, the total distance traveled by the car is

$$\begin{aligned}\int_{0}^{2}\lvert 60\rvert\,dt+\int_{2}^{5}\lvert -40\rvert\,dt&=\int_{0}^{2}60\,dt+\int_{2}^{5}40\,dt\\[4pt]&=120+120\\[4pt]&=240.\end{aligned}$$

Bringing these ideas together formally, we state the following definitions.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be an integrable function defined on an interval $[a,b].$ Let $A_1$ represent the area between $f(x)$ and the $x$-axis that lies *above* the axis and let $A_2$ represent the area between $f(x)$ and the $x$-axis that lies *below* the axis. Then, the **net signed area** between $f(x)$ and the $x$-axis is given by

$$\int_{a}^{b}f(x)\,dx=A_1-A_2.$$

The **total area** between $f(x)$ and the $x$-axis is given by

$$\int_{a}^{b}|f(x)|\,dx=A_1+A_2.$$
{{< /callout >}}

### Example: Finding the Total Area

Find the total area between $f(x)=x-2$ and the $x$-axis over the interval $[0,6].$

**Solution**

Calculate the $x$-intercept as $(2,0)$ (set $y=0,$ solve for $x$). To find the total area, take the area below the $x$-axis over the subinterval $[0,2]$ and add it to the area above the $x$-axis on the subinterval $[2,6]$ (see the graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line f(x) = x − 2, drawn from (−2, −4) to (8, 6), crossing the y-axis at −2 and the x-axis at 2. The triangle between the line and the x-axis from x = 0 to x = 2, below the axis, is shaded and labeled A₂ by a leader line; the triangle from x = 2 to x = 6, above the axis with its right side the vertical segment from (6, 0) to (6, 4), is shaded and labeled A₁.","xMin":-2.7,"xMax":8.7,"yMin":-4.7,"yMax":6.7,"unit":20,"grid":false,"tickLabels":true,"xTickStep":2,"xBareTicks":[8],"yTickStep":4,"segments":[{"from":[-2,-4],"to":[8,6]},{"from":[6,0],"to":[6,4]},{"from":[1.6,-2.1],"to":[0.8,-0.75]}],"areas":[{"top":{"line":{"slope":1,"intercept":-2}},"from":0,"to":2},{"top":{"line":{"slope":1,"intercept":-2}},"from":2,"to":6}],"texts":[{"at":[2.4,5.6],"text":"f(x) = x − 2","italic":true},{"at":[4.9,1.2],"text":"A₁","italic":true},{"at":[2.1,-2.6],"text":"A₂","italic":true}]}
{{< /apfigure >}}

*The total area between the line and the $x$-axis over $[0,6]$ is $A_2$ plus $A_1$.*

We have

$$\int_{0}^{6}|(x-2)|\,dx=A_2+A_1.$$

Then, using the formula for the area of a triangle, we obtain

$$A_2=\tfrac{1}{2}bh=\tfrac{1}{2}\cdot2\cdot2=2$$

$$A_1=\tfrac{1}{2}bh=\tfrac{1}{2}\cdot4\cdot4=8.$$

The total area, then, is

$$A_1+A_2=8+2=10.$$

{{< fillin
  question="Find the total area between the function $f(x)=2x$ and the $x$-axis over the interval $[-3,3].$"
  answer="18"
  answerForm="decimal-or-fraction"
  answerDisplay="$18$"
  hint="Review the solving strategy in the example Finding the Total Area."
>}}

## Properties of the Definite Integral

The properties of indefinite integrals apply to definite integrals as well. Definite integrals also have properties that relate to the limits of integration. These properties, along with the rules of integration that we examine later in this chapter, help us manipulate expressions to evaluate definite integrals.

{{< callout type="info" >}}
**Rule: Properties of the Definite Integral**

1. $\int_{a}^{a}f(x)\,dx=0.$ If the limits of integration are the same, the integral is just a line and contains no area.

2. $\int_{b}^{a}f(x)\,dx=-\int_{a}^{b}f(x)\,dx.$ If the limits are reversed, then place a negative sign in front of the integral.

3. $\int_{a}^{b}[f(x)+g(x)]\,dx=\int_{a}^{b}f(x)\,dx+\int_{a}^{b}g(x)\,dx.$ The integral of a sum is the sum of the integrals.

4. $\int_{a}^{b}[f(x)-g(x)]\,dx=\int_{a}^{b}f(x)\,dx-\int_{a}^{b}g(x)\,dx.$ The integral of a difference is the difference of the integrals.

5. $\int_{a}^{b}cf(x)\,dx=c\int_{a}^{b}f(x)\,dx$ for constant $c.$ The integral of the product of a constant and a function is equal to the constant multiplied by the integral of the function.

6. $\int_{a}^{b}f(x)\,dx=\int_{a}^{c}f(x)\,dx+\int_{c}^{b}f(x)\,dx.$ Although this formula normally applies when $c$ is between $a$ and $b,$ the formula holds for all values of $a,$ $b,$ and $c,$ provided $f(x)$ is integrable on the largest interval.
{{< /callout >}}

### Example: Using the Properties of the Definite Integral 1

Use the properties of the definite integral to express the definite integral of $f(x)=-3x^3+2x+2$ over the interval $[-2,1]$ as the sum of three definite integrals.

**Solution**

Using integral notation, we have $\int_{-2}^{1}(-3x^3+2x+2)\,dx.$ We apply properties 3. and 5. to get

$$\begin{aligned}\int_{-2}^{1}(-3x^3+2x+2)\,dx&=\int_{-2}^{1}-3x^3\,dx+\int_{-2}^{1}2x\,dx+\int_{-2}^{1}2\,dx\\[4pt]&=-3\int_{-2}^{1}x^3\,dx+2\int_{-2}^{1}x\,dx+\int_{-2}^{1}2\,dx.\end{aligned}$$

{{< multiplechoice
  question="Use the properties of the definite integral to express the definite integral of $f(x)=6x^3-4x^2+2x-3$ over the interval $[1,3]$ as the sum of four definite integrals."
  answer="$6\int_{1}^{3}x^3\,dx-4\int_{1}^{3}x^2\,dx+2\int_{1}^{3}x\,dx-\int_{1}^{3}3\,dx$"
  hint="Use the solving strategy from the example Using the Properties of the Definite Integral 1 and the properties of definite integrals."
>}}
$6\int_{1}^{3}x^3\,dx-4\int_{1}^{3}x^2\,dx+2\int_{1}^{3}x\,dx+\int_{1}^{3}3\,dx$
$6\int_{3}^{1}x^3\,dx-4\int_{3}^{1}x^2\,dx+2\int_{3}^{1}x\,dx-\int_{3}^{1}3\,dx$
$6\int_{1}^{3}x^3\,dx-4\int_{1}^{3}x^2\,dx+2\int_{1}^{3}x\,dx-\int_{1}^{3}3\,dx$
$6\int_{1}^{3}x^3\,dx-4\int_{1}^{3}x^2\,dx+2\int_{1}^{3}x\,dx-3\int_{1}^{3}3\,dx$
{{< /multiplechoice >}}

### Example: Using the Properties of the Definite Integral 2

If it is known that $\int_{0}^{8}f(x)\,dx=10$ and $\int_{0}^{5}f(x)\,dx=5,$ find the value of $\int_{5}^{8}f(x)\,dx.$

**Solution**

By property 6.,

$$\int_{a}^{b}f(x)\,dx=\int_{a}^{c}f(x)\,dx+\int_{c}^{b}f(x)\,dx.$$

Thus,

$$\begin{aligned}\int_{0}^{8}f(x)\,dx&=\int_{0}^{5}f(x)\,dx+\int_{5}^{8}f(x)\,dx\\[4pt]10&=5+\int_{5}^{8}f(x)\,dx\\[4pt]5&=\int_{5}^{8}f(x)\,dx.\end{aligned}$$

{{< fillin
  question="If it is known that $\int_{1}^{5}f(x)\,dx=-3$ and $\int_{2}^{5}f(x)\,dx=4,$ find the value of $\int_{1}^{2}f(x)\,dx.$"
  answer="-7"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{1}^{2}f(x)\,dx=-7$"
  hint="Use the solving strategy from the example Using the Properties of the Definite Integral 2 and the rule on properties of definite integrals."
>}}

## Comparison Properties of Integrals

A picture can sometimes tell us more about a function than the results of computations. Comparing functions by their graphs as well as by their algebraic expressions can often give new insight into the process of integration. Intuitively, we might say that if a function $f(x)$ is above another function $g(x),$ then the area between $f(x)$ and the $x$-axis is greater than the area between $g(x)$ and the $x$-axis. This is true depending on the interval over which the comparison is made. The properties of definite integrals are valid whether $a<b,$ $a=b,$ or $a>b.$ The following properties, however, concern only the case $a\le b,$ and are used when we want to compare the sizes of integrals.

{{< callout type="info" >}}
**Comparison Theorem**

i. If $f(x)\ge0$ for $a\le x\le b,$ then

$$\int_{a}^{b}f(x)\,dx\ge0.$$

ii. If $f(x)\ge g(x)$ for $a\le x\le b,$ then

$$\int_{a}^{b}f(x)\,dx\ge\int_{a}^{b}g(x)\,dx.$$

iii. If $m$ and $M$ are constants such that $m\le f(x)\le M$ for $a\le x\le b,$ then

$$\begin{aligned}m(b-a)&\le\int_{a}^{b}f(x)\,dx\\[4pt]&\le M(b-a).\end{aligned}$$
{{< /callout >}}

### Example: Comparing Two Functions over a Given Interval

Compare $f(x)=\sqrt{1+x^2}$ and $g(x)=\sqrt{1+x}$ over the interval $[0,1].$

**Solution**

Graphing these functions is necessary to understand how they compare over the interval $[0,1].$ Initially, when graphed on a graphing calculator, $f(x)$ appears to be above $g(x)$ everywhere. However, on the interval $[0,1],$ the graphs appear to be on top of each other. We need to zoom in to see that, on the interval $[0,1],$ $g(x)$ is above $f(x).$ The two functions intersect at $x=0$ and $x=1$ (see the graphs below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graphs of f(x) = √(1 + x²), a U-shaped curve with its lowest point at (0, 1) that rises to (−2.83, 3) and (2.83, 3), and g(x) = √(1 + x), which starts at (−1, 0) and rises slowly to (3, 2). The curves cross at (0, 1) and at (1, √2), and between those points they are nearly on top of each other; outside them f lies above g.","caption":"(a)","xMin":-3.3,"xMax":3.3,"yMin":-1.3,"yMax":3.3,"unit":40,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xBareTicks":[-3,3],"yBareTicks":[-1,3],"curves":[{"kind":"sqrt","h":-1,"from":-1,"to":3,"arrows":false}],"texts":[{"at":[0.75,3.15],"text":"f(x) = √(1 + x²)","italic":true},{"at":[2.0,1.25],"text":"g(x) = √(1 + x)","italic":true}],"polylines":[{"through":[[-2.8284,3],[-2.7931,2.9667],[-2.7577,2.9334],[-2.7224,2.9002],[-2.687,2.8671],[-2.6517,2.8339],[-2.6163,2.8009],[-2.5809,2.7679],[-2.5456,2.735],[-2.5102,2.7021],[-2.4749,2.6693],[-2.4395,2.6365],[-2.4042,2.6038],[-2.3688,2.5712],[-2.3335,2.5387],[-2.2981,2.5062],[-2.2627,2.4739],[-2.2274,2.4416],[-2.192,2.4094],[-2.1567,2.3772],[-2.1213,2.3452],[-2.086,2.3133],[-2.0506,2.2814],[-2.0153,2.2497],[-1.9799,2.2181],[-1.9445,2.1866],[-1.9092,2.1552],[-1.8738,2.124],[-1.8385,2.0928],[-1.8031,2.0619],[-1.7678,2.031],[-1.7324,2.0003],[-1.6971,1.9698],[-1.6617,1.9394],[-1.6263,1.9092],[-1.591,1.8792],[-1.5556,1.8493],[-1.5203,1.8197],[-1.4849,1.7903],[-1.4496,1.761],[-1.4142,1.7321],[-1.3789,1.7033],[-1.3435,1.6748],[-1.3081,1.6466],[-1.2728,1.6186],[-1.2374,1.591],[-1.2021,1.5636],[-1.1667,1.5366],[-1.1314,1.51],[-1.096,1.4837],[-1.0607,1.4577],[-1.0253,1.4322],[-0.9899,1.4071],[-0.9546,1.3825],[-0.9192,1.3583],[-0.8839,1.3346],[-0.8485,1.3115],[-0.8132,1.2889],[-0.7778,1.2669],[-0.7425,1.2455],[-0.7071,1.2247],[-0.6718,1.2047],[-0.6364,1.1853],[-0.601,1.1667],[-0.5657,1.1489],[-0.5303,1.1319],[-0.495,1.1158],[-0.4596,1.1006],[-0.4243,1.0863],[-0.3889,1.073],[-0.3536,1.0607],[-0.3182,1.0494],[-0.2828,1.0392],[-0.2475,1.0302],[-0.2121,1.0223],[-0.1768,1.0155],[-0.1414,1.01],[-0.1061,1.0056],[-0.0707,1.0025],[-0.0354,1.0006],[0.0,1.0],[0.0354,1.0006],[0.0707,1.0025],[0.1061,1.0056],[0.1414,1.01],[0.1768,1.0155],[0.2121,1.0223],[0.2475,1.0302],[0.2828,1.0392],[0.3182,1.0494],[0.3536,1.0607],[0.3889,1.073],[0.4243,1.0863],[0.4596,1.1006],[0.495,1.1158],[0.5303,1.1319],[0.5657,1.1489],[0.601,1.1667],[0.6364,1.1853],[0.6718,1.2047],[0.7071,1.2247],[0.7425,1.2455],[0.7778,1.2669],[0.8132,1.2889],[0.8485,1.3115],[0.8839,1.3346],[0.9192,1.3583],[0.9546,1.3825],[0.9899,1.4071],[1.0253,1.4322],[1.0607,1.4577],[1.096,1.4837],[1.1314,1.51],[1.1667,1.5366],[1.2021,1.5636],[1.2374,1.591],[1.2728,1.6186],[1.3081,1.6466],[1.3435,1.6748],[1.3789,1.7033],[1.4142,1.7321],[1.4496,1.761],[1.4849,1.7903],[1.5203,1.8197],[1.5556,1.8493],[1.591,1.8792],[1.6263,1.9092],[1.6617,1.9394],[1.6971,1.9698],[1.7324,2.0003],[1.7678,2.031],[1.8031,2.0619],[1.8385,2.0928],[1.8738,2.124],[1.9092,2.1552],[1.9445,2.1866],[1.9799,2.2181],[2.0153,2.2497],[2.0506,2.2814],[2.086,2.3133],[2.1213,2.3452],[2.1567,2.3772],[2.192,2.4094],[2.2274,2.4416],[2.2627,2.4739],[2.2981,2.5062],[2.3335,2.5387],[2.3688,2.5712],[2.4042,2.6038],[2.4395,2.6365],[2.4749,2.6693],[2.5102,2.7021],[2.5456,2.735],[2.5809,2.7679],[2.6163,2.8009],[2.6517,2.8339],[2.687,2.8671],[2.7224,2.9002],[2.7577,2.9334],[2.7931,2.9667],[2.8284,3]]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same two curves zoomed in on the window from x = −0.475 to x = 1.137 and y = 0.426 to y = 1.93, with only the y-axis drawn and no x-axis. The curve g(x) = √(1 + x) enters at the left edge near y = 0.72 and the curve f(x) = √(1 + x²) near y = 1.11; they cross at the y-axis at (0, 1) and again at (1, √2), between the crossings g lies a little above f, and beyond x = 1 f rises above g to the right edge.","caption":"(b)","xMin":-0.475,"xMax":1.137,"yMin":0.426,"yMax":1.93,"unit":150,"grid":false,"tickLabels":false,"hyperbolas":[{"at":[0,0],"a":1,"b":1,"vertical":true,"arrows":false}],"curves":[{"kind":"sqrt","h":-1,"from":-0.475,"to":1.137,"arrows":false}],"texts":[{"at":[0.5,1.55],"text":"g(x) = √(1 + x)","italic":true},{"at":[0.75,0.92],"text":"f(x) = √(1 + x²)","italic":true}],"xAxis":false,"yLabel":""}
{{< /apfigure >}}

*(a) The function $f(x)$ appears above the function $g(x)$ except over the interval $[0,1].$ (b) Viewing the same graph with a greater zoom shows this more clearly.*

We can see from the graph that over the interval $[0,1],$ $g(x)\ge f(x).$ Comparing the integrals over the specified interval $[0,1],$ we also see that $\int_{0}^{1}g(x)\,dx\ge\int_{0}^{1}f(x)\,dx$ (see the graphs below). The thin, shaded area shows just how much difference there is between these two integrals over the interval $[0,1].$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graphs of f(x) = √(1 + x²) and g(x) = √(1 + x), crossing at (0, 1) and at (1, √2); f rises to (−2.83, 3) and (2.83, 3), and g runs from (−1, 0) to (3, 2). The region under g(x) and above the x-axis from x = 0 to x = 1 is shaded; the region under f(x) over the same interval lies inside it.","caption":"(a)","xMin":-3.3,"xMax":3.3,"yMin":-1.3,"yMax":3.3,"unit":40,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xBareTicks":[-3,3],"yBareTicks":[-1,3],"curves":[{"kind":"sqrt","h":-1,"from":-1,"to":3,"arrows":false}],"areas":[{"top":{"curve":{"kind":"sqrt","h":-1}},"from":0,"to":1}],"texts":[{"at":[0.75,3.15],"text":"f(x) = √(1 + x²)","italic":true},{"at":[2.0,1.25],"text":"g(x) = √(1 + x)","italic":true}],"polylines":[{"through":[[-2.8284,3],[-2.7931,2.9667],[-2.7577,2.9334],[-2.7224,2.9002],[-2.687,2.8671],[-2.6517,2.8339],[-2.6163,2.8009],[-2.5809,2.7679],[-2.5456,2.735],[-2.5102,2.7021],[-2.4749,2.6693],[-2.4395,2.6365],[-2.4042,2.6038],[-2.3688,2.5712],[-2.3335,2.5387],[-2.2981,2.5062],[-2.2627,2.4739],[-2.2274,2.4416],[-2.192,2.4094],[-2.1567,2.3772],[-2.1213,2.3452],[-2.086,2.3133],[-2.0506,2.2814],[-2.0153,2.2497],[-1.9799,2.2181],[-1.9445,2.1866],[-1.9092,2.1552],[-1.8738,2.124],[-1.8385,2.0928],[-1.8031,2.0619],[-1.7678,2.031],[-1.7324,2.0003],[-1.6971,1.9698],[-1.6617,1.9394],[-1.6263,1.9092],[-1.591,1.8792],[-1.5556,1.8493],[-1.5203,1.8197],[-1.4849,1.7903],[-1.4496,1.761],[-1.4142,1.7321],[-1.3789,1.7033],[-1.3435,1.6748],[-1.3081,1.6466],[-1.2728,1.6186],[-1.2374,1.591],[-1.2021,1.5636],[-1.1667,1.5366],[-1.1314,1.51],[-1.096,1.4837],[-1.0607,1.4577],[-1.0253,1.4322],[-0.9899,1.4071],[-0.9546,1.3825],[-0.9192,1.3583],[-0.8839,1.3346],[-0.8485,1.3115],[-0.8132,1.2889],[-0.7778,1.2669],[-0.7425,1.2455],[-0.7071,1.2247],[-0.6718,1.2047],[-0.6364,1.1853],[-0.601,1.1667],[-0.5657,1.1489],[-0.5303,1.1319],[-0.495,1.1158],[-0.4596,1.1006],[-0.4243,1.0863],[-0.3889,1.073],[-0.3536,1.0607],[-0.3182,1.0494],[-0.2828,1.0392],[-0.2475,1.0302],[-0.2121,1.0223],[-0.1768,1.0155],[-0.1414,1.01],[-0.1061,1.0056],[-0.0707,1.0025],[-0.0354,1.0006],[0.0,1.0],[0.0354,1.0006],[0.0707,1.0025],[0.1061,1.0056],[0.1414,1.01],[0.1768,1.0155],[0.2121,1.0223],[0.2475,1.0302],[0.2828,1.0392],[0.3182,1.0494],[0.3536,1.0607],[0.3889,1.073],[0.4243,1.0863],[0.4596,1.1006],[0.495,1.1158],[0.5303,1.1319],[0.5657,1.1489],[0.601,1.1667],[0.6364,1.1853],[0.6718,1.2047],[0.7071,1.2247],[0.7425,1.2455],[0.7778,1.2669],[0.8132,1.2889],[0.8485,1.3115],[0.8839,1.3346],[0.9192,1.3583],[0.9546,1.3825],[0.9899,1.4071],[1.0253,1.4322],[1.0607,1.4577],[1.096,1.4837],[1.1314,1.51],[1.1667,1.5366],[1.2021,1.5636],[1.2374,1.591],[1.2728,1.6186],[1.3081,1.6466],[1.3435,1.6748],[1.3789,1.7033],[1.4142,1.7321],[1.4496,1.761],[1.4849,1.7903],[1.5203,1.8197],[1.5556,1.8493],[1.591,1.8792],[1.6263,1.9092],[1.6617,1.9394],[1.6971,1.9698],[1.7324,2.0003],[1.7678,2.031],[1.8031,2.0619],[1.8385,2.0928],[1.8738,2.124],[1.9092,2.1552],[1.9445,2.1866],[1.9799,2.2181],[2.0153,2.2497],[2.0506,2.2814],[2.086,2.3133],[2.1213,2.3452],[2.1567,2.3772],[2.192,2.4094],[2.2274,2.4416],[2.2627,2.4739],[2.2981,2.5062],[2.3335,2.5387],[2.3688,2.5712],[2.4042,2.6038],[2.4395,2.6365],[2.4749,2.6693],[2.5102,2.7021],[2.5456,2.735],[2.5809,2.7679],[2.6163,2.8009],[2.6517,2.8339],[2.687,2.8671],[2.7224,2.9002],[2.7577,2.9334],[2.7931,2.9667],[2.8284,3]]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same two curves zoomed in on the window from x = −0.475 to x = 1.137 and y = 0.426 to y = 1.93, with only the y-axis drawn and no x-axis. The curve g(x) = √(1 + x) enters at the left edge near y = 0.72 and the curve f(x) = √(1 + x²) near y = 1.11; they meet only at (0, 1) on the y-axis and at (1, √2), and the thin region between them from x = 0 to x = 1, with g above f, is shaded.","caption":"(b)","xMin":-0.475,"xMax":1.137,"yMin":0.426,"yMax":1.93,"unit":150,"grid":false,"tickLabels":false,"hyperbolas":[{"at":[0,0],"a":1,"b":1,"vertical":true,"arrows":false}],"curves":[{"kind":"sqrt","h":-1,"from":-0.475,"to":1.137,"arrows":false}],"areas":[{"top":{"curve":{"kind":"sqrt","h":-1}},"bottom":{"hyperbola":{"at":[0,0],"a":1,"b":1,"vertical":true,"branch":"upper"}},"from":0,"to":1}],"texts":[{"at":[0.5,1.55],"text":"g(x) = √(1 + x)","italic":true},{"at":[0.75,0.92],"text":"f(x) = √(1 + x²)","italic":true}],"xAxis":false,"yLabel":""}
{{< /apfigure >}}

*(a) The graph shows that over the interval $[0,1],$ $g(x)\ge f(x),$ where equality holds only at the endpoints of the interval. (b) Viewing the same graph with a greater zoom shows this more clearly.*

## Average Value of a Function

We often need to find the average of a set of numbers, such as an average test grade. Suppose you received the following test scores in your algebra class: 89, 90, 56, 78, 100, and 69. Your semester grade is your average of test scores and you want to know what grade to expect. We can find the average by adding all the scores and dividing by the number of scores. In this case, there are six test scores. Thus,

$$\tfrac{89+90+56+78+100+69}{6}=\tfrac{482}{6}\approx80.33.$$

Therefore, your average test grade is approximately 80.33, which translates to a B− at most schools.

Suppose, however, that we have a function $v(t)$ that gives us the speed of an object at any time $t,$ and we want to find the object’s average speed. The function $v(t)$ takes on an infinite number of values, so we can’t use the process just described. Fortunately, we can use a definite integral to find the average value of a function such as this.

Let $f(x)$ be continuous over the interval $[a,b]$ and let $[a,b]$ be divided into $n$ subintervals of width $\Delta x=(b-a)/n.$ Choose a representative $x_i^*$ in each subinterval and calculate $f(x_i^*)$ for $i=1,2,\ldots,n.$ In other words, consider each $f(x_i^*)$ as a sampling of the function over each subinterval. The average value of the function may then be approximated as

$$\frac{f(x_1^*)+f(x_2^*)+\cdots+f(x_n^*)}{n},$$

which is basically the same expression used to calculate the average of discrete values.

But we know $\Delta x=\tfrac{b-a}{n},$ so $n=\tfrac{b-a}{\Delta x},$ and we get

$$\frac{f(x_1^*)+f(x_2^*)+\cdots+f(x_n^*)}{n}=\frac{f(x_1^*)+f(x_2^*)+\cdots+f(x_n^*)}{\tfrac{(b-a)}{\Delta x}}.$$

Following through with the algebra, the numerator is a sum that is represented as $\sum_{i=1}^{n}f(x_i^*),$ and we are dividing by a fraction. To divide by a fraction, invert the denominator and multiply. Thus, an approximate value for the average value of the function is given by

$$\begin{aligned}\cfrac{\sum_{i=1}^{n}f(x_i^*)}{\tfrac{(b-a)}{\Delta x}}&=\left(\tfrac{\Delta x}{b-a}\right)\sum_{i=1}^{n}f(x_i^*)\\[4pt]&=\left(\tfrac{1}{b-a}\right)\sum_{i=1}^{n}f(x_i^*)\Delta x.\end{aligned}$$

This is a Riemann sum. Then, to get the *exact* average value, take the limit as $n$ goes to infinity. Thus, the average value of a function is given by

$$\tfrac{1}{b-a}\lim\limits_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x=\tfrac{1}{b-a}\int_{a}^{b}f(x)\,dx.$$

*Source note:* the source writes $f(x_i)$ in this limit; the sum that is passed to the limit samples the function at $x_i^*,$ so $f(x_i^*)$ is written here.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be continuous over the interval $[a,b].$ Then, the **average value of the function** $f(x)$ (or $f_{\text{ave}}$) on $[a,b]$ is given by

$$f_{\text{ave}}=\tfrac{1}{b-a}\int_{a}^{b}f(x)\,dx.$$
{{< /callout >}}

### Example: Finding the Average Value of a Linear Function

Find the average value of $f(x)=x+1$ over the interval $[0,5].$

**Solution**

First, graph the function on the stated interval, as shown in the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x + 1 from (0, 1) to (5, 6), with a vertical segment from (5, 0) up to (5, 6). The region under the line and above the x-axis from x = 0 to x = 5 is shaded.","xMin":0,"xMax":7.5,"yMin":0,"yMax":6.7,"unit":32,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"segments":[{"from":[0,1],"to":[5,6]},{"from":[5,0],"to":[5,6]}],"areas":[{"top":{"line":{"slope":1,"intercept":1}},"from":0,"to":5}]}
{{< /apfigure >}}

*The graph shows the area under the function $f(x)=x+1$ over $[0,5].$*

The region is a trapezoid lying on its side, so we can use the area formula for a trapezoid $A=\tfrac{1}{2}h(a+b),$ where $h$ represents height, and $a$ and $b$ represent the two parallel sides. Then,

$$\begin{aligned}\int_{0}^{5}(x+1)\,dx&=\tfrac{1}{2}h(a+b)\\[4pt]&=\tfrac{1}{2}\cdot5\cdot(1+6)\\[4pt]&=\tfrac{35}{2}.\end{aligned}$$

Thus the average value of the function is

$$\tfrac{1}{5-0}\int_{0}^{5}(x+1)\,dx=\tfrac{1}{5}\cdot\tfrac{35}{2}=\tfrac{7}{2}.$$

{{< fillin
  question="Find the average value of $f(x)=6-2x$ over the interval $[0,3].$"
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$f_{\text{ave}}=3$"
  hint="Use the average value formula, and use geometry to evaluate the integral."
>}}

## Key concepts

- The definite integral can be used to calculate net signed area, which is the area above the $x$-axis less the area below the $x$-axis. Net signed area can be positive, negative, or zero.
- The component parts of the definite integral are the integrand, the variable of integration, and the limits of integration.
- Continuous functions on a closed interval are integrable. Functions that are not continuous may still be integrable, depending on the nature of the discontinuities.
- The properties of definite integrals can be used to evaluate integrals.
- The area under the curve of many functions can be calculated using geometric formulas.
- The average value of a function can be calculated using definite integrals.

## Key equations

| | |
| :--- | :--- |
| **Definite Integral** | $\int_{a}^{b}f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\Delta x$ |
| **Properties of the Definite Integral** | $\int_{a}^{a}f(x)\,dx=0$ |
| | $\int_{b}^{a}f(x)\,dx=-\int_{a}^{b}f(x)\,dx$ |
| | $\int_{a}^{b}[f(x)+g(x)]\,dx=\int_{a}^{b}f(x)\,dx+\int_{a}^{b}g(x)\,dx$ |
| | $\int_{a}^{b}[f(x)-g(x)]\,dx=\int_{a}^{b}f(x)\,dx-\int_{a}^{b}g(x)\,dx$ |
| | $\int_{a}^{b}cf(x)\,dx=c\int_{a}^{b}f(x)\,dx$ for constant $c$ |
| | $\int_{a}^{b}f(x)\,dx=\int_{a}^{c}f(x)\,dx+\int_{c}^{b}f(x)\,dx$ |

## Key terms

- **average value of a function** — (or $f_{\text{ave}}$) the average value of a function on an interval can be found by calculating the definite integral of the function and dividing that value by the length of the interval
- **definite integral** — a primary operation of calculus; the area between the curve and the $x$-axis over a given interval is a definite integral
- **integrable function** — a function is integrable if the limit defining the integral exists; in other words, if the limit of the Riemann sums as $n$ goes to infinity exists
- **integrand** — the function to the right of the integration symbol; the integrand includes the function being integrated
- **limits of integration** — these values appear near the top and bottom of the integral sign and define the interval over which the function should be integrated
- **net signed area** — the area between a function and the $x$-axis such that the area below the $x$-axis is subtracted from the area above the $x$-axis; the result is the same as the definite integral of the function
- **total area** — total area between a function and the $x$-axis is calculated by adding the area above the $x$-axis and the area below the $x$-axis; the result is the same as the definite integral of the absolute value of the function
- **variable of integration** — indicates which variable you are integrating with respect to; if it is $x,$ then the function in the integrand is followed by $dx$

## Practice

### State the definition of the definite integral

{{< multiplechoice
  question="Express the limit as an integral: $\lim_{n\to\infty}\sum_{i=1}^{n}\left(5(x_i^*)^2-3(x_i^*)^3\right)\Delta x$ over $[0,2].$"
  answer="$\int_{0}^{2}(5x^2-3x^3)\,dx$"
  hint="Compare the limit with the definition of the definite integral: the interval gives the limits of integration, and the expression evaluated at $x_i^*$ gives the integrand."
>}}
$\int_{2}^{0}(5x^2-3x^3)\,dx$
$\int_{0}^{2}(5x^2-3x^3)\,dx$
$\int_{0}^{2}\left(5(x_i^*)^2-3(x_i^*)^3\right)dx$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Express the limit as an integral: $\lim_{n\to\infty}\sum_{i=1}^{n}\cos^2(2\pi x_i^*)\Delta x$ over $[0,1].$"
  answer="$\int_{0}^{1}\cos^2(2\pi x)\,dx$"
  hint="Compare the limit with the definition of the definite integral: the interval gives the limits of integration, and the expression evaluated at $x_i^*$ gives the integrand."
>}}
$\int_{0}^{2\pi}\cos^2(x)\,dx$
$\int_{1}^{0}\cos^2(2\pi x)\,dx$
$\int_{0}^{1}\cos^2(2\pi x)\,dx$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Given $R_n=\tfrac{1}{n}\sum_{i=1}^{n}\tfrac{i}{n},$ express its limit as $n\to\infty$ as a definite integral, identifying the correct interval."
  answer="$\int_{0}^{1}x\,dx$"
  hint="Read off $\Delta x$ and the sample point in terms of $i$ and $n,$ and match them to $\Delta x=\tfrac{b-a}{n}$ and $x_i=a+i\Delta x$ to find $a,$ $b,$ and the integrand."
>}}
$\int_{0}^{1}x\,dx$
$\int_{1}^{2}x\,dx$
$\int_{0}^{n}x\,dx$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Given $R_n=\tfrac{3}{n}\sum_{i=1}^{n}\left(3+3\tfrac{i}{n}\right),$ express its limit as $n\to\infty$ as a definite integral, identifying the correct interval."
  answer="$\int_{3}^{6}x\,dx$"
  hint="Read off $\Delta x$ and the sample point in terms of $i$ and $n,$ and match them to $\Delta x=\tfrac{b-a}{n}$ and $x_i=a+i\Delta x$ to find $a,$ $b,$ and the integrand."
>}}
$\int_{0}^{3}x\,dx$
$\int_{3}^{6}(3+x)\,dx$
$\int_{3}^{9}x\,dx$
$\int_{3}^{6}x\,dx$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Given $R_n=\tfrac{1}{n}\sum_{i=1}^{n}\left(1+\tfrac{i}{n}\right)\log\left(\left(1+\tfrac{i}{n}\right)^2\right),$ express its limit as $n\to\infty$ as a definite integral, identifying the correct interval."
  answer="$\int_{1}^{2}x\log(x^2)\,dx$"
  hint="Read off $\Delta x$ and the sample point in terms of $i$ and $n,$ and match them to $\Delta x=\tfrac{b-a}{n}$ and $x_i=a+i\Delta x$ to find $a,$ $b,$ and the integrand."
>}}
$\int_{1}^{2}\log(x^2)\,dx$
$\int_{1}^{2}x\log(x^2)\,dx$
$\int_{0}^{1}x\log(x^2)\,dx$
{{< /multiplechoice >}}

{{< fillin
  question="Compute the left Riemann sum $L_{10}$ for $f(t)=(4-t^2)$ over $[1,2].$"
  answer="1.815"
  answerForm="decimal-or-fraction"
  answerDisplay="$L_{10}=1.815$"
  hint="Use ten subintervals of width $0.1$ and the value of $f$ at the left end of each."
>}}

{{< fillin
  question="Compute the right Riemann sum $R_{10}$ for $f(t)=(4-t^2)$ over $[1,2].$"
  answer="1.515"
  answerForm="decimal-or-fraction"
  answerDisplay="$R_{10}=1.515$"
  hint="Use ten subintervals of width $0.1$ and the value of $f$ at the right end of each."
>}}

{{< fillin
  question="Compute the average $\tfrac{L_{10}+R_{10}}{2}$ of the left and right Riemann sums $L_{10}$ and $R_{10}$ for $f(t)=(4-t^2)$ over $[1,2].$"
  answer="1.665"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{L_{10}+R_{10}}{2}=1.665$"
  hint="Find both ten-rectangle sums with subintervals of width $0.1,$ then add them and divide by $2.$"
>}}

{{< fillin
  question="Estimate $\int_{0}^{1}t\,dt$ using the left and right endpoint sums, each with a single rectangle. Enter the average of these left and right endpoint sums."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Each sum is one rectangle of width $1;$ its height is the value of $t$ at the left or the right endpoint of $[0,1].$"
>}}

### Explain the terms integrand, limits of integration, and variable of integration

{{< multiplechoice
  question="In the definite integral $\int_{-1}^{4}(5u^2-u)\,du,$ which is the integrand?"
  answer="$5u^2-u$"
  hint="Each option is one part of the notation; match each part to the name the section gives it."
>}}
$u$
$-1$ and $4$
$5u^2-u$
$du$
{{< /multiplechoice >}}

{{< multiplechoice
  question="In the definite integral $\int_{0}^{2}xt^2\,dt,$ which is the variable of integration?"
  answer="$t$"
  hint="Recall what the section says the $dx$ in $\int_{a}^{b}f(x)\,dx$ indicates."
>}}
$x$
$t$
$0$ and $2$
$xt^2$
{{< /multiplechoice >}}

### Explain when a function is integrable

{{< multiplechoice
  question="Does the theorem Continuous Functions Are Integrable guarantee that $f(x)=\tfrac{1}{x-2}$ is integrable on $[0,3]$?"
  answer="no"
  hint="Check the theorem’s hypothesis for this function on this interval."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Let $g(x)=1$ for $0\le x<2$ and $g(x)=3$ for $2\le x\le4.$ According to this section, is $g$ integrable on $[0,4]$?"
  answer="yes"
  hint="Find where $g$ fails to be continuous on $[0,4],$ and what kind of discontinuity it has there."
>}}
yes
no
{{< /multiplechoice >}}

### Describe the relationship between the definite integral and net area

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function made of three triangles: 1 − |x − 1| from (0, 0) up to (1, 1) and down to (2, 0); |x − 4| − 2 from (2, 0) down to (4, −2) and up to (6, 0); and 3 − |x − 9| from (6, 0) up to (9, 3) and down to (12, 0). Each triangle is shaded between the graph and the x-axis.","xMin":-0.5,"xMax":12.7,"yMin":-2.5,"yMax":3.8,"unit":30,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"polylines":[{"through":[[0,0],[1,1],[2,0],[4,-2],[6,0],[9,3],[12,0]]}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"from":0,"to":1},{"top":{"line":{"slope":-1,"intercept":2}},"from":1,"to":2},{"top":{"line":{"slope":-1,"intercept":2}},"from":2,"to":4},{"top":{"line":{"slope":1,"intercept":-6}},"from":4,"to":6},{"top":{"line":{"slope":1,"intercept":-6}},"from":6,"to":9},{"top":{"line":{"slope":-1,"intercept":12}},"from":9,"to":12}],"texts":[{"at":[0.5,1.4],"text":"1 − |x − 1|","italic":true},{"at":[5.2,-2.1],"text":"|x − 4| − 2","italic":true},{"at":[6.9,3.3],"text":"3 − |x − 9|","italic":true}],"xBareTicks":[1,3,5,7,9,11],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\int_{0}^{12}f(x)\,dx$ for the function $f$ in the graph above, using the formulas for areas of triangles and circles, and subtracting the areas below the $x$-axis."
  answer="6"
  answerForm="decimal-or-fraction"
  answerDisplay="$1-4+9=6$"
  hint="Find the area of each triangle; add the areas above the $x$-axis and subtract the area below it."
>}}

{{< fillin
  question="Find the net signed area between $f(x)$ and the $x$-axis: $\int_{2}^{4}(x-3)^3\,dx.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="Look at the graph of $f.$"
>}}

### Use geometry and the properties of definite integrals to evaluate them

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function made of three triangles above the x-axis: 1 − |x − 1| from (0, 0) up to (1, 1) and down to (2, 0); 2 − |x − 4| from (2, 0) up to (4, 2) and down to (6, 0); and 3 − |x − 9| from (6, 0) up to (9, 3) and down to (12, 0). Each triangle is shaded between the graph and the x-axis.","xMin":-0.5,"xMax":12.7,"yMin":-0.5,"yMax":3.6,"unit":30,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"polylines":[{"through":[[0,0],[1,1],[2,0],[4,2],[6,0],[9,3],[12,0]]}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"from":0,"to":1},{"top":{"line":{"slope":-1,"intercept":2}},"from":1,"to":2},{"top":{"line":{"slope":1,"intercept":-2}},"from":2,"to":4},{"top":{"line":{"slope":-1,"intercept":6}},"from":4,"to":6},{"top":{"line":{"slope":1,"intercept":-6}},"from":6,"to":9},{"top":{"line":{"slope":-1,"intercept":12}},"from":9,"to":12}],"texts":[{"at":[0.2,1.45],"text":"1 − |x − 1|","italic":true},{"at":[3.2,2.45],"text":"2 − |x − 4|","italic":true},{"at":[9.0,3.45],"text":"3 − |x − 9|","italic":true}],"xBareTicks":[1,3,5,7,9,11]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\int_{0}^{12}f(x)\,dx$ for the function $f$ in the graph above, using the formulas for areas of triangles and circles, and subtracting the areas below the $x$-axis."
  answer="14"
  answerForm="decimal-or-fraction"
  answerDisplay="$1+2\cdot2+3\cdot3=14$"
  hint="Find the area of each triangle from its base and height, and add the areas."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function made of three pieces: the triangle 1 − |x − 1| from (0, 0) up to (1, 1) and down to (2, 0), above the x-axis; the lower half of the circle of radius 2 centered at (4, 0), labeled −√(−12 + 8x − x²), from (2, 0) down to (4, −2) and back up to (6, 0), below the x-axis; and the triangle 3 − |x − 9| from (6, 0) up to (9, 3) and down to (12, 0), above the x-axis. Each piece is shaded between the graph and the x-axis.","xMin":-0.5,"xMax":12.7,"yMin":-4.4,"yMax":4.4,"unit":30,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"polylines":[{"through":[[0,0],[1,1],[2,0]]},{"through":[[6,0],[9,3],[12,0]]}],"circles":[{"at":[4,0],"r":2,"from":180,"to":360}],"areas":[{"top":{"line":{"slope":1,"intercept":0}},"from":0,"to":1},{"top":{"line":{"slope":-1,"intercept":2}},"from":1,"to":2},{"top":0,"bottom":{"circle":{"at":[4,0],"r":2,"arc":"lower"}},"from":2,"to":6},{"top":{"line":{"slope":1,"intercept":-6}},"from":6,"to":9},{"top":{"line":{"slope":-1,"intercept":12}},"from":9,"to":12}],"texts":[{"at":[0.9,1.6],"text":"1 − |x − 1|","italic":true},{"at":[4.3,-2.7],"text":"−√(−12 + 8x − x²)","italic":true},{"at":[6.9,3.3],"text":"3 − |x − 9|","italic":true}],"xBareTicks":[1,3,5,7,9,11]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\int_{0}^{12}f(x)\,dx$ for the function $f$ in the graph above, using the formulas for areas of triangles and circles, and subtracting the areas below the $x$-axis. Enter the exact value."
  answer="10-2\pi"
  answerForm="no-like-terms"
  answerDisplay="$1-2\pi+9=10-2\pi$"
  hint="Find the area of each triangle and of the half circle; add the areas above the $x$-axis and subtract the area below it."
>}}

{{< fillin
  question="Evaluate the integral using area formulas: $\int_{2}^{3}(3-x)\,dx.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Sketch $y=3-x$ over $[2,3]$ and find the area of the region between it and the $x$-axis."
>}}

{{< fillin
  question="Evaluate the integral using area formulas: $\int_{0}^{6}(3-|x-3|)\,dx.$"
  answer="9"
  answerForm="decimal-or-fraction"
  answerDisplay="$9$"
  hint="Sketch $y=3-|x-3|$ over $[0,6]$ and find the area of the region between it and the $x$-axis."
>}}

{{< fillin
  question="Evaluate the integral using area formulas: $\int_{1}^{5}\sqrt{4-(x-3)^2}\,dx.$ Enter the exact value."
  answer="2\pi"
  answerForm="single-term"
  answerDisplay="$\tfrac{1}{2}\pi r^2=2\pi$"
  hint="Square both sides of $y=\sqrt{4-(x-3)^2}$ to identify the curve, then use an area formula."
>}}

{{< fillin
  question="Evaluate the integral using area formulas: $\int_{-2}^{3}(3-|x|)\,dx.$"
  answer="\frac{17}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$9-\tfrac{1}{2}=\tfrac{17}{2}$"
  hint="Sketch $y=3-|x|$ and compare the region over $[-2,3]$ with the whole triangle the graph makes with the $x$-axis."
>}}

{{< fillin
  question="Use averages of values at the left (L) and right (R) endpoints to compute the integral of the piecewise linear function with graph that passes through the given list of points over the indicated interval: $\{(0,2),(1,0),(3,5),(5,5),(6,2),(8,0)\}$ over $[0,8].$"
  answer="21.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$L=21,$ $R=22,$ $\tfrac{L+R}{2}=21.5$"
  hint="On each piece, multiply its width by the value at its left end for $L$ and at its right end for $R;$ then average $L$ and $R.$"
>}}

{{< fillin
  question="Use the identity $\int_{-A}^{A}f(x)\,dx=\int_{-A}^{0}f(x)\,dx+\int_{0}^{A}f(x)\,dx$ to compute the integral $\int_{-\sqrt{\pi}}^{\sqrt{\pi}}\tfrac{t}{1+\cos t}\,dt.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="Compare the integrand at $t$ and at $-t,$ and relate the two integrals on the right side of the identity."
>}}

{{< selfcheck question="Use the comparison theorem. Show that $\int_{-2}^{3}(x-3)(x+2)\,dx\le0.$" hint="Find the sign of each factor of the integrand on the interval." >}}
The integrand is negative or zero over $[-2,3].$
===CHECKS===
The integrand is negative or zero over [−2, 3]
{{< /selfcheck >}}

*Source note:* the source’s answer calls the integrand negative over the whole interval; it is zero at both endpoints, and “negative or zero” is what the Comparison Theorem needs.

{{< selfcheck question="Use the comparison theorem. Show that $\int_{1}^{2}\sqrt{1+x}\,dx\le\int_{1}^{2}\sqrt{1+x^2}\,dx.$" hint="Compare $x$ and $x^2$ on $[1,2].$" >}}
$x\le x^2$ over $[1,2],$ so $\sqrt{1+x}\le\sqrt{1+x^2}$ over $[1,2].$
===CHECKS===
x ≤ x² over [1, 2], so √(1 + x) ≤ √(1 + x²) over [1, 2]
{{< /selfcheck >}}

{{< selfcheck question="Use the comparison theorem. Show that $\int_{-\pi/4}^{\pi/4}\cos t\,dt\ge\pi\sqrt{2}/4.$" hint="Find the smallest value of $\cos t$ on the interval, and use the third part of the Comparison Theorem." >}}
$\cos(t)\ge\tfrac{\sqrt{2}}{2}.$ Multiply by the length of the interval to get the inequality.
===CHECKS===
cos(t) ≥ √2/2
Multiply by the length of the interval to get the inequality
{{< /selfcheck >}}

Suppose that $\int_{0}^{4}f(x)\,dx=5$ and $\int_{0}^{2}f(x)\,dx=-3,$ and $\int_{0}^{4}g(x)\,dx=-1$ and $\int_{0}^{2}g(x)\,dx=2.$ In the following exercises, compute the integrals.

{{< fillin
  question="Compute $\int_{2}^{4}(f(x)+g(x))\,dx.$"
  answer="5"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{2}^{4}f(x)\,dx+\int_{2}^{4}g(x)\,dx=8-3=5$"
  hint="Use property 6 to find $\int_{2}^{4}f(x)\,dx$ and $\int_{2}^{4}g(x)\,dx$ from the given integrals."
>}}

{{< fillin
  question="Compute $\int_{2}^{4}(4f(x)-3g(x))\,dx.$"
  answer="41"
  answerForm="decimal-or-fraction"
  answerDisplay="$4\int_{2}^{4}f(x)\,dx-3\int_{2}^{4}g(x)\,dx=32+9=41$"
  hint="Split the integral with the properties for differences and constant multiples, then use property 6 to find each integral over $[2,4].$"
>}}

In the following exercises, given that $\int_{0}^{1}x\,dx=\tfrac{1}{2},$ $\int_{0}^{1}x^2\,dx=\tfrac{1}{3},$ and $\int_{0}^{1}x^3\,dx=\tfrac{1}{4},$ compute the integrals.

{{< fillin
  question="Compute $\int_{0}^{1}(1-x+x^2-x^3)\,dx.$ Enter the exact value."
  answer="\frac{7}{12}"
  answerForm="decimal-or-fraction"
  answerDisplay="$1-\tfrac{1}{2}+\tfrac{1}{3}-\tfrac{1}{4}=\tfrac{7}{12}$"
  hint="Integrate term by term with the properties of the definite integral and the given values."
>}}

{{< fillin
  question="Compute $\int_{0}^{1}(1-2x)^3\,dx.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="Expand $(1-2x)^3$ first, then integrate term by term with the given values."
>}}

### Calculate the average value of a function

{{< fillin
  question="Find the average value $f_{\text{ave}}$ of $f$ between $a$ and $b$: $f(x)=x^5,$ $a=-1,$ $b=1.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$f_{\text{ave}}=0$"
  hint="Use $f_{\text{ave}}=\tfrac{1}{b-a}\int_{a}^{b}f(x)\,dx,$ and evaluate the integral from the graph of $f.$"
>}}

{{< fillin
  question="For $f(x)=x^5,$ $a=-1,$ $b=1,$ find a point $c$ where $f(c)=f_{\text{ave}}.$ Enter the value(s) of $c,$ separated by commas."
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$c=0$"
  hint="Find $f_{\text{ave}}$ first, then solve $f(c)=f_{\text{ave}}$ for $c$ in $[a,b].$"
>}}

{{< fillin
  question="Find the average value $f_{\text{ave}}$ of $f$ between $a$ and $b$: $f(x)=(3-|x|),$ $a=-3,$ $b=3.$"
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$f_{\text{ave}}=\tfrac{3}{2}$"
  hint="Use $f_{\text{ave}}=\tfrac{1}{b-a}\int_{a}^{b}f(x)\,dx,$ and evaluate the integral from the graph of $f.$"
>}}

{{< fillin
  question="For $f(x)=(3-|x|),$ $a=-3,$ $b=3,$ find a point $c$ where $f(c)=f_{\text{ave}}.$ Enter the value(s) of $c,$ separated by commas."
  answer="-\frac{3}{2},\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerMode="unordered"
  answerDisplay="$c=\pm\tfrac{3}{2}$"
  hint="Find $f_{\text{ave}}$ first, then solve $f(c)=f_{\text{ave}}$ for $c$ in $[a,b].$"
>}}

{{< fillin
  question="Find the average value $f_{\text{ave}}$ of $f$ between $a$ and $b$: $f(x)=\cos x,$ $a=0,$ $b=2\pi.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$f_{\text{ave}}=0$"
  hint="Use $f_{\text{ave}}=\tfrac{1}{b-a}\int_{a}^{b}f(x)\,dx,$ and evaluate the integral from the graph of $f.$"
>}}

{{< fillin
  question="For $f(x)=\cos x,$ $a=0,$ $b=2\pi,$ find a point $c$ where $f(c)=f_{\text{ave}}.$ Enter the exact value(s) of $c,$ separated by commas."
  answer="\frac{\pi}{2},\frac{3\pi}{2}"
  answerForm="evaluated-trig radians no-like-terms"
  answerMode="unordered"
  answerDisplay="$c=\tfrac{\pi}{2},\tfrac{3\pi}{2}$"
  hint="Find $f_{\text{ave}}$ first, then solve $f(c)=f_{\text{ave}}$ for $c$ in $[a,b].$"
>}}

{{< fillin
  question="Approximate the average value of $y=e^{x/2}$ over the interval $[0,1]$ using the Riemann sum $L_{100}.$ The exact solution is $2(\sqrt{e}-1).$ Round to 3 decimal places."
  answer="1.294"
  answerForm="decimal"
  answerDisplay="$L_{100}=1.294$"
  hint="Use $100$ subintervals of width $\tfrac{1}{100}$ and the left endpoints, then divide the sum by the length of the interval."
>}}

{{< fillin
  question="Approximate the average value of $y=e^{x/2}$ over the interval $[0,1]$ using the Riemann sum $R_{100}.$ The exact solution is $2(\sqrt{e}-1).$ Round to 3 decimal places."
  answer="1.301"
  answerForm="decimal"
  answerDisplay="$R_{100}=1.301$"
  hint="Use $100$ subintervals of width $\tfrac{1}{100}$ and the right endpoints, then divide the sum by the length of the interval."
>}}

{{< fillin
  question="Compute the average value of $y=x\sin(x^2)$ over the interval $[-\pi,0]$ using the left Riemann sum $L_N$ for $N=1.$ The exact solution is $\tfrac{\cos(\pi^2)-1}{2\pi}.$ Round to 3 decimal places."
  answer="1.352"
  answerForm="decimal"
  answerDisplay="$L_1\times\left(\tfrac{1}{\pi}\right)=1.352$"
  hint="Form the left Riemann sum with $N$ subintervals of $[-\pi,0],$ in radians, then divide it by the length $\pi$ of the interval."
>}}

{{< fillin
  question="Compute the average value of $y=x\sin(x^2)$ over the interval $[-\pi,0]$ using the left Riemann sum $L_N$ for $N=10.$ The exact solution is $\tfrac{\cos(\pi^2)-1}{2\pi}.$ Round to 4 decimal places."
  answer="-0.1837"
  answerForm="decimal"
  answerDisplay="$L_{10}\times\left(\tfrac{1}{\pi}\right)=-0.1837$"
  hint="Form the left Riemann sum with $N$ subintervals of $[-\pi,0],$ in radians, then divide it by the length $\pi$ of the interval."
>}}

{{< multiplechoice
  question="The average value of $\cos^2t$ over $[0,2\pi]$ is equal to $1/2.$ Without further calculation, determine whether the average value of $\cos^2(t)$ over $[0,\pi]$ is also equal to $1/2.$"
  answer="yes"
  hint="Compare the graph of $\cos^2t$ over $[0,\pi]$ with its graph over $[\pi,2\pi].$"
>}}
yes
no
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 1.2: The Definite Integral](https://openstax.org/books/calculus-volume-2/pages/1-2-the-definite-integral) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec on the source window, with the source's shaded regions drawn as shading. The two panels of each comparison graph are drawn as separate graphs, and the sentence naming the color of the thin region between $g(x)$ and $f(x)$ is reworded to call it the thin shaded area. Cross-references to numbered figures, examples, and the chapter on Applications of Derivatives are reworded to point to them in place, and the two examples titled Using the Properties of the Definite Integral are numbered 1 and 2. Each checkpoint is an interactive component, its hint naming the example it points to; the checkpoint that asks for four definite integrals is one multiple choice among complete sums of integrals. Selected end-of-section exercises are adapted into interactive practice and the [T] technology marker is dropped: each limit to express as an integral is one multiple choice among complete integrals; an average value and a point $c$ where $f(c)=f_{\text{ave}}$ are two items; the Riemann-sum exercises ask for the sums and their average, with rounding instructions added, and not how accurate the estimate is; the single-rectangle estimate asks for the average of the two sums; the average value of $\cos^2t$ over $[0,2\pi]$ is given and only the determination over $[0,\pi]$ is asked; and the comparison-theorem exercises are self-checks. The objectives on the terms of the notation and on when a function is integrable, which no exercise with a printed answer serves, take two items each written from the section’s text. A one-word typo is corrected: “back at it starting position” reads “back at its starting position”. Small slips are corrected: the boundaries of the interval stand above and below the integral symbol, where the source writes the summation symbol; the sum in the limit for net signed area samples at $x_i^*,$ the name used before it, where the source changes to $c_i;$ the limit for the average value samples at $x_i^*,$ with a source note; the $dx$ missing from the semicircle integral and from one Key equation is supplied; the integrand $x+1$ is set in parentheses; a missing period in a caption is supplied; and the first comparison-theorem answer says the integrand is negative or zero, with a source note.</small>
