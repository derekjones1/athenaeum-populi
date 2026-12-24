---
title: Direction Fields and Numerical Methods
description: >-
  Direction fields for first-order differential equations, solution curves,
  equilibrium solutions and their stability, and Euler’s Method for
  approximating a solution — adapted from OpenStax Calculus Volume 2,
  Section 4.2.
source_section: "4.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Draw the direction field for a given first-order differential equation.
- Use a direction field to draw a solution curve of a first-order differential equation.
- Use Euler’s Method to approximate the solution to a first-order differential equation.
{{< /callout >}}

For the rest of this chapter we will focus on various methods for solving differential equations and analyzing the behavior of the solutions. In some cases it is possible to predict properties of a solution to a differential equation without knowing the actual solution. We will also study numerical methods for solving differential equations, which can be programmed by using various computer languages or even by using a spreadsheet program, such as Microsoft Excel.

## Creating Direction Fields

Direction fields (also called slope fields) are useful for investigating first-order differential equations. In particular, we consider a first-order differential equation of the form

$$y'=f(x,y).$$

An applied example of this type of differential equation appears in Newton’s law of cooling, which we will solve explicitly later in this chapter. First, though, let us create a direction field for the differential equation

$$T'(t)=-0.4(T-72).$$

Here $T(t)$ represents the temperature (in degrees Fahrenheit) of an object at time $t,$ and the ambient temperature is $72^\circ\text{F}.$ The figure below shows the direction field for this equation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = −0.4(y − 72) with two solution curves. The arrows are horizontal along y = 72, point down more steeply the farther they are above that line, and point up more steeply the farther they are below it. One curve falls toward y = 72 from above and the other rises toward it from below, and both level off as x increases.","xMin":-5,"xMax":5,"yMin":0,"yMax":144,"xUnit":44,"yUnit":3.0555555555555554,"xGridStep":5,"yGridStep":7.578947368421052,"xMarks":[{"at":-4.473684},{"at":-3.947368},{"at":-3.421053},{"at":-2.894737},{"at":-2.368421},{"at":-1.842105},{"at":-1.315789},{"at":-0.789474},{"at":-0.263158},{"at":0.263158},{"at":0.789474},{"at":1.315789},{"at":1.842105},{"at":2.368421},{"at":2.894737},{"at":3.421053},{"at":3.947368},{"at":4.473684}],"yMarks":[{"at":7.578947},{"at":15.157895},{"at":22.736842},{"at":30.315789},{"at":37.894737},{"at":45.473684},{"at":53.052632},{"at":60.631579},{"at":68.210526},{"at":75.789474},{"at":83.368421},{"at":90.947368},{"at":98.526316},{"at":106.105263},{"at":113.684211},{"at":121.263158},{"at":128.842105},{"at":136.421053}],"lines":[{"x":-4.473684,"faint":true},{"x":-3.947368,"faint":true},{"x":-3.421053,"faint":true},{"x":-2.894737,"faint":true},{"x":-2.368421,"faint":true},{"x":-1.842105,"faint":true},{"x":-1.315789,"faint":true},{"x":-0.789474,"faint":true},{"x":-0.263158,"faint":true},{"x":0.263158,"faint":true},{"x":0.789474,"faint":true},{"x":1.315789,"faint":true},{"x":1.842105,"faint":true},{"x":2.368421,"faint":true},{"x":2.894737,"faint":true},{"x":3.421053,"faint":true},{"x":3.947368,"faint":true},{"x":4.473684,"faint":true}],"segments":[{"from":[-5,0],"to":[5,0]},{"from":[5,0],"to":[5,144]},{"from":[5,144],"to":[-5,144]},{"from":[-5,144],"to":[-5,0]}],"slopeField":{"f":"-0.4(y-72)","xStep":0.5263157894736842,"yStep":7.578947368421052,"xFrom":-4.7368421052631575,"xTo":4.7368421052631575,"yFrom":3.789473684210526,"yTo":140.21052631578948,"arrows":true,"solutions":[{"through":[0,80.5]},{"through":[0,66.5]}]}}
{{< /apfigure >}}

*Direction field for the differential equation $T'(t)=-0.4(T-72).$ Two solutions are plotted: one with initial temperature less than $72^\circ\text{F}$ and the other with initial temperature greater than $72^\circ\text{F}.$*

The idea behind a direction field is the fact that the derivative of a function evaluated at a given point is the slope of the tangent line to the graph of that function at the same point. Other examples of differential equations for which we can create a direction field include

$$
\begin{aligned}y'&=3x+2y-4\\[4pt]y'&=x^2-y^2\\[4pt]y'&=\tfrac{2x+4}{y-2}.\end{aligned}
$$

To create a direction field, we start with the first equation: $y'=3x+2y-4.$ We let $(x_0,y_0)$ be any ordered pair, and we substitute these numbers into the right-hand side of the differential equation. For example, if we choose $x=1$ and $y=2,$ substituting into the right-hand side of the differential equation yields

$$
\begin{aligned}y'&=3x+2y-4\\[4pt]&=3(1)+2(2)-4=3.\end{aligned}
$$

This tells us that if a solution to the differential equation $y'=3x+2y-4$ passes through the point $(1,2),$ then the slope of the solution at that point must equal $3.$ To start creating the direction field, we put a short line segment at the point $(1,2)$ having slope $3.$ We can do this for any point in the domain of the function $f(x,y)=3x+2y-4,$ which consists of all ordered pairs $(x,y)$ in $\mathbb{R}^2.$ Therefore any point in the Cartesian plane has a slope associated with it, assuming that a solution to the differential equation passes through that point. The direction field for the differential equation $y'=3x+2y-4$ is shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = 3x + 2y − 4. The arrows are horizontal along the slanted line through (0, 2) and (2, −1), point down to the left of it, and point up to the right of it, more steeply the farther they are from the line.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"gridStep":0.5,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"3x+2y-4","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true}}
{{< /apfigure >}}

*Direction field for the differential equation $y'=3x+2y-4.$*

We can generate a direction field of this type for any differential equation of the form $y'=f(x,y).$

{{< callout type="info" >}}
**Definition.** A **direction field (slope field)** is a mathematical object used to graphically represent solutions to a first-order differential equation. At each point in a direction field, a line segment appears whose slope is equal to the slope of a solution to the differential equation passing through that point.
{{< /callout >}}

## Using Direction Fields

We can use a direction field to predict the behavior of solutions to a differential equation without knowing the actual solution. For example, the direction field above serves as a guide to the behavior of solutions to the differential equation $y'=3x+2y-4.$

To use a direction field, we start by choosing any point in the field. The line segment at that point serves as a signpost telling us what direction to go from there. For example, if a solution to the differential equation passes through the point $(0,1),$ then the slope of the solution passing through that point is given by $y'=3(0)+2(1)-4=-2.$ Now let $x$ increase slightly, say to $x=0.1.$ Using the method of linear approximations gives a formula for the approximate value of $y$ for $x=0.1.$ In particular,

$$
\begin{aligned}L(x)&=y_0+f'(x_0)(x-x_0)\\[4pt]&=1-2(x-0)\\[4pt]&=1-2x.\end{aligned}
$$

Substituting $x=0.1$ into $L(x)$ gives an approximate $y$ value of $0.8.$

At this point the slope of the solution changes (again according to the differential equation). We can keep progressing, recalculating the slope of the solution as we take small steps to the right, and watching the behavior of the solution. The figure below shows a graph of the solution passing through the point $(0,1).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = 3x + 2y − 4. The arrows are horizontal along the slanted line through (0, 2) and (2, −1), point down to the left of it, and point up to the right of it, more steeply the farther they are from the line. The solution curve through (0, 1) falls from the top edge near x = −2.5 through (0, 1) and leaves the bottom edge near x = 1.4.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"gridStep":0.5,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"3x+2y-4","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true,"solutions":[{"through":[0,1]}]}}
{{< /apfigure >}}

*Direction field for the differential equation $y'=3x+2y-4$ with the solution passing through the point $(0,1).$*

The curve is the graph of the solution to the initial-value problem

$$y'=3x+2y-4,\quad y(0)=1.$$

This curve is called a **solution curve** passing through the point $(0,1).$ The exact solution to this initial-value problem is

$$y=-\tfrac{3}{2}x+\tfrac{5}{4}-\tfrac{1}{4}e^{2x},$$

and the graph of this solution is identical to the curve in the figure above.

Go to this [website](http://www.openstax.org/l/20_SlopeFields) to see more about slope fields.

Now consider the direction field for the differential equation $y'=(x-3)(y^2-4),$ shown below. This direction field has several interesting properties. First of all, at $y=-2$ and $y=2,$ horizontal dashes appear all the way across the graph. This means that if $y=-2,$ then $y'=0.$ Substituting this expression into the right-hand side of the differential equation gives

$$
\begin{aligned}(x-3)(y^2-4)&=(x-3)\left((-2)^2-4\right)\\[4pt]&=(x-3)(0)\\[4pt]&=0\\[4pt]&=y'.\end{aligned}
$$

Therefore $y=-2$ is a solution to the differential equation. Similarly, $y=2$ is a solution to the differential equation. These are the only constant-valued solutions to the differential equation, as we can see from the following argument. Suppose $y=k$ is a constant solution to the differential equation. Then $y'=0.$ Substituting this expression into the differential equation yields $0=(x-3)(k^2-4).$ This equation must be true for all values of $x,$ so the second factor must equal zero. This result yields the equation $k^2-4=0.$ The solutions to this equation are $k=-2$ and $k=2,$ which are the constant solutions already mentioned. These are called the equilibrium solutions to the differential equation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = (x − 3)(y² − 4). The arrows are horizontal along y = −2, along y = 2, and along x = 3. To the left of x = 3 they point up between y = −2 and y = 2 and down outside that band; to the right of x = 3 they point the other way. Two solution curves run along y = −2 on the left; one rises to (3, 0.5) and the other falls to (3, −3), and both return to y = −2 on the right.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"grid":false,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"(x-3)(y^2-4)","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true,"solutions":[{"through":[3,0.5]},{"through":[3,-3]}]}}
{{< /apfigure >}}

*Direction field for the differential equation $y'=(x-3)(y^2-4)$ showing two solutions. These solutions are very close together, but one is barely above the equilibrium solution $y=-2$ and the other is barely below the same equilibrium solution.*

{{< callout type="info" >}}
**Definition.** Consider the differential equation $y'=f(x,y).$ An **equilibrium solution** is any solution to the differential equation of the form $y=c,$ where $c$ is a constant.
{{< /callout >}}

To determine the equilibrium solutions to the differential equation $y'=f(x,y),$ set the right-hand side equal to zero. An equilibrium solution of the differential equation is any function of the form $y=k$ such that $f(x,k)=0$ for all values of $x$ in the domain of $f.$

An important characteristic of equilibrium solutions concerns whether or not they approach the line $y=k$ as an asymptote for large values of $x.$

{{< callout type="info" >}}
**Definition.** Consider the differential equation $y'=f(x,y),$ and assume that all solutions to this differential equation are defined for $x\ge x_0.$ Let $y=k$ be an equilibrium solution to the differential equation.

1. $y=k$ is an **asymptotically stable solution** to the differential equation if there exists $\varepsilon>0$ such that for any value $c\in(k-\varepsilon,k+\varepsilon)$ the solution to the initial-value problem

   $$y'=f(x,y),\quad y(x_0)=c$$

   approaches $k$ as $x$ approaches infinity.
2. $y=k$ is an **asymptotically unstable solution** to the differential equation if there exists $\varepsilon>0$ such that for any value $c\in(k-\varepsilon,k+\varepsilon)$ the solution to the initial-value problem

   $$y'=f(x,y),\quad y(x_0)=c$$

   never approaches $k$ as $x$ approaches infinity.
3. $y=k$ is an **asymptotically semi-stable solution** to the differential equation if it is neither asymptotically stable nor asymptotically unstable.
{{< /callout >}}

Now we return to the differential equation $y'=(x-3)(y^2-4),$ with the initial condition $y(0)=0.5.$ The direction field for this initial-value problem, along with the corresponding solution, is shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = (x − 3)(y² − 4). The arrows are horizontal along y = −2, along y = 2, and along x = 3. To the left of x = 3 they point up between y = −2 and y = 2 and down outside that band; to the right of x = 3 they point the other way. The solution curve runs along y = −2 on the left, climbs steeply through (0, 0.5), and runs along y = 2 on the right.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"grid":false,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"(x-3)(y^2-4)","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true,"solutions":[{"through":[0,0.5]}]}}
{{< /apfigure >}}

*Direction field for the initial-value problem $y'=(x-3)(y^2-4),$ $y(0)=0.5.$*

The values of the solution to this initial-value problem stay between $y=-2$ and $y=2,$ which are the equilibrium solutions to the differential equation. However, an initial-value problem starting with $-2<y<2$ can never cross the equilibrium solutions $y=2$ and $y=-2.$ Therefore, since $y^2-4<0$ and for $x>3,$ $y'=(x-3)(y^2-4)<0,$ $y$ is decreasing and therefore approaches $y=-2.$ Therefore, $y=-2$ is an asymptotically stable solution to the differential equation.

What happens when the initial value is below $y=-2?$ This scenario is illustrated below, with the initial value $y(0)=-3.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = (x − 3)(y² − 4). The arrows are horizontal along y = −2, along y = 2, and along x = 3. To the left of x = 3 they point up between y = −2 and y = 2 and down outside that band; to the right of x = 3 they point the other way. The solution curve runs along y = −2 on the left and turns down just before the y-axis, where it is drawn as far as (0, −3).","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"grid":false,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"(x-3)(y^2-4)","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true,"solutions":[{"through":[0,-3],"to":0}]}}
{{< /apfigure >}}

*Direction field for the initial-value problem $y'=(x-3)(y^2-4),$ $y(0)=-3.$*

We can see that for initial values $y<-2$ for $x>3,$ $y'=(x-3)(y^2-4)>0$ and $y$ is increasing and therefore approaches $y=-2.$ This reaffirms that $y=-2$ is an asymptotically stable solution to the differential equation.

*Source note:* this argument is about a solution that lies just below $y=-2$ at some $x>3.$ The solution drawn above, with $y(0)=-3,$ is not one of them: it falls without bound near $x=0.14$ and never reaches $x=3.$

### Example: Stability of an Equilibrium Solution

Create a direction field for the differential equation $y'=(y-3)^2(y^2+y-2)$ and identify any equilibrium solutions. Classify each of the equilibrium solutions as stable, unstable, or semi-stable.

**Solution**

The direction field is shown below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Direction field of y′ = (y − 3)²(y² + y − 2). The arrows are horizontal along y = −2, y = 1, and y = 3. They point up below y = −2, down between y = −2 and y = 1, up between y = 1 and y = 3, and up above y = 3.","xMin":-5,"xMax":5,"yMin":-5,"yMax":5,"unit":44,"grid":false,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.5},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":2.5},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"segments":[{"from":[-5,-5],"to":[5,-5]},{"from":[5,-5],"to":[5,5]},{"from":[5,5],"to":[-5,5]},{"from":[-5,5],"to":[-5,-5]}],"slopeField":{"f":"(y-3)^2*(y^2+y-2)","xStep":0.5,"yStep":0.5,"xFrom":-4.5,"xTo":4.5,"yFrom":-4.5,"yTo":4.5,"arrows":true}}
{{< /apfigure >}}

*Direction field for the differential equation $y'=(y-3)^2(y^2+y-2).$*

The equilibrium solutions are $y=-2,$ $y=1,$ and $y=3.$ To classify each of the solutions, look at an arrow directly above or below each of these values. For example, at $y=-2$ the arrows directly below this solution point up, and the arrows directly above the solution point down. Therefore all initial conditions close to $y=-2$ approach $y=-2,$ and the solution is stable. For the solution $y=1,$ all initial conditions above and below $y=1$ are repelled (pushed away) from $y=1,$ so this solution is unstable. The solution $y=3$ is semi-stable, because for initial conditions slightly greater than $3,$ the solution approaches infinity, and for initial conditions slightly less than $3,$ the solution approaches $y=3.$

**Analysis**

It is possible to find the equilibrium solutions to the differential equation by setting the right-hand side equal to zero and solving for $y.$ This approach gives the same equilibrium solutions as those we saw in the direction field.

{{< fillin
  question="Create a direction field for the differential equation $y'=(x+5)(y+2)(y^2-4y+4)$ and identify any equilibrium solutions. Enter every equilibrium solution in the form $y=c,$ separated by commas."
  answer="y=-2,y=2"
  answerMode="unordered"
  answerForm="solved:y decimal"
  answerDisplay="$y=-2$ and $y=2$"
  hint="First create the direction field and look for horizontal dashes that go all the way across."
>}}

{{< multiplechoice
  question="Create a direction field for the differential equation $y'=(x+5)(y+2)(y^2-4y+4)$ and identify any equilibrium solutions. Classify the lowest of the equilibrium solutions as stable, unstable, or semi-stable, judging it where $x>-5.$"
  answer="unstable"
  hint="Examine the slope lines directly above and below the equilibrium solution."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< multiplechoice
  question="Create a direction field for the differential equation $y'=(x+5)(y+2)(y^2-4y+4)$ and identify any equilibrium solutions. Classify the highest of the equilibrium solutions as stable, unstable, or semi-stable, judging it where $x>-5.$"
  answer="semi-stable"
  hint="Examine the slope lines directly above and below the equilibrium solution."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

*Source note:* the source classifies these equilibrium solutions without saying where; the factor $x+5$ changes sign at $x=-5,$ so each classification holds on one side of that line and reverses on the other. The questions above say which side.

## Euler’s Method

Consider the initial-value problem

$$y'=2x-3,\quad y(0)=3.$$

Integrating both sides of the differential equation gives $y=x^2-3x+C,$ and solving for $C$ yields the particular solution $y=x^2-3x+3.$ The solution for this initial-value problem appears as the parabola in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola y = x² − 3x + 3, opening upward with vertex (1.5, 0.75) and drawn up to height 4 on both sides, and below it a path of six line segments joining seven dots at (0, 3), (0.5, 1.5), (1, 0.5), (1.5, 0), (2, 0), (2.5, 0.5), and (3, 1.5). The parabola and the path both start from (0, 3) for x at least 0.","xMin":-1.25,"xMax":4.25,"yMin":-1.25,"yMax":4.25,"unit":56,"grid":false,"tickLabels":true,"tickStep":0.5,"quadratics":[{"a":1,"b":-3,"c":3,"from":-0.3028,"to":3.3028,"arrows":false}],"polylines":[{"through":[[0,3],[0.5,1.5],[1,0.5],[1.5,0],[2,0],[2.5,0.5],[3,1.5]]}],"points":[{"at":[0,3]},{"at":[0.5,1.5]},{"at":[1,0.5]},{"at":[1.5,0]},{"at":[2,0]},{"at":[2.5,0.5]},{"at":[3,1.5]}]}
{{< /apfigure >}}

*Euler’s Method for the initial-value problem $y'=2x-3,$ $y(0)=3.$*

The graph through the dots consists of line segments that approximate the solution to the initial-value problem. The graph starts at the same initial value of $(0,3).$ Then the slope of the solution at any point is determined by the right-hand side of the differential equation, and the length of the line segment is determined by increasing the $x$ value by $0.5$ each time (the *step size*). This approach is the basis of Euler’s Method.

Before we state Euler’s Method as a theorem, let’s consider another initial-value problem:

$$y'=x^2-y^2,\quad y(-1)=2.$$

The idea behind direction fields can also be applied to this problem to study the behavior of its solution. For example, at the point $(-1,2),$ the slope of the solution is given by $y'=(-1)^2-2^2=-3,$ so the slope of the tangent line to the solution at that point is also equal to $-3.$ Now we define $x_0=-1$ and $y_0=2.$ Since the slope of the solution at this point is equal to $-3,$ we can use the method of linear approximation to approximate $y$ near $(-1,2).$

$$L(x)=y_0+f'(x_0)(x-x_0).$$

Here $x_0=-1,$ $y_0=2,$ and $f'(x_0)=-3,$ so the linear approximation becomes

$$
\begin{aligned}L(x)&=2-3\left(x-(-1)\right)\\[4pt]&=2-3x-3\\[4pt]&=-3x-1.\end{aligned}
$$

Now we choose a **step size**. The step size is a small value, typically $0.1$ or less, that serves as an increment for $x;$ it is represented by the variable $h.$ In our example, let $h=0.1.$ Incrementing $x_0$ by $h$ gives our next $x$ value:

$$x_1=x_0+h=-1+0.1=-0.9.$$

We can substitute $x_1=-0.9$ into the linear approximation to calculate $y_1.$

$$
\begin{aligned}y_1&=L(x_1)\\[4pt]&=-3(-0.9)-1\\[4pt]&=1.7.\end{aligned}
$$

Therefore the approximate $y$ value for the solution when $x=-0.9$ is $y=1.7.$ We can then repeat the process, using $x_1=-0.9$ and $y_1=1.7$ to calculate $x_2$ and $y_2.$ The new slope is given by $y'=(-0.9)^2-(1.7)^2=-2.08.$ First, $x_2=x_1+h=-0.9+0.1=-0.8.$ Using linear approximation gives

$$
\begin{aligned}L(x)&=y_1+f'(x_1)(x-x_1)\\[4pt]&=1.7-2.08\left(x-(-0.9)\right)\\[4pt]&=1.7-2.08x-1.872\\[4pt]&=-2.08x-0.172.\end{aligned}
$$

Finally, we substitute $x_2=-0.8$ into the linear approximation to calculate $y_2.$

$$
\begin{aligned}y_2&=L(x_2)\\[4pt]&=-2.08x_2-0.172\\[4pt]&=-2.08(-0.8)-0.172\\[4pt]&=1.492.\end{aligned}
$$

Therefore the approximate value of the solution to the differential equation is $y=1.492$ when $x=-0.8.$

What we have just shown is the idea behind **Euler’s Method**. Repeating these steps gives a list of values for the solution. These values are shown in the table below, rounded off to four decimal places.

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $x_n$ | $-1$ | $-0.9$ | $-0.8$ | $-0.7$ | $-0.6$ | $-0.5$ |
| $y_n$ | $2$ | $1.7$ | $1.492$ | $1.3334$ | $1.2046$ | $1.0955$ |

| $n$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $x_n$ | $-0.4$ | $-0.3$ | $-0.2$ | $-0.1$ | $0$ |
| $y_n$ | $1.0005$ | $0.9164$ | $0.8414$ | $0.7746$ | $0.7156$ |

*Using Euler’s Method to Approximate Solutions to a Differential Equation*

*Source note:* the source prints the last four values of $y_n$ with a $1$ before the decimal point where the calculation gives a $0,$ and prints $y_6$ as $1.0004;$ the values here are the ones the steps above produce.

{{< callout type="info" >}}
**Euler’s Method**

Consider the initial-value problem

$$y'=f(x,y),\quad y(x_0)=y_0.$$

To approximate a solution to this problem using Euler’s method, define

$$
\begin{aligned}x_n&=x_0+nh\\[4pt]y_n&=y_{n-1}+hf(x_{n-1},y_{n-1}).\end{aligned}
$$

Here $h>0$ represents the step size and $n$ is an integer, starting with $1.$ The number of steps taken is counted by the variable $n.$
{{< /callout >}}

Typically $h$ is a small value, say $0.1$ or $0.05.$ The smaller the value of $h,$ the more calculations are needed. The higher the value of $h,$ the fewer calculations are needed. However, the tradeoff results in a lower degree of accuracy for larger step size, as illustrated in the two graphs below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the parabola y = x² − 3x + 3, with vertex (1.5, 0.75), and below it a path of six line segments joining seven dots at (0, 3), (0.5, 1.5), (1, 0.5), (1.5, 0), (2, 0), (2.5, 0.5), and (3, 1.5).","caption":"(a)","xMin":-1.25,"xMax":4.25,"yMin":-1.25,"yMax":4.25,"unit":56,"grid":false,"tickLabels":true,"tickStep":0.5,"quadratics":[{"a":1,"b":-3,"c":3,"from":-0.3028,"to":3.3028,"arrows":false}],"polylines":[{"through":[[0,3],[0.5,1.5],[1,0.5],[1.5,0],[2,0],[2.5,0.5],[3,1.5]]}],"points":[{"at":[0,3]},{"at":[0.5,1.5]},{"at":[1,0.5]},{"at":[1.5,0]},{"at":[2,0]},{"at":[2.5,0.5]},{"at":[3,1.5]}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same parabola, and below it, closer to it than in panel (a), a path of twelve line segments joining thirteen dots at (0, 3), (0.25, 2.25), (0.5, 1.625), (0.75, 1.125), (1, 0.75), (1.25, 0.5), (1.5, 0.375), (1.75, 0.375), (2, 0.5), (2.25, 0.75), (2.5, 1.125), (2.75, 1.625), and (3, 2.25).","caption":"(b)","xMin":-1.25,"xMax":4.25,"yMin":-1.25,"yMax":4.25,"unit":56,"grid":false,"tickLabels":true,"tickStep":0.5,"quadratics":[{"a":1,"b":-3,"c":3,"from":-0.3028,"to":3.3028,"arrows":false}],"polylines":[{"through":[[0,3],[0.25,2.25],[0.5,1.625],[0.75,1.125],[1,0.75],[1.25,0.5],[1.5,0.375],[1.75,0.375],[2,0.5],[2.25,0.75],[2.5,1.125],[2.75,1.625],[3,2.25]]}],"points":[{"at":[0,3]},{"at":[0.25,2.25]},{"at":[0.5,1.625]},{"at":[0.75,1.125]},{"at":[1,0.75]},{"at":[1.25,0.5]},{"at":[1.5,0.375]},{"at":[1.75,0.375]},{"at":[2,0.5]},{"at":[2.25,0.75]},{"at":[2.5,1.125]},{"at":[2.75,1.625]},{"at":[3,2.25]}]}
{{< /apfigure >}}

*Euler’s method for the initial-value problem $y'=2x-3,$ $y(0)=3$ with (a) a step size of $h=0.5;$ and (b) a step size of $h=0.25.$*

### Example: Using Euler’s Method

Consider the initial-value problem

$$y'=3x^2-y^2+1,\quad y(0)=2.$$

Use Euler’s method with a step size of $0.1$ to generate a table of values for the solution for values of $x$ between $0$ and $1.$

**Solution**

We are given $h=0.1$ and $f(x,y)=3x^2-y^2+1.$ Furthermore, the initial condition $y(0)=2$ gives $x_0=0$ and $y_0=2.$ Using the formulas of Euler’s Method, starting with $n=1,$ we can generate the table below.

| $n$ | $x_n$ | $y_n=y_{n-1}+hf(x_{n-1},y_{n-1})$ |
| :--- | :--- | :--- |
| $0$ | $0$ | $2$ |
| $1$ | $0.1$ | $y_1=y_0+hf(x_0,y_0)=1.7$ |
| $2$ | $0.2$ | $y_2=y_1+hf(x_1,y_1)=1.514$ |
| $3$ | $0.3$ | $y_3=y_2+hf(x_2,y_2)=1.3968$ |
| $4$ | $0.4$ | $y_4=y_3+hf(x_3,y_3)=1.3287$ |
| $5$ | $0.5$ | $y_5=y_4+hf(x_4,y_4)=1.3001$ |
| $6$ | $0.6$ | $y_6=y_5+hf(x_5,y_5)=1.3061$ |
| $7$ | $0.7$ | $y_7=y_6+hf(x_6,y_6)=1.3435$ |
| $8$ | $0.8$ | $y_8=y_7+hf(x_7,y_7)=1.4100$ |
| $9$ | $0.9$ | $y_9=y_8+hf(x_8,y_8)=1.5032$ |
| $10$ | $1.0$ | $y_{10}=y_9+hf(x_9,y_9)=1.6202$ |

*Using Euler’s Method to Approximate Solutions to a Differential Equation*

*Source note:* the source says “with $n=0$” here; the formula for $y_n$ uses $y_{n-1},$ so its first use is with $n=1,$ as the theorem above says.

With ten calculations, we are able to approximate the values of the solution to the initial-value problem for values of $x$ between $0$ and $1.$

For more information on [Euler’s method](http://www.openstax.org/l/20_EulersMethod) use this applet.

The table below is for the initial-value problem $y'=x^3+y^2,$ $y(1)=-2,$ with a step size of $0.1.$ Three of its entries are left out.

| $n$ | $x_n$ | $y_n=y_{n-1}+hf(x_{n-1},y_{n-1})$ |
| :--- | :--- | :--- |
| $0$ | $1$ | $-2$ |
| $1$ | $1.1$ | a |
| $2$ | $1.2$ | b |
| $3$ | $1.3$ | $-0.8387$ |
| $4$ | $1.4$ | $-0.5487$ |
| $5$ | $1.5$ | $-0.2442$ |
| $6$ | $1.6$ | $0.0993$ |
| $7$ | $1.7$ | $0.5099$ |
| $8$ | $1.8$ | $1.0272$ |
| $9$ | $1.9$ | $1.7159$ |
| $10$ | $2$ | c |

{{< fillin
  question="Consider the initial-value problem $y'=x^3+y^2,$ $y(1)=-2.$ Using a step size of $0.1,$ generate a table with approximate values for the solution to the initial-value problem for values of $x$ between $1$ and $2.$ Enter entry a, the value of $y_1.$"
  answer="-1.5"
  answerForm="decimal"
  answerDisplay="$-1.5$"
  hint="Start by identifying the value of $h,$ then figure out what $f(x,y)$ is. Then use the formula for Euler’s Method to calculate $y_1.$"
>}}

{{< fillin
  question="Consider the initial-value problem $y'=x^3+y^2,$ $y(1)=-2.$ Using a step size of $0.1,$ generate a table with approximate values for the solution to the initial-value problem for values of $x$ between $1$ and $2.$ Enter entry b, the value of $y_2,$ rounded to four decimal places."
  answer="-1.1419"
  answerForm="decimal"
  answerDisplay="$-1.1419$"
  hint="Use the formula for Euler’s Method again, with $x_1$ and $y_1$ in place of $x_0$ and $y_0.$"
>}}

{{< fillin
  question="Consider the initial-value problem $y'=x^3+y^2,$ $y(1)=-2.$ Using a step size of $0.1,$ generate a table with approximate values for the solution to the initial-value problem for values of $x$ between $1$ and $2.$ Enter entry c, the value of $y_{10},$ rounded to four decimal places."
  answer="2.6962"
  answerForm="decimal"
  answerDisplay="$2.6962$"
  hint="Use the formula for Euler’s Method with $n=10;$ the row for $n=9$ holds the two numbers it needs."
>}}

Visit this [website](http://www.openstax.org/l/20_EulerMethod2) for a practical application of the material in this section.

## Key concepts

- A direction field is a mathematical object used to graphically represent solutions to a first-order differential equation.
- Euler’s Method is a numerical technique that can be used to approximate solutions to a differential equation.

## Key equations

| | |
| :--- | :--- |
| **Euler’s Method** | $\begin{aligned}x_n&=x_0+nh\\[4pt]y_n&=y_{n-1}+hf(x_{n-1},y_{n-1}),\text{ where }h\text{ is the step size}\end{aligned}$ |

## Key terms

- **asymptotically semi-stable solution** — $y=k$ if it is neither asymptotically stable nor asymptotically unstable
- **asymptotically stable solution** — $y=k$ if there exists $\varepsilon>0$ such that for any value $c\in(k-\varepsilon,k+\varepsilon)$ the solution to the initial-value problem $y'=f(x,y),$ $y(x_0)=c$ approaches $k$ as $x$ approaches infinity
- **asymptotically unstable solution** — $y=k$ if there exists $\varepsilon>0$ such that for any value $c\in(k-\varepsilon,k+\varepsilon)$ the solution to the initial-value problem $y'=f(x,y),$ $y(x_0)=c$ never approaches $k$ as $x$ approaches infinity
- **direction field (slope field)** — a mathematical object used to graphically represent solutions to a first-order differential equation; at each point in a direction field, a line segment appears whose slope is equal to the slope of a solution to the differential equation passing through that point
- **equilibrium solution** — any solution to the differential equation of the form $y=c,$ where $c$ is a constant
- **Euler’s Method** — a numerical technique used to approximate solutions to an initial-value problem
- **solution curve** — a curve graphed in a direction field that corresponds to the solution to the initial-value problem passing through a given point in the direction field
- **step size** — the increment $h$ that is added to the $x$ value at each step in Euler’s Method

## Practice

### Draw the direction field for a given first-order differential equation

{{< fillin
  question="Draw the direction field for the differential equation $y'=e^t,$ then solve the differential equation. Enter the general solution, ending in $+C.$"
  answer="e^{t}+C"
  answerForm="plus-constant"
  answerDisplay="$y=e^t+C$"
  hint="The right-hand side depends on $t$ alone, so integrate both sides with respect to $t.$"
>}}

{{< fillin
  question="Draw the direction field for the differential equation $\tfrac{dy}{dt}=te^t,$ then solve the differential equation. Enter the general solution, ending in $+C.$"
  answer="e^{t}(t-1)+C"
  answerForm="plus-constant"
  answerDisplay="$y=e^t(t-1)+C$"
  hint="The right-hand side depends on $t$ alone. Integrate it by parts."
>}}

The five direction fields below are for the next two exercises.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal at (−1, 2), (0, 0), and (1, −2). They point down to the left of the line through those points and up to the right of it.","caption":"(a)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"(1/2)y+t","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a direction field for t from −5 to 5 and y from −2 to 2. All the arrows in a column are parallel. They are nearly horizontal at the left and point up more and more steeply toward the right.","caption":"(b)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"e^t","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): a direction field for t from −5 to 5 and y from −2 to 2. All the arrows in a row are parallel. They are horizontal along the t-axis, point down above it, and point up below it.","caption":"(c)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"-3y","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal along both axes. They point up in quadrants two and four and down in quadrants one and three.","caption":"(d)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"-t*y","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (e): a direction field for t from −5 to 5 and y from −2 to 2. All the arrows in a column are parallel. They are horizontal along the y-axis, point up to the left of it, and point down to the right of it.","caption":"(e)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"-3t","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< multiplechoice
  question="Match the direction field with the given differential equation: which of the five direction fields above belongs to $y'=-3t?$"
  answer="(e)"
  hint="Decide which variable the slope depends on, then find its sign on each side of the $y$-axis."
>}}
(a)
(b)
(c)
(d)
(e)
{{< /multiplechoice >}}

{{< multiplechoice
  question="Match the direction field with the given differential equation: which of the five direction fields above belongs to $y'=\tfrac{1}{2}y+t?$"
  answer="(a)"
  hint="Find the points where the slope is zero, and look for the field whose horizontal segments lie along them."
>}}
(a)
(b)
(c)
(d)
(e)
{{< /multiplechoice >}}

The five direction fields below are for the next three exercises.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal along both axes. For y from −1.5 to 1.5 they point up in quadrants one and three and down in quadrants two and four; in the rows y = 2 and y = −2 they point the other way.","caption":"(a)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"t*tan(y)","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal along both axes. In every row off the t-axis they point up in quadrants one and three and down in quadrants two and four.","caption":"(b)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"t*sin(y)","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal along both axes. Off the axes they point down everywhere to the left of the y-axis and up everywhere to the right of it.","caption":"(c)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"y^2*t^3","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): a direction field for t from −5 to 5 and y from −2 to 2. All the arrows in a row are parallel. They are horizontal along the t-axis and point up both above and below it.","caption":"(d)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"sin(y)^2","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (e): a direction field for t from −5 to 5 and y from −2 to 2. The arrows are horizontal along the y-axis, and off it they are less steep in the rows y = 1.5 and y = −1.5 than in the rows beside them. In those two rows and between them they point up on the left and down on the right; in the rows y = 2 and y = −2 they point the other way.","caption":"(e)","xMin":-5.5,"xMax":5.5,"yMin":-2.5,"yMax":2.5,"xUnit":34,"yUnit":68,"grid":false,"xLabel":"t","tickLabels":true,"xTickStep":5,"yTickStep":1,"xTickOffset":170,"yTickOffset":187,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"segments":[{"from":[-5.5,-2.5],"to":[5.5,-2.5]},{"from":[5.5,-2.5],"to":[5.5,2.5]},{"from":[5.5,2.5],"to":[-5.5,2.5]},{"from":[-5.5,2.5],"to":[-5.5,-2.5]}],"slopeField":{"f":"-t*cos(y)","vars":["t","y"],"xStep":1,"yStep":0.5,"xFrom":-5,"xTo":5,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< multiplechoice
  question="Match the direction field with the given differential equation: which of the five direction fields above belongs to $y'=t\sin y?$"
  answer="(b)"
  hint="Find where the slope is zero and its sign in each quadrant, then see how the steepness changes as $y$ goes from $0$ to $2.$"
>}}
(a)
(b)
(c)
(d)
(e)
{{< /multiplechoice >}}

{{< multiplechoice
  question="Match the direction field with the given differential equation: which of the five direction fields above belongs to $y'=t\tan y?$"
  answer="(a)"
  hint="Compare the sign of the slope just below $y=\tfrac{\pi}{2}$ with its sign just above."
>}}
(a)
(b)
(c)
(d)
(e)
{{< /multiplechoice >}}

{{< multiplechoice
  question="Match the direction field with the given differential equation: which of the five direction fields above belongs to $y'=y^2t^3?$"
  answer="(c)"
  hint="Find the sign of each factor of the slope in each quadrant."
>}}
(a)
(b)
(c)
(d)
(e)
{{< /multiplechoice >}}

### Use a direction field to draw a solution curve of a first-order differential equation

The direction field below is from the differential equation $y'=-2y.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The direction field of y′ = −2y for x and y from −2 to 2, drawn as short arrows. All the arrows in a row are parallel, and the rows are steeper the farther they are from the x-axis.","xMin":-2.1666666666666665,"xMax":2.1666666666666665,"yMin":-2.1666666666666665,"yMax":2.1666666666666665,"unit":80,"grid":false,"tickLabels":true,"tickStep":1,"xTickOffset":173,"yTickOffset":173,"xMarks":[{"at":-1.833333},{"at":-1.666667},{"at":-1.5},{"at":-1.333333},{"at":-1.166667},{"at":-0.833333},{"at":-0.666667},{"at":-0.5},{"at":-0.333333},{"at":-0.166667},{"at":0.166667},{"at":0.333333},{"at":0.5},{"at":0.666667},{"at":0.833333},{"at":1.166667},{"at":1.333333},{"at":1.5},{"at":1.666667},{"at":1.833333}],"yMarks":[{"at":-1.833333},{"at":-1.666667},{"at":-1.5},{"at":-1.333333},{"at":-1.166667},{"at":-0.833333},{"at":-0.666667},{"at":-0.5},{"at":-0.333333},{"at":-0.166667},{"at":0.166667},{"at":0.333333},{"at":0.5},{"at":0.666667},{"at":0.833333},{"at":1.166667},{"at":1.333333},{"at":1.5},{"at":1.666667},{"at":1.833333}],"segments":[{"from":[-2.1666666666666665,-2.1666666666666665],"to":[2.1666666666666665,-2.1666666666666665]},{"from":[2.1666666666666665,-2.1666666666666665],"to":[2.1666666666666665,2.1666666666666665]},{"from":[2.1666666666666665,2.1666666666666665],"to":[-2.1666666666666665,2.1666666666666665]},{"from":[-2.1666666666666665,2.1666666666666665],"to":[-2.1666666666666665,-2.1666666666666665]}],"slopeField":{"f":"-2y","xStep":0.5,"yStep":0.5,"xFrom":-2,"xTo":2,"yFrom":-2,"yTo":2,"arrows":true}}
{{< /apfigure >}}

{{< fillin
  question="Use the direction field above from the differential equation $y'=-2y.$ Are there any equilibria? What are their stabilities? Answer the first question: enter every equilibrium solution in the form $y=c,$ separated by commas."
  answer="y=0"
  answerForm="solved:y decimal"
  answerDisplay="$y=0$"
  hint="Look for horizontal segments that go all the way across the field, or set the right-hand side equal to zero."
>}}

{{< multiplechoice
  question="Use the direction field above from the differential equation $y'=-2y.$ Are there any equilibria? What are their stabilities? Answer the second question."
  answer="stable"
  hint="Follow the segments just above and just below the equilibrium from left to right."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

The direction field below is from the differential equation $y'=y^2-2y.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The direction field of y′ = y² − 2y for x and y from −5 to 5, drawn as short arrows. All the arrows in a row are parallel.","xMin":-5.5,"xMax":6.5,"yMin":-5.5,"yMax":6.5,"unit":30,"grid":false,"tickLabels":true,"tickStep":2,"xTickOffset":165.0,"yTickOffset":165.0,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"segments":[{"from":[-5.5,-5.5],"to":[6.5,-5.5]},{"from":[6.5,-5.5],"to":[6.5,6.5]},{"from":[6.5,6.5],"to":[-5.5,6.5]},{"from":[-5.5,6.5],"to":[-5.5,-5.5]}],"slopeField":{"f":"y^2-2y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-5,"yTo":5,"arrows":true}}
{{< /apfigure >}}

{{< fillin
  question="Use the direction field above from the differential equation $y'=y^2-2y.$ Are there any equilibria? What are their stabilities? Answer the first question: enter every equilibrium solution in the form $y=c,$ separated by commas."
  answer="y=0,y=2"
  answerMode="unordered"
  answerForm="solved:y decimal"
  answerDisplay="$y=0$ and $y=2$"
  hint="Look for horizontal segments that go all the way across the field, or set the right-hand side equal to zero."
>}}

{{< multiplechoice
  question="Use the direction field above from the differential equation $y'=y^2-2y.$ Are there any equilibria? What are their stabilities? Answer the second question for the lowest of the equilibria."
  answer="stable"
  hint="Follow the segments just above and just below the equilibrium from left to right."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the direction field above from the differential equation $y'=y^2-2y.$ Are there any equilibria? What are their stabilities? Answer the second question for the highest of the equilibria."
  answer="unstable"
  hint="Follow the segments just above and just below the equilibrium from left to right."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the direction field above from the differential equation $y'=y^2-2y.$ Which graph shows the solution for the initial condition $y(0)=1?$"
  mode="graph"
  answerIndex="2"
  hint="Start at the point the initial condition gives, and follow the arrows from there in both directions."
>}}
{"ariaLabel":"The direction field of y′ = y² − 2y with one curve. The curve starts near y = 2 on the left, falls through (1, 1), and levels off near the x-axis on the right.","xMin":-5.5,"xMax":6.5,"yMin":-5.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"tickStep":2,"xTickOffset":132.0,"yTickOffset":132.0,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"segments":[{"from":[-5.5,-5.5],"to":[6.5,-5.5]},{"from":[6.5,-5.5],"to":[6.5,6.5]},{"from":[6.5,6.5],"to":[-5.5,6.5]},{"from":[-5.5,6.5],"to":[-5.5,-5.5]}],"slopeField":{"f":"y^2-2y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-5,"yTo":5,"arrows":true,"solutions":[{"through":[1,1]}]}}
===OPT===
{"ariaLabel":"The direction field of y′ = y² − 2y with one curve. The curve lies above y = 2: it starts near that line on the left and rises steeply through (0, 3) to the top edge.","xMin":-5.5,"xMax":6.5,"yMin":-5.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"tickStep":2,"xTickOffset":132.0,"yTickOffset":132.0,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"segments":[{"from":[-5.5,-5.5],"to":[6.5,-5.5]},{"from":[6.5,-5.5],"to":[6.5,6.5]},{"from":[6.5,6.5],"to":[-5.5,6.5]},{"from":[-5.5,6.5],"to":[-5.5,-5.5]}],"slopeField":{"f":"y^2-2y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-5,"yTo":5,"arrows":true,"solutions":[{"through":[0,3]}]}}
===OPT===
{"ariaLabel":"The direction field of y′ = y² − 2y with one curve. The curve starts near y = 2 on the left, falls through (0, 1), and levels off near the x-axis on the right.","xMin":-5.5,"xMax":6.5,"yMin":-5.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"tickStep":2,"xTickOffset":132.0,"yTickOffset":132.0,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"segments":[{"from":[-5.5,-5.5],"to":[6.5,-5.5]},{"from":[6.5,-5.5],"to":[6.5,6.5]},{"from":[6.5,6.5],"to":[-5.5,6.5]},{"from":[-5.5,6.5],"to":[-5.5,-5.5]}],"slopeField":{"f":"y^2-2y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-5,"yTo":5,"arrows":true,"solutions":[{"through":[0,1]}]}}
===OPT===
{"ariaLabel":"The direction field of y′ = y² − 2y with one curve. The curve lies below the x-axis: it rises steeply from the bottom edge through (0, −1) and levels off near the x-axis on the right.","xMin":-5.5,"xMax":6.5,"yMin":-5.5,"yMax":6.5,"unit":24,"grid":false,"tickLabels":true,"tickStep":2,"xTickOffset":132.0,"yTickOffset":132.0,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"segments":[{"from":[-5.5,-5.5],"to":[6.5,-5.5]},{"from":[6.5,-5.5],"to":[6.5,6.5]},{"from":[6.5,6.5],"to":[-5.5,6.5]},{"from":[-5.5,6.5],"to":[-5.5,-5.5]}],"slopeField":{"f":"y^2-2y","xStep":1,"yStep":1,"xFrom":-5,"xTo":5,"yFrom":-5,"yTo":5,"arrows":true,"solutions":[{"through":[0,-1]}]}}
{{< /multiplechoice >}}

### Use Euler’s Method to approximate the solution to a first-order differential equation

{{< fillin
  question="Estimate the solution of $y'=t^2,$ $y(0)=2$ using Euler’s method with $n=5$ steps over the interval $[0,1].$ Enter the estimate of $y(1),$ rounded to two decimal places."
  answer="2.24"
  answerForm="decimal"
  answerDisplay="$2.24$"
  hint="Find the step size from the length of the interval and the number of steps, then apply the formula for $y_n$ five times."
>}}

{{< fillin
  question="Solve the initial-value problem $y'=t^2,$ $y(0)=2$ exactly, to compare with the estimate Euler’s method gives over the interval $[0,1].$ Enter the exact value of $y(1).$"
  answer="\frac{7}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{7}{3}$"
  hint="Integrate both sides, use the initial condition to find the constant, then substitute $t=1.$"
>}}

*Source note:* the source’s printed exact value for this exercise is the initial value $y(0),$ not the value at $t=1;$ the answer graded here is computed from the exact solution.

{{< fillin
  question="Estimate the solution of $y'=y+t^2,$ $y(0)=3$ using Euler’s method with $n=5$ steps over the interval $[0,1].$ Enter the estimate of $y(1),$ rounded to six decimal places."
  answer="7.739264"
  answerForm="decimal"
  answerDisplay="$7.739264$"
  hint="Each step uses both the current $t$ and the current $y.$ Keep every digit until the last step."
>}}

{{< fillin
  question="The exact solution of $y'=y+t^2,$ $y(0)=3$ is $y=5e^t-2-t^2-2t.$ To compare it with the estimate Euler’s method gives over the interval $[0,1],$ enter the exact value of $y(1).$"
  answer="5(e-1)"
  answerForm="exact"
  answerDisplay="$5(e-1)$"
  hint="Substitute $t=1$ into the exact solution and combine the numbers."
>}}

{{< fillin
  question="Estimate the solution of $y'=e^{(x+y)},$ $y(0)=-1$ using Euler’s method with $n=5$ steps over the interval $[0,1].$ Enter the estimate of $y(1),$ rounded to four decimal places."
  answer="-0.2535"
  answerForm="decimal"
  answerDisplay="$-0.2535$"
  hint="Each step adds the step size times $e^{(x+y)}$ at the current point. Round only at the end."
>}}

{{< fillin
  question="The exact solution of $y'=e^{(x+y)},$ $y(0)=-1$ is $y=-\ln(e+1-e^x).$ To compare it with the estimate Euler’s method gives over the interval $[0,1],$ enter the exact value of $y(1).$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Substitute $x=1$ and simplify inside the logarithm first."
>}}

{{< fillin
  question="Estimate the solution of $y'=2^x,$ $y(0)=0$ using Euler’s method with $n=5$ steps over the interval $[0,1].$ Enter the estimate of $y(1),$ rounded to three decimal places."
  answer="1.345"
  answerForm="decimal"
  answerDisplay="$1.345$"
  hint="The slope at each step depends on $x$ alone: use its value at the left end of the step."
>}}

{{< fillin
  question="The exact solution of $y'=2^x,$ $y(0)=0$ is $y=\tfrac{2^x-1}{\ln(2)}.$ To compare it with the estimate Euler’s method gives over the interval $[0,1],$ enter the exact value of $y(1).$"
  answer="\frac{1}{\ln(2)}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{\ln(2)}$"
  hint="Substitute $x=1$ and simplify the numerator."
>}}

{{< fillin
  question="Estimate the solution of $y'=-5t,$ $y(0)=-2$ using Euler’s method with $n=5$ steps over the interval $[0,1].$ Enter the estimate of $y(1).$"
  answer="-4"
  answerForm="decimal"
  answerDisplay="$-4$"
  hint="The slope at each step depends on $t$ alone: use its value at the left end of the step."
>}}

{{< fillin
  question="The exact solution of $y'=-5t,$ $y(0)=-2$ is $y=-\tfrac{5}{2}t^2-2.$ To compare it with the estimate Euler’s method gives over the interval $[0,1],$ enter the exact value of $y(1).$"
  answer="-\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{9}{2}$"
  hint="Substitute $t=1$ into the exact solution, taking care with both signs."
>}}

*Source note:* the source’s printed exact value for this exercise does not agree with the exact solution it states; the answer graded here is the value that solution gives.

{{< fillin
  question="Consider the initial-value problem $y'=ty,$ $y(0)=2.$ Solve the initial-value problem for the exact solution. Enter the solution as an expression in $t.$"
  answer="2e^{\frac{t^{2}}{2}}"
  answerDisplay="$y=2e^{t^2/2}$"
  hint="Try a function of the form $y=Ae^{g(t)},$ and find the $g(t)$ and the $A$ that satisfy the equation and the initial condition."
>}}

*Source note:* the source labels its answer to this exercise $y';$ it is the solution $y.$

{{< fillin
  question="Use Euler’s Method to compute an approximate solution to the initial-value problem $y'=ty,$ $y(0)=2$ at $t=1.$ Compute using $h=1.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Count the steps from $t=0$ to $t=1,$ and find the slope at the start of each."
>}}

{{< fillin
  question="Consider the initial-value problem $y'=ty,$ $y(0)=2.$ Evaluate the exact solution at $t=1.$ Enter the exact value."
  answer="2\sqrt{e}"
  answerForm="exact"
  answerDisplay="$2\sqrt{e}$"
  hint="Solve the initial-value problem first, then substitute $t=1.$"
>}}

{{< fillin
  question="Consider the initial-value problem $y'=-2y,$ $y(0)=2.$ By calculator or computer, approximate the solution using Euler’s Method at $t=10$ using $h=0.1.$ Enter the approximation in scientific notation, with the coefficient rounded to four decimal places."
  answer="4.0741\times10^{-10}"
  answerForm="sig-figs:5 last-digit:0 scientific-notation"
  answerDisplay="$4.0741\times10^{-10}$"
  hint="Each step multiplies $y$ by the same number. Find that number and count the steps."
>}}

*Source note:* the source prints the power of ten in this answer as a power of $e,$ from a calculator’s E-notation.

---

<small>This section is adapted from [Calculus Volume 2, Section 4.2: Direction Fields and Numerical Methods](https://openstax.org/books/calculus-volume-2/pages/4-2-direction-fields-and-numerical-methods) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every direction field and graph is redrawn from its equation, on the source window where the source prints a scale or its field fixes one; the source’s temperature field prints no scale, so its window is chosen to match the drawing. The field for $y'=-2y$ is drawn with arrows of one length, where the source varies them. Cross-references to numbered figures, tables, and equations are reworded to point to them in place, and the sentence that names a graph by its color names it by its dots. The two-part table of values for $y'=x^2-y^2$ is set as two tables. The checkpoint on $y'=(x+5)(y+2)(y^2-4y+4)$ says on which side of $x=-5$ its equilibrium solutions are classified, with a note in place, because the source does not. Three slips are corrected, each with a note in place or here: five values in that table, the starting value of $n$ in the Euler’s Method example, and the labels and values of the printed answers named below. Drawing a direction field and sketching a solution curve are not asked, so the checkpoint on $y'=x^2-y^2$ and the exercises whose printed answer is only a drawing are omitted; the checkpoint on equilibrium solutions and the exercises on $y'=-2y$ and $y'=y^2-2y$ ask for the equilibrium solutions and the stability of each; the sketch through $(0,1)$ for $y'=y^2-2y$ is asked as a choice among four graphs; and the matching exercises do not ask for the explanation. The checkpoint on $y'=x^3+y^2$ prints its table and asks three entries. The hints of the checkpoints on equilibrium solutions and on $y'=x^3+y^2$ are divided among their questions and reworded. Selected end-of-section exercises are adapted into interactive practice; rounding and answer-format instructions are added, and the [T] technology marker is dropped. Each exercise that compares Euler’s method with an exact solution is asked as two questions, the estimate and the exact value at the right end of the interval; the question about the method’s accuracy is not asked. The exercises on $y'=ty$ restate the initial-value problem of the exercise they refer to; the one with a step size of $0.001$ and the table of relative errors are not asked, because the printed values belong to step sizes ten times as large. A note says that the solution drawn with $y(0)=-3$ is not one the argument beside it covers. The printed exact values for $y'=t^2$ and $y'=-5t,$ the label of the exact solution of $y'=ty,$ and the power in the answer for $y'=-2y$ at $t=10$ are corrected.</small>
