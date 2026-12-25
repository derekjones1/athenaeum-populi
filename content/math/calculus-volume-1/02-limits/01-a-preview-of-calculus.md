---
title: A Preview of Calculus
description: >-
  The tangent problem, the area problem, and how the idea of a limit underlies
  derivatives, instantaneous velocity, and integrals — adapted from OpenStax
  Calculus Volume 1, Section 2.1.
source_section: "2.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the tangent problem and how it led to the idea of a derivative
- Explain how the idea of a limit is involved in solving the tangent problem
- Recognize a tangent to a curve at a point as the limit of secant lines
- Identify instantaneous velocity as the limit of average velocity over a small time interval
- Describe the area problem and how it was solved by the integral
- Explain how the idea of a limit is involved in solving the area problem
- Recognize how the ideas of limit, derivative, and integral led to the studies of infinite series and multivariable calculus
{{< /callout >}}

As we embark on our study of calculus, we shall see how its development arose from common solutions to practical problems in areas such as engineering physics—like the space travel problem posed in the chapter opener. Two key problems led to the initial formulation of calculus: (1) the tangent problem, or how to determine the slope of a line tangent to a curve at a point; and (2) the area problem, or how to determine the area under a curve.

## The Tangent Problem and Differential Calculus

Rate of change is one of the most critical concepts in calculus. We begin our investigation of rates of change by looking at the graphs of the three lines $f(x)=-2x-3,$ $g(x)=\tfrac{1}{2}x+1,$ and $h(x)=2,$ shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line f(x) = −2x − 3 on a grid from −5 to 5 on both axes. It falls from (−4, 5) at the top of the grid to (1, −5) at the bottom, crossing the y-axis at −3.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":18,"lines":[{"slope":-2,"intercept":-3,"arrows":false,"label":"\\mathit{f}(\\mathit{x}) = −2\\mathit{x} − 3"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line g(x) = x/2 + 1 on a grid from −5 to 5 on both axes. It rises gently from (−5, −1.5) on the left edge to (5, 3.5) on the right edge, crossing the x-axis at −2 and the y-axis at 1.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":18,"lines":[{"slope":0.5,"intercept":1,"arrows":false,"label":"\\mathit{g}(\\mathit{x}) = \\mathit{x}/2 + 1"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The horizontal line h(x) = 2 on a grid from −5 to 5 on both axes, running across the whole grid at height 2.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":18,"lines":[{"y":2,"arrows":false,"label":"\\mathit{h}(\\mathit{x}) = 2"}]}
{{< /apfigure >}}

*The rate of change of a linear function is constant in each of these three graphs, with the constant determined by the slope.*

As we move from left to right along the graph of $f(x)=-2x-3,$ we see that the graph decreases at a constant rate. For every 1 unit we move to the right along the $x$-axis, the $y$-coordinate decreases by 2 units. This rate of change is determined by the slope ($-2$) of the line. Similarly, the slope of 1/2 in the function $g(x)$ tells us that for every change in $x$ of 1 unit there is a corresponding change in $y$ of 1/2 unit. The function $h(x)=2$ has a slope of zero, indicating that the values of the function remain constant. We see that the slope of each linear function indicates the rate of change of the function.

Compare the graphs of these three functions with the graph of $k(x)=x^2$ (below). The graph of $k(x)=x^2$ starts from the left by decreasing rapidly, then begins to decrease more slowly and level off, and then finally begins to increase—slowly at first, followed by an increasing rate of increase as it moves toward the right. Unlike a linear function, no single number represents the rate of change for this function. We quite naturally ask: How do we measure the rate of change of a nonlinear function?

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola k(x) = x² on a grid from −5 to 5 horizontally and −5 to 6 vertically. It opens upward with its vertex at the origin and leaves the top of the grid near x = −2.4 and x = 2.4.","xMin":-5,"xMax":5,"yMin":-5,"yMax":6,"unit":18,"quadratics":[{"a":1,"b":0,"c":0,"arrows":false}],"texts":[{"at":[3.3,4.2],"text":"k(x) = x²","italic":true}]}
{{< /apfigure >}}

*The function $k(x)=x^2$ does not have a constant rate of change.*

We can approximate the rate of change of a function $f(x)$ at a point $(a,f(a))$ on its graph by taking another point $(x,f(x))$ on the graph of $f(x),$ drawing a line through the two points, and calculating the slope of the resulting line. Such a line is called a **secant** line. The graph below shows a secant line to a function $f(x)$ at a point $(a,f(a)).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"An S-shaped curve that is nearly flat at height about −1 on the far left, rises through the origin, and levels off near height 3.4 on the right. A straight secant line passes through the marked points (a, f(a)) and (x, f(x)) on the curve, with a and x marked on the x-axis, a to the left of x. The line runs below the curve between the two points and above it outside them, crossing the curve once more in the third quadrant. A note reads: slope of secant line = (f(x) − f(a))/(x − a).","xMin":-3.5,"xMax":6.6,"yMin":-2.6,"yMax":4.4,"unit":30,"grid":false,"tickLabels":false,"curves":[{"kind":"logistic","k":-1.1,"c":4.62,"a":3.2,"b":0.95,"h":0,"from":-3.1,"to":6.2,"arrows":false}],"segments":[{"from":[-3.1,-2.1057],"to":[6.2,4.8589]}],"points":[{"at":[1,0.9647],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))"},{"at":[4,3.2114],"label":"(\\mathit{x}, \\mathit{f}(\\mathit{x}))"}],"xMarks":[{"at":1,"label":"a"},{"at":4,"label":"x"}],"texts":[{"at":[3.6,-1.3],"text":"slope of secant line = (\\mathit{f}(\\mathit{x}) − \\mathit{f}(\\mathit{a}))/(\\mathit{x} − \\mathit{a})"}]}
{{< /apfigure >}}

*The slope of a secant line through a point $(a,f(a))$ estimates the rate of change of the function at the point $(a,f(a)).$*

We formally define a secant line as follows:

{{< callout type="info" >}}
**Definition.** The **secant** to the function $f(x)$ through the points $(a,f(a))$ and $(x,f(x))$ is the line passing through these points. Its slope is given by

$$m_{\text{sec}}=\tfrac{f(x)-f(a)}{x-a}.$$
{{< /callout >}}

The accuracy of approximating the rate of change of the function with a secant line depends on how close $x$ is to $a.$ As we see in the graph below, if $x$ is closer to $a,$ the slope of the secant line is a better measure of the rate of change of $f(x)$ at $a.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same S-shaped curve and secant line through (a, f(a)) and (x, f(x)), with a second point (x, f(x)) marked on the curve closer to a, and a second secant line drawn through (a, f(a)) and that closer point. The second secant line is steeper than the first and stays much closer to the curve near (a, f(a)). The x-axis marks a and the two x-values, the closer one between a and the farther one.","xMin":-3.5,"xMax":6.6,"yMin":-2.6,"yMax":4.4,"unit":30,"grid":false,"tickLabels":false,"curves":[{"kind":"logistic","k":-1.1,"c":4.62,"a":3.2,"b":0.95,"h":0,"from":-3.1,"to":6.2,"arrows":false}],"segments":[{"from":[-3.1,-2.1057],"to":[6.2,4.8589]},{"from":[-2.55,-2.5747],"to":[5.2,5.1523]}],"points":[{"at":[1,0.9647],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))"},{"at":[4,3.2114],"label":"(\\mathit{x}, \\mathit{f}(\\mathit{x}))"},{"at":[2.5,2.4603],"label":"(\\mathit{x}, \\mathit{f}(\\mathit{x}))"}],"xMarks":[{"at":1,"label":"a"},{"at":2.5,"label":"x"},{"at":4,"label":"x"}],"texts":[{"at":[3.6,-1.3],"text":"slope of secant line = (\\mathit{f}(\\mathit{x}) − \\mathit{f}(\\mathit{a}))/(\\mathit{x} − \\mathit{a})"}]}
{{< /apfigure >}}

*As $x$ gets closer to $a,$ the slope of the secant line becomes a better approximation to the rate of change of the function $f(x)$ at $a.$*

The secant lines themselves approach a line that is called the **tangent** to the function $f(x)$ at $a$ (shown in the graph below). The slope of the tangent line to the graph at $a$ measures the rate of change of the function at $a.$ This value also represents the derivative of the function $f(x)$ at $a,$ or the rate of change of the function at $a.$ This derivative is denoted by $f'(a).$ **Differential calculus** is the field of calculus concerned with the study of derivatives and their applications.

For an interactive demonstration of the slope of a secant line that you can manipulate yourself, visit this applet (*Note:* this site requires a Java browser plugin): [Math Insight](http://www.openstax.org/l/20_mathinsight).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same S-shaped curve with the two secant lines through (a, f(a)), one through the farther point (x, f(x)) and one through a closer point, and a third line, labeled tangent line, that touches the curve at (a, f(a)) and is steeper still. The secant through the closer point lies between the farther secant and the tangent line.","xMin":-3.5,"xMax":6.6,"yMin":-2.6,"yMax":4.4,"unit":30,"grid":false,"tickLabels":false,"curves":[{"kind":"logistic","k":-1.1,"c":4.62,"a":3.2,"b":0.95,"h":0,"from":-3.1,"to":6.2,"arrows":false}],"segments":[{"from":[-3.1,-2.1057],"to":[6.2,4.8589]},{"from":[-2.55,-2.5747],"to":[5.2,5.1523]},{"from":[-2.25,-2.5611],"to":[4.3,4.5448]},{"from":[0.95,3.6],"to":[1.45,1.62],"arrows":"end"}],"points":[{"at":[1,0.9647],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))"},{"at":[4,3.2114],"label":"(\\mathit{x}, \\mathit{f}(\\mathit{x}))"},{"at":[2.5,2.4603]}],"xMarks":[{"at":1,"label":"a"},{"at":2.5,"label":"x"},{"at":4,"label":"x"}],"texts":[{"at":[0.9,3.9],"text":"tangent line"}]}
{{< /apfigure >}}

*Solving the Tangent Problem: As $x$ approaches $a,$ the secant lines approach the tangent line.*

The following example illustrates how to find slopes of secant lines. These slopes estimate the slope of the tangent line or, equivalently, the rate of change of the function at the point at which the slopes are calculated.

### Example: Finding Slopes of Secant Lines

Estimate the slope of the tangent line (rate of change) to $f(x)=x^2$ at $x=1$ by finding slopes of secant lines through $(1,1)$ and each of the following points on the graph of $f(x)=x^2.$

a. $(2,4)$

b. $(\tfrac{3}{2},\tfrac{9}{4})$

**Solution**

Use the formula for the slope of a secant line from the definition.

a. $m_{\text{sec}}=\tfrac{4-1}{2-1}=3$

b. $m_{\text{sec}}=\cfrac{\tfrac{9}{4}-1}{\tfrac{3}{2}-1}=\tfrac{5}{2}=2.5$

The point in part b. is closer to the point $(1,1),$ so the slope of 2.5 is closer to the slope of the tangent line. A good estimate for the slope of the tangent would be in the range of 2 to 2.5 (graphs below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (a): the parabola f(x) = x² on axes numbered −2 to 3 horizontally and −4 to 6 vertically, with a straight secant line through the marked points (1, 1) and (2, 4). The line crosses the y-axis at −2 and runs from (−2/3, −4) to (8/3, 6).","xMin":-2.5,"xMax":3.5,"yMin":-4.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"yTickOffset":0,"quadratics":[{"a":1,"b":0,"c":0,"from":-2,"to":2.4495,"arrows":false}],"segments":[{"from":[-0.6667,-4],"to":[2.6667,6]}],"caption":"(a)","points":[{"at":[1,1]},{"at":[2,4]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph (b): the parabola f(x) = x² on axes numbered −2 to 3 horizontally and −4 to 6 vertically, with a straight secant line through the marked points (1, 1) and (3/2, 9/4). The line crosses the y-axis at −1.5 and runs from (−1, −4) to (3, 6).","xMin":-2.5,"xMax":3.5,"yMin":-4.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"yTickOffset":0,"quadratics":[{"a":1,"b":0,"c":0,"from":-2,"to":2.4495,"arrows":false}],"segments":[{"from":[-1,-4],"to":[3,6]}],"caption":"(b)","points":[{"at":[1,1]},{"at":[1.5,2.25]}]}
{{< /apfigure >}}

*The secant lines to $f(x)=x^2$ at $(1,1)$ through (a) $(2,4)$ and (b) $(\tfrac{3}{2},\tfrac{9}{4})$ provide successively closer approximations to the tangent line to $f(x)=x^2$ at $(1,1).$*

{{< fillin
  question="Estimate the slope of the tangent line (rate of change) to $f(x)=x^2$ at $x=1$ by finding the slope of the secant line through $(1,1)$ and the point $(\tfrac{5}{4},\tfrac{25}{16})$ on the graph of $f(x)=x^2.$"
  answer="2.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$2.25$"
  hint="Use the slope-of-a-secant-line formula as in the example above, with $(1,1)$ as the first point and $(\tfrac{5}{4},\tfrac{25}{16})$ as the second."
>}}

We continue our investigation by exploring a related question. Keeping in mind that velocity may be thought of as the rate of change of position, suppose that we have a function, $s(t),$ that gives the position of an object along a coordinate axis at any given time $t.$ Can we use these same ideas to create a reasonable definition of the instantaneous velocity at a given time $t=a?$ We start by approximating the instantaneous velocity with an average velocity. First, recall that the speed of an object traveling at a constant rate is the ratio of the distance traveled to the length of time it has traveled. We define the **average velocity** of an object over a time period to be the change in its position divided by the length of the time period.

{{< callout type="info" >}}
**Definition.** Let $s(t)$ be the position of an object moving along a coordinate axis at time $t.$ The **average velocity** of the object over a time interval $[a,t]$ where $a<t$ (or $[t,a]$ if $t<a$) is

$$v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}.$$
{{< /callout >}}

As $t$ is chosen closer to $a,$ the average velocity becomes closer to the instantaneous velocity. Note that finding the average velocity of a position function over a time interval is essentially the same as finding the slope of a secant line to a function. Furthermore, to find the slope of a tangent line at a point $a,$ we let the $x$-values approach $a$ in the slope of the secant line. Similarly, to find the instantaneous velocity at time $a,$ we let the $t$-values approach $a$ in the average velocity. This process of letting $x$ or $t$ approach $a$ in an expression is called taking a **limit**. Thus, we may define the **instantaneous velocity** as follows.

{{< callout type="info" >}}
**Definition.** For a position function $s(t),$ the **instantaneous velocity** at a time $t=a$ is the value that the average velocities approach on intervals of the form $[a,t]$ and $[t,a]$ as the values of $t$ become closer to $a,$ provided such a value exists.
{{< /callout >}}

The following example illustrates this concept of limits and average velocity.

### Example: Finding Average Velocity

A rock is dropped from a height of 64 ft. It is determined that its height (in feet) above ground $t$ seconds later (for $0\le t\le2$) is given by $s(t)=-16t^2+64.$ Find the average velocity of the rock over each of the given time intervals. Use this information to guess the instantaneous velocity of the rock at time $t=0.5.$

a. $[0.49,0.5]$

b. $[0.5,0.51]$

**Solution**

Substitute the data into the formula for the definition of average velocity.

a. $v_{\text{ave}}=\tfrac{s(0.5)-s(0.49)}{0.5-0.49}=-15.84$

b. $v_{\text{ave}}=\tfrac{s(0.51)-s(0.5)}{0.51-0.5}=-16.16$

The instantaneous velocity is somewhere between $-15.84$ and $-16.16$ ft/sec. A good guess might be $-16$ ft/sec.

{{< fillin
  question="An object moves along a coordinate axis so that its position at time $t$ is given by $s(t)=t^3.$ Estimate its instantaneous velocity at time $t=2$ by computing its average velocity over the time interval $[2,2.001].$ Enter the average velocity, carrying every digit."
  answer="12.006001"
  answerForm="decimal"
  answerDisplay="$12.006001$"
  hint="Substitute into the average-velocity formula with $a=2$ and $t=2.001,$ and carry every digit."
>}}

## The Area Problem and Integral Calculus

We now turn our attention to a classic question from calculus. Many quantities in physics—for example, quantities of work—may be interpreted as the area under a curve. This leads us to ask the question: How can we find the area between the graph of a function and the $x$-axis over an interval (graph below)?

{{< apfigure kind="graph" >}}
{"ariaLabel":"A hill-shaped curve labeled f(x) that starts below the x-axis on the left, rises through the origin to a peak near height 3, and falls toward the right. Vertical lines at x = a and x = b, both to the right of the origin, rise from the x-axis to the curve, and the region under the curve between a and b is shaded.","xMin":-1.2,"xMax":6.4,"yMin":-1.6,"yMax":3.9,"unit":34,"grid":false,"tickLabels":false,"cubics":[{"a":-0.031,"b":0.071,"c":0.94,"d":0,"from":-0.92,"to":5.91,"arrows":false}],"segments":[{"from":[1,0],"to":[1,0.98]},{"from":[5,0],"to":[5,2.6]}],"texts":[{"at":[3.8,3.45],"text":"f(x)","italic":true}],"areas":[{"top":{"cubic":{"a":-0.031,"b":0.071,"c":0.94,"d":0}},"from":1,"to":5}],"xMarks":[{"at":1,"label":"a"},{"at":5,"label":"b"}]}
{{< /apfigure >}}

*The Area Problem: How do we find the area of the shaded region?*

As in the answer to our previous questions on velocity, we first try to approximate the solution. We approximate the area by dividing up the interval $[a,b]$ into smaller intervals in the shape of rectangles. The approximation of the area comes from adding up the areas of these rectangles (graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same hill-shaped curve labeled f(x). The interval from a to b on the x-axis is divided into nine thin shaded rectangles of equal width; each rectangle's top meets the curve at the midpoint of its base, so the rectangles together nearly fill the region under the curve.","xMin":-1.2,"xMax":6.4,"yMin":-1.6,"yMax":3.9,"unit":34,"grid":false,"tickLabels":false,"cubics":[{"a":-0.031,"b":0.071,"c":0.94,"d":0,"from":-0.92,"to":5.91,"arrows":false}],"polylines":[{"through":[[1.0,0],[1.0,1.1984],[1.4444,1.1984],[1.4444,0]]},{"through":[[1.4444,0],[1.4444,1.6204],[1.8889,1.6204],[1.8889,0]]},{"through":[[1.8889,0],[1.8889,2.0092],[2.3333,2.0092],[2.3333,0]]},{"through":[[2.3333,0],[2.3333,2.3485],[2.7778,2.3485],[2.7778,0]]},{"through":[[2.7778,0],[2.7778,2.622],[3.2222,2.622],[3.2222,0]]},{"through":[[3.2222,0],[3.2222,2.8133],[3.6667,2.8133],[3.6667,0]]},{"through":[[3.6667,0],[3.6667,2.9061],[4.1111,2.9061],[4.1111,0]]},{"through":[[4.1111,0],[4.1111,2.8841],[4.5556,2.8841],[4.5556,0]]},{"through":[[4.5556,0],[4.5556,2.7309],[5.0,2.7309],[5.0,0]]}],"texts":[{"at":[3.8,3.45],"text":"f(x)","italic":true}],"areas":[{"top":1.1984,"from":1.0,"to":1.4444},{"top":1.6204,"from":1.4444,"to":1.8889},{"top":2.0092,"from":1.8889,"to":2.3333},{"top":2.3485,"from":2.3333,"to":2.7778},{"top":2.622,"from":2.7778,"to":3.2222},{"top":2.8133,"from":3.2222,"to":3.6667},{"top":2.9061,"from":3.6667,"to":4.1111},{"top":2.8841,"from":4.1111,"to":4.5556},{"top":2.7309,"from":4.5556,"to":5.0}],"xMarks":[{"at":1,"label":"a"},{"at":5,"label":"b"}]}
{{< /apfigure >}}

*The area of the region under the curve is approximated by summing the areas of thin rectangles.*

As the widths of the rectangles become smaller (approach zero), the sums of the areas of the rectangles approach the area between the graph of $f(x)$ and the $x$-axis over the interval $[a,b].$ Once again, we find ourselves taking a limit. Limits of this type serve as a basis for the definition of the definite integral. **Integral calculus** is the study of integrals and their applications.

### Example: Estimation Using Rectangles

Estimate the area between the $x$-axis and the graph of $f(x)=x^2+1$ over the interval $[0,3]$ by using the three rectangles shown in the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² + 1 on a grid from −2 to 5 horizontally and −1 to 11 vertically, with vertex at (0, 1). Three shaded rectangles of width 1 stand on the x-axis over [0, 1], [1, 2], and [2, 3], with heights 1, 2, and 5; the top left corner of each touches the curve, and each lies below the curve.","xMin":-2,"xMax":5,"yMin":-1,"yMax":11,"unit":22,"tickLabels":false,"quadratics":[{"a":1,"b":0,"c":1,"from":-2,"to":3.1623,"arrows":false}],"polylines":[{"through":[[0,0],[0,1],[1,1],[1,0]]},{"through":[[1,0],[1,2],[2,2],[2,0]]},{"through":[[2,0],[2,5],[3,5],[3,0]]}],"texts":[{"at":[3.9,9.6],"text":"f(x) = x² + 1","italic":true}],"areas":[{"top":1,"from":0,"to":1},{"top":2,"from":1,"to":2},{"top":5,"from":2,"to":3}]}
{{< /apfigure >}}

*The area of the region under the curve of $f(x)=x^2+1$ can be estimated using rectangles.*

**Solution**

The areas of the three rectangles are 1 unit², 2 unit², and 5 unit². Using these rectangles, our area estimate is 8 unit².

For the check below, use these three rectangles under the same parabola.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² + 1 on a grid from −2 to 5 horizontally and −1 to 11 vertically, with vertex at (0, 1). Three shaded rectangles of width 1 stand on the x-axis over [0, 1], [1, 2], and [2, 3], with heights 2, 5, and 10; the top right corner of each touches the curve, and each rises above the curve.","xMin":-2,"xMax":5,"yMin":-1,"yMax":11,"unit":22,"tickLabels":false,"quadratics":[{"a":1,"b":0,"c":1,"from":-2,"to":3.1623,"arrows":false}],"polylines":[{"through":[[0,0],[0,2],[1,2],[1,0]]},{"through":[[1,0],[1,5],[2,5],[2,0]]},{"through":[[2,0],[2,10],[3,10],[3,0]]}],"texts":[{"at":[3.9,9.6],"text":"f(x) = x² + 1","italic":true}],"areas":[{"top":2,"from":0,"to":1},{"top":5,"from":1,"to":2},{"top":10,"from":2,"to":3}]}
{{< /apfigure >}}

{{< fillin
  question="Estimate the area between the $x$-axis and the graph of $f(x)=x^2+1$ over the interval $[0,3]$ by using the three rectangles shown in the graph above."
  answer="17"
  answerForm="decimal"
  answerDisplay="$17$ unit²"
  hint="As in the example above, read each rectangle's height off the grid, multiply it by the rectangle's width, and add the three areas."
>}}

## Other Aspects of Calculus

So far, we have studied functions of one variable only. Such functions can be represented visually using graphs in two dimensions; however, there is no good reason to restrict our investigation to two dimensions. Suppose, for example, that instead of determining the velocity of an object moving along a coordinate axis, we want to determine the velocity of a rock fired from a catapult at a given time, or of an airplane moving in three dimensions. We might want to graph real-valued functions of two variables or determine volumes of solids of the type shown below. These are only a few of the types of questions that can be asked and answered using **multivariable calculus**. Informally, multivariable calculus can be characterized as the study of the calculus of functions of two or more variables. However, before exploring these and other ideas, we must first lay a foundation for the study of calculus in one variable by exploring the concept of a limit.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A three-dimensional diagram on x, y, and z axes, with the x-axis coming toward the viewer at the lower left, the y-axis running to the right with a slight downward tilt, and the z-axis straight up. A square base lies in the xy-plane with one corner at the origin, and vertical edges rise from its corners to a curved top surface labeled z = f(x, y). The surface's edges arch upward between the corners; its corners above the x-axis and the y-axis stand a little higher than the point above the origin, and it falls toward the front corner, whose vertical edge is the shortest. The solid is drawn as a wireframe of thin lines, with the z-axis passing up through it.","unit":130,"polygons":[{"points":[[0.0,1.01],[-0.0148,1.0059],[-0.0296,1.0013],[-0.0444,0.9962],[-0.0592,0.9905],[-0.074,0.9843],[-0.0888,0.9775],[-0.1036,0.9702],[-0.1184,0.9624],[-0.1332,0.954],[-0.148,0.9451],[-0.1628,0.9357],[-0.1776,0.9257],[-0.1924,0.9152],[-0.2072,0.9041],[-0.222,0.8925],[-0.2368,0.8804],[-0.2516,0.8677],[-0.2664,0.8545],[-0.2812,0.8408],[-0.296,0.8265],[-0.3108,0.8117],[-0.3256,0.7963],[-0.3404,0.7804],[-0.3552,0.764],[-0.37,0.747],[-0.3848,0.7295],[-0.3996,0.7115],[-0.4144,0.6929],[-0.4292,0.6738],[-0.444,0.6541],[-0.4588,0.6339],[-0.4736,0.6132],[-0.4884,0.5919],[-0.5032,0.5701],[-0.518,0.5478],[-0.5328,0.5249],[-0.5476,0.5015],[-0.5624,0.4775],[-0.5772,0.453],[-0.592,0.428],[-0.567,0.4235],[-0.542,0.4186],[-0.517,0.4132],[-0.492,0.4073],[-0.467,0.4009],[-0.442,0.3941],[-0.417,0.3868],[-0.392,0.379],[-0.367,0.3707],[-0.342,0.362],[-0.317,0.3528],[-0.292,0.3431],[-0.267,0.3329],[-0.242,0.3223],[-0.217,0.3112],[-0.192,0.2996],[-0.167,0.2875],[-0.142,0.275],[-0.117,0.262],[-0.092,0.2485],[-0.067,0.2345],[-0.042,0.2201],[-0.017,0.2052],[0.008,0.1898],[0.033,0.1739],[0.058,0.1576],[0.083,0.1408],[0.108,0.1235],[0.133,0.1057],[0.158,0.0875],[0.183,0.0688],[0.208,0.0496],[0.233,0.0299],[0.258,0.0098],[0.283,-0.0108],[0.308,-0.0319],[0.333,-0.0535],[0.358,-0.0755],[0.383,-0.098],[0.408,-0.121],[0.4228,-0.0885],[0.4376,-0.0565],[0.4524,-0.025],[0.4672,0.0059],[0.482,0.0363],[0.4968,0.0661],[0.5116,0.0954],[0.5264,0.1242],[0.5412,0.1524],[0.556,0.1801],[0.5708,0.2073],[0.5856,0.2339],[0.6004,0.26],[0.6152,0.2855],[0.63,0.3105],[0.6448,0.335],[0.6596,0.3589],[0.6744,0.3823],[0.6892,0.4052],[0.704,0.4275],[0.7188,0.4493],[0.7336,0.4705],[0.7484,0.4912],[0.7632,0.5114],[0.778,0.531],[0.7928,0.5501],[0.8076,0.5687],[0.8224,0.5867],[0.8372,0.6042],[0.852,0.6211],[0.8668,0.6375],[0.8816,0.6534],[0.8964,0.6687],[0.9112,0.6835],[0.926,0.6978],[0.9408,0.7115],[0.9556,0.7247],[0.9704,0.7373],[0.9852,0.7494],[1.0,0.761],[0.975,0.7765],[0.95,0.7915],[0.925,0.806],[0.9,0.8201],[0.875,0.8337],[0.85,0.8468],[0.825,0.8594],[0.8,0.8716],[0.775,0.8833],[0.75,0.8945],[0.725,0.9052],[0.7,0.9155],[0.675,0.9253],[0.65,0.9346],[0.625,0.9434],[0.6,0.9518],[0.575,0.9597],[0.55,0.9671],[0.525,0.974],[0.5,0.9805],[0.475,0.9865],[0.45,0.992],[0.425,0.997],[0.4,1.0016],[0.375,1.0057],[0.35,1.0093],[0.325,1.0124],[0.3,1.0151],[0.275,1.0173],[0.25,1.019],[0.225,1.0202],[0.2,1.021],[0.175,1.0213],[0.15,1.0211],[0.125,1.0204],[0.1,1.0193],[0.075,1.0177],[0.05,1.0156],[0.025,1.013]]},{"points":[[0.0,0.0],[-0.592,-0.642],[0.408,-0.921],[1.0,-0.279]]}],"segments":[{"from":[-0.592,-0.642],"to":[-0.592,0.428]},{"from":[0.408,-0.921],"to":[0.408,-0.121]},{"from":[1.0,-0.279],"to":[1.0,0.761]},{"from":[0.0,0.0],"to":[0.0,1.9],"arrow":true},{"from":[-0.592,-0.642],"to":[-0.888,-0.963],"arrow":true},{"from":[1.0,-0.279],"to":[1.42,-0.3962],"arrow":true}],"texts":[{"at":[-0.1,1.88],"text":"z","italic":true},{"at":[-0.9354,-1.0944],"text":"x","italic":true},{"at":[1.4,-0.5262],"text":"y","italic":true},{"at":[0.4,1.18],"text":"z = f(x, y)","italic":true}]}
{{< /apfigure >}}

*We can use multivariable calculus to find the volume between a surface defined by a function of two variables and a plane.*

## Key concepts

- Differential calculus arose from trying to solve the problem of determining the slope of a line tangent to a curve at a point. The slope of the tangent line indicates the rate of change of the function, also called the *derivative*. Calculating a derivative requires finding a limit.
- Integral calculus arose from trying to solve the problem of finding the area of a region between the graph of a function and the $x$-axis. We can approximate the area by dividing it into thin rectangles and summing the areas of these rectangles. This summation leads to the value of a function called the *integral*. The integral is also calculated by finding a limit and, in fact, is related to the derivative of a function.
- Multivariable calculus enables us to solve problems in three-dimensional space, including determining motion in space and finding volumes of solids.

## Key equations

| | |
| :--- | :--- |
| Slope of a Secant Line | $m_{\text{sec}}=\tfrac{f(x)-f(a)}{x-a}$ |
| Average Velocity over Interval $[a,t]$ | $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}$ |

## Key terms

- **average velocity** — the change in an object’s position divided by the length of a time period; the average velocity of an object over a time interval $[t,a]$ (if $t<a$) or $[a,t]$ (if $t>a$), with a position given by $s(t),$ is $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}$
- **differential calculus** — the field of calculus concerned with the study of derivatives and their applications
- **instantaneous velocity** — The instantaneous velocity of an object with a position function that is given by $s(t)$ is the value that the average velocities on intervals of the form $[t,a]$ and $[a,t]$ approach as the values of $t$ move closer to $a,$ provided such a value exists
- **integral calculus** — the study of integrals and their applications
- **limit** — the process of letting $x$ or $t$ approach $a$ in an expression; the limit of a function $f(x)$ as $x$ approaches $a$ is the value that $f(x)$ approaches as $x$ approaches $a$
- **multivariable calculus** — the study of the calculus of functions of two or more variables
- **secant** — A secant line to a function $f(x)$ at $a$ is a line through the point $(a,f(a))$ and another point on the function; the slope of the secant line is given by $m_{\text{sec}}=\tfrac{f(x)-f(a)}{x-a}$
- **tangent** — A tangent line to the graph of a function at a point $(a,f(a))$ is the line that secant lines through $(a,f(a))$ approach as they are taken through points on the function with $x$-values that approach $a$; the slope of the tangent line to a graph at $a$ measures the rate of change of the function at $a$

## Practice

### Describe the tangent problem and how it led to the idea of a derivative

For the following exercises, points $P(-1,-1)$ and $Q(x,y)$ are on the graph of the function $f(x)=\tfrac{1}{x}.$

Complete the following table with the appropriate values: $y$-coordinate of $Q,$ the point $Q(x,y),$ and the slope of the secant line passing through points $P$ and $Q.$ Round your answer to eight significant digits.

| $x$ | $y$ | $Q(x,y)$ | $m_{\text{sec}}$ |
| :--- | :--- | :--- | :--- |
| $-1.05$ | a. | e. | i. |
| $-1.01$ | b. | f. | j. |
| $-1.005$ | c. | g. | k. |
| $-1.001$ | d. | h. | l. |

{{< fillin
  question="In the table above, find entry b, the $y$-coordinate of $Q$ when $x=-1.01.$ Round your answer to eight significant digits."
  answer="-0.99009901"
  answerForm="decimal"
  answerDisplay="$-0.99009901$"
  hint="Evaluate $f(x)=\tfrac{1}{x}$ at the given $x$-value, then round to eight significant digits."
>}}

{{< fillin
  question="In the table above, find entry k, the slope of the secant line passing through points $P$ and $Q$ when $x=-1.005.$ Round your answer to eight significant digits."
  answer="-0.99502488"
  answerForm="decimal"
  answerDisplay="$-0.99502488$"
  hint="Use $m_{\text{sec}}=\tfrac{f(x)-f(-1)}{x-(-1)}$ at the given $x$-value, then round to eight significant digits."
>}}

{{< fillin
  question="Use the values in the right column of the table above to guess the value of the slope of the line tangent to $f$ at $x=-1,$ then use that value to find an equation of the tangent line at point $P.$"
  answer="y=-x-2"
  answerDisplay="$y=-x-2$"
  hint="Read the value the secant slopes in the right column approach, then write the line through $P(-1,-1)$ with that slope in point-slope form."
>}}

For the following exercises, points $P(1,1)$ and $Q(x,y)$ are on the graph of the function $f(x)=x^3.$

Complete the following table with the appropriate values: $y$-coordinate of $Q,$ the point $Q(x,y),$ and the slope of the secant line passing through points $P$ and $Q.$ Round your answer to eight significant digits.

| $x$ | $y$ | $Q(x,y)$ | $m_{\text{sec}}$ |
| :--- | :--- | :--- | :--- |
| $1.1$ | a. | e. | i. |
| $1.01$ | b. | f. | j. |
| $1.001$ | c. | g. | k. |
| $1.0001$ | d. | h. | l. |

{{< fillin
  question="Use the values in the right column of the table above to guess the value of the slope of the tangent line to $f$ at $x=1.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
  hint="Compute the secant slopes $m_{\text{sec}}=\tfrac{f(x)-f(1)}{x-1}$ for the four $x$-values and read the whole number they close in on."
>}}

### Explain how the idea of a limit is involved in solving the tangent problem

For the following exercises, points $P(1,2)$ and $Q(x,y)$ are on the graph of the function $f(x)=x^2+1.$

Complete the following table with the appropriate values: $y$-coordinate of $Q,$ the point $Q(x,y),$ and the slope of the secant line passing through points $P$ and $Q.$ Round your answer to eight significant digits.

| $x$ | $y$ | $Q(x,y)$ | $m_{\text{sec}}$ |
| :--- | :--- | :--- | :--- |
| $1.1$ | a. | e. | i. |
| $1.01$ | b. | f. | j. |
| $1.001$ | c. | g. | k. |
| $1.0001$ | d. | h. | l. |

{{< fillin
  question="In the table above, find entry a, the $y$-coordinate of $Q$ when $x=1.1.$ Round your answer to eight significant digits."
  answer="2.2100000"
  answerForm="decimal"
  answerDisplay="$2.2100000$"
  hint="Evaluate $f(x)=x^2+1$ at the given $x$-value, then round to eight significant digits."
>}}

{{< fillin
  question="In the table above, find entry d, the $y$-coordinate of $Q$ when $x=1.0001.$ Round your answer to eight significant digits."
  answer="2.0002000"
  answerForm="decimal"
  answerDisplay="$2.0002000$"
  hint="Evaluate $f(x)=x^2+1$ at the given $x$-value, then round to eight significant digits."
>}}

{{< fillin
  question="In the table above, find entry i, the slope of the secant line passing through points $P$ and $Q$ when $x=1.1.$ Round your answer to eight significant digits."
  answer="2.1000000"
  answerForm="decimal"
  answerDisplay="$2.1000000$"
  hint="Use $m_{\text{sec}}=\tfrac{f(x)-f(1)}{x-1}$ with the $y$-value from entry a, then round to eight significant digits."
>}}

{{< fillin
  question="Use the values in the right column of the table above to guess the value of the slope of the line tangent to $f$ at $x=1,$ then use that value to find an equation of the tangent line at point $P.$"
  answer="y=2x"
  answerDisplay="$y=2x$"
  hint="Read the value the secant slopes in the right column approach, then write the line through $P(1,2)$ with that slope in point-slope form."
>}}

### Recognize a tangent to a curve at a point as the limit of secant lines

For the following exercises, points $P(4,2)$ and $Q(x,y)$ are on the graph of the function $f(x)=\sqrt{x}.$

Complete the following table with the appropriate values: $y$-coordinate of $Q,$ the point $Q(x,y),$ and the slope of the secant line passing through points $P$ and $Q.$ Round your answer to eight significant digits.

| $x$ | $y$ | $Q(x,y)$ | $m_{\text{sec}}$ |
| :--- | :--- | :--- | :--- |
| $4.1$ | a. | e. | i. |
| $4.01$ | b. | f. | j. |
| $4.001$ | c. | g. | k. |
| $4.0001$ | d. | h. | l. |

{{< fillin
  question="In the table above, find entry b, the $y$-coordinate of $Q$ when $x=4.01.$ Round your answer to eight significant digits."
  answer="2.0024984"
  answerForm="decimal"
  answerDisplay="$2.0024984$"
  hint="Evaluate $f(x)=\sqrt{x}$ at the given $x$-value with a calculator, then round to eight significant digits."
>}}

{{< fillin
  question="In the table above, find entry k, the slope of the secant line passing through points $P$ and $Q$ when $x=4.001.$ Round your answer to eight significant digits."
  answer="0.24998438"
  answerForm="decimal"
  answerDisplay="$0.24998438$"
  hint="Use $m_{\text{sec}}=\tfrac{f(x)-f(4)}{x-4}$ at the given $x$-value, keep full calculator precision until the end, then round to eight significant digits."
>}}

{{< fillin
  question="Use the values in the right column of the table above to guess the value of the slope of the tangent line to $f$ at $x=4,$ then use that value to find an equation of the tangent line at point $P.$"
  answer="y=\frac{x}{4}+1"
  answerDisplay="$y=\tfrac{x}{4}+1$"
  hint="Read the value the secant slopes in the right column approach, then write the line through $P(4,2)$ with that slope in point-slope form."
>}}

For the following exercises, points $P(1.5,0)$ and $Q(\varphi,y)$ are on the graph of the function $f(\varphi)=\cos(\pi\varphi).$

Complete the following table with the appropriate values: $y$-coordinate of $Q,$ the point $Q(\varphi,y),$ and the slope of the secant line passing through points $P$ and $Q.$ Round your answer to eight significant digits.

| $\varphi$ | $y$ | $Q(\varphi,y)$ | $m_{\text{sec}}$ |
| :--- | :--- | :--- | :--- |
| $1.4$ | a. | e. | i. |
| $1.49$ | b. | f. | j. |
| $1.499$ | c. | g. | k. |
| $1.4999$ | d. | h. | l. |

{{< fillin
  question="Use the values in the right column of the table above to guess the value of the slope of the tangent line to $f$ at $\varphi=1.5.$ Enter the exact value."
  answer="\pi"
  answerDisplay="$\pi$"
  hint="Compute the secant slopes $m_{\text{sec}}=\tfrac{f(\varphi)-f(1.5)}{\varphi-1.5}$ with your calculator in radians; they close in on a well-known constant, so enter that constant itself rather than a rounded decimal."
>}}

### Identify instantaneous velocity as the limit of average velocity over a small time interval

For the following exercises, the position function of a ball dropped from the top of a 200-meter tall building is given by $s(t)=200-4.9t^2,$ where position $s$ is measured in meters and time $t$ is measured in seconds. Round your answer to eight significant digits.

{{< fillin
  question="Compute the average velocity of the ball over the time intervals $[4.99,5],$ $[5,5.01],$ $[4.999,5],$ and $[5,5.001],$ and use them to guess the instantaneous velocity of the ball at $t=5$ sec."
  answer="-49"
  answerForm="decimal"
  answerDisplay="$-49$ m/sec"
  hint="Compute the average velocity over each interval with $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}$ and see what value the results close in on from both sides."
>}}

For the following exercises, consider a stone tossed into the air from ground level with an initial velocity of 15 m/sec. Its height in meters at time $t$ seconds is $h(t)=15t-4.9t^2.$

{{< fillin
  question="Compute the average velocity of the stone over the time intervals $[1,1.05],$ $[1,1.01],$ $[1,1.005],$ and $[1,1.001],$ and use them to guess the instantaneous velocity of the stone at $t=1$ sec."
  answer="5.2"
  answerForm="decimal"
  answerDisplay="$5.2$ m/sec"
  hint="Compute the average velocity over each interval and see what value the results close in on as the intervals shrink toward $t=1.$"
>}}

For the following exercises, consider an athlete running a 40-m dash. The position of the athlete is given by $d(t)=\tfrac{t^3}{6}+4t,$ where $d$ is the position in meters and $t$ is the time elapsed, measured in seconds.

{{< fillin
  question="Compute the average velocity of the runner over the time intervals $[1.95,2.05],$ $[1.995,2.005],$ $[1.9995,2.0005],$ and $[2,2.00001],$ and use them to guess the instantaneous velocity of the runner at $t=2$ sec."
  answer="6"
  answerForm="decimal"
  answerDisplay="$6$ m/sec"
  hint="Compute the average velocity over each interval and see what value the results close in on as the intervals shrink around $t=2.$"
>}}

### Describe the area problem and how it was solved by the integral

For the following exercises, consider the function $f(x)=|x|.$

{{< fillin
  question="Sketch the graph of $f$ over the interval $[-1,2]$ and shade the region above the $x$-axis, then use it to find the approximate value of the area between the $x$-axis and the graph of $f$ over the interval $[-1,2]$ using rectangles. For the rectangles, use the square units, and approximate both above and below the lines. Enter the approximation from below."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$ unit²"
  hint="Over each unit-wide piece of $[-1,2],$ count only the whole unit squares that lie entirely under the graph."
>}}

{{< fillin
  question="Sketch the graph of $f$ over the interval $[-1,2]$ and shade the region above the $x$-axis, then use it to find the approximate value of the area between the $x$-axis and the graph of $f$ over the interval $[-1,2]$ using rectangles. For the rectangles, use the square units, and approximate both above and below the lines. Enter the approximation from above."
  answer="4"
  answerForm="decimal"
  answerDisplay="$4$ unit²"
  hint="Over each unit-wide piece of $[-1,2],$ count the unit squares needed to cover the region up to the highest point of the graph on that piece."
>}}

{{< fillin
  question="Sketch the graph of $f$ over the interval $[-1,2]$ and shade the region above the $x$-axis, then use it to find the approximate value of the area between the $x$-axis and the graph of $f$ over the interval $[-1,2]$ using rectangles. For the rectangles, use the square units, and approximate both above and below the lines. Use geometry to find the exact answer."
  answer="2.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$2.5$ units²"
  hint="The region is two triangles, one on each side of the origin; add their areas."
>}}

### Explain how the idea of a limit is involved in solving the area problem

For the following exercises, consider the function $f(x)=\sqrt{1-x^2}.$ (*Hint*: This is the upper half of a circle of radius 1 positioned at $(0,0)$.)

{{< fillin
  question="Sketch the graph of $f$ over the interval $[-1,1],$ then use it to find the approximate area between the $x$-axis and the graph of $f$ over the interval $[-1,1]$ using rectangles. For the rectangles, use squares 0.4 by 0.4 units, and approximate both above and below the lines. Enter the approximation from below."
  answer="0.96"
  answerForm="decimal"
  answerDisplay="$0.96$ unit²"
  hint="Split $[-1,1]$ into five columns 0.4 wide, count the whole 0.4-by-0.4 squares that fit under the semicircle in each column, and multiply the count by the area of one square."
>}}

{{< fillin
  question="Sketch the graph of $f$ over the interval $[-1,1],$ then use it to find the approximate area between the $x$-axis and the graph of $f$ over the interval $[-1,1]$ using rectangles. For the rectangles, use squares 0.4 by 0.4 units, and approximate both above and below the lines. Use geometry to find the exact answer."
  answer="\frac{\pi}{2}"
  answerForm="exact single-term"
  answerDisplay="$\tfrac{\pi}{2}$ unit²"
  hint="The region is half of a circle; use the area formula for a circle with the radius the hint gives."
>}}

### Recognize how the ideas of limit, derivative, and integral led to the studies of infinite series and multivariable calculus

{{< multiplechoice
  question="Determining the velocity of an airplane moving in three dimensions is a question for which field?"
  answer="multivariable calculus"
  hint="Reread the Other Aspects of Calculus subsection, which says what kind of calculus questions about motion outside a single coordinate axis call for."
>}}
differential calculus
integral calculus
multivariable calculus
{{< /multiplechoice >}}

{{< selfcheck question="Give two examples of questions that multivariable calculus can answer, one about motion and one about volume." hint="Reread the Other Aspects of Calculus subsection and the figure in it." >}}
One question is the velocity of a rock fired from a catapult at a given time; another is the volume between a surface defined by a function of two variables and a plane.
===CHECKS===
the velocity of a rock fired from a catapult at a given time
the volume between a surface defined by a function of two variables and a plane
{{< /selfcheck >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 2.1: A Preview of Calculus](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, never a traced image. The three lines of the rate-of-change figure, the parabola $k(x)=x^2,$ the secant parabolas of the first example (the secant lines $y=3x-2$ and $y=2.5x-1.5,$ with the two points each passes through marked by dots the source does not draw), and the parabola $f(x)=x^2+1$ with its rectangles are drawn from their own equations. The “generic” curve of the three secant-and-tangent figures has no source formula, so it is the logistic curve $y=-1.1+\tfrac{4.62}{1+3.2e^{-0.95x}}$ fitted to the printed shape (through the origin, flat near $-1$ on the left, leveling near $3.4$ on the right), with $a=1$ and the two $x$-values at $2.5$ and $4$; each secant and the tangent line are computed from that formula. The hill-shaped curve of the two area-problem figures is the cubic $y=-0.031x^3+0.071x^2+0.94x$ fitted to the printed shape, with $a=1,$ $b=5,$ and nine midpoint rectangles. The three-dimensional figure of a solid between a surface and a rectangle in the plane is drawn as a wireframe under an oblique projection measured from the printed figure (the $x$-axis toward the viewer at the lower left, the $y$-axis to the right with a slight downward tilt), its top the surface $z=1.01+0.49x+0.41y-0.43x^2-0.38y^2-0.30xy$ over the unit square, fitted to heights measured along the printed edges, with every curved edge sampled from that formula. Figure captions are kept as italic lines under their figures, without figure numbers, and cross-references to numbered figures and examples are rewritten as “below,” “above,” or “the following example.” The Media note’s link is kept in place. Each of the three Checkpoints is a real fill-in after the example it follows; the third draws its rectangles (heights $2,$ $5,$ and $10$ over $[0,1],$ $[1,2],$ $[2,3]$) as an apfigure introduced by its own sentence above the item. Corrected the misspelling “aproximate” (twice in the section exercises) to “approximate.” The Practice block draws only on section exercises with a printed solution (printed numbers 3, 5, 9, 11, 15, 17, 19, 23, 25, and 27, three cells of the table of exercise 1, and two cells each of the tables of exercises 7 and 13), and its groups take these exercises out of their printed order, each set placed under the objective it serves; the [T] technology marker is dropped. A table exercise prints its table with the source’s lettered blanks; the tables of exercises 1, 7, and 13 have some of their cells asked, while the tables of exercises 4 and 10 are printed only for the slope guesses of exercises 5 and 11 that read them. Where a keyed exercise builds on the even-numbered exercise before it (a table, a slope guess, the average velocities, a sketch), that step is folded into the keyed item’s stem in the source’s own words, so the two make one ask. Exercise 3’s closing instruction “Graph $f(x)$ and the tangent line.” is dropped, since no component grades a sketch. Exercise 25 and exercise 27 are each split into one item per requested value (exercise 27’s approximation from above is not asked: the printed 1.92 unit² could not be reproduced, as 0.4-by-0.4 squares over $[-1,1]$ give 13 squares, or 2.08 unit²). Exercise 29 is not used: its printed answer is the exact area to eight digits while its stem asks only for an approximation by an unstated method. The section exercises have no item for the last objective, so its group holds a multiple choice on which field answers one of the section’s multivariable questions and a self-check asking for two such questions, both author items written for this page from the section’s Other Aspects of Calculus subsection; the section itself says nothing about infinite series. “Real-value functions” reads “real-valued functions,” and in the glossary entry for average velocity the misplaced parenthesis is moved and “that is” reads “is.”</small>
