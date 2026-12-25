---
title: Basic Classes of Functions
description: >-
  Linear functions and slope, polynomials, algebraic and transcendental
  functions, piecewise-defined functions, and transformations of graphs —
  adapted from OpenStax Calculus Volume 1, Section 1.2.
source_section: "1.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the slope of a linear function and interpret its meaning.
- Recognize the degree of a polynomial.
- Find the roots of a quadratic polynomial.
- Describe the graphs of basic odd and even polynomial functions.
- Identify a rational function.
- Describe the graphs of power and root functions.
- Explain the difference between algebraic and transcendental functions.
- Graph a piecewise-defined function.
- Sketch the graph of a function that has been shifted, stretched, or reflected from its initial graph position.
{{< /callout >}}

We have studied the general characteristics of functions, so now let’s examine some specific classes of functions. We begin by reviewing the basic properties of linear and quadratic functions, and then generalize to include higher-degree polynomials. By combining root functions with polynomials, we can define general algebraic functions and distinguish them from the transcendental functions we examine later in this chapter. We finish the section with examples of piecewise-defined functions and take a look at how to sketch the graph of a function that has been shifted, stretched, or reflected from its initial form.

## Linear Functions and Slope

The easiest type of function to consider is a **linear function**. Linear functions have the form $f(x)=ax+b,$ where $a$ and $b$ are constants. In the figure below, we see examples of linear functions when $a$ is positive, negative, and zero. Note that if $a>0,$ the graph of the line rises as $x$ increases. In other words, $f(x)=ax+b$ is increasing on $(-\infty,\infty).$ If $a<0,$ the graph of the line falls as $x$ increases. In this case, $f(x)=ax+b$ is decreasing on $(-\infty,\infty).$ If $a=0,$ the line is horizontal.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three lines on one set of axes: f(x) = 3x + 1, a steep line rising from left to right through (0, 1); g(x) = 2, a horizontal line at height 2; and h(x) = −½x, a line falling from left to right through the origin.","xMin":-2,"xMax":5,"yMin":-2,"yMax":5,"unit":34,"grid":false,"tickLabels":true,"lines":[{"slope":3,"intercept":1,"arrows":false,"label":"\\mathit{f}(\\mathit{x}) = 3\\mathit{x} + 1"},{"slope":0,"intercept":2,"arrows":false,"label":"\\mathit{g}(\\mathit{x}) = 2"},{"slope":-0.5,"intercept":0,"arrows":false,"label":"\\mathit{h}(\\mathit{x}) = −½\\mathit{x}"}]}
{{< /apfigure >}}

*These linear functions are increasing or decreasing on $(-\infty,\infty)$ and one function is a horizontal line.*

As suggested by the figure above, the graph of any linear function is a line. One of the distinguishing features of a line is its slope. The **slope** is the change in $y$ for each unit change in $x.$ The slope measures both the steepness and the direction of a line. If the slope is positive, the line points upward when moving from left to right. If the slope is negative, the line points downward when moving from left to right. If the slope is zero, the line is horizontal. To calculate the slope of a line, we need to determine the ratio of the change in $y$ versus the change in $x.$ To do so, we choose any two points $(x_1,y_1)$ and $(x_2,y_2)$ on the line and calculate $\tfrac{y_2-y_1}{x_2-x_1}.$ In the figure below, we see this ratio is independent of the points chosen.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line y = 2x − 1 with the points (1, 1), (2, 3), (3, 5), and (5, 9) marked on it. A dashed right angle runs from (1, 1) across to (3, 1) and up to (3, 5), labeled (y₂ − y₁)/(x₂ − x₁) = (5 − 1)/(3 − 1) = 2; a second dashed right angle runs from (2, 3) across to (5, 3) and up to (5, 9), labeled (y₂ − y₁)/(x₂ − x₁) = (9 − 3)/(5 − 2) = 2.","xMin":-1.5,"xMax":6.5,"yMin":-1.5,"yMax":10,"unit":30,"grid":true,"tickLabels":true,"segments":[{"from":[0,-1],"to":[5.5,10]},{"from":[1,1],"to":[3,1],"dashed":true},{"from":[3,1],"to":[3,5],"dashed":true},{"from":[2,3],"to":[5,3],"dashed":true},{"from":[5,3],"to":[5,9],"dashed":true}],"points":[{"at":[1,1],"label":"(1, 1)"},{"at":[2,3],"label":"(2, 3)"},{"at":[3,5],"label":"(3, 5)"},{"at":[5,9],"label":"(5, 9)"}],"texts":[{"at":[6.8,6],"text":"(y₂ − y₁)/(x₂ − x₁) = (9 − 3)/(5 − 2) = 2","italic":true,"anchor":"start"},{"at":[6.8,1.7],"text":"(y₂ − y₁)/(x₂ − x₁) = (5 − 1)/(3 − 1) = 2","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*For any linear function, the slope $(y_2-y_1)/(x_2-x_1)$ is independent of the choice of points $(x_1,y_1)$ and $(x_2,y_2)$ on the line.*

{{< callout type="info" >}}
**Definition.** Consider line $L$ passing through points $(x_1,y_1)$ and $(x_2,y_2).$ Let $\Delta y=y_2-y_1$ and $\Delta x=x_2-x_1$ denote the changes in $y$ and $x,$ respectively. The **slope** of the line is

$$m=\tfrac{y_2-y_1}{x_2-x_1}=\tfrac{\Delta y}{\Delta x}.$$
{{< /callout >}}

We now examine the relationship between slope and the formula for a linear function. Consider the linear function given by the formula $f(x)=ax+b.$ As discussed earlier, we know the graph of a linear function is given by a line. We can use our definition of slope to calculate the slope of this line. As shown, we can determine the slope by calculating $(y_2-y_1)/(x_2-x_1)$ for any points $(x_1,y_1)$ and $(x_2,y_2)$ on the line. Evaluating the function $f$ at $x=0,$ we see that $(0,b)$ is a point on this line. Evaluating this function at $x=1,$ we see that $(1,a+b)$ is also a point on this line. Therefore, the slope of this line is

$$\tfrac{(a+b)-b}{1-0}=a.$$

We have shown that the coefficient $a$ is the slope of the line. We can conclude that the formula $f(x)=ax+b$ describes a line with slope $a.$ Furthermore, because this line intersects the $y$-axis at the point $(0,b),$ we see that the $y$-intercept for this linear function is $(0,b).$ We conclude that the formula $f(x)=ax+b$ tells us the slope, $a,$ and the $y$-intercept, $(0,b),$ for this line. Since we often use the symbol $m$ to denote the slope of a line, we can write

$$f(x)=mx+b$$

to denote the **slope-intercept form** of a linear function.

Sometimes it is convenient to express a linear function in different ways. For example, suppose the graph of a linear function passes through the point $(x_1,y_1)$ and the slope of the line is $m.$ Since any other point $(x,f(x))$ on the graph of $f$ must satisfy the equation

$$m=\tfrac{f(x)-y_1}{x-x_1},$$

this linear function can be expressed by writing

$$f(x)-y_1=m(x-x_1).$$

We call this equation the **point-slope equation** for that linear function.

Since every nonvertical line is the graph of a linear function, the points on a nonvertical line can be described using the slope-intercept or point-slope equations. However, a vertical line does not represent the graph of a function and cannot be expressed in either of these forms. Instead, a vertical line is described by the equation $x=k$ for some constant $k.$ Since neither the slope-intercept form nor the point-slope form allows for vertical lines, we use the notation

$$ax+by=c,$$

where $a$ and $b$ are not both zero, to denote the **standard form of a line**.

*Source note:* the source prints “are both not zero” here, which would leave out the vertical lines this form is introduced for; the definition below has “not both zero,” and so does this sentence.

{{< callout type="info" >}}
**Definition.** Consider a line passing through the point $(x_1,y_1)$ with slope $m.$ The equation

$$y-y_1=m(x-x_1)$$

is the **point-slope equation** for that line.

Consider a line with slope $m$ and $y$-intercept $(0,b).$ The equation

$$y=mx+b$$

is an equation for that line in **slope-intercept form**.

The **standard form of a line** is given by the equation

$$ax+by=c,$$

where $a$ and $b$ are not both zero. This form is more general because it allows for a vertical line, $x=k.$
{{< /callout >}}

### Example: Finding the Slope and Equations of Lines

Consider the line passing through the points $(11,-4)$ and $(-4,5),$ as shown in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A line falling from left to right through the points (−4, 5) and (11, −4), crossing the y-axis near 2.6 and the x-axis near 4.3.","xMin":-5.5,"xMax":12.5,"yMin":-5.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-5,5.6],"to":[12,-4.6]}],"points":[{"at":[-4,5],"label":"(−4, 5)"},{"at":[11,-4],"label":"(11, −4)"}]}
{{< /apfigure >}}

*Finding the equation of a linear function with a graph that is a line between two given points.*

a. Find the slope of the line.

b. Find an equation for this linear function in point-slope form.

c. Find an equation for this linear function in slope-intercept form.

**Solution**

a. The slope of the line is

$$m=\tfrac{y_2-y_1}{x_2-x_1}=\tfrac{5-(-4)}{-4-11}=-\tfrac{9}{15}=-\tfrac{3}{5}.$$

b. To find an equation for the linear function in point-slope form, use the slope $m=-3/5$ and choose any point on the line. If we choose the point $(11,-4),$ we get the equation

$$f(x)+4=-\tfrac{3}{5}(x-11).$$

c. To find an equation for the linear function in slope-intercept form, solve the equation in part b. for $f(x).$ When we do this, we get the equation

$$f(x)=-\tfrac{3}{5}x+\tfrac{13}{5}.$$

{{< fillin
  question="Consider the line passing through points $(-3,2)$ and $(1,4).$ Find the slope of the line."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$m=1/2$"
  hint="The slope $m=\Delta y/\Delta x.$"
>}}

{{< fillin
  question="Consider the line passing through points $(-3,2)$ and $(1,4).$ Find an equation of that line in point-slope form."
  answer="y-4=\frac{1}{2}(x-1)"
  answerForm="point-slope-form"
  answerDisplay="$y-4=\tfrac{1}{2}(x-1)$"
  hint="Use the slope $m=\Delta y/\Delta x$ and either point in $y-y_1=m(x-x_1).$"
>}}

{{< fillin
  question="Consider the line passing through points $(-3,2)$ and $(1,4).$ Find an equation of that line in slope-intercept form."
  answer="y=\frac{1}{2}x+\frac{7}{2}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=\tfrac{1}{2}x+\tfrac{7}{2}$"
  hint="Solve the point-slope equation for $y.$"
>}}

### Example: A Linear Distance Function

Jessica leaves her house at 5:50 a.m. and goes for a 9-mile run. She returns to her house at 7:08 a.m. Answer the following questions, assuming Jessica runs at a constant pace.

a. Describe the distance $D$ (in miles) Jessica runs as a linear function of her run time $t$ (in minutes).

b. Sketch a graph of $D.$

c. Interpret the meaning of the slope.

**Solution**

a. At time $t=0,$ Jessica is at her house, so $D(0)=0.$ At time $t=78$ minutes, Jessica has finished running $9$ mi, so $D(78)=9.$ The slope of the linear function is

$$m=\tfrac{9-0}{78-0}=\tfrac{3}{26}.$$

The $y$-intercept is $(0,0),$ so the equation for this linear function is

$$D(t)=\tfrac{3}{26}t.$$

b. To graph $D,$ use the fact that the graph passes through the origin and has slope $m=3/26.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of D(t) = 3t/26: distance in miles against time in minutes, a straight line rising from the origin to the endpoint (78, 9).","xMin":0,"xMax":85,"yMin":0,"yMax":10.5,"xUnit":5.5,"yUnit":14,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":2,"xLabel":"t","yLabel":"y, distance (mi)","segments":[{"from":[0,0],"to":[78,9]}],"points":[{"at":[78,9],"label":"(78, 9)"}],"texts":[{"at":[33,6.6],"text":"D(t) = 3t/26","italic":true,"anchor":"middle"},{"at":[42,-3.4],"text":"Time (min)","anchor":"middle"}]}
{{< /apfigure >}}

c. The slope $m=3/26\approx0.115$ describes the distance (in miles) Jessica runs per minute, or her average speed.

*Source note:* the source prints “average velocity”; Jessica ends her run where she began, so distance per minute is her average speed.

## Polynomials

A linear function is a special type of a more general class of functions: polynomials. A **polynomial function** is any function that can be written in the form

$$f(x)=a_nx^n+a_{n-1}x^{n-1}+\ldots+a_1x+a_0$$

for some integer $n\ge0$ and constants $a_n,a_{n-1},\ldots,a_0,$ where $a_n\ne0.$ In the case when $n=0,$ we allow for $a_0=0;$ if $a_0=0,$ the function $f(x)=0$ is called the *zero function*. The value $n$ is called the **degree** of the polynomial; the constant $a_n$ is called the *leading coefficient*. A linear function of the form $f(x)=mx+b$ is a polynomial of degree 1 if $m\ne0$ and degree 0 if $m=0.$ A polynomial of degree 0 is also called a *constant function*. A polynomial function of degree 2 is called a **quadratic function**. In particular, a quadratic function has the form $f(x)=ax^2+bx+c,$ where $a\ne0.$ A polynomial function of degree $3$ is called a **cubic function**.

## Power Functions

Some polynomial functions are power functions. A **power function** is any function of the form $f(x)=ax^b,$ where $a$ and $b$ are any real numbers. The exponent in a power function can be any real number, but here we consider the case when the exponent is a positive integer. (We consider other cases later.) If the exponent is a positive integer, then $f(x)=ax^n$ is a polynomial. If $n$ is even, then $f(x)=ax^n$ is an even function because $f(-x)=a(-x)^n=ax^n$ if $n$ is even. If $n$ is odd, then $f(x)=ax^n$ is an odd function because $f(-x)=a(-x)^n=-ax^n$ if $n$ is odd (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graphs of f(x) = x⁴ and f(x) = x². Both are U-shaped, symmetric about the y-axis, and touch the origin; x⁴ is flatter near the origin and rises more steeply beyond x = ±1, where the two curves cross.","caption":"(a)","xMin":-4.5,"xMax":4.5,"yMin":-6.5,"yMax":7.5,"xUnit":38,"yUnit":22,"grid":false,"tickLabels":true,"polynomials":[{"coeffs":[0,0,0,0,1],"from":-1.6549,"to":1.6549,"arrows":false}],"quadratics":[{"a":1,"from":-2.7386,"to":2.7386,"arrows":false}],"texts":[{"at":[-1.65,8.0],"text":"f(x) = x⁴","italic":true,"anchor":"middle"},{"at":[2.95,6.3],"text":"f(x) = x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graphs of f(x) = x⁵ and f(x) = x³. Both rise from the lower left through the origin to the upper right, flat at the origin and symmetric about it; x⁵ is flatter near the origin and steeper beyond x = ±1, where the two curves cross.","caption":"(b)","xMin":-4.5,"xMax":4.5,"yMin":-7.5,"yMax":7.5,"xUnit":38,"yUnit":22,"grid":false,"tickLabels":true,"polynomials":[{"coeffs":[0,0,0,0,0,1],"from":-1.4962,"to":1.4962,"arrows":false}],"cubics":[{"a":1,"from":-1.9574,"to":1.9574,"arrows":false}],"texts":[{"at":[1.3,8.4],"text":"f(x) = x⁵","italic":true,"anchor":"middle"},{"at":[1.95,4.0],"text":"f(x) = x³","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a) For any even integer $n,$ $f(x)=ax^n$ is an even function. (b) For any odd integer $n,$ $f(x)=ax^n$ is an odd function.*

## Behavior at Infinity

To determine the behavior of a function $f$ as the inputs approach infinity, we look at the values $f(x)$ as the inputs, $x,$ become larger. For some functions, the values of $f(x)$ approach a finite number. For example, for the function $f(x)=2+1/x,$ the values $1/x$ become closer and closer to zero for all values of $x$ as they get larger and larger. For this function, we say “$f(x)$ approaches two as $x$ goes to infinity,” and we write $f(x)\to2$ as $x\to\infty.$ The line $y=2$ is a horizontal asymptote for the function $f(x)=2+1/x$ because the graph of the function gets closer to the line as $x$ gets larger.

For other functions, the values $f(x)$ may not approach a finite number but instead may become larger for all values of $x$ as they get larger. In that case, we say “$f(x)$ approaches infinity as $x$ approaches infinity,” and we write $f(x)\to\infty$ as $x\to\infty.$ For example, for the function $f(x)=3x^2,$ the outputs $f(x)$ become larger as the inputs $x$ get larger. We can conclude that the function $f(x)=3x^2$ approaches infinity as $x$ approaches infinity, and we write $3x^2\to\infty$ as $x\to\infty.$ The behavior as $x\to-\infty$ and the meaning of $f(x)\to-\infty$ as $x\to\infty$ or $x\to-\infty$ can be defined similarly. We can describe what happens to the values of $f(x)$ as $x\to\infty$ and as $x\to-\infty$ as the *end behavior* of the function.

To understand the end behavior for polynomial functions, we can focus on quadratic and cubic functions. The behavior for higher-degree polynomials can be analyzed similarly. Consider a quadratic function $f(x)=ax^2+bx+c.$ If $a>0,$ the values $f(x)\to\infty$ as $x\to\pm\infty.$ If $a<0,$ the values $f(x)\to-\infty$ as $x\to\pm\infty.$ Since the graph of a quadratic function is a parabola, the parabola opens upward if $a>0;$ the parabola opens downward if $a<0.$ (See graph (a) below.)

Now consider a cubic function $f(x)=ax^3+bx^2+cx+d.$ If $a>0,$ then $f(x)\to\infty$ as $x\to\infty$ and $f(x)\to-\infty$ as $x\to-\infty.$ If $a<0,$ then $f(x)\to-\infty$ as $x\to\infty$ and $f(x)\to\infty$ as $x\to-\infty.$ As we can see from both of these graphs, the leading term of the polynomial determines the end behavior. (See graph (b) below.)

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): two parabolas. f(x) = 2x² − 12x + 18 opens upward with its lowest point on the x-axis at (3, 0); f(x) = −x² − 4x − 4 opens downward with its highest point on the x-axis at (−2, 0) and crosses the y-axis at −4.","caption":"(a)","xMin":-4.5,"xMax":5.5,"yMin":-4.5,"yMax":6.5,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":2,"b":-12,"c":18,"from":1.2,"to":4.8,"arrows":false},{"a":-1,"b":-4,"c":-4,"from":-4.12,"to":0.12,"arrows":false}],"texts":[{"at":[2.6,7.1],"text":"f(x) = 2x² − 12x + 18","italic":true,"anchor":"middle"},{"at":[2.3,-3.6],"text":"f(x) = −x² − 4x − 4","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): two cubics. f(x) = −x³ − 3x² + x + 3 falls from the upper left, crosses the x-axis at −3, −1, and 1 with a low point near (−2.2, −3.1) and a high point near (0.2, 3.1), and falls to the lower right; f(x) = x³ − 3x² + 3x − 1 rises from the lower left, levels off at (1, 0), and rises to the upper right.","caption":"(b)","xMin":-4.5,"xMax":3.5,"yMin":-4.5,"yMax":6.5,"unit":26,"grid":false,"tickLabels":true,"cubics":[{"a":-1,"b":-3,"c":1,"d":3,"from":-3.55,"to":1.42,"arrows":false},{"a":1,"b":-3,"c":3,"d":-1,"from":-0.76,"to":2.87,"arrows":false}],"texts":[{"at":[-3.75,6.0],"text":"f(x) = −x³ − 3x² + x + 3","italic":true,"anchor":"end"},{"at":[3.0,5.6],"text":"f(x) = x³ − 3x² + 3x − 1","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a) For a quadratic function, if the leading coefficient $a>0,$ the parabola opens upward. If $a<0,$ the parabola opens downward. (b) For a cubic function $f,$ if the leading coefficient $a>0,$ the values $f(x)\to\infty$ as $x\to\infty$ and the values $f(x)\to-\infty$ as $x\to-\infty.$ If the leading coefficient $a<0,$ the opposite is true.*

## Zeros of Polynomial Functions

Another characteristic of the graph of a polynomial function is where it intersects the $x$-axis. To determine where a function $f$ intersects the $x$-axis, we need to solve the equation $f(x)=0$ for $x.$ In the case of the linear function $f(x)=mx+b,$ the $x$-intercept is given by solving the equation $mx+b=0.$ In this case, we see that the $x$-intercept is given by $(-b/m,0).$ In the case of a quadratic function, finding the $x$-intercept(s) requires finding the zeros of a quadratic equation: $ax^2+bx+c=0.$ In some cases, it is easy to factor the polynomial $ax^2+bx+c$ to find the zeros. If not, we make use of the quadratic formula.

{{< callout type="info" >}}
**Rule: The Quadratic Formula.** Consider the quadratic equation

$$ax^2+bx+c=0,$$

where $a\ne0.$ The solutions of this equation are given by the quadratic formula

$$x=\tfrac{-b\pm\sqrt{b^2-4ac}}{2a}.$$

If the discriminant $b^2-4ac>0,$ this formula tells us there are two real numbers that satisfy the quadratic equation. If $b^2-4ac=0,$ this formula tells us there is only one solution, and it is a real number. If $b^2-4ac<0,$ no real numbers satisfy the quadratic equation.
{{< /callout >}}

In the case of higher-degree polynomials, it may be more complicated to determine where the graph intersects the $x$-axis. In some instances, it is possible to find the $x$-intercepts by factoring the polynomial to find its zeros. In other cases, it is impossible to calculate the exact values of the $x$-intercepts. However, as we see later in the text, in cases such as this, we can use analytical tools to approximate (to a very high degree) where the $x$-intercepts are located. Here we focus on the graphs of polynomials for which we can calculate their zeros explicitly.

### Example: Graphing Polynomial Functions

For the following functions a. and b., i. describe the behavior of $f(x)$ as $x\to\pm\infty,$ ii. find all zeros of $f,$ and iii. sketch a graph of $f.$

a. $f(x)=-2x^2+4x-1$

b. $f(x)=x^3-3x^2-4x$

**Solution**

a. The function $f(x)=-2x^2+4x-1$ is a quadratic function.

i. Because $a=-2<0,$ as $x\to\pm\infty,$ $f(x)\to-\infty.$

ii. To find the zeros of $f,$ use the quadratic formula. The zeros are

$$x=\tfrac{-4\pm\sqrt{4^2-4(-2)(-1)}}{2(-2)}=\tfrac{-4\pm\sqrt{8}}{-4}=\tfrac{-4\pm2\sqrt{2}}{-4}=\tfrac{2\pm\sqrt{2}}{2}.$$

iii. To sketch the graph of $f,$ use the information from your previous answers and combine it with the fact that the graph is a parabola opening downward.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = −2x² + 4x − 1, a parabola opening downward with its highest point at (1, 1), crossing the y-axis at −1 and the x-axis at the marked points (0.2929, 0) and (1.7071, 0).","xMin":-2.5,"xMax":5.5,"yMin":-8.5,"yMax":2.5,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":-2,"b":4,"c":-1,"from":-1.12,"to":3.12,"arrows":false}],"points":[{"at":[0.2929,0],"label":"(0.2929, 0)","labelSide":"nw","labelNudge":[-6,0]},{"at":[1.7071,0],"label":"(1.7071, 0)"}],"texts":[{"at":[3.3,1.6],"text":"f(x) = −2x² + 4x − 1","italic":true,"anchor":"middle"}],"yTickSides":[{"at":1,"side":"ne"}]}
{{< /apfigure >}}

b. The function $f(x)=x^3-3x^2-4x$ is a cubic function.

i. Because $a=1>0,$ as $x\to\infty,$ $f(x)\to\infty.$ As $x\to-\infty,$ $f(x)\to-\infty.$

ii. To find the zeros of $f,$ we need to factor the polynomial. First, when we factor $x$ out of all the terms, we find

$$f(x)=x(x^2-3x-4).$$

Then, when we factor the quadratic function $x^2-3x-4,$ we find

$$f(x)=x(x-4)(x+1).$$

Therefore, the zeros of $f$ are $x=0,4,-1.$

iii. Combining the results from parts i. and ii., draw a rough sketch of $f.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 3x² − 4x, rising from the lower left through the marked zero −1 to a high point near (−0.5, 1.1), falling through the marked zero 0 to a low point near (2.5, −13.1), and rising steeply through the marked zero 4 to the upper right.","xMin":-2.5,"xMax":5.5,"yMin":-14.5,"yMax":7.5,"xUnit":30,"yUnit":13,"grid":false,"tickLabels":true,"yTickStep":2,"cubics":[{"a":1,"b":-3,"c":-4,"d":0,"from":-2.0,"to":4.3,"arrows":false}],"points":[{"at":[-1,0]},{"at":[0,0]},{"at":[4,0]}],"texts":[{"at":[3.9,6.4],"text":"f(x) = x³ − 3x² − 4x","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="Consider the quadratic function $f(x)=3x^2-6x+2.$ Find the zeros of $f.$ Enter both zeros, separated by a comma."
  answer="1+\frac{\sqrt{3}}{3},1-\frac{\sqrt{3}}{3}"
  answerMode="unordered"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$x=1\pm\sqrt{3}/3$"
  hint="Use the quadratic formula."
>}}

{{< multiplechoice
  question="Consider the quadratic function $f(x)=3x^2-6x+2.$ Does the parabola open upward or downward?"
  answer="upward"
  hint="Look at the sign of the leading coefficient $a.$"
>}}
upward
downward
{{< /multiplechoice >}}

## Mathematical Models

A large variety of real-world situations can be described using **mathematical models**. A mathematical model is a method of simulating real-life situations with mathematical equations. Physicists, engineers, economists, and other researchers develop models by combining observation with quantitative data to develop equations, functions, graphs, and other mathematical tools to describe the behavior of various systems accurately. Models are useful because they help predict future outcomes. Examples of mathematical models include the study of population dynamics, investigations of weather patterns, and predictions of product sales.

As an example, let’s consider a mathematical model that a company could use to describe its revenue for the sale of a particular item. The amount of revenue $R$ a company receives for the sale of $n$ items sold at a price of $p$ dollars per item is described by the equation $R=p\cdot n.$ The company is interested in how the sales change as the price of the item changes. Suppose the data in the table below show the number of units a company sells as a function of the price per item.

| $p$ | $6$ | $8$ | $10$ | $12$ | $14$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $n$ | $19.4$ | $18.5$ | $16.2$ | $13.8$ | $12.2$ |

*Number of Units Sold $n$ (in Thousands) as a Function of Price per Unit $p$ (in Dollars)*

In the figure below, we see the graph of the number of units sold (in thousands) as a function of price (in dollars). We note from the shape of the graph that the number of units sold is likely a linear function of price per item, and the data can be closely approximated by the linear function $n=-1.04p+26$ for $0\le p\le25,$ where $n$ predicts the number of units sold in thousands. Using this linear function, the revenue (in thousands of dollars) can be estimated by the quadratic function

$$R(p)=p\cdot(-1.04p+26)=-1.04p^2+26p$$

for $0\le p\le25.$ In the next example, we use this quadratic function to predict the amount of revenue the company receives depending on the price the company charges per item. Note that we cannot conclude definitively the actual number of units sold for values of $p,$ for which no data are collected. However, given the other data values and the graph shown, it seems reasonable that the number of units sold (in thousands) if the price charged is $p$ dollars may be close to the values predicted by the linear function $n=-1.04p+26.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Units sold n (in thousands) against price p (in dollars). Five data points, (6, 19.4), (8, 18.5), (10, 16.2), (12, 13.8), and (14, 12.2), lie close to the line n = −1.04p + 26, which falls from (0, 26) to (25, 0).","xMin":0,"xMax":28,"yMin":0,"yMax":28,"unit":13,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":10,"xLabel":"p","yLabel":"n, units sold (thousands)","segments":[{"from":[0,26],"to":[25,0]}],"points":[{"at":[6,19.4]},{"at":[8,18.5]},{"at":[10,16.2]},{"at":[12,13.8]},{"at":[14,12.2]}],"texts":[{"at":[22,9.5],"text":"n = −1.04p + 26","italic":true,"anchor":"middle"},{"at":[14,-5.2],"text":"Price (dollars)","anchor":"middle"}]}
{{< /apfigure >}}

*The data collected for the number of items sold as a function of price is roughly linear. We use the linear function $n=-1.04p+26$ to estimate this function.*

### Example: Maximizing Revenue

A company is interested in predicting the amount of revenue it will receive depending on the price it charges for a particular item. Using the data from the table above, the company arrives at the following quadratic function to model revenue $R$ (in thousands of dollars) as a function of price per item $p:$

$$R(p)=p\cdot(-1.04p+26)=-1.04p^2+26p$$

for $0\le p\le25.$

a. Predict the revenue if the company sells the item at a price of $p=$ \$5 and $p=$ \$17.

b. Find the zeros of this function and interpret the meaning of the zeros.

c. Sketch a graph of $R.$

d. Use the graph to determine the value of $p$ that maximizes revenue. Find the maximum revenue.

**Solution**

a. Evaluating the revenue function at $p=5$ and $p=17,$ we can conclude that

$$\begin{array}{l}R(5)=-1.04(5)^2+26(5)=104,\ \text{so revenue}=\$104{,}000;\\[4pt] R(17)=-1.04(17)^2+26(17)=141.44,\ \text{so revenue}=\$141{,}440.\end{array}$$

b. The zeros of this function can be found by solving the equation $-1.04p^2+26p=0.$ When we factor the quadratic expression, we get $p(-1.04p+26)=0.$ The solutions to this equation are given by $p=0,25.$ For these values of $p,$ the revenue is zero. When $p=$ \$0, the revenue is zero because the company is giving away its merchandise for free. When $p=$ \$25, the revenue is zero because the price is too high, and no one will buy any items.

c. Knowing the fact that the function is quadratic, we also know the graph is a parabola. Since the leading coefficient is negative, the parabola opens downward. One property of parabolas is that they are symmetric about the axis, so since the zeros are at $p=0$ and $p=25,$ the parabola must be symmetric about the line halfway between them, or $p=12.5.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Revenue R (in thousands of dollars) against price p (in dollars): the parabola R(p) = −1.04p² + 26p, opening downward from the origin to its highest point (12.5, 162.5) and back down to (25, 0).","xMin":0,"xMax":28,"yMin":0,"yMax":175,"xUnit":13,"yUnit":1.9,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":50,"xLabel":"p","yLabel":"R, revenue (in thousands of dollars)","quadratics":[{"a":-1.04,"b":26,"c":0,"from":0,"to":25,"arrows":false}],"texts":[{"at":[22.5,150],"text":"R(p) = −1.04p² + 26p","italic":true,"anchor":"middle"},{"at":[14,-27],"text":"Price (dollars)","anchor":"middle"}]}
{{< /apfigure >}}

d. The function is a parabola with zeros at $p=0$ and $p=25,$ and it is symmetric about the line $p=12.5,$ so the maximum revenue occurs at a price of $p=$ \$12.50 per item. At that price, $R(12.5)=-1.04(12.5)^2+26(12.5)=162.5,$ so the revenue is \$162,500.

*Source note:* the source sets the formula equal to \$162,500 and names it $R(p);$ since $R$ is in thousands of dollars, its value at $p=12.5$ is $162.5.$

## Algebraic Functions

By allowing for quotients and fractional powers in polynomial functions, we create a larger class of functions. An **algebraic function** is one that involves addition, subtraction, multiplication, division, rational powers, and roots. Two types of algebraic functions are rational functions and root functions.

Just as rational numbers are quotients of integers, rational functions are quotients of polynomials. In particular, a **rational function** is any function of the form $f(x)=\tfrac{p(x)}{q(x)},$ where $p(x)$ and $q(x)$ are polynomials. For example,

$$f(x)=\tfrac{3x-1}{5x+2}\quad\text{and}\quad g(x)=\tfrac{4}{x^2+1}$$

are rational functions. Notice that $q(x)=1$ is a polynomial function. So, all polynomial functions, $p,$ can be considered rational functions because $p(x)=\tfrac{p(x)}{1}.$ A **root function** is a power function of the form $f(x)=x^{1/n},$ where $n$ is a positive integer greater than one. For example, $f(x)=x^{1/2}=\sqrt{x}$ is the square-root function and $g(x)=x^{1/3}=\sqrt[3]{x}$ is the cube-root function. By allowing for compositions of root functions and rational functions, we can create other algebraic functions. For example, $f(x)=\sqrt{4-x^2}$ is an algebraic function.

### Example: Finding Domain and Range for Algebraic Functions

For each of the following functions, find the domain and range.

a. $f(x)=\tfrac{3x-1}{5x+2}$

b. $f(x)=\sqrt{4-x^2}$

**Solution**

a. It is not possible to divide by zero, so the domain is the set of real numbers $x$ such that $x\ne-2/5.$ To find the range, we need to find the values $y$ for which there exists a real number $x$ such that

$$y=\tfrac{3x-1}{5x+2}.$$

When we multiply both sides of this equation by $5x+2,$ we see that $x$ must satisfy the equation

$$5xy+2y=3x-1.$$

From this equation, we can see that $x$ must satisfy

$$2y+1=x(3-5y).$$

If $y=3/5,$ this equation has no solution. On the other hand, as long as $y\ne3/5,$

$$x=\tfrac{2y+1}{3-5y}$$

satisfies this equation. We can conclude that the range of $f$ is $\{y\mid y\ne3/5\}.$

b. To find the domain of $f,$ we need to identify values of $x$ with $4-x^2\ge0.$ Note that $4-x^2=0$ when $x=2$ or $x=-2.$ Solving $4-x^2>0$ is equivalent to solving $(2-x)(2+x)>0.$ If this inequality is true, then both factors are positive or both are negative.

Case 1: Both factors are positive.

$$\begin{array}{c}2-x>0\ \text{and}\ 2+x>0\\[4pt] x<2\ \text{and}\ x>-2\end{array}$$

So, the expression $4-x^2$ is positive for all values in the interval $-2<x<2.$

Case 2: Both factors are negative.

$$\begin{array}{c}2-x<0\ \text{and}\ 2+x<0\\[4pt] x>2\ \text{and}\ x<-2\end{array}$$

There is no value of $x$ that can satisfy both inequalities.

The domain of the function is $\{x\mid-2\le x\le2\}.$

To identify the range, note that if $-2\le x\le2,$ then $0\le4-x^2\le4.$ Therefore, $0\le\sqrt{4-x^2}\le2.$ The range of $f$ is $\{y\mid0\le y\le2\}.$

{{< fillin
  question="Find the domain and range for the function $f(x)=(5x+2)/(2x-1).$ Enter the domain in interval notation."
  answer="(-\infty,\frac{1}{2})\cup(\frac{1}{2},\infty)"
  answerForm="lowest-terms"
  answerDisplay="$(-\infty,\tfrac{1}{2})\cup(\tfrac{1}{2},\infty),$ the set of real numbers $x$ such that $x\ne1/2$"
  hint="The denominator cannot be zero."
>}}

{{< fillin
  question="Find the domain and range for the function $f(x)=(5x+2)/(2x-1).$ Enter the range in interval notation."
  answer="(-\infty,\frac{5}{2})\cup(\frac{5}{2},\infty)"
  answerForm="lowest-terms"
  answerDisplay="$(-\infty,\tfrac{5}{2})\cup(\tfrac{5}{2},\infty),$ the set $\{y\mid y\ne5/2\}$"
  hint="Solve the equation $y=(5x+2)/(2x-1)$ for $x$ to find the range."
>}}

The root functions $f(x)=x^{1/n}$ have defining characteristics depending on whether $n$ is odd or even. For all even integers $n\ge2,$ the domain of $f(x)=x^{1/n}$ is the interval $[0,\infty).$ For all odd integers $n\ge1,$ the domain of $f(x)=x^{1/n}$ is the set of all real numbers. Since $x^{1/n}=-(-x)^{1/n}$ for odd integers $n,$ $f(x)=x^{1/n}$ is an odd function if $n$ is odd. See the graphs of root functions for different values of $n$ in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): on a grid, the graphs of f₁(x) = √x and f₂(x) = ⁴√x. Both start at the origin and rise to the right; they cross at (1, 1), with ⁴√x above √x between 0 and 1 and below it beyond 1. Neither is drawn to the left of the y-axis.","caption":"(a)","xMin":-2,"xMax":9,"yMin":-4,"yMax":4,"unit":23,"grid":true,"tickLabels":true,"curves":[{"kind":"sqrt","from":0,"to":9,"arrows":false}],"polylines":[{"through":[[0.0,0.0],[0.0,0.0108],[0.0,0.0217],[0.0,0.0325],[0.0,0.0433],[0.0,0.0541],[0.0,0.065],[0.0,0.0758],[0.0001,0.0866],[0.0001,0.0974],[0.0001,0.1083],[0.0002,0.1191],[0.0003,0.1299],[0.0004,0.1407],[0.0005,0.1516],[0.0007,0.1624],[0.0009,0.1732],[0.0011,0.184],[0.0014,0.1949],[0.0018,0.2057],[0.0022,0.2165],[0.0027,0.2273],[0.0032,0.2382],[0.0038,0.249],[0.0046,0.2598],[0.0054,0.2706],[0.0063,0.2815],[0.0073,0.2923],[0.0084,0.3031],[0.0097,0.3139],[0.0111,0.3248],[0.0127,0.3356],[0.0144,0.3464],[0.0163,0.3572],[0.0184,0.3681],[0.0206,0.3789],[0.0231,0.3897],[0.0257,0.4005],[0.0286,0.4114],[0.0318,0.4222],[0.0352,0.433],[0.0388,0.4438],[0.0427,0.4547],[0.047,0.4655],[0.0515,0.4763],[0.0563,0.4871],[0.0615,0.498],[0.067,0.5088],[0.0729,0.5196],[0.0792,0.5304],[0.0858,0.5413],[0.0929,0.5521],[0.1004,0.5629],[0.1084,0.5737],[0.1168,0.5846],[0.1257,0.5954],[0.1351,0.6062],[0.145,0.617],[0.1554,0.6279],[0.1664,0.6387],[0.178,0.6495],[0.1901,0.6603],[0.2029,0.6712],[0.2163,0.682],[0.2304,0.6928],[0.2451,0.7036],[0.2606,0.7145],[0.2767,0.7253],[0.2936,0.7361],[0.3113,0.7469],[0.3297,0.7578],[0.349,0.7686],[0.3691,0.7794],[0.39,0.7902],[0.4118,0.8011],[0.4345,0.8119],[0.4582,0.8227],[0.4828,0.8335],[0.5083,0.8444],[0.5349,0.8552],[0.5625,0.866],[0.5912,0.8769],[0.6209,0.8877],[0.6517,0.8985],[0.6837,0.9093],[0.7169,0.9202],[0.7512,0.931],[0.7868,0.9418],[0.8236,0.9526],[0.8616,0.9635],[0.901,0.9743],[0.9417,0.9851],[0.9838,0.9959],[1.0273,1.0068],[1.0722,1.0176],[1.1186,1.0284],[1.1664,1.0392],[1.2158,1.0501],[1.2667,1.0609],[1.3192,1.0717],[1.3733,1.0825],[1.4291,1.0934],[1.4865,1.1042],[1.5457,1.115],[1.6066,1.1258],[1.6692,1.1367],[1.7337,1.1475],[1.8001,1.1583],[1.8683,1.1691],[1.9385,1.18],[2.0106,1.1908],[2.0848,1.2016],[2.1609,1.2124],[2.2391,1.2233],[2.3194,1.2341],[2.4019,1.2449],[2.4865,1.2557],[2.5734,1.2666],[2.6625,1.2774],[2.7539,1.2882],[2.8477,1.299],[2.9438,1.3099],[3.0423,1.3207],[3.1433,1.3315],[3.2468,1.3423],[3.3528,1.3532],[3.4613,1.364],[3.5725,1.3748],[3.6864,1.3856],[3.803,1.3965],[3.9223,1.4073],[4.0443,1.4181],[4.1693,1.4289],[4.297,1.4398],[4.4277,1.4506],[4.5614,1.4614],[4.6981,1.4722],[4.8378,1.4831],[4.9806,1.4939],[5.1265,1.5047],[5.2756,1.5155],[5.428,1.5264],[5.5836,1.5372],[5.7426,1.548],[5.9049,1.5588],[6.0706,1.5697],[6.2398,1.5805],[6.4126,1.5913],[6.5888,1.6021],[6.7687,1.613],[6.9523,1.6238],[7.1395,1.6346],[7.3306,1.6454],[7.5254,1.6563],[7.7241,1.6671],[7.9266,1.6779],[8.1332,1.6887],[8.3437,1.6996],[8.5584,1.7104],[8.7771,1.7212],[9.0,1.7321]]}],"texts":[{"at":[6.5,3.5],"text":"f₁(x) = √x","italic":true,"anchor":"middle"},{"at":[6.5,0.8],"text":"f₂(x) = ⁴√x","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): on a grid, the graphs of f₃(x) = ³√x and f₄(x) = ⁵√x. Both rise from the lower left, pass vertically through the origin, and continue to the upper right, symmetric about the origin; they cross at (−1, −1) and (1, 1), and ⁵√x is the flatter of the two far from the origin.","caption":"(b)","xMin":-8,"xMax":8,"yMin":-4,"yMax":4,"unit":23,"grid":true,"tickLabels":true,"xTickStep":2,"curves":[{"kind":"cbrt","from":-8,"to":8,"arrows":false}],"polylines":[{"through":[[-8.0,-1.5157],[-7.7531,-1.5062],[-7.5123,-1.4968],[-7.2776,-1.4873],[-7.0488,-1.4778],[-6.8257,-1.4684],[-6.6084,-1.4589],[-6.3966,-1.4494],[-6.1902,-1.4399],[-5.9893,-1.4305],[-5.7936,-1.421],[-5.603,-1.4115],[-5.4175,-1.402],[-5.2369,-1.3926],[-5.0612,-1.3831],[-4.8902,-1.3736],[-4.7239,-1.3641],[-4.5622,-1.3547],[-4.4049,-1.3452],[-4.2519,-1.3357],[-4.1033,-1.3263],[-3.9588,-1.3168],[-3.8184,-1.3073],[-3.6821,-1.2978],[-3.5496,-1.2884],[-3.421,-1.2789],[-3.2962,-1.2694],[-3.175,-1.2599],[-3.0575,-1.2505],[-2.9434,-1.241],[-2.8327,-1.2315],[-2.7255,-1.222],[-2.6214,-1.2126],[-2.5206,-1.2031],[-2.4229,-1.1936],[-2.3283,-1.1842],[-2.2367,-1.1747],[-2.1479,-1.1652],[-2.062,-1.1557],[-1.9789,-1.1463],[-1.8984,-1.1368],[-1.8206,-1.1273],[-1.7454,-1.1178],[-1.6727,-1.1084],[-1.6024,-1.0989],[-1.5345,-1.0894],[-1.469,-1.0799],[-1.4057,-1.0705],[-1.3446,-1.061],[-1.2856,-1.0515],[-1.2287,-1.0421],[-1.1739,-1.0326],[-1.121,-1.0231],[-1.0701,-1.0136],[-1.021,-1.0042],[-0.9737,-0.9947],[-0.9282,-0.9852],[-0.8845,-0.9757],[-0.8423,-0.9663],[-0.8019,-0.9568],[-0.7629,-0.9473],[-0.7255,-0.9378],[-0.6896,-0.9284],[-0.6552,-0.9189],[-0.6221,-0.9094],[-0.5903,-0.9],[-0.5599,-0.8905],[-0.5308,-0.881],[-0.5028,-0.8715],[-0.4761,-0.8621],[-0.4505,-0.8526],[-0.426,-0.8431],[-0.4026,-0.8336],[-0.3803,-0.8242],[-0.3589,-0.8147],[-0.3385,-0.8052],[-0.3191,-0.7958],[-0.3005,-0.7863],[-0.2829,-0.7768],[-0.266,-0.7673],[-0.25,-0.7579],[-0.2348,-0.7484],[-0.2203,-0.7389],[-0.2065,-0.7294],[-0.1934,-0.72],[-0.181,-0.7105],[-0.1693,-0.701],[-0.1582,-0.6915],[-0.1476,-0.6821],[-0.1377,-0.6726],[-0.1282,-0.6631],[-0.1193,-0.6537],[-0.1109,-0.6442],[-0.103,-0.6347],[-0.0955,-0.6252],[-0.0885,-0.6158],[-0.0819,-0.6063],[-0.0757,-0.5968],[-0.0699,-0.5873],[-0.0644,-0.5779],[-0.0593,-0.5684],[-0.0545,-0.5589],[-0.0501,-0.5494],[-0.0459,-0.54],[-0.042,-0.5305],[-0.0384,-0.521],[-0.035,-0.5116],[-0.0319,-0.5021],[-0.029,-0.4926],[-0.0263,-0.4831],[-0.0238,-0.4737],[-0.0216,-0.4642],[-0.0194,-0.4547],[-0.0175,-0.4452],[-0.0157,-0.4358],[-0.0141,-0.4263],[-0.0126,-0.4168],[-0.0112,-0.4073],[-0.01,-0.3979],[-0.0088,-0.3884],[-0.0078,-0.3789],[-0.0069,-0.3695],[-0.006,-0.36],[-0.0053,-0.3505],[-0.0046,-0.341],[-0.004,-0.3316],[-0.0035,-0.3221],[-0.003,-0.3126],[-0.0026,-0.3031],[-0.0022,-0.2937],[-0.0019,-0.2842],[-0.0016,-0.2747],[-0.0013,-0.2653],[-0.0011,-0.2558],[-0.0009,-0.2463],[-0.0007,-0.2368],[-0.0006,-0.2274],[-0.0005,-0.2179],[-0.0004,-0.2084],[-0.0003,-0.1989],[-0.0002,-0.1895],[-0.0002,-0.18],[-0.0001,-0.1705],[-0.0001,-0.161],[-0.0001,-0.1516],[-0.0001,-0.1421],[0.0,-0.1326],[0.0,-0.1232],[0.0,-0.1137],[0.0,-0.1042],[0.0,-0.0947],[0.0,-0.0853],[0.0,-0.0758],[0.0,-0.0663],[0.0,-0.0568],[0.0,-0.0474],[0.0,-0.0379],[0.0,-0.0284],[0.0,-0.0189],[0.0,-0.0095],[0.0,0.0],[0.0,0.0095],[0.0,0.0189],[0.0,0.0284],[0.0,0.0379],[0.0,0.0474],[0.0,0.0568],[0.0,0.0663],[0.0,0.0758],[0.0,0.0853],[0.0,0.0947],[0.0,0.1042],[0.0,0.1137],[0.0,0.1232],[0.0,0.1326],[0.0001,0.1421],[0.0001,0.1516],[0.0001,0.161],[0.0001,0.1705],[0.0002,0.18],[0.0002,0.1895],[0.0003,0.1989],[0.0004,0.2084],[0.0005,0.2179],[0.0006,0.2274],[0.0007,0.2368],[0.0009,0.2463],[0.0011,0.2558],[0.0013,0.2653],[0.0016,0.2747],[0.0019,0.2842],[0.0022,0.2937],[0.0026,0.3031],[0.003,0.3126],[0.0035,0.3221],[0.004,0.3316],[0.0046,0.341],[0.0053,0.3505],[0.006,0.36],[0.0069,0.3695],[0.0078,0.3789],[0.0088,0.3884],[0.01,0.3979],[0.0112,0.4073],[0.0126,0.4168],[0.0141,0.4263],[0.0157,0.4358],[0.0175,0.4452],[0.0194,0.4547],[0.0216,0.4642],[0.0238,0.4737],[0.0263,0.4831],[0.029,0.4926],[0.0319,0.5021],[0.035,0.5116],[0.0384,0.521],[0.042,0.5305],[0.0459,0.54],[0.0501,0.5494],[0.0545,0.5589],[0.0593,0.5684],[0.0644,0.5779],[0.0699,0.5873],[0.0757,0.5968],[0.0819,0.6063],[0.0885,0.6158],[0.0955,0.6252],[0.103,0.6347],[0.1109,0.6442],[0.1193,0.6537],[0.1282,0.6631],[0.1377,0.6726],[0.1476,0.6821],[0.1582,0.6915],[0.1693,0.701],[0.181,0.7105],[0.1934,0.72],[0.2065,0.7294],[0.2203,0.7389],[0.2348,0.7484],[0.25,0.7579],[0.266,0.7673],[0.2829,0.7768],[0.3005,0.7863],[0.3191,0.7958],[0.3385,0.8052],[0.3589,0.8147],[0.3803,0.8242],[0.4026,0.8336],[0.426,0.8431],[0.4505,0.8526],[0.4761,0.8621],[0.5028,0.8715],[0.5308,0.881],[0.5599,0.8905],[0.5903,0.9],[0.6221,0.9094],[0.6552,0.9189],[0.6896,0.9284],[0.7255,0.9378],[0.7629,0.9473],[0.8019,0.9568],[0.8423,0.9663],[0.8845,0.9757],[0.9282,0.9852],[0.9737,0.9947],[1.021,1.0042],[1.0701,1.0136],[1.121,1.0231],[1.1739,1.0326],[1.2287,1.0421],[1.2856,1.0515],[1.3446,1.061],[1.4057,1.0705],[1.469,1.0799],[1.5345,1.0894],[1.6024,1.0989],[1.6727,1.1084],[1.7454,1.1178],[1.8206,1.1273],[1.8984,1.1368],[1.9789,1.1463],[2.062,1.1557],[2.1479,1.1652],[2.2367,1.1747],[2.3283,1.1842],[2.4229,1.1936],[2.5206,1.2031],[2.6214,1.2126],[2.7255,1.222],[2.8327,1.2315],[2.9434,1.241],[3.0575,1.2505],[3.175,1.2599],[3.2962,1.2694],[3.421,1.2789],[3.5496,1.2884],[3.6821,1.2978],[3.8184,1.3073],[3.9588,1.3168],[4.1033,1.3263],[4.2519,1.3357],[4.4049,1.3452],[4.5622,1.3547],[4.7239,1.3641],[4.8902,1.3736],[5.0612,1.3831],[5.2369,1.3926],[5.4175,1.402],[5.603,1.4115],[5.7936,1.421],[5.9893,1.4305],[6.1902,1.4399],[6.3966,1.4494],[6.6084,1.4589],[6.8257,1.4684],[7.0488,1.4778],[7.2776,1.4873],[7.5123,1.4968],[7.7531,1.5062],[8.0,1.5157]]}],"texts":[{"at":[5.6,2.6],"text":"f₃(x) = ³√x","italic":true,"anchor":"middle"},{"at":[5.6,0.45],"text":"f₄(x) = ⁵√x","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) If $n$ is even, the domain of $f(x)=\sqrt[n]{x}$ is $[0,\infty).$ (b) If $n$ is odd, the domain of $f(x)=\sqrt[n]{x}$ is $(-\infty,\infty)$ and the function $f(x)=\sqrt[n]{x}$ is an odd function.*

### Example: Finding Domains for Algebraic Functions

For each of the following functions, determine the domain of the function.

a. $f(x)=\tfrac{3}{x^2-1}$

b. $f(x)=\tfrac{2x+5}{3x^2+4}$

c. $f(x)=\sqrt{4-3x}$

d. $f(x)=\sqrt[3]{2x-1}$

**Solution**

a. You cannot divide by zero, so the domain is the set of values $x$ such that $x^2-1\ne0.$ Therefore, the domain is $\{x\mid x\ne\pm1\}.$

b. You need to determine the values of $x$ for which the denominator is zero. Since $3x^2+4\ge4$ for all real numbers $x,$ the denominator is never zero. Therefore, the domain is $(-\infty,\infty).$

c. Since the square root of a negative number is not a real number, the domain is the set of values $x$ for which $4-3x\ge0.$ Therefore, the domain is $\{x\mid x\le4/3\}.$

d. The cube root is defined for all real numbers, so the domain is the interval $(-\infty,\infty).$

{{< fillin
  question="Find the domain for the function $f(x)=(5-2x)/(x^2+2).$ Enter the domain in interval notation."
  answer="(-\infty,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,\infty)$"
  hint="Determine the values of $x$ when the expression in the denominator of $f(x)$ is nonzero."
>}}

{{< fillin
  question="Find the domain for the function $g(x)=\sqrt{5x-1}.$ Enter the domain in interval notation."
  answer="[\frac{1}{5},\infty)"
  answerForm="lowest-terms"
  answerDisplay="$[\tfrac{1}{5},\infty),$ the set $\{x\mid x\ge1/5\}$"
  hint="Find the values of $x$ for which the expression inside the radical is nonnegative."
>}}

## Transcendental Functions

Thus far, we have discussed algebraic functions. Some functions, however, cannot be described by basic algebraic operations. These functions are known as **transcendental functions** because they are said to “transcend,” or go beyond, algebra. The most common transcendental functions are trigonometric, exponential, and logarithmic functions. A *trigonometric function* relates the ratios of two sides of a right triangle. They are $\sin x,$ $\cos x,$ $\tan x,$ $\cot x,$ $\sec x,$ and $\csc x.$ (We discuss trigonometric functions later in the chapter.) An exponential function is a function of the form $f(x)=b^x,$ where the base $b>0,$ $b\ne1.$ A **logarithmic function** is a function of the form $f(x)=\log_b(x)$ for some constant $b>0,$ $b\ne1,$ where $\log_b(x)=y$ if and only if $b^y=x.$ (We also discuss exponential and logarithmic functions later in the chapter.)

### Example: Classifying Algebraic and Transcendental Functions

Classify each of the following functions, a. through c., as algebraic or transcendental.

a. $f(x)=\tfrac{\sqrt{x^3+1}}{4x+2}$

b. $f(x)=2^{x^2}$

c. $f(x)=\sin(2x)$

**Solution**

a. Since this function involves basic algebraic operations only, it is an algebraic function.

b. This function cannot be written as a formula that involves only basic algebraic operations, so it is transcendental. (Note that algebraic functions can only have powers that are rational numbers.)

c. As in part b., this function cannot be written using a formula involving basic algebraic operations only; therefore, this function is transcendental.

{{< multiplechoice
  question="Is $f(x)=x/2$ an algebraic or a transcendental function?"
  answer="algebraic"
  hint="Ask whether the formula uses only addition, subtraction, multiplication, division, rational powers, and roots."
>}}
algebraic
transcendental
{{< /multiplechoice >}}

## Piecewise-Defined Functions

Sometimes a function is defined by different formulas on different parts of its domain. A function with this property is known as a **piecewise-defined function**. The absolute value function is an example of a piecewise-defined function because the formula changes with the sign of $x:$

$$f(x)=\begin{cases}-x, & x<0\\ x, & x\ge0\end{cases}.$$

Other piecewise-defined functions may be represented by completely different formulas, depending on the part of the domain in which a point falls. To graph a piecewise-defined function, we graph each part of the function in its respective domain, on the same coordinate system. If the formula for a function is different for $x<a$ and $x>a,$ we need to pay special attention to what happens at $x=a$ when we graph the function. Sometimes the graph needs to include an open or closed circle to indicate the value of the function at $x=a.$ We examine this in the next example.

### Example: Graphing a Piecewise-Defined Function

Sketch a graph of the following piecewise-defined function:

$$f(x)=\begin{cases}x+3, & x<1\\ (x-2)^2, & x\ge1\end{cases}.$$

**Solution**

Graph the linear function $y=x+3$ on the interval $(-\infty,1)$ and graph the quadratic function $y=(x-2)^2$ on the interval $[1,\infty).$ Since the value of the function at $x=1$ is given by the formula $f(x)=(x-2)^2,$ we see that $f(1)=1.$ To indicate this on the graph, we draw a closed circle at the point $(1,1).$ The value of the function is given by $f(x)=x+3$ for all $x<1,$ but not at $x=1.$ To indicate this on the graph, we draw an open circle at $(1,4).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a piecewise-defined function. For x < 1 it is the line f(x) = x + 3, rising from (−6, −3) through (−3, 0) and (0, 3) to an open circle at (1, 4). For x ≥ 1 it is the parabola f(x) = (x − 2)², starting at a closed dot at (1, 1), falling to (2, 0), and rising to the upper right.","xMin":-7,"xMax":5,"yMin":-4.5,"yMax":7.5,"unit":26,"grid":false,"tickLabels":true,"segments":[{"from":[-6,-3],"to":[1,4]}],"quadratics":[{"a":1,"b":-4,"c":4,"from":1,"to":4.5,"arrows":false}],"points":[{"at":[1,4],"open":true},{"at":[1,1]}],"texts":[{"at":[-3.6,2.6],"text":"\\mathit{f}(\\mathit{x}) = \\mathit{x} + 3, for \\mathit{x} < 1","anchor":"middle"},{"at":[0.4,6.9],"text":"\\mathit{f}(\\mathit{x}) = (\\mathit{x} − 2)², for \\mathit{x} ≥ 1","anchor":"start"}]}
{{< /apfigure >}}

*This piecewise-defined function is linear for $x<1$ and quadratic for $x\ge1.$*

{{< multiplechoice
  question="Sketch a graph of the function $f(x)=\begin{cases}2-x, & x\le2\\ x+2, & x>2\end{cases}.$ Which graph is the graph of $f$?"
  mode="graph"
  answerIndex="1"
  hint="Graph one linear function for $x\le2$ and then graph a different linear function for $x>2.$"
>}}
{"xMin":-6,"xMax":5,"yMin":-4,"yMax":7,"unit":22,"grid":false,"tickLabels":true,"ariaLabel":"A line falling from (−5, 7) to an open circle at (2, 0), and a separate line rising from a closed dot at (2, 4) to (5, 7).","segments":[{"from":[-5,7],"to":[2,0]},{"from":[2,4],"to":[5,7]}],"points":[{"at":[2,0],"open":true},{"at":[2,4]}]}
===OPT===
{"xMin":-6,"xMax":5,"yMin":-4,"yMax":7,"unit":22,"grid":false,"tickLabels":true,"ariaLabel":"A line falling from (−5, 7) to a closed dot at (2, 0), and a separate line rising from an open circle at (2, 4) to (5, 7).","segments":[{"from":[-5,7],"to":[2,0]},{"from":[2,4],"to":[5,7]}],"points":[{"at":[2,0]},{"at":[2,4],"open":true}]}
===OPT===
{"xMin":-6,"xMax":5,"yMin":-4,"yMax":7,"unit":22,"grid":false,"tickLabels":true,"ariaLabel":"A line rising from (−6, −4) to a closed dot at (2, 4), and a separate line falling from an open circle at (2, 0) to (5, −3).","segments":[{"from":[-6,-4],"to":[2,4]},{"from":[2,0],"to":[5,-3]}],"points":[{"at":[2,4]},{"at":[2,0],"open":true}]}
{{< /multiplechoice >}}

*Source note:* the source’s answer graph for this checkpoint draws the piece $f(x)=x+2$ with a slope of $3/2$ instead of $1;$ the graphs here are drawn from the formulas.

### Example: Parking Fees Described by a Piecewise-Defined Function

In a big city, drivers are charged variable rates for parking in a parking garage. They are charged \$10 for the first hour or any part of the first hour and an additional \$2 for each hour or part thereof up to a maximum of \$30 for the day. The parking garage is open from 6 a.m. to 12 midnight.

a. Write a piecewise-defined function that describes the cost $C$ to park in the parking garage as a function of hours parked $x.$

b. Sketch a graph of this function $C(x).$

**Solution**

a. Since the parking garage is open 18 hours each day, the domain for this function is $\{x\mid0<x\le18\}.$ The cost to park a car at this parking garage can be described piecewise by the function

$$C(x)=\begin{cases}10, & 0<x\le1\\ 12, & 1<x\le2\\ 14, & 2<x\le3\\ 16, & 3<x\le4\\ \quad\vdots\\ 30, & 10<x\le18\end{cases}.$$

b. The graph of the function consists of several horizontal line segments.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Cost in dollars against hours parked: eleven horizontal segments, each with an open circle at its left end and a closed dot at its right end. The first is at height 10 from x = 0 to x = 1, and each following one-hour segment is 2 dollars higher, up to height 28 from x = 9 to x = 10; the last is at height 30 from x = 10 to x = 18.","xMin":0,"xMax":19,"yMin":0,"yMax":32,"xUnit":22,"yUnit":8,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":10,"xLabel":"x","yLabel":"y, cost (in dollars)","texts":[{"at":[9.5,-6],"text":"Hours","anchor":"middle"}],"segments":[{"from":[0,10],"to":[1,10]},{"from":[1,12],"to":[2,12]},{"from":[2,14],"to":[3,14]},{"from":[3,16],"to":[4,16]},{"from":[4,18],"to":[5,18]},{"from":[5,20],"to":[6,20]},{"from":[6,22],"to":[7,22]},{"from":[7,24],"to":[8,24]},{"from":[8,26],"to":[9,26]},{"from":[9,28],"to":[10,28]},{"from":[10,30],"to":[18,30]}],"points":[{"at":[0,10],"open":true},{"at":[1,10]},{"at":[1,12],"open":true},{"at":[2,12]},{"at":[2,14],"open":true},{"at":[3,14]},{"at":[3,16],"open":true},{"at":[4,16]},{"at":[4,18],"open":true},{"at":[5,18]},{"at":[5,20],"open":true},{"at":[6,20]},{"at":[6,22],"open":true},{"at":[7,22]},{"at":[7,24],"open":true},{"at":[8,24]},{"at":[8,26],"open":true},{"at":[9,26]},{"at":[9,28],"open":true},{"at":[10,28]},{"at":[10,30],"open":true},{"at":[18,30]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="The cost of mailing a letter is a function of the weight of the letter. Suppose the cost of mailing a letter is 49¢ for the first ounce and 21¢ for each additional ounce. Write a piecewise-defined function describing the cost $C$ as a function of the weight $x$ for $0<x\le3,$ where $C$ is measured in cents and $x$ is measured in ounces. Which function is it?"
  answer="$C(x)=49$ for $0<x\le1,$ $C(x)=70$ for $1<x\le2,$ $C(x)=91$ for $2<x\le3$"
  hint="The function is constant on each one-ounce stretch of weights: find the cost for each stretch, and decide which stretch a weight of exactly $1$ ounce or $2$ ounces belongs to."
>}}
$C(x)=49$ for $0<x\le1,$ $C(x)=98$ for $1<x\le2,$ $C(x)=147$ for $2<x\le3$
$C(x)=49$ for $0<x<1,$ $C(x)=70$ for $1\le x<2,$ $C(x)=91$ for $2\le x\le3$
$C(x)=70$ for $0<x\le1,$ $C(x)=91$ for $1<x\le2,$ $C(x)=112$ for $2<x\le3$
$C(x)=49$ for $0<x\le1,$ $C(x)=70$ for $1<x\le2,$ $C(x)=91$ for $2<x\le3$
{{< /multiplechoice >}}

## Transformations of Functions

We have seen several cases in which we have added, subtracted, or multiplied constants to form variations of simple functions. In the example on graphing a piecewise-defined function, for instance, we subtracted 2 from the argument of the function $y=x^2$ to get the function $f(x)=(x-2)^2.$ This subtraction represents a shift of the function $y=x^2$ two units to the right. A shift, horizontally or vertically, is a type of **transformation of a function**. Other transformations include horizontal and vertical scalings, and reflections about the axes.

A vertical shift of a function occurs if we add or subtract the same constant to each output $y.$ For $c>0,$ the graph of $f(x)+c$ is a shift of the graph of $f(x)$ up $c$ units, whereas the graph of $f(x)-c$ is a shift of the graph of $f(x)$ down $c$ units. For example, the graph of the function $f(x)=x^2+4$ is the graph of $y=x^2$ shifted up $4$ units; the graph of the function $f(x)=x^2-4$ is the graph of $y=x^2$ shifted down $4$ units (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): on a grid, the dashed parabola f(x) = x² with its lowest point at the origin, and the solid parabola f(x) = x² + 4, the same shape with its lowest point at (0, 4).","caption":"(a)","xMin":-4,"xMax":4,"yMin":-1,"yMax":10.5,"unit":22,"grid":true,"tickLabels":true,"quadratics":[{"a":1,"c":4,"from":-2.54,"to":2.54,"arrows":false},{"a":1,"from":-3.24,"to":3.24,"arrows":false,"dashed":true}],"texts":[{"at":[2.5,11.1],"text":"f(x) = x² + 4","italic":true,"anchor":"middle"},{"at":[2.9,2.2],"text":"f(x) = x²","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): on a grid, the dashed parabola f(x) = x² with its lowest point at the origin, and the solid parabola f(x) = x² − 4, the same shape with its lowest point at (0, −4), crossing the x-axis at −2 and 2.","caption":"(b)","xMin":-4,"xMax":4,"yMin":-5,"yMax":7.6,"unit":22,"grid":true,"tickLabels":true,"quadratics":[{"a":1,"c":-4,"from":-3.2,"to":3.2,"arrows":false},{"a":1,"from":-2.54,"to":2.54,"arrows":false,"dashed":true}],"texts":[{"at":[1.9,7.0],"text":"f(x) = x²","italic":true,"anchor":"middle"},{"at":[3.0,-2.8],"text":"f(x) = x² − 4","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) For $c>0,$ the graph of $y=f(x)+c$ is a vertical shift up $c$ units of the graph of $y=f(x).$ (b) For $c>0,$ the graph of $y=f(x)-c$ is a vertical shift down $c$ units of the graph of $y=f(x).$*

A horizontal shift of a function occurs if we add or subtract the same constant to each input $x.$ For $c>0,$ the graph of $f(x+c)$ is a shift of the graph of $f(x)$ to the left $c$ units; the graph of $f(x-c)$ is a shift of the graph of $f(x)$ to the right $c$ units. Why does the graph shift left when adding a constant and shift right when subtracting a constant? To answer this question, let’s look at an example.

Consider the function $f(x)=|x+3|$ and evaluate this function at $x-3.$ Since $f(x-3)=|x|$ and $x-3<x,$ the graph of $f(x)=|x+3|$ is the graph of $y=|x|$ shifted left 3 units. Similarly, the graph of $f(x)=|x-3|$ is the graph of $y=|x|$ shifted right $3$ units (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the dashed V-shaped graph f(x) = |x| with its corner at the origin, and the solid V-shaped graph f(x) = |x + 3|, the same shape with its corner at (−3, 0).","caption":"(a)","xMin":-8,"xMax":5,"yMin":-3,"yMax":5,"unit":22,"grid":false,"tickLabels":true,"polylines":[{"through":[[-8,5],[-3,0],[2,5]]},{"through":[[-5,5],[0,0],[5,5]],"dashed":true}],"texts":[{"at":[-6.2,2.0],"text":"f(x) = |x + 3|","italic":true,"anchor":"end"},{"at":[3.7,3.0],"text":"f(x) = |x|","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the dashed V-shaped graph f(x) = |x| with its corner at the origin, and the solid V-shaped graph f(x) = |x − 3|, the same shape with its corner at (3, 0).","caption":"(b)","xMin":-5,"xMax":8,"yMin":-3,"yMax":5,"unit":22,"grid":false,"tickLabels":true,"polylines":[{"through":[[-2,5],[3,0],[8,5]]},{"through":[[-5,5],[0,0],[5,5]],"dashed":true}],"texts":[{"at":[2.0,4.4],"text":"f(x) = |x|","italic":true,"anchor":"middle"},{"at":[7.9,2.2],"text":"f(x) = |x − 3|","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) For $c>0,$ the graph of $y=f(x+c)$ is a horizontal shift left $c$ units of the graph of $y=f(x).$ (b) For $c>0,$ the graph of $y=f(x-c)$ is a horizontal shift right $c$ units of the graph of $y=f(x).$*

A vertical scaling of a graph occurs if we multiply all outputs $y$ of a function by the same positive constant. For $c>0,$ the graph of the function $cf(x)$ is the graph of $f(x)$ scaled vertically by a factor of $c.$ If $c>1,$ the values of the outputs for the function $cf(x)$ are larger than the values of the outputs for the function $f(x);$ therefore, the graph has been stretched vertically. If $0<c<1,$ then the outputs of the function $cf(x)$ are smaller, so the graph has been compressed. For example, the graph of the function $f(x)=3x^2$ is the graph of $y=x^2$ stretched vertically by a factor of 3, whereas the graph of $f(x)=x^2/3$ is the graph of $y=x^2$ compressed vertically by a factor of $3$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the dashed parabola f(x) = x² and the solid parabola f(x) = 3x², both with their lowest point at the origin; 3x² is the narrower, rising three times as fast.","caption":"(a)","xMin":-3.5,"xMax":3.5,"yMin":-2.5,"yMax":9.5,"unit":24,"grid":false,"tickLabels":true,"quadratics":[{"a":3,"from":-1.73,"to":1.73,"arrows":false},{"a":1,"from":-3,"to":3,"arrows":false,"dashed":true}],"texts":[{"at":[2.4,9.6],"text":"f(x) = 3x²","italic":true,"anchor":"middle"},{"at":[-3.6,3.6],"text":"f(x) = x²","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the dashed parabola f(x) = x² and the solid parabola f(x) = ⅓x², both with their lowest point at the origin; ⅓x² is the wider, rising a third as fast.","caption":"(b)","xMin":-4.5,"xMax":4.5,"yMin":-2.5,"yMax":9.5,"unit":24,"grid":false,"tickLabels":true,"quadratics":[{"a":0.3333333333333333,"from":-4,"to":4,"arrows":false},{"a":1,"from":-3,"to":3,"arrows":false,"dashed":true}],"texts":[{"at":[1.45,7.6],"text":"f(x) = x²","italic":true,"anchor":"middle"},{"at":[3.7,0.9],"text":"f(x) = ⅓x²","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) If $c>1,$ the graph of $y=cf(x)$ is a vertical stretch of the graph of $y=f(x).$ (b) If $0<c<1,$ the graph of $y=cf(x)$ is a vertical compression of the graph of $y=f(x).$*

The horizontal scaling of a function occurs if we multiply the inputs $x$ by the same positive constant. For $c>0,$ the graph of the function $f(cx)$ is the graph of $f(x)$ scaled horizontally by a factor of $1/c.$ If $c>1,$ the graph of $f(cx)$ is the graph of $f(x)$ compressed horizontally. If $0<c<1,$ the graph of $f(cx)$ is the graph of $f(x)$ stretched horizontally. For example, consider the function $f(x)=\sqrt{2x}$ and evaluate $f$ at $x/2.$ Since $f(x/2)=\sqrt{x},$ the graph of $f(x)=\sqrt{2x}$ is the graph of $y=\sqrt{x}$ compressed horizontally. The graph of $y=\sqrt{x/2}$ is a horizontal stretch of the graph of $y=\sqrt{x}$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the dashed curve f(x) = √x and the solid curve f(x) = √(2x), both starting at the origin and rising to the right; √(2x) rises faster.","caption":"(a)","xMin":-2,"xMax":4.5,"yMin":-2,"yMax":5,"unit":26,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","a":1.4142135623730951,"from":0,"to":4,"arrows":false},{"kind":"sqrt","from":0,"to":4,"arrows":false,"dashed":true}],"texts":[{"at":[1.6,3.4],"text":"f(x) = √(2x)","italic":true,"anchor":"middle"},{"at":[3.0,0.55],"text":"f(x) = √x","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the dashed curve f(x) = √x and the solid curve f(x) = √(x/2), both starting at the origin and rising to the right; √(x/2) rises more slowly.","caption":"(b)","xMin":-2,"xMax":4.5,"yMin":-2,"yMax":5,"unit":26,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","a":0.7071067811865476,"from":0,"to":4,"arrows":false},{"kind":"sqrt","from":0,"to":4,"arrows":false,"dashed":true}],"texts":[{"at":[1.6,2.6],"text":"f(x) = √x","italic":true,"anchor":"middle"},{"at":[3.0,0.5],"text":"f(x) = √(x/2)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) If $c>1,$ the graph of $y=f(cx)$ is a horizontal compression of the graph of $y=f(x).$ (b) If $0<c<1,$ the graph of $y=f(cx)$ is a horizontal stretch of the graph of $y=f(x).$*

*Source note:* the source prints “by a factor of $c$” for the horizontal scaling of $f(cx)$ described above these graphs; that graph reaches each height at $1/c$ times the original distance from the $y$-axis, so the factor is $1/c.$

We have explored what happens to the graph of a function $f$ when we multiply $f$ by a constant $c>0$ to get a new function $cf(x).$ We have also discussed what happens to the graph of a function $f$ when we multiply the independent variable $x$ by $c>0$ to get a new function $f(cx).$ However, we have not addressed what happens to the graph of the function if the constant $c$ is negative. If we have a constant $c<0,$ we can write $c$ as a positive number multiplied by $-1;$ but, what kind of transformation do we get when we multiply the function or its argument by $-1?$ When we multiply all the outputs by $-1,$ we get a reflection about the $x$-axis. When we multiply all inputs by $-1,$ we get a reflection about the $y$-axis. For example, the graph of $f(x)=-(x^3+1)$ is the graph of $y=(x^3+1)$ reflected about the $x$-axis. The graph of $f(x)=(-x)^3+1$ is the graph of $y=x^3+1$ reflected about the $y$-axis (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the dashed cubic f(x) = x³ + 1, rising from the lower left through (−1, 0) and (0, 1) to the upper right, and the solid cubic f(x) = −(x³ + 1), its mirror image across the x-axis, falling from the upper left through (−1, 0) and (0, −1) to the lower right.","caption":"(a)","xMin":-3,"xMax":3,"yMin":-5,"yMax":6,"unit":24,"grid":false,"tickLabels":true,"cubics":[{"a":-1,"d":-1,"from":-1.91,"to":1.58,"arrows":false},{"a":1,"d":1,"from":-1.81,"to":1.71,"arrows":false,"dashed":true}],"texts":[{"at":[2.2,6.5],"text":"f(x) = x³ + 1","italic":true,"anchor":"middle"},{"at":[2.0,-5.7],"text":"f(x) = −(x³ + 1)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the dashed cubic f(x) = x³ + 1, rising from the lower left through (−1, 0) and (0, 1) to the upper right, and the solid cubic f(x) = (−x)³ + 1, its mirror image across the y-axis, falling from the upper left through (0, 1) and (1, 0) to the lower right.","caption":"(b)","xMin":-3,"xMax":3,"yMin":-5,"yMax":6,"unit":24,"grid":false,"tickLabels":true,"cubics":[{"a":-1,"d":1,"from":-1.71,"to":1.81,"arrows":false},{"a":1,"d":1,"from":-1.81,"to":1.71,"arrows":false,"dashed":true}],"texts":[{"at":[2.2,6.5],"text":"f(x) = x³ + 1","italic":true,"anchor":"middle"},{"at":[2.1,-5.8],"text":"f(x) = (−x)³ + 1","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) The graph of $y=-f(x)$ is the graph of $y=f(x)$ reflected about the $x$-axis. (b) The graph of $y=f(-x)$ is the graph of $y=f(x)$ reflected about the $y$-axis.*

If the graph of a function consists of more than one transformation of another graph, it is important to transform the graph in the correct order. Given a function $f(x),$ the graph of the related function $y=cf(a(x+b))+d$ can be obtained from the graph of $y=f(x)$ by performing the transformations in the following order.

1. Horizontal scaling of the graph of $y=f(x)$ by a factor of $1/\lvert a\rvert.$ If $a<0,$ reflect the graph about the $y$-axis.
2. Horizontal shift of the graph of $y=f(ax).$ If $b>0,$ shift left. If $b<0,$ shift right.
3. Vertical scaling of the graph of $y=f(a(x+b))$ by a factor of $\lvert c\rvert.$ If $c<0,$ reflect the graph about the $x$-axis.
4. Vertical shift of the graph of $y=cf(a(x+b)).$ If $d>0,$ shift up. If $d<0,$ shift down.

*Source note:* the source lists the horizontal shift before the horizontal scaling, and gives the scaling factor as $\lvert a\rvert.$ Shifting first gives $y=f(x+b),$ and scaling that graph gives $y=f(ax+b),$ not $y=f(a(x+b)),$ so the first two steps are exchanged here.

We can summarize the different transformations and their related effects on the graph of a function in the following table.

| **Transformation of $f$ $(c>0)$** | **Effect on the graph of $f$** |
| :--- | :--- |
| $f(x)+c$ | Vertical shift up $c$ units |
| $f(x)-c$ | Vertical shift down $c$ units |
| $f(x+c)$ | Shift left by $c$ units |
| $f(x-c)$ | Shift right by $c$ units |
| $cf(x)$ | Vertical stretch if $c>1;$ vertical compression if $0<c<1$ |
| $f(cx)$ | Horizontal stretch if $0<c<1;$ horizontal compression if $c>1$ |
| $-f(x)$ | Reflection about the $x$-axis |
| $f(-x)$ | Reflection about the $y$-axis |

*Transformations of Functions*

### Example: Transforming a Function

For each of the following functions, a. and b., sketch a graph by using a sequence of transformations of a well-known function.

a. $f(x)=-\lvert x+2\rvert-3$

b. $f(x)=3\sqrt{-x}+1$

**Solution**

a. Starting with the graph of $y=|x|,$ shift $2$ units to the left, reflect about the $x$-axis, and then shift down 3 units.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four V-shaped graphs. The starting function y = |x|, solid, has its corner at the origin and opens upward. The dashed y = |x + 2| is the same shape with its corner at (−2, 0). The dashed y = −|x + 2| opens downward from its corner at (−2, 0). The transformed function y = −|x + 2| − 3, solid, opens downward from its corner at (−2, −3).","xMin":-7,"xMax":7,"yMin":-7,"yMax":7,"unit":24,"grid":false,"tickLabels":true,"polylines":[{"through":[[-7,7],[0,0],[7,7]]},{"through":[[-7,5],[-2,0],[5,7]],"dashed":true},{"through":[[-7,-5],[-2,0],[5,-7]],"dashed":true},{"through":[[-6,-7],[-2,-3],[2,-7]]}],"texts":[{"at":[1.6,6.3],"text":"y = |x + 2|","italic":true,"anchor":"middle"},{"at":[4.2,3.2],"text":"y = |x|","italic":true,"anchor":"start"},{"at":[3.4,2.0],"text":"Starting function","anchor":"start"},{"at":[5.1,-4.4],"text":"y = −|x + 2|","italic":true,"anchor":"middle"},{"at":[-3.1,-6.6],"text":"y = −|x + 2| − 3","italic":true,"fontSize":12,"anchor":"middle"},{"at":[-3.1,-7.6],"text":"Transformed function","fontSize":12,"anchor":"middle"}]}
{{< /apfigure >}}

*The function $f(x)=-\lvert x+2\rvert-3$ can be viewed as a sequence of three transformations of the function $y=|x|.$*

b. Starting with the graph of $y=\sqrt{x},$ reflect about the $y$-axis, stretch the graph vertically by a factor of 3, and move up 1 unit.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four curves. The starting function y = √x, solid, rises from the origin to the right. The dashed y = √(−x) is its mirror image, rising from the origin to the left. The dashed f(x) = 3√(−x) rises to the left three times as steeply. The transformed function f(x) = 3√(−x) + 1, solid, is that curve moved up 1, starting at (0, 1).","xMin":-7,"xMax":7,"yMin":-2,"yMax":10,"unit":24,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","from":0,"to":7,"arrows":false}],"polylines":[{"through":[[-7.0,2.6458],[-6.9128,2.6292],[-6.8261,2.6127],[-6.74,2.5961],[-6.6544,2.5796],[-6.5693,2.5631],[-6.4848,2.5465],[-6.4009,2.53],[-6.3175,2.5135],[-6.2346,2.4969],[-6.1523,2.4804],[-6.0706,2.4639],[-5.9894,2.4473],[-5.9087,2.4308],[-5.8286,2.4142],[-5.749,2.3977],[-5.67,2.3812],[-5.5915,2.3646],[-5.5136,2.3481],[-5.4362,2.3316],[-5.3594,2.315],[-5.2831,2.2985],[-5.2073,2.282],[-5.1321,2.2654],[-5.0575,2.2489],[-4.9834,2.2324],[-4.9098,2.2158],[-4.8368,2.1993],[-4.7644,2.1827],[-4.6925,2.1662],[-4.6211,2.1497],[-4.5503,2.1331],[-4.48,2.1166],[-4.4103,2.1001],[-4.3411,2.0835],[-4.2725,2.067],[-4.2044,2.0505],[-4.1368,2.0339],[-4.0698,2.0174],[-4.0034,2.0008],[-3.9375,1.9843],[-3.8721,1.9678],[-3.8073,1.9512],[-3.7431,1.9347],[-3.6794,1.9182],[-3.6162,1.9016],[-3.5536,1.8851],[-3.4915,1.8686],[-3.43,1.852],[-3.369,1.8355],[-3.3086,1.819],[-3.2487,1.8024],[-3.1894,1.7859],[-3.1306,1.7693],[-3.0723,1.7528],[-3.0146,1.7363],[-2.9575,1.7197],[-2.9009,1.7032],[-2.8448,1.6867],[-2.7893,1.6701],[-2.7344,1.6536],[-2.68,1.6371],[-2.6261,1.6205],[-2.5728,1.604],[-2.52,1.5875],[-2.4678,1.5709],[-2.4161,1.5544],[-2.365,1.5378],[-2.3144,1.5213],[-2.2643,1.5048],[-2.2148,1.4882],[-2.1659,1.4717],[-2.1175,1.4552],[-2.0696,1.4386],[-2.0223,1.4221],[-1.9756,1.4056],[-1.9294,1.389],[-1.8837,1.3725],[-1.8386,1.3559],[-1.794,1.3394],[-1.75,1.3229],[-1.7065,1.3063],[-1.6636,1.2898],[-1.6212,1.2733],[-1.5794,1.2567],[-1.5381,1.2402],[-1.4973,1.2237],[-1.4571,1.2071],[-1.4175,1.1906],[-1.3784,1.1741],[-1.3398,1.1575],[-1.3018,1.141],[-1.2644,1.1244],[-1.2275,1.1079],[-1.1911,1.0914],[-1.1553,1.0748],[-1.12,1.0583],[-1.0853,1.0418],[-1.0511,1.0252],[-1.0175,1.0087],[-0.9844,0.9922],[-0.9518,0.9756],[-0.9198,0.9591],[-0.8884,0.9425],[-0.8575,0.926],[-0.8271,0.9095],[-0.7973,0.8929],[-0.7681,0.8764],[-0.7394,0.8599],[-0.7112,0.8433],[-0.6836,0.8268],[-0.6565,0.8103],[-0.63,0.7937],[-0.604,0.7772],[-0.5786,0.7607],[-0.5537,0.7441],[-0.5294,0.7276],[-0.5056,0.711],[-0.4823,0.6945],[-0.4596,0.678],[-0.4375,0.6614],[-0.4159,0.6449],[-0.3948,0.6284],[-0.3743,0.6118],[-0.3544,0.5953],[-0.335,0.5788],[-0.3161,0.5622],[-0.2978,0.5457],[-0.28,0.5292],[-0.2628,0.5126],[-0.2461,0.4961],[-0.23,0.4795],[-0.2144,0.463],[-0.1993,0.4465],[-0.1848,0.4299],[-0.1709,0.4134],[-0.1575,0.3969],[-0.1446,0.3803],[-0.1323,0.3638],[-0.1206,0.3473],[-0.1094,0.3307],[-0.0987,0.3142],[-0.0886,0.2976],[-0.079,0.2811],[-0.07,0.2646],[-0.0615,0.248],[-0.0536,0.2315],[-0.0462,0.215],[-0.0394,0.1984],[-0.0331,0.1819],[-0.0273,0.1654],[-0.0221,0.1488],[-0.0175,0.1323],[-0.0134,0.1158],[-0.0098,0.0992],[-0.0068,0.0827],[-0.0044,0.0661],[-0.0025,0.0496],[-0.0011,0.0331],[-0.0003,0.0165],[0.0,0.0]],"dashed":true},{"through":[[-7.0,7.9373],[-6.9128,7.8876],[-6.8261,7.838],[-6.74,7.7884],[-6.6544,7.7388],[-6.5693,7.6892],[-6.4848,7.6396],[-6.4009,7.59],[-6.3175,7.5404],[-6.2346,7.4908],[-6.1523,7.4412],[-6.0706,7.3916],[-5.9894,7.342],[-5.9087,7.2924],[-5.8286,7.2427],[-5.749,7.1931],[-5.67,7.1435],[-5.5915,7.0939],[-5.5136,7.0443],[-5.4362,6.9947],[-5.3594,6.9451],[-5.2831,6.8955],[-5.2073,6.8459],[-5.1321,6.7963],[-5.0575,6.7467],[-4.9834,6.6971],[-4.9098,6.6475],[-4.8368,6.5978],[-4.7644,6.5482],[-4.6925,6.4986],[-4.6211,6.449],[-4.5503,6.3994],[-4.48,6.3498],[-4.4103,6.3002],[-4.3411,6.2506],[-4.2725,6.201],[-4.2044,6.1514],[-4.1368,6.1018],[-4.0698,6.0522],[-4.0034,6.0025],[-3.9375,5.9529],[-3.8721,5.9033],[-3.8073,5.8537],[-3.7431,5.8041],[-3.6794,5.7545],[-3.6162,5.7049],[-3.5536,5.6553],[-3.4915,5.6057],[-3.43,5.5561],[-3.369,5.5065],[-3.3086,5.4569],[-3.2487,5.4073],[-3.1894,5.3576],[-3.1306,5.308],[-3.0723,5.2584],[-3.0146,5.2088],[-2.9575,5.1592],[-2.9009,5.1096],[-2.8448,5.06],[-2.7893,5.0104],[-2.7344,4.9608],[-2.68,4.9112],[-2.6261,4.8616],[-2.5728,4.812],[-2.52,4.7624],[-2.4678,4.7127],[-2.4161,4.6631],[-2.365,4.6135],[-2.3144,4.5639],[-2.2643,4.5143],[-2.2148,4.4647],[-2.1659,4.4151],[-2.1175,4.3655],[-2.0696,4.3159],[-2.0223,4.2663],[-1.9756,4.2167],[-1.9294,4.1671],[-1.8837,4.1175],[-1.8386,4.0678],[-1.794,4.0182],[-1.75,3.9686],[-1.7065,3.919],[-1.6636,3.8694],[-1.6212,3.8198],[-1.5794,3.7702],[-1.5381,3.7206],[-1.4973,3.671],[-1.4571,3.6214],[-1.4175,3.5718],[-1.3784,3.5222],[-1.3398,3.4725],[-1.3018,3.4229],[-1.2644,3.3733],[-1.2275,3.3237],[-1.1911,3.2741],[-1.1553,3.2245],[-1.12,3.1749],[-1.0853,3.1253],[-1.0511,3.0757],[-1.0175,3.0261],[-0.9844,2.9765],[-0.9518,2.9269],[-0.9198,2.8773],[-0.8884,2.8276],[-0.8575,2.778],[-0.8271,2.7284],[-0.7973,2.6788],[-0.7681,2.6292],[-0.7394,2.5796],[-0.7112,2.53],[-0.6836,2.4804],[-0.6565,2.4308],[-0.63,2.3812],[-0.604,2.3316],[-0.5786,2.282],[-0.5537,2.2324],[-0.5294,2.1827],[-0.5056,2.1331],[-0.4823,2.0835],[-0.4596,2.0339],[-0.4375,1.9843],[-0.4159,1.9347],[-0.3948,1.8851],[-0.3743,1.8355],[-0.3544,1.7859],[-0.335,1.7363],[-0.3161,1.6867],[-0.2978,1.6371],[-0.28,1.5875],[-0.2628,1.5378],[-0.2461,1.4882],[-0.23,1.4386],[-0.2144,1.389],[-0.1993,1.3394],[-0.1848,1.2898],[-0.1709,1.2402],[-0.1575,1.1906],[-0.1446,1.141],[-0.1323,1.0914],[-0.1206,1.0418],[-0.1094,0.9922],[-0.0987,0.9425],[-0.0886,0.8929],[-0.079,0.8433],[-0.07,0.7937],[-0.0615,0.7441],[-0.0536,0.6945],[-0.0462,0.6449],[-0.0394,0.5953],[-0.0331,0.5457],[-0.0273,0.4961],[-0.0221,0.4465],[-0.0175,0.3969],[-0.0134,0.3473],[-0.0098,0.2976],[-0.0068,0.248],[-0.0044,0.1984],[-0.0025,0.1488],[-0.0011,0.0992],[-0.0003,0.0496],[0.0,0.0]],"dashed":true},{"through":[[-7.0,8.9373],[-6.9128,8.8876],[-6.8261,8.838],[-6.74,8.7884],[-6.6544,8.7388],[-6.5693,8.6892],[-6.4848,8.6396],[-6.4009,8.59],[-6.3175,8.5404],[-6.2346,8.4908],[-6.1523,8.4412],[-6.0706,8.3916],[-5.9894,8.342],[-5.9087,8.2924],[-5.8286,8.2427],[-5.749,8.1931],[-5.67,8.1435],[-5.5915,8.0939],[-5.5136,8.0443],[-5.4362,7.9947],[-5.3594,7.9451],[-5.2831,7.8955],[-5.2073,7.8459],[-5.1321,7.7963],[-5.0575,7.7467],[-4.9834,7.6971],[-4.9098,7.6475],[-4.8368,7.5978],[-4.7644,7.5482],[-4.6925,7.4986],[-4.6211,7.449],[-4.5503,7.3994],[-4.48,7.3498],[-4.4103,7.3002],[-4.3411,7.2506],[-4.2725,7.201],[-4.2044,7.1514],[-4.1368,7.1018],[-4.0698,7.0522],[-4.0034,7.0025],[-3.9375,6.9529],[-3.8721,6.9033],[-3.8073,6.8537],[-3.7431,6.8041],[-3.6794,6.7545],[-3.6162,6.7049],[-3.5536,6.6553],[-3.4915,6.6057],[-3.43,6.5561],[-3.369,6.5065],[-3.3086,6.4569],[-3.2487,6.4073],[-3.1894,6.3576],[-3.1306,6.308],[-3.0723,6.2584],[-3.0146,6.2088],[-2.9575,6.1592],[-2.9009,6.1096],[-2.8448,6.06],[-2.7893,6.0104],[-2.7344,5.9608],[-2.68,5.9112],[-2.6261,5.8616],[-2.5728,5.812],[-2.52,5.7624],[-2.4678,5.7127],[-2.4161,5.6631],[-2.365,5.6135],[-2.3144,5.5639],[-2.2643,5.5143],[-2.2148,5.4647],[-2.1659,5.4151],[-2.1175,5.3655],[-2.0696,5.3159],[-2.0223,5.2663],[-1.9756,5.2167],[-1.9294,5.1671],[-1.8837,5.1175],[-1.8386,5.0678],[-1.794,5.0182],[-1.75,4.9686],[-1.7065,4.919],[-1.6636,4.8694],[-1.6212,4.8198],[-1.5794,4.7702],[-1.5381,4.7206],[-1.4973,4.671],[-1.4571,4.6214],[-1.4175,4.5718],[-1.3784,4.5222],[-1.3398,4.4725],[-1.3018,4.4229],[-1.2644,4.3733],[-1.2275,4.3237],[-1.1911,4.2741],[-1.1553,4.2245],[-1.12,4.1749],[-1.0853,4.1253],[-1.0511,4.0757],[-1.0175,4.0261],[-0.9844,3.9765],[-0.9518,3.9269],[-0.9198,3.8773],[-0.8884,3.8276],[-0.8575,3.778],[-0.8271,3.7284],[-0.7973,3.6788],[-0.7681,3.6292],[-0.7394,3.5796],[-0.7112,3.53],[-0.6836,3.4804],[-0.6565,3.4308],[-0.63,3.3812],[-0.604,3.3316],[-0.5786,3.282],[-0.5537,3.2324],[-0.5294,3.1827],[-0.5056,3.1331],[-0.4823,3.0835],[-0.4596,3.0339],[-0.4375,2.9843],[-0.4159,2.9347],[-0.3948,2.8851],[-0.3743,2.8355],[-0.3544,2.7859],[-0.335,2.7363],[-0.3161,2.6867],[-0.2978,2.6371],[-0.28,2.5875],[-0.2628,2.5378],[-0.2461,2.4882],[-0.23,2.4386],[-0.2144,2.389],[-0.1993,2.3394],[-0.1848,2.2898],[-0.1709,2.2402],[-0.1575,2.1906],[-0.1446,2.141],[-0.1323,2.0914],[-0.1206,2.0418],[-0.1094,1.9922],[-0.0987,1.9425],[-0.0886,1.8929],[-0.079,1.8433],[-0.07,1.7937],[-0.0615,1.7441],[-0.0536,1.6945],[-0.0462,1.6449],[-0.0394,1.5953],[-0.0331,1.5457],[-0.0273,1.4961],[-0.0221,1.4465],[-0.0175,1.3969],[-0.0134,1.3473],[-0.0098,1.2976],[-0.0068,1.248],[-0.0044,1.1984],[-0.0025,1.1488],[-0.0011,1.0992],[-0.0003,1.0496],[0.0,1.0]]}],"texts":[{"at":[-1.3,9.8],"text":"Transformed function","anchor":"end"},{"at":[-1.3,8.7],"text":"f(x) = 3√(−x) + 1","italic":true,"anchor":"end"},{"at":[-5.6,5.4],"text":"f(x) = 3√(−x)","italic":true,"anchor":"middle"},{"at":[-4.5,2.8],"text":"y = √(−x)","italic":true,"anchor":"middle"},{"at":[5.2,3.0],"text":"y = √x","italic":true,"anchor":"middle"},{"at":[4.6,0.9],"text":"Starting function","anchor":"middle"}]}
{{< /apfigure >}}

*The function $f(x)=3\sqrt{-x}+1$ can be viewed as a sequence of three transformations of the function $y=\sqrt{x}.$*

{{< multiplechoice
  question="Describe how the function $f(x)=-(x+1)^2-4$ can be graphed using the graph of $y=x^2$ and a sequence of transformations."
  answer="Shift the graph $y=x^2$ to the left 1 unit, reflect about the $x$-axis, then shift down 4 units."
  hint="Use the table of transformations above, and take the transformations in the order the list before it gives."
>}}
Shift the graph $y=x^2$ to the right 1 unit, reflect about the $x$-axis, then shift down 4 units.
Shift the graph $y=x^2$ to the left 1 unit, reflect about the $y$-axis, then shift down 4 units.
Shift the graph $y=x^2$ to the left 1 unit, reflect about the $x$-axis, then shift down 4 units.
Shift the graph $y=x^2$ to the left 1 unit, reflect about the $x$-axis, then shift up 4 units.
{{< /multiplechoice >}}

## Key concepts

- The power function $f(x)=x^n$ is an even function if $n$ is even and $n\ne0,$ and it is an odd function if $n$ is odd.
- The root function $f(x)=x^{1/n}$ has the domain $[0,\infty)$ if $n$ is even and the domain $(-\infty,\infty)$ if $n$ is odd. If $n$ is odd, then $f(x)=x^{1/n}$ is an odd function.
- The domain of the rational function $f(x)=p(x)/q(x),$ where $p(x)$ and $q(x)$ are polynomial functions, is the set of $x$ such that $q(x)\ne0.$
- Functions that involve the basic operations of addition, subtraction, multiplication, division, and powers are algebraic functions. All other functions are transcendental. Trigonometric, exponential, and logarithmic functions are examples of transcendental functions.
- A polynomial function $f$ with degree $n\ge1$ satisfies $f(x)\to\pm\infty$ as $x\to\pm\infty.$ The sign of the output as $x\to\infty$ depends on the sign of the leading coefficient only; the sign as $x\to-\infty$ depends on the sign of the leading coefficient and on whether $n$ is even or odd.
- Vertical and horizontal shifts, vertical and horizontal scalings, and reflections about the $x$- and $y$-axes are examples of transformations of functions.

*Source note:* in the key concept on polynomials, the source prints that the sign of the output as $x\to\infty$ depends on “the leading coefficient only and on whether $n$ is even or odd”; the parity of $n$ matters only as $x\to-\infty.$

## Key equations

| | |
| :--- | :--- |
| **Point-slope equation of a line** | $y-y_1=m(x-x_1)$ |
| **Slope-intercept form of a line** | $y=mx+b$ |
| **Standard form of a line** | $ax+by=c$ |
| **Polynomial function** | $f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$ |

## Key terms

- **algebraic function** — a function involving any combination of only the basic operations of addition, subtraction, multiplication, division, powers, and roots applied to an input variable $x$
- **cubic function** — a polynomial of degree 3; that is, a function of the form $f(x)=ax^3+bx^2+cx+d,$ where $a\ne0$
- **degree** — for a polynomial function, the value of the largest exponent of any term
- **linear function** — a function that can be written in the form $f(x)=mx+b$
- **logarithmic function** — a function of the form $f(x)=\log_b(x)$ for some base $b>0,$ $b\ne1$ such that $y=\log_b(x)$ if and only if $b^y=x$
- **mathematical model** — a method of simulating real-life situations with mathematical equations
- **piecewise-defined function** — a function that is defined differently on different parts of its domain
- **point-slope equation** — equation of a linear function indicating its slope and a point on the graph of the function
- **polynomial function** — a function of the form $f(x)=a_nx^n+a_{n-1}x^{n-1}+\ldots+a_1x+a_0$
- **power function** — a function of the form $f(x)=ax^b,$ where $a$ and $b$ are any real numbers
- **quadratic function** — a polynomial of degree 2; that is, a function of the form $f(x)=ax^2+bx+c$ where $a\ne0$
- **rational function** — a function of the form $f(x)=p(x)/q(x),$ where $p(x)$ and $q(x)$ are polynomials
- **root function** — a function of the form $f(x)=x^{1/n}$ for any integer $n\ge2$
- **slope** — the change in $y$ for each unit change in $x$
- **slope-intercept form** — equation of a linear function indicating its slope and $y$-intercept
- **transcendental function** — a function that cannot be expressed by a combination of basic arithmetic operations
- **transformation of a function** — a shift, scaling, or reflection of a function

*Source note:* the source’s key term for a power function reads “$f(x)=x^n$ for any positive integer $n\ge1$”; the definition in the section allows any real coefficient and exponent, and the key term follows it.

## Practice

### Calculate the slope of a linear function and interpret its meaning

{{< fillin
  question="For the pair of points $(-2,4)$ and $(1,1),$ find the slope of the line passing through the points."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Divide the change in $y$ by the change in $x$ between the two points."
>}}

{{< multiplechoice
  question="For the pair of points $(-2,4)$ and $(1,1),$ indicate whether the line passing through the points is increasing, decreasing, horizontal, or vertical."
  answer="decreasing"
  hint="Read the sign of the slope, or compare the heights of the two points from left to right."
>}}
increasing
decreasing
horizontal
vertical
{{< /multiplechoice >}}

{{< fillin
  question="Write the equation of the line satisfying the given conditions in slope-intercept form: $x$-intercept $=5$ and $y$-intercept $=-3.$"
  answer="y=\frac{3}{5}x-3"
  answerForm="slope-intercept-form"
  answerDisplay="$y=\tfrac{3}{5}x-3$"
  hint="Turn the two intercepts into the points $(5,0)$ and $(0,-3),$ find the slope between them, and use the $y$-intercept as $b.$"
>}}

{{< fillin
  question="For the linear equation $2x+3y=6,$ give the slope $m$ and $y$-intercept $b,$ if any. Enter the slope and the $y$-intercept, separated by a comma."
  answer="-\frac{2}{3},2"
  answerForm="lowest-terms"
  answerDisplay="$m=-\tfrac{2}{3},$ $b=2$"
  hint="Solve the equation for $y$ and read $m$ and $b$ off $y=mx+b.$"
>}}

A family bakery makes cupcakes and sells them at local outdoor festivals. For a music festival, there is a fixed cost of \$125 to set up a cupcake stand. The owner estimates that it costs \$0.75 to make each cupcake. The owner is interested in determining the total cost $C$ as a function of number of cupcakes made.

{{< fillin
  question="Find a linear function that relates cost $C$ to $x,$ the number of cupcakes made."
  answer="C=0.75x+125"
  answerForm="slope-intercept-form"
  answerDisplay="$C=0.75x+125$"
  hint="The cost per cupcake is the slope, and the fixed cost is the value when no cupcakes are made."
>}}

{{< fillin
  question="Find the cost to bake 160 cupcakes."
  answer="245"
  answerForm="decimal"
  answerDisplay="\$245"
  hint="Substitute the number of cupcakes into the cost function."
>}}

{{< fillin
  question="If the owner sells the cupcakes for \$1.50 apiece, how many cupcakes does she need to sell to start making profit? (*Hint*: Use the INTERSECTION function on a calculator to find this number.)"
  answer="167"
  answerForm="decimal"
  answerDisplay="$167$ cupcakes"
  hint="Find where the revenue line $1.50x$ meets the cost line, then take the first whole number of cupcakes past that point."
>}}

### Recognize the degree of a polynomial

{{< fillin
  question="For the polynomial $f(x)=2x^2-3x-5,$ find the degree."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Find the largest exponent on $x$ in any term."
>}}

{{< fillin
  question="For the polynomial $f(x)=\tfrac{1}{2}x^2-1,$ find the degree."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Find the largest exponent on $x$ in any term."
>}}

{{< fillin
  question="For the polynomial $f(x)=3x-x^3,$ find the degree."
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
  hint="Find the largest exponent on $x$ in any term, wherever that term is written."
>}}

### Find the roots of a quadratic polynomial

{{< fillin
  question="For the polynomial $f(x)=2x^2-3x-5,$ find the zeros, if any. Enter the zeros separated by commas."
  answer="\frac{5}{2},-1"
  answerMode="unordered"
  answerForm="lowest-terms"
  answerDisplay="$\tfrac{5}{2},$ $-1$"
  hint="Factor the quadratic, or use the quadratic formula."
>}}

{{< fillin
  question="For the polynomial $f(x)=\tfrac{1}{2}x^2-1,$ find the zeros, if any. Enter the zeros separated by commas."
  answer="-\sqrt{2},\sqrt{2}"
  answerMode="unordered"
  answerForm="simplified-radical"
  answerDisplay="$\pm\sqrt{2}$"
  hint="Set $f(x)=0,$ solve for $x^2,$ and take both square roots."
>}}

{{< fillin
  question="For the polynomial $f(x)=3x-x^3,$ find the zeros, if any. Enter the zeros separated by commas."
  answer="0,-\sqrt{3},\sqrt{3}"
  answerMode="unordered"
  answerForm="simplified-radical"
  answerDisplay="$0,$ $\pm\sqrt{3}$"
  hint="Factor out $x$ first, then find the zeros of the quadratic factor that remains."
>}}

### Describe the graphs of basic odd and even polynomial functions

{{< fillin
  question="For the polynomial $f(x)=2x^2-3x-5,$ find the $y$-intercept(s), if any. Enter its $y$-value."
  answer="-5"
  answerForm="decimal"
  answerDisplay="$-5$"
  hint="Evaluate the polynomial at $x=0.$"
>}}

{{< multiplechoice
  question="For the polynomial $f(x)=2x^2-3x-5,$ use the leading coefficient to determine the graph’s end behavior."
  answer="As $x\to\pm\infty,$ $y\to\infty$"
  hint="Look at the sign of the leading coefficient and whether the degree is even or odd."
>}}
As $x\to\pm\infty,$ $y\to\infty$
As $x\to\pm\infty,$ $y\to-\infty$
As $x\to-\infty,$ $y\to-\infty$ and $x\to\infty,$ $y\to\infty$
As $x\to-\infty,$ $y\to\infty$ and $x\to\infty,$ $y\to-\infty$
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the polynomial $f(x)=2x^2-3x-5,$ determine algebraically whether the polynomial is even, odd, or neither."
  answer="neither"
  hint="Compute $f(-x)$ and compare it with $f(x)$ and with $-f(x).$"
>}}
even
odd
neither
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the polynomial $f(x)=\tfrac{1}{2}x^2-1,$ determine algebraically whether the polynomial is even, odd, or neither."
  answer="even"
  hint="Compute $f(-x)$ and compare it with $f(x)$ and with $-f(x).$"
>}}
even
odd
neither
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the polynomial $f(x)=3x-x^3,$ use the leading coefficient to determine the graph’s end behavior."
  answer="As $x\to-\infty,$ $y\to\infty$ and $x\to\infty,$ $y\to-\infty$"
  hint="Write the polynomial with its highest power first, then look at the sign of that term’s coefficient and whether the degree is even or odd."
>}}
As $x\to\pm\infty,$ $y\to\infty$
As $x\to\pm\infty,$ $y\to-\infty$
As $x\to-\infty,$ $y\to-\infty$ and $x\to\infty,$ $y\to\infty$
As $x\to-\infty,$ $y\to\infty$ and $x\to\infty,$ $y\to-\infty$
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the polynomial $f(x)=3x-x^3,$ determine algebraically whether the polynomial is even, odd, or neither."
  answer="odd"
  hint="Compute $f(-x)$ and compare it with $f(x)$ and with $-f(x).$"
>}}
even
odd
neither
{{< /multiplechoice >}}

### Identify a rational function

{{< multiplechoice
  question="Is $f(x)=3x^2-1$ a rational function?"
  answer="yes"
  hint="Ask whether $f$ can be written in the form $p(x)/q(x),$ where $p(x)$ and $q(x)$ are polynomials."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is $f(x)=\tfrac{\sqrt{x}+1}{x^2-3}$ a rational function?"
  answer="no"
  hint="Check whether the numerator and the denominator are each a polynomial."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Find the domain of the function $f(x)=\tfrac{x+1}{x^2-9}.$ Enter the domain in interval notation."
  answer="(-\infty,-3)\cup(-3,3)\cup(3,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,-3)\cup(-3,3)\cup(3,\infty)$"
  hint="Find the values of $x$ that make the denominator zero and leave them out."
>}}

### Describe the graphs of power and root functions

{{< multiplechoice
  question="Determine whether the statement is true or false: $g(x)=\sqrt[3]{x}$ is an odd root function."
  answer="true"
  hint="Write $g$ in the form $x^{1/n}$ and look at $n.$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the statement is true or false: A function of the form $f(x)=x^b,$ where $b$ is a real valued constant, is an exponential function."
  answer="false"
  hint="Compare where the variable sits in $x^b$ with where it sits in the form $b^x$ of an exponential function."
>}}
true
false
{{< /multiplechoice >}}

### Explain the difference between algebraic and transcendental functions

{{< multiplechoice
  question="Classify the function $f(x)=\tfrac{\sqrt[3]{x^2-1}}{x+5}$ as algebraic or transcendental."
  answer="algebraic"
  hint="Ask whether the formula uses only addition, subtraction, multiplication, division, rational powers, and roots."
>}}
algebraic
transcendental
{{< /multiplechoice >}}

{{< multiplechoice
  question="Classify the function $f(x)=3^x+x^2$ as algebraic or transcendental."
  answer="transcendental"
  hint="Ask whether the formula uses only addition, subtraction, multiplication, division, rational powers, and roots."
>}}
algebraic
transcendental
{{< /multiplechoice >}}

### Graph a piecewise-defined function

{{< fillin
  question="For the piecewise-defined function $f(x)=\begin{cases}x^2-3, & x<0\\ 4x-3, & x\ge0\end{cases},$ evaluate $f(-4).$"
  answer="13"
  answerForm="decimal"
  answerDisplay="$13$"
  hint="Decide which interval $x=-4$ falls in, then use that piece’s formula."
>}}

{{< fillin
  question="For the piecewise-defined function $f(x)=\begin{cases}x^2-3, & x<0\\ 4x-3, & x\ge0\end{cases},$ evaluate $f(0).$"
  answer="-3"
  answerForm="decimal"
  answerDisplay="$-3$"
  hint="Check which piece’s condition includes $x=0$ itself, then use that formula."
>}}

{{< fillin
  question="For the piecewise-defined function $f(x)=\begin{cases}x^2-3, & x<0\\ 4x-3, & x\ge0\end{cases},$ evaluate $f(2).$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$5$"
  hint="Decide which interval $x=2$ falls in, then use that piece’s formula."
>}}

{{< fillin
  question="For the piecewise-defined function $g(x)=\begin{cases}\tfrac{3}{x-2}, & x\ne2\\ 4, & x=2\end{cases},$ evaluate $g(0).$"
  answer="-\frac{3}{2}"
  answerForm="lowest-terms"
  answerDisplay="$-\tfrac{3}{2}$"
  hint="Decide which piece applies at $x=0,$ then substitute."
>}}

{{< fillin
  question="For the piecewise-defined function $g(x)=\begin{cases}\tfrac{3}{x-2}, & x\ne2\\ 4, & x=2\end{cases},$ evaluate $g(-4).$"
  answer="-\frac{1}{2}"
  answerForm="lowest-terms"
  answerDisplay="$-\tfrac{1}{2}$"
  hint="Decide which piece applies at $x=-4,$ then substitute and reduce."
>}}

{{< fillin
  question="For the piecewise-defined function $g(x)=\begin{cases}\tfrac{3}{x-2}, & x\ne2\\ 4, & x=2\end{cases},$ evaluate $g(2).$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$"
  hint="Check which piece’s condition holds at $x=2$ itself."
>}}

### Sketch the graph of a function that has been shifted, stretched, or reflected from its initial graph position

{{< graphplot
  question="Use the graph of $f(x)=x^2$ to graph the transformed function $g(x)=(x+3)^2+1.$"
  answerDisplay="The parabola $g(x)=(x+3)^2+1,$ opening upward with its lowest point at $(-3,1)$"
  ariaLabel="A blank coordinate grid from −7 to 7 on both axes."
  hint="Start from the lowest point of $y=x^2$ at the origin and move it the way the $+3$ inside and the $+1$ outside say."
>}}
{"answer": {"quadratic": {"a": 1, "b": 6, "c": 10}, "plotPoints": 3}, "grid": {"xMin": -7, "xMax": 7, "yMin": -7, "yMax": 7}}
{{< /graphplot >}}

{{< multiplechoice
  question="Use the graph of $f(x)=\sqrt{x}$ to graph the transformed function $g(x)=-\sqrt{x}-1.$ Which graph is the graph of $g$?"
  mode="graph"
  answerIndex="2"
  hint="Apply the reflection and then the shift to a few points of $y=\sqrt{x},$ such as $(0,0),$ $(1,1),$ $(4,2).$"
>}}
{"xMin":-10,"xMax":10,"yMin":-5,"yMax":5,"xUnit":13,"yUnit":20,"grid":true,"tickLabels":true,"xTickStep":2,"ariaLabel":"A curve starting at (0, 1) and falling to the right, through (1, 0), (4, −1), and (9, −2).","curves":[{"kind":"sqrt","a":-1,"k":1,"from":0,"to":10,"arrows":false}]}
===OPT===
{"xMin":-10,"xMax":10,"yMin":-5,"yMax":5,"xUnit":13,"yUnit":20,"grid":true,"tickLabels":true,"xTickStep":2,"ariaLabel":"A curve starting at (0, −1) and rising to the left, through (−1, 0), (−4, 1), and (−9, 2).","polylines":[{"through":[[-10.0,2.1623],[-9.8754,2.1425],[-9.7516,2.1227],[-9.6285,2.103],[-9.5062,2.0832],[-9.3848,2.0635],[-9.2641,2.0437],[-9.1441,2.0239],[-9.025,2.0042],[-8.9066,1.9844],[-8.7891,1.9646],[-8.6723,1.9449],[-8.5563,1.9251],[-8.441,1.9053],[-8.3266,1.8856],[-8.2129,1.8658],[-8.1,1.846],[-7.9879,1.8263],[-7.8766,1.8065],[-7.766,1.7868],[-7.6562,1.767],[-7.5473,1.7472],[-7.4391,1.7275],[-7.3316,1.7077],[-7.225,1.6879],[-7.1191,1.6682],[-7.0141,1.6484],[-6.9098,1.6286],[-6.8062,1.6089],[-6.7035,1.5891],[-6.6016,1.5694],[-6.5004,1.5496],[-6.4,1.5298],[-6.3004,1.5101],[-6.2016,1.4903],[-6.1035,1.4705],[-6.0063,1.4508],[-5.9098,1.431],[-5.8141,1.4112],[-5.7191,1.3915],[-5.625,1.3717],[-5.5316,1.3519],[-5.4391,1.3322],[-5.3473,1.3124],[-5.2562,1.2927],[-5.166,1.2729],[-5.0766,1.2531],[-4.9879,1.2334],[-4.9,1.2136],[-4.8129,1.1938],[-4.7266,1.1741],[-4.641,1.1543],[-4.5563,1.1345],[-4.4723,1.1148],[-4.3891,1.095],[-4.3066,1.0752],[-4.225,1.0555],[-4.1441,1.0357],[-4.0641,1.016],[-3.9848,0.9962],[-3.9062,0.9764],[-3.8285,0.9567],[-3.7516,0.9369],[-3.6754,0.9171],[-3.6,0.8974],[-3.5254,0.8776],[-3.4516,0.8578],[-3.3785,0.8381],[-3.3062,0.8183],[-3.2348,0.7985],[-3.1641,0.7788],[-3.0941,0.759],[-3.025,0.7393],[-2.9566,0.7195],[-2.8891,0.6997],[-2.8223,0.68],[-2.7563,0.6602],[-2.691,0.6404],[-2.6266,0.6207],[-2.5629,0.6009],[-2.5,0.5811],[-2.4379,0.5614],[-2.3766,0.5416],[-2.316,0.5218],[-2.2563,0.5021],[-2.1973,0.4823],[-2.1391,0.4626],[-2.0816,0.4428],[-2.025,0.423],[-1.9691,0.4033],[-1.9141,0.3835],[-1.8598,0.3637],[-1.8062,0.344],[-1.7535,0.3242],[-1.7016,0.3044],[-1.6504,0.2847],[-1.6,0.2649],[-1.5504,0.2451],[-1.5016,0.2254],[-1.4535,0.2056],[-1.4062,0.1859],[-1.3598,0.1661],[-1.3141,0.1463],[-1.2691,0.1266],[-1.225,0.1068],[-1.1816,0.087],[-1.1391,0.0673],[-1.0973,0.0475],[-1.0563,0.0277],[-1.016,0.008],[-0.9766,-0.0118],[-0.9379,-0.0316],[-0.9,-0.0513],[-0.8629,-0.0711],[-0.8266,-0.0908],[-0.791,-0.1106],[-0.7563,-0.1304],[-0.7223,-0.1501],[-0.6891,-0.1699],[-0.6566,-0.1897],[-0.625,-0.2094],[-0.5941,-0.2292],[-0.5641,-0.249],[-0.5348,-0.2687],[-0.5063,-0.2885],[-0.4785,-0.3083],[-0.4516,-0.328],[-0.4254,-0.3478],[-0.4,-0.3675],[-0.3754,-0.3873],[-0.3516,-0.4071],[-0.3285,-0.4268],[-0.3062,-0.4466],[-0.2848,-0.4664],[-0.2641,-0.4861],[-0.2441,-0.5059],[-0.225,-0.5257],[-0.2066,-0.5454],[-0.1891,-0.5652],[-0.1723,-0.585],[-0.1562,-0.6047],[-0.141,-0.6245],[-0.1266,-0.6442],[-0.1129,-0.664],[-0.1,-0.6838],[-0.0879,-0.7035],[-0.0766,-0.7233],[-0.066,-0.7431],[-0.0562,-0.7628],[-0.0473,-0.7826],[-0.0391,-0.8024],[-0.0316,-0.8221],[-0.025,-0.8419],[-0.0191,-0.8617],[-0.0141,-0.8814],[-0.0098,-0.9012],[-0.0063,-0.9209],[-0.0035,-0.9407],[-0.0016,-0.9605],[-0.0004,-0.9802],[0.0,-1.0]]}]}
===OPT===
{"xMin":-10,"xMax":10,"yMin":-5,"yMax":5,"xUnit":13,"yUnit":20,"grid":true,"tickLabels":true,"xTickStep":2,"ariaLabel":"A curve starting at (0, −1) and falling to the right, through (1, −2), (4, −3), and (9, −4).","curves":[{"kind":"sqrt","a":-1,"k":-1,"from":0,"to":10,"arrows":false}]}
===OPT===
{"xMin":-10,"xMax":10,"yMin":-5,"yMax":5,"xUnit":13,"yUnit":20,"grid":true,"tickLabels":true,"xTickStep":2,"ariaLabel":"A curve starting at (−1, 0) and falling to the right, through (0, −1), (3, −2), and (8, −3).","curves":[{"kind":"sqrt","a":-1,"h":-1,"from":-1,"to":10,"arrows":false}]}
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"On a grid, the graph of y = f(x): a line segment rising from (−3, 0) to (−1, 2), a horizontal segment from (−1, 2) to (1, 2), and a segment falling from (1, 2) to (3, 0).","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":24,"grid":true,"tickLabels":true,"polylines":[{"through":[[-3,0],[-1,2],[1,2],[3,0]]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the graph of $y=f(x)$ above to graph the transformed function $g(x)=f(x-1)+2.$ Which graph is the graph of $g$?"
  mode="graph"
  answerIndex="0"
  hint="Move every corner point of the graph of $f$ horizontally by the amount inside the parentheses and vertically by the amount outside, minding the sign of each."
>}}
{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":20,"grid":true,"tickLabels":true,"ariaLabel":"A graph of the same shape as f: segments joining (−2, 2), (0, 4), (2, 4), (4, 2).","polylines":[{"through":[[-2,2],[0,4],[2,4],[4,2]]}]}
===OPT===
{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":20,"grid":true,"tickLabels":true,"ariaLabel":"A graph of the same shape as f: segments joining (−4, 2), (−2, 4), (0, 4), (2, 2).","polylines":[{"through":[[-4,2],[-2,4],[0,4],[2,2]]}]}
===OPT===
{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":20,"grid":true,"tickLabels":true,"ariaLabel":"A graph of the same shape as f: segments joining (−2, −2), (0, 0), (2, 0), (4, −2).","polylines":[{"through":[[-2,-2],[0,0],[2,0],[4,-2]]}]}
===OPT===
{"xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":20,"grid":true,"tickLabels":true,"ariaLabel":"A graph of the same shape as f: segments joining (−4, −2), (−2, 0), (0, 0), (2, −2).","polylines":[{"through":[[-4,-2],[-2,0],[0,0],[2,-2]]}]}
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 1.2: Basic Classes of Functions](https://openstax.org/books/calculus-volume-1/pages/1-2-basic-classes-of-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph, including the graphs in the worked solutions, is recreated as an apfigure spec on the source window; tick labels are added where the source draws unlabeled ticks, the axis titles of the applied graphs are set beside the vertical axis letter and below the horizontal axis, and the parking-fee graph’s broken $y$-axis is drawn whole from $0.$ The graph of $f(x)=2x^2-12x+18$ in the end-behavior figure is drawn as the PDF prints it, touching the $x$-axis at $(3,0).$ In the checkpoint that asks for a sketch of a piecewise-defined function, the source’s answer graph draws the piece $x+2$ with slope $3/2;$ the page draws it from the formula and says so in a source note. The curves $\sqrt[4]{x}$ and $\sqrt[5]{x},$ which have no primitive, and the reflected square roots are sampled from their formulas. Side-by-side panels are set one under the other, the two-row data table and the transformations table are Markdown tables, and cross-references to numbered figures, tables, and examples are reworded to point to them in place; the subsections of Polynomials stand as sections of their own. Each checkpoint is an interactive component: the domain and range of Checkpoints 1.11 and 1.12, which the source states in set-builder notation, are asked in interval notation; the checkpoint that asks for a sketch of a piecewise-defined function is one multiple choice among its graph and two graphs a misread reaches; the mailing-cost function and the description of a sequence of transformations are each one multiple choice among complete answers; and the mailing-cost checkpoint’s hint is reworded so it no longer names the intervals. Selected end-of-section exercises are adapted into interactive practice, with the [T] technology marker dropped: a multipart exercise’s parts stand under the objectives they serve (the degree, the zeros, and the intercept, end behavior, and symmetry of each polynomial), parts that ask for a graph of the line or a sketch are not asked, the true-or-false exercises ask only for the verdict and not the explanation, and the transformed-graph exercises on $\sqrt{x}$ and on the given graph of $f$ are each one multiple choice among the source’s answer graph and graphs a sign error reaches. The objective on identifying a rational function, which no exercise with a printed answer serves, takes three items written from the section’s definitions, and the objective on algebraic and transcendental functions takes two. Six statements are corrected, each with a source note: that $a$ and $b$ in the standard form of a line are “not both zero,” Jessica’s average speed, the maximum revenue’s units, the factor of a horizontal scaling, the order of the first two transformations, and the key concept on the sign of a polynomial’s output; the key term for a power function is brought into line with the section’s definition, also with a note. The sentence that recalls $f(x)=(x-2)^2$ names the example on graphing a piecewise-defined function, where the source says “the previous example,” and the key term for a mathematical model begins with a small letter.</small>
