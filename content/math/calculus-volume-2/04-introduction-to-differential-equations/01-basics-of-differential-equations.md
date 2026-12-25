---
title: Basics of Differential Equations
description: >-
  What a differential equation and its solutions are, the order of a
  differential equation, general and particular solutions, and
  initial-value problems, with the motion of a falling baseball — adapted
  from OpenStax Calculus Volume 2, Section 4.1.
source_section: "4.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Identify the order of a differential equation.
- Explain what is meant by a solution to a differential equation.
- Distinguish between the general solution and a particular solution of a differential equation.
- Identify an initial-value problem.
- Identify whether a given function is a solution to a differential equation or an initial-value problem.
{{< /callout >}}

Calculus is the mathematics of change, and rates of change are expressed by derivatives. Thus, one of the most common ways to use calculus is to set up an equation containing an unknown function $y=f(x)$ and its derivative, known as a *differential equation*. Solving such equations often provides information about how quantities change and frequently provides insight into how and why the changes occur.

Techniques for solving differential equations can take many different forms, including direct solution, use of graphs, or computer calculations. We introduce the main ideas in this chapter and describe them in a little more detail later in the course. In this section we study what differential equations are, how to verify their solutions, some methods that are used for solving them, and some examples of common and useful equations.

## General Differential Equations

Consider the equation $y'=3x^2,$ which is an example of a differential equation because it includes a derivative. There is a relationship between the variables $x$ and $y$: $y$ is an unknown function of $x.$ Furthermore, the left-hand side of the equation is the derivative of $y.$ Therefore we can interpret this equation as follows: Start with some function $y=f(x)$ and take its derivative. The answer must be equal to $3x^2.$ What function has a derivative that is equal to $3x^2?$ One such function is $y=x^3,$ so this function is considered a **solution to a differential equation**.

{{< callout type="info" >}}
**Definition.** A **differential equation** is an equation involving an unknown function $y=f(x)$ and one or more of its derivatives. A solution to a differential equation is a function $y=f(x)$ that satisfies the differential equation when $f$ and its derivatives are substituted into the equation.
{{< /callout >}}

Go to this [website](http://www.openstax.org/l/20_Differential) to explore more on this topic.

Some examples of differential equations and their solutions appear in the table below.

| Equation | Solution |
| :--- | :--- |
| $y'=2x$ | $y=x^2$ |
| $y'+3y=6x+11$ | $y=e^{-3x}+2x+3$ |
| $y''-3y'+2y=24e^{-2x}$ | $y=3e^x-4e^{2x}+2e^{-2x}$ |

*Examples of Differential Equations and Their Solutions*

Note that a solution to a differential equation is not necessarily unique, primarily because the derivative of a constant is zero. For example, $y=x^2+4$ is also a solution to the first differential equation in the table above. We will return to this idea a little bit later in this section. For now, let’s focus on what it means for a function to be a solution to a differential equation.

### Example: Verifying Solutions of Differential Equations

Verify that the function $y=e^{-3x}+2x+3$ is a solution to the differential equation $y'+3y=6x+11.$

**Solution**

To verify the solution, we first calculate $y'$ using the chain rule for derivatives. This gives $y'=-3e^{-3x}+2.$ Next we substitute $y$ and $y'$ into the left-hand side of the differential equation:

$$(-3e^{-3x}+2)+3(e^{-3x}+2x+3).$$

The resulting expression can be simplified by first distributing to eliminate the parentheses, giving

$$-3e^{-3x}+2+3e^{-3x}+6x+9.$$

Combining like terms leads to the expression $6x+11,$ which is equal to the right-hand side of the differential equation. This result verifies that $y=e^{-3x}+2x+3$ is a solution of the differential equation.

{{< fillin
  question="Verify that $y=2e^{3x}-2x-2$ is a solution to the differential equation $y'-3y=6x+4.$ Enter the derivative $y'$ that you substitute into the left-hand side."
  answer="6e^{3x}-2"
  answerDisplay="$y'=6e^{3x}-2$"
  hint="First calculate $y'$ then substitute both $y'$ and $y$ into the left-hand side."
>}}

It is convenient to define characteristics of differential equations that make it easier to talk about them and categorize them. The most basic characteristic of a differential equation is its order.

{{< callout type="info" >}}
**Definition.** The **order of a differential equation** is the highest order of any derivative of the unknown function that appears in the equation.
{{< /callout >}}

### Example: Identifying the Order of a Differential Equation

What is the order of each of the following differential equations?

a. $y'-4y=x^2-3x+4$

b. $x^2y'''-3xy''+xy'-3y=\sin x$

c. $\tfrac{4}{x}y^{(4)}-\tfrac{6}{x^2}y''+\tfrac{12}{x^4}y=x^3-3x^2+4x-12$

**Solution**

a. The highest derivative in the equation is $y',$ so the order is $1.$

b. The highest derivative in the equation is $y''',$ so the order is $3.$

c. The highest derivative in the equation is $y^{(4)},$ so the order is $4.$

{{< fillin
  question="What is the order of the following differential equation? $(x^4-3x)y^{(5)}-(3x^2+1)y'+3y=\sin x\cos x$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$5$"
  hint="What is the highest derivative in the equation?"
>}}

## General and Particular Solutions

We already noted that the differential equation $y'=2x$ has at least two solutions: $y=x^2$ and $y=x^2+4.$ The only difference between these two solutions is the last term, which is a constant. What if the last term is a different constant? Will this expression still be a solution to the differential equation? In fact, any function of the form $y=x^2+C,$ where $C$ represents any constant, is a solution as well. The reason is that the derivative of $x^2+C$ is $2x,$ regardless of the value of $C.$ It can be shown that any solution of this differential equation must be of the form $y=x^2+C.$ This is an example of a **general solution** to a differential equation. A graph of some of these solutions is given below. (*Note*: in this graph we used even integer values for $C$ ranging between $-4$ and $4.$ In fact, there is no restriction on the value of $C;$ it can be an integer or not.)

{{< apfigure kind="graph" >}}
{"ariaLabel":"Five parabolas y = x² + C on one pair of axes, all opening upward with their lowest points on the y-axis: at 4 for C = 4, at 2 for C = 2, at the origin for C = 0, at −2 for C = −2, and at −4 for C = −4. Each is drawn up to the height y = 5.","xMin":-4.6,"xMax":4.6,"yMin":-4.6,"yMax":5.3,"unit":30,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"c":4,"from":-1,"to":1,"arrows":false},{"a":1,"c":2,"from":-1.7321,"to":1.7321,"arrows":false},{"a":1,"c":0,"from":-2.2361,"to":2.2361,"arrows":false},{"a":1,"c":-2,"from":-2.6458,"to":2.6458,"arrows":false},{"a":1,"c":-4,"from":-3,"to":3,"arrows":false}],"segments":[{"from":[1,4.9],"to":[3.35,4.4]},{"from":[1.43,3.98],"to":[3.2,3.6]},{"from":[1.76,3.06],"to":[2.95,2.8]},{"from":[2.06,2.22],"to":[2.75,2.02]}],"texts":[{"at":[3.45,4.25],"text":"C = 4","italic":true},{"at":[3.3,3.45],"text":"C = 2","italic":true},{"at":[3.05,2.65],"text":"C = 0","italic":true},{"at":[2.85,1.85],"text":"C = -2","italic":true},{"at":[2.6,1.05],"text":"C = -4","italic":true}]}
{{< /apfigure >}}

*Family of solutions to the differential equation $y'=2x.$*

In this example, we are free to choose any solution we wish; for example, $y=x^2-3$ is a member of the family of solutions to this differential equation. This is called a **particular solution** to the differential equation. A particular solution can often be uniquely identified if we are given additional information about the problem.

### Example: Finding a Particular Solution

Find the particular solution to the differential equation $y'=2x$ passing through the point $(2,7).$

**Solution**

Any function of the form $y=x^2+C$ is a solution to this differential equation. To determine the value of $C,$ we substitute the values $x=2$ and $y=7$ into this equation and solve for $C$:

$$\begin{aligned}y&=x^2+C\\[4pt]7&=2^2+C=4+C\\[4pt]C&=3.\end{aligned}$$

Therefore the particular solution passing through the point $(2,7)$ is $y=x^2+3.$

{{< fillin
  question="Find the particular solution to the differential equation $y'=4x+3$ passing through the point $(1,7),$ given that $y=2x^2+3x+C$ is a general solution to the differential equation. Enter the solution as an expression in $x.$"
  answer="2x^{2}+3x+2"
  answerDisplay="$y=2x^2+3x+2$"
  hint="First substitute $x=1$ and $y=7$ into the equation, then solve for $C.$"
>}}

## Initial-Value Problems

Usually a given differential equation has an infinite number of solutions, so it is natural to ask which one we want to use. To choose one solution, more information is needed. Some specific information that can be useful is an **initial value**, which is an ordered pair that is used to find a particular solution.

A differential equation together with one or more initial values is called an **initial-value problem**. The general rule is that the number of initial values needed for an initial-value problem is equal to the order of the differential equation. For example, if we have the differential equation $y'=2x,$ then $y(3)=7$ is an initial value, and when taken together, these equations form an initial-value problem. The differential equation $y''-3y'+2y=4e^x$ is second order, so we need two initial values. With initial-value problems of order greater than one, the same value should be used for the independent variable. An example of initial values for this second-order equation would be $y(0)=2$ and $y'(0)=-1.$ These two initial values together with the differential equation form an initial-value problem. These problems are so named because often the independent variable in the unknown function is $t,$ which represents time. Thus, a value of $t=0$ represents the beginning of the problem.

### Example: Verifying a Solution to an Initial-Value Problem

Verify that the function $y=2e^{-2t}+e^t$ is a solution to the initial-value problem

$$y'+2y=3e^t,\quad y(0)=3.$$

**Solution**

For a function to satisfy an initial-value problem, it must satisfy both the differential equation and the initial condition. To show that $y$ satisfies the differential equation, we start by calculating $y'.$ This gives $y'=-4e^{-2t}+e^t.$ Next we substitute both $y$ and $y'$ into the left-hand side of the differential equation and simplify:

$$\begin{aligned}y'+2y&=(-4e^{-2t}+e^t)+2(2e^{-2t}+e^t)\\[4pt]&=-4e^{-2t}+e^t+4e^{-2t}+2e^t\\[4pt]&=3e^t.\end{aligned}$$

This is equal to the right-hand side of the differential equation, so $y=2e^{-2t}+e^t$ solves the differential equation. Next we calculate $y(0)$:

$$\begin{aligned}y(0)&=2e^{-2(0)}+e^0\\[4pt]&=2+1\\[4pt]&=3.\end{aligned}$$

This result verifies the initial value. Therefore the given function satisfies the initial-value problem.

{{< fillin
  question="Verify that $y=3e^{2t}+4\sin t$ is a solution to the initial-value problem $y'-2y=4\cos t-8\sin t,$ $y(0)=3.$ Enter the derivative $y'$ that you substitute into the left-hand side."
  answer="6e^{2t}+4\cos t"
  answerDisplay="$y'=6e^{2t}+4\cos t$"
  hint="First verify that $y$ solves the differential equation. Then check the initial value."
>}}

In the last example, the initial-value problem consisted of two parts. The first part was the differential equation $y'+2y=3e^t,$ and the second part was the initial value $y(0)=3.$ These two equations together formed the initial-value problem.

The same is true in general. An initial-value problem consists of two parts: the differential equation and the initial condition. The differential equation has a family of solutions, and the initial condition determines the value of $C.$ The family of solutions to the differential equation in the last example is given by $y=e^t+Ce^{-2t}.$ This family of solutions is shown in the following graph, with the particular solution $y=e^t+2e^{-2t}$ labeled.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Seven curves y = e^t + Ce^(−2t), for C = 3, 2, 1, 0, −1, −2, and −3, each labeled with its equation. They cross the vertical axis at 4, 3, 2, 1, 0, −1, and −2 in that order and run together near y = 7.4 at t = 2. The curves for C = 3, 2, and 1 fall from the left to a lowest point and then rise; the curves for C = 0, −1, −2, and −3 rise throughout. The curve y = e^t + 2e^(−2t) passes through the labeled point (0, 3).","xMin":-0.8,"xMax":2.15,"yMin":-9,"yMax":12.6,"xUnit":130,"yUnit":17,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"xLabel":"t","xMarks":[{"at":-0.25},{"at":0.25},{"at":0.75},{"at":1.25},{"at":1.75}],"functions":[{"f":"e^t+3e^(-2t)","var":"t","from":-0.625,"to":2,"arrows":false},{"f":"e^t+2e^(-2t)","var":"t","from":-0.625,"to":2,"arrows":false},{"f":"e^t+e^(-2t)","var":"t","from":-0.625,"to":2,"arrows":false},{"f":"e^t-e^(-2t)","var":"t","from":-0.625,"to":2,"arrows":false},{"f":"e^t-2e^(-2t)","var":"t","from":-0.625,"to":2,"arrows":false},{"f":"e^t-3e^(-2t)","var":"t","from":-0.526,"to":2,"arrows":false}],"curves":[{"kind":"exp","b":2.718281828459045,"from":-0.625,"to":2,"arrows":false}],"points":[{"at":[0,3]}],"segments":[{"from":[0,3],"to":[0.18,8.45]},{"from":[0.06,3.723],"to":[0.28,7.7]},{"from":[0.14,2.662],"to":[0.395,6.1]},{"from":[0.21,1.891],"to":[0.485,4.7]},{"from":[0.18,0.5],"to":[0.32,-2.15]},{"from":[0.14,-0.361],"to":[0.24,-3.7]},{"from":[0.1,-1.351],"to":[0.14,-5.25]}],"texts":[{"at":[0.13,8.7],"text":"(0, 3)"},{"at":[0.31,7.4],"text":"y = e^{t} + 3e^{-2t}","italic":true},{"at":[0.43,5.8],"text":"y = e^{t} + 2e^{-2t}","italic":true},{"at":[0.52,4.4],"text":"y = e^{t} + e^{-2t}","italic":true},{"at":[-0.74,1.1],"text":"y = e^{t}","italic":true},{"at":[0.35,-2.9],"text":"y = e^{t} - e^{-2t}","italic":true},{"at":[0.27,-4.5],"text":"y = e^{t} - 2e^{-2t}","italic":true},{"at":[0.15,-6.1],"text":"y = e^{t} - 3e^{-2t}","italic":true}]}
{{< /apfigure >}}

*A family of solutions to the differential equation $y'+2y=3e^t.$ The particular solution $y=e^t+2e^{-2t}$ is labeled.*

### Example: Solving an Initial-value Problem

Solve the following initial-value problem:

$$y'=3e^x+x^2-4,\quad y(0)=5.$$

**Solution**

The first step in solving this initial-value problem is to find a general family of solutions. To do this, we find an antiderivative of both sides of the differential equation

$$\int y'\,dx=\int(3e^x+x^2-4)\,dx,$$

namely,

$$y+C_1=3e^x+\tfrac{1}{3}x^3-4x+C_2.$$

We are able to integrate both sides because the *y* term appears by itself. Notice that there are two integration constants: $C_1$ and $C_2.$ Solving this equation for $y$ gives

$$y=3e^x+\tfrac{1}{3}x^3-4x+C_2-C_1.$$

Because $C_1$ and $C_2$ are both constants, $C_2-C_1$ is also a constant. We can therefore define $C=C_2-C_1,$ which leads to the equation

$$y=3e^x+\tfrac{1}{3}x^3-4x+C.$$

Next we determine the value of $C.$ To do this, we substitute $x=0$ and $y=5$ into this last equation and solve for $C$:

$$\begin{aligned}5&=3e^0+\tfrac{1}{3}0^3-4(0)+C\\[4pt]5&=3+C\\[4pt]C&=2.\end{aligned}$$

Now we substitute the value $C=2$ into the same equation. The solution to the initial-value problem is $y=3e^x+\tfrac{1}{3}x^3-4x+2.$

**Analysis**

The difference between a general solution and a particular solution is that a general solution involves a family of functions, either explicitly or implicitly defined, of the independent variable. The initial value or values determine which particular solution in the family of solutions satisfies the desired conditions.

{{< fillin
  question="Solve the initial-value problem $y'=x^2-4x+3-6e^x,$ $y(0)=8.$ Enter the solution as an expression in $x.$"
  answer="\frac{1}{3}x^{3}-2x^{2}+3x-6e^{x}+14"
  answerDisplay="$y=\tfrac{1}{3}x^3-2x^2+3x-6e^x+14$"
  hint="First take the antiderivative of both sides of the differential equation. Then substitute $x=0$ and $y=8$ into the resulting equation and solve for $C.$"
>}}

In physics and engineering applications, we often consider the forces acting upon an object, and use this information to understand the resulting motion that may occur. For example, if we start with an object at Earth’s surface, the primary force acting upon that object is gravity. Physicists and engineers can use this information, along with **Newton’s second law of motion** (in equation form $F=ma,$ where $F$ represents force, $m$ represents mass, and $a$ represents acceleration), to derive an equation that can be solved.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A baseball, drawn as a circle with two curved seams, and below it an arrow pointing straight down, labeled g = 9.8 m/sec².","unit":32,"circles":[{"at":[0,0],"r":1},{"at":[-1.35,-0.85],"r":1.36,"from":-6.2,"to":70.6},{"at":[1.35,0.85],"r":1.36,"from":173.8,"to":250.6}],"segments":[{"from":[0,-1.3],"to":[0,-4.2],"arrow":true}],"texts":[{"at":[0.25,-2.75],"text":"\\mathit{g} = 9.8 m/sec²"}]}
{{< /apfigure >}}

*For a baseball falling in air, the only force acting on it is gravity (neglecting air resistance).*

*Source note:* the source’s figure labels the arrow $g=-9.8\text{ m/sec}^2.$ In this section $g$ is the positive number $9.8,$ and the arrow shows the direction.

In the figure above we assume that the only force acting on a baseball is the force of gravity. This assumption ignores air resistance. (The force due to air resistance is considered in a later discussion.) The acceleration due to gravity at Earth’s surface, $g,$ is approximately $9.8\text{ m/s}^2.$ We introduce a frame of reference, where Earth’s surface is at a height of 0 meters. Let $v(t)$ represent the velocity of the object in meters per second. If $v(t)>0,$ the ball is rising, and if $v(t)<0,$ the ball is falling (see the figure below).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A baseball, drawn as a circle with two curved seams, with an arrow above it pointing straight up, labeled v(t) > 0, and an arrow below it pointing straight down, labeled v(t) < 0.","unit":32,"circles":[{"at":[0,0],"r":1},{"at":[-1.35,-0.85],"r":1.36,"from":-6.2,"to":70.6},{"at":[1.35,0.85],"r":1.36,"from":173.8,"to":250.6}],"segments":[{"from":[0,1.35],"to":[0,5.3],"arrow":true},{"from":[0,-1.35],"to":[0,-5.3],"arrow":true}],"texts":[{"at":[0.25,3],"text":"v(t) > 0","italic":true},{"at":[0.25,-3.2],"text":"v(t) < 0","italic":true}]}
{{< /apfigure >}}

*Possible velocities for the rising/falling baseball.*

Our goal is to solve for the velocity $v(t)$ at any time $t.$ To do this, we set up an initial-value problem. Suppose the mass of the ball is $m,$ where $m$ is measured in kilograms. We use Newton’s second law, which states that the force acting on an object is equal to its mass times its acceleration $(F=ma).$ Acceleration is the derivative of velocity, so $a(t)=v'(t).$ Therefore the force acting on the baseball is given by $F=m\,v'(t).$ However, this force must be equal to the force of gravity acting on the object, which (again using Newton’s second law) is given by $F_g=-mg,$ since this force acts in a downward direction. Therefore we obtain the equation $F=F_g,$ which becomes $m\,v'(t)=-mg.$ Dividing both sides of the equation by $m$ gives the equation

$$v'(t)=-g.$$

Notice that this differential equation remains the same regardless of the mass of the object.

We now need an initial value. Because we are solving for velocity, it makes sense in the context of the problem to assume that we know the **initial velocity**, or the velocity at time $t=0.$ This is denoted by $v(0)=v_0.$

### Example: Velocity of a Moving Baseball

A baseball is thrown upward from a height of $3$ meters above Earth’s surface with an initial velocity of $10\text{ m/s},$ and the only force acting on it is gravity. The ball has a mass of $0.15\text{ kg}.$

a. Find the velocity $v(t)$ of the baseball at time $t.$

b. What is its velocity after $2$ seconds?

**Solution**

a. From the preceding discussion, the differential equation that applies in this situation is

$$v'(t)=-g,$$

where $g=9.8\text{ m/s}^2.$ The initial condition is $v(0)=v_0,$ where $v_0=10\text{ m/s}.$ Therefore the initial-value problem is $v'(t)=-9.8\text{ m/s}^2,$ $v(0)=10\text{ m/s}.$

The first step in solving this initial-value problem is to take the antiderivative of both sides of the differential equation. This gives

$$\begin{aligned}\int v'(t)\,dt&=\int-9.8\,dt\\[4pt]v(t)&=-9.8t+C.\end{aligned}$$

The next step is to solve for $C.$ To do this, substitute $t=0$ and $v(0)=10$:

$$\begin{aligned}v(t)&=-9.8t+C\\[4pt]v(0)&=-9.8(0)+C\\[4pt]10&=C.\end{aligned}$$

Therefore $C=10$ and the velocity function is given by $v(t)=-9.8t+10.$

b. To find the velocity after $2$ seconds, substitute $t=2$ into $v(t).$

$$\begin{aligned}v(t)&=-9.8t+10\\[4pt]v(2)&=-9.8(2)+10\\[4pt]v(2)&=-9.6.\end{aligned}$$

The units of velocity are meters per second. Since the answer is negative, the object is falling at a speed of $9.6\text{ m/s}.$

{{< fillin
  question="Suppose a rock falls from rest from a height of $100$ meters and the only force acting on it is gravity. Find an equation for the velocity $v(t)$ as a function of time, measured in meters per second. Enter $v(t)$ as an expression in $t.$"
  answer="-9.8t"
  answerDisplay="$v(t)=-9.8t$"
  hint="What is the initial velocity of the rock? Use this with the differential equation in the last example to form an initial-value problem, then solve for $v(t).$"
>}}

A natural question to ask after solving this type of problem is how high the object will be above Earth’s surface at a given point in time. Let $s(t)$ denote the height above Earth’s surface of the object, measured in meters. Because velocity is the derivative of position (in this case height), this assumption gives the equation $s'(t)=v(t).$ An initial value is necessary; in this case the initial height of the object works well. Let the initial height be given by the equation $s(0)=s_0.$ Together these assumptions give the initial-value problem

$$s'(t)=v(t),\quad s(0)=s_0.$$

If the velocity function is known, then it is possible to solve for the position function as well.

### Example: Height of a Moving Baseball

A baseball is thrown upward from a height of $3$ meters above Earth’s surface with an initial velocity of $10\text{ m/s},$ and the only force acting on it is gravity. The ball has a mass of $0.15$ kilogram.

a. Find the position $s(t)$ of the baseball at time $t.$

b. What is its height after $2$ seconds?

**Solution**

a. We already know the velocity function for this problem is $v(t)=-9.8t+10.$ The initial height of the baseball is $3$ meters, so $s_0=3.$ Therefore the initial-value problem for this example is

$$s'(t)=-9.8t+10,\quad s(0)=3.$$

*Source note:* the source’s sentence stops at “is,” and the initial-value problem it announces is missing; the page writes it from the velocity function and the initial height the sentence before gives.

To solve the initial-value problem, we first find the antiderivatives:

$$\begin{aligned}\int s'(t)\,dt&=\int(-9.8t+10)\,dt\\[4pt]s(t)&=-4.9t^2+10t+C.\end{aligned}$$

Next we substitute $t=0$ and solve for $C$:

$$\begin{aligned}s(t)&=-4.9t^2+10t+C\\[4pt]s(0)&=-4.9(0)^2+10(0)+C\\[4pt]3&=C.\end{aligned}$$

Therefore the position function is $s(t)=-4.9t^2+10t+3.$

b. The height of the baseball after $2\text{ s}$ is given by $s(2)$:

$$\begin{aligned}s(2)&=-4.9(2)^2+10(2)+3\\[4pt]&=-4.9(4)+23\\[4pt]&=3.4.\end{aligned}$$

Therefore the baseball is $3.4$ meters above Earth’s surface after $2$ seconds. It is worth noting that the mass of the ball cancelled out completely in the process of solving the problem.

## Key concepts

- A differential equation is an equation involving a function $y=f(x)$ and one or more of its derivatives. A solution is a function $y=f(x)$ that satisfies the differential equation when $f$ and its derivatives are substituted into the equation.
- The order of a differential equation is the highest order of any derivative of the unknown function that appears in the equation.
- A differential equation coupled with an initial value is called an initial-value problem. To solve an initial-value problem, first find the general solution to the differential equation, then determine the value of the constant. Initial-value problems have many applications in science and engineering.

## Key terms

- **differential equation** — an equation involving a function $y=y(x)$ and one or more of its derivatives
- **general solution (or family of solutions)** — the entire set of solutions to a given differential equation
- **initial value(s)** — a value or set of values that a solution of a differential equation satisfies for a fixed value of the independent variable
- **initial velocity** — the velocity at time $t=0$
- **initial-value problem** — a differential equation together with an initial value or values
- **order of a differential equation** — the highest order of any derivative of the unknown function that appears in the equation
- **particular solution** — member of a family of solutions to a differential equation that satisfies a particular initial condition
- **solution to a differential equation** — a function $y=f(x)$ that satisfies a given differential equation

## Practice

### Identify the order of a differential equation

{{< fillin
  question="Determine the order of the differential equation $y'+y=3y^2.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Find every derivative of $y$ in the equation, and count how many times $y$ is differentiated in each."
>}}

{{< fillin
  question="Determine the order of the differential equation $y'''+y''y'=3x^2.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$3$"
  hint="Find every derivative of $y$ in the equation, and count how many times $y$ is differentiated in each."
>}}

{{< fillin
  question="Determine the order of the differential equation $\tfrac{dy}{dt}=t.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Find every derivative of $y$ in the equation, and count how many times $y$ is differentiated in each."
>}}

{{< fillin
  question="Determine the order of the differential equation $\left(\tfrac{dy}{dt}\right)^2+8\tfrac{dy}{dt}+3y=4t.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Find every derivative of $y$ in the equation, and count how many times $y$ is differentiated in each."
>}}

### Explain what is meant by a solution to a differential equation

{{< fillin
  question="Substitute $y=Be^{3t}$ into $y'-y=8e^{3t}$ to find a particular solution. Enter the solution as an expression in $t.$"
  answer="4e^{3t}"
  answerDisplay="$y=4e^{3t}$"
  hint="Write $y'$ in terms of $B,$ substitute, and find the value of $B$ that makes the two sides equal for every $t.$"
>}}

{{< fillin
  question="Substitute $y=a+bt+ct^2$ into $y'+y=1+t^2$ to find a particular solution. Enter the solution as an expression in $t.$"
  answer="3-2t+t^{2}"
  answerDisplay="$y=3-2t+t^2$"
  hint="After substituting, the coefficients of $t^2,$ of $t,$ and the constant terms must each match on the two sides."
>}}

### Distinguish between the general solution and a particular solution of a differential equation

{{< fillin
  question="Find the particular solution to the differential equation $y'=3x^3$ that passes through $(1,4.75),$ given that $y=C+\tfrac{3x^4}{4}$ is a general solution. Enter the solution as an expression in $x.$"
  answer="4+\frac{3x^{4}}{4}"
  answerDisplay="$y=4+\tfrac{3x^4}{4}$"
  hint="Substitute the coordinates of the point into the general solution and solve for $C.$"
>}}

{{< fillin
  question="Find the particular solution to the differential equation $y'=2xy$ that passes through $\left(0,\tfrac{1}{2}\right),$ given that $y=Ce^{x^2}$ is a general solution. Enter the solution as an expression in $x.$"
  answer="\frac{1}{2}e^{x^{2}}"
  answerDisplay="$y=\tfrac{1}{2}e^{x^2}$"
  hint="Substitute the coordinates of the point into the general solution and solve for $C.$"
>}}

{{< fillin
  question="Find the particular solution to the differential equation $y'x^2=y$ that passes through $\left(1,\tfrac{2}{e}\right),$ given that $y=Ce^{-1/x}$ is a general solution. Enter the solution as an expression in $x.$"
  answer="2e^{-1/x}"
  answerDisplay="$y=2e^{-1/x}$"
  hint="Substitute the coordinates of the point into the general solution, and write $e^{-1}$ as a fraction before solving for $C.$"
>}}

{{< fillin
  question="Find the particular solution to the differential equation $\tfrac{du}{dt}=\tan u,$ for $t<1,$ whose graph ends at $\left(1,\tfrac{\pi}{2}\right),$ given that $u=\sin^{-1}(e^{C+t})$ is a general solution. Enter the solution as an expression in $t.$"
  answer="\sin^{-1}(e^{-1+t})"
  answerDisplay="$u=\sin^{-1}(e^{-1+t})$"
  hint="Substitute the coordinates of the point, take the sine of both sides, and then solve for $C.$"
>}}

*Source note:* the source asks for the solution that passes through this point, but $\tan u$ is undefined at $u=\tfrac{\pi}{2},$ so the equation holds only before the graph reaches it.

{{< fillin
  question="Find the particular solution to the differential equation $y'(1-x^2)=1+y$ that passes through $(0,-2),$ given that $y=C\tfrac{\sqrt{x+1}}{\sqrt{1-x}}-1$ is a general solution. Enter the solution as an expression in $x.$"
  answer="-\frac{\sqrt{x+1}}{\sqrt{1-x}}-1"
  answerDisplay="$y=-\tfrac{\sqrt{x+1}}{\sqrt{1-x}}-1$"
  hint="Substitute the coordinates of the point into the general solution and solve for $C.$"
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=\ln x+\tan x.$ Enter the general solution, ending in $+C.$"
  answer="C-x+x\ln x-\ln(\cos x)"
  answerForm="plus-constant"
  answerDisplay="$y=C-x+x\ln x-\ln(\cos x)$"
  hint="Integrate term by term: use integration by parts for the logarithm, and write the tangent as a quotient for the other term."
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=4^x.$ Enter the general solution, ending in $+C.$"
  answer="C+\frac{4^{x}}{\ln(4)}"
  answerForm="plus-constant"
  answerDisplay="$y=C+\tfrac{4^x}{\ln(4)}$"
  hint="Integrate both sides, using the rule for an exponential function whose base is not $e.$"
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=2t\sqrt{t^2+16}.$ Enter the general solution, ending in $+C.$"
  answer="\frac{2}{3}\sqrt{t^{2}+16}(t^{2}+16)+C"
  answerForm="plus-constant"
  answerDisplay="$y=\tfrac{2}{3}\sqrt{t^2+16}\,(t^2+16)+C$"
  hint="Integrate both sides with respect to $t,$ substituting for the expression under the radical."
>}}

{{< fillin
  question="Find the general solution to the differential equation $x'=t\sqrt{4+t}.$ Enter the general solution, ending in $+C.$"
  answer="\frac{2}{15}\sqrt{4+t}(3t^{2}+4t-32)+C"
  answerForm="plus-constant"
  answerDisplay="$x=\tfrac{2}{15}\sqrt{4+t}\,(3t^2+4t-32)+C$"
  hint="Integrate both sides with respect to $t.$ Substitute $u=4+t,$ and write the remaining $t$ in terms of $u.$"
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=\tfrac{y}{x}.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Cx"
  answerForm="general-solution"
  answerDisplay="$y=Cx$"
  hint="The equation says that the slope at each point equals $\tfrac{y}{x},$ the slope of the line from the origin to that point. Which curves have that property?"
>}}

{{< fillin
  question="Find the general solution to describe the velocity of a ball of mass $1\text{ lb}$ that is thrown upward at a rate $a$ ft/sec. Take the acceleration due to gravity as $32$ ft/sec². Enter $v(t)$ in terms of $t$ and $a.$"
  answer="-32t+a"
  answerDisplay="$v(t)=-32t+a$"
  hint="Use the differential equation $v'(t)=-g$ with the velocity at time $t=0.$"
>}}

### Identify an initial-value problem

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-t$ starting from $y(0)=1.$ Enter the solution as an expression in $t.$"
  answer="1-\frac{t^{2}}{2}"
  answerDisplay="$y=1-\tfrac{t^2}{2}$"
  hint="Integrate both sides, then use the initial value to find the constant."
>}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-t$ starting from $y(0)=-1.$ Enter the solution as an expression in $t.$"
  answer="-\frac{t^{2}}{2}-1"
  answerDisplay="$y=-\tfrac{t^2}{2}-1$"
  hint="Integrate both sides, then use the initial value to find the constant."
>}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-y$ starting from $y(0)=1.$ Enter the solution as an expression in $t.$"
  answer="e^{-t}"
  answerDisplay="$y=e^{-t}$"
  hint="Which functions have a derivative equal to their own opposite? Write the whole family, then use the initial value."
>}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-y$ starting from $y(0)=-1.$ Enter the solution as an expression in $t.$"
  answer="-e^{-t}"
  answerDisplay="$y=-e^{-t}$"
  hint="Which functions have a derivative equal to their own opposite? Write the whole family, then use the initial value."
>}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=4t$ starting from $y_0=10.$ Enter the solution as an expression in $t.$"
  answer="2(t^{2}+5)"
  answerDisplay="$y=2(t^2+5)$"
  hint="Integrate both sides, then use the value of $y$ at $t=0$ to find the constant."
>}}

{{< multiplechoice
  question="Solve the initial-value problem $\tfrac{dy}{dt}=4t$ starting from $y_0=10.$ At what time does $y$ increase to $100$ or drop to $1?$ Choose what $y$ does for $t>0.$"
  answer="reaches $100$"
  hint="Use the sign of $\tfrac{dy}{dt}$ to see which way $y$ moves from $10,$ and compare the values your solution takes for $t>0$ with $100$ and with $1.$"
>}}
reaches $100$
drops to $1$
reaches neither
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=4t$ starting from $y_0=10.$ At what time does $y$ increase to $100$ or drop to $1?$ Enter the time $t>0$ at which it does, as an exact value."
  answer="3\sqrt{5}"
  answerForm="simplified-radical"
  answerDisplay="$t=3\sqrt{5}$"
  hint="Use the sign of $\tfrac{dy}{dt}$ to decide which of the two values $y$ moves toward, then set the solution equal to it."
>}}
{{< /followup >}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-2y$ starting from $y_0=10.$ Enter the solution as an expression in $t.$"
  answer="10e^{-2t}"
  answerDisplay="$y=10e^{-2t}$"
  hint="Which functions have a derivative that is a constant multiple of themselves? Write the whole family, then use the value of $y$ at $t=0.$"
>}}

{{< multiplechoice
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-2y$ starting from $y_0=10.$ At what time does $y$ increase to $100$ or drop to $1?$ Choose what $y$ does for $t>0.$"
  answer="drops to $1$"
  hint="Use the sign of $\tfrac{dy}{dt}$ to see which way $y$ moves from $10,$ and compare the values your solution takes for $t>0$ with $100$ and with $1.$"
>}}
reaches $100$
drops to $1$
reaches neither
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-2y$ starting from $y_0=10.$ At what time does $y$ increase to $100$ or drop to $1?$ Enter the time $t>0$ at which it does, as an exact value."
  answer="-\frac{1}{2}\ln(\frac{1}{10})"
  answerForm="exact"
  answerDisplay="$t=-\tfrac{1}{2}\ln\left(\tfrac{1}{10}\right)$"
  hint="Use the sign of $\tfrac{dy}{dt}$ to decide which of the two values $y$ moves toward, then set the solution equal to it and take logarithms."
>}}
{{< /followup >}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=e^{-4t}$ starting from $y_0=10.$ Enter the solution as an expression in $t.$"
  answer="\frac{1}{4}(41-e^{-4t})"
  answerDisplay="$y=\tfrac{1}{4}(41-e^{-4t})$"
  hint="Integrate both sides, then use the value of $y$ at $t=0$ to find the constant; the exponential is not zero there."
>}}

{{< multiplechoice
  question="Solve the initial-value problem $\tfrac{dy}{dt}=e^{-4t}$ starting from $y_0=10.$ At what time does $y$ increase to $100$ or drop to $1?$ Choose what $y$ does for $t>0.$"
  answer="reaches neither"
  hint="Use the sign of $\tfrac{dy}{dt}$ to see which way $y$ moves from $10,$ and compare the values your solution takes for $t>0$ with $100$ and with $1.$"
>}}
reaches $100$
drops to $1$
reaches neither
{{< /multiplechoice >}}

{{< fillin
  question="You throw two objects with differing masses $m_1$ and $m_2$ upward into the air with the same initial velocity $a$ ft/s. What is the difference in their velocity after $1$ second? Enter the difference in feet per second."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$ ft/s"
  hint="Write the initial-value problem for the velocity of each object, and look for where the mass enters."
>}}

{{< fillin
  question="You throw a ball of mass $1$ kilogram upward with a velocity of $a=25$ m/s on Mars, where the acceleration of gravity is $g=3.711$ m/s². Use your calculator to approximate how much higher the ball went on Mars than on Earth, where $g=9.8$ m/s². Enter the difference in meters, rounded to three decimal places."
  answer="52.321"
  answerForm="decimal"
  answerDisplay="$52.321$ meters"
  hint="On each planet, find the velocity function, the time at which the velocity is zero, and the height gained by that time. Subtract before you round."
>}}

*Source note:* the source’s question gives Earth’s value of $g$ for Mars, does not name Earth, and writes both values of $g$ as negative numbers, where this section takes $g$ as positive; its printed answer differs from the value the stated accelerations give; the key here is the value they give.

{{< fillin
  question="A car on the freeway accelerates according to $a=15\cos(\pi t),$ where $t$ is measured in hours, and it has an initial speed of $50$ mph. Find the expression for the distance the car has traveled in time $t,$ assuming an initial distance of $0.$ Enter the distance in miles as an expression in $t.$"
  answer="50t-\frac{15}{\pi^{2}}\cos(\pi t)+\frac{15}{\pi^{2}}"
  answerDisplay="$x=50t-\tfrac{15}{\pi^2}\cos(\pi t)+\tfrac{15}{\pi^2}$"
  hint="Solve one initial-value problem for the velocity and a second one for the distance. Each has its own constant."
>}}

*Source note:* the constant term in the source’s printed answer does not make the distance zero at $t=0;$ the key here meets that condition.

{{< fillin
  question="A car on the freeway accelerates according to $a=15\cos(\pi t),$ where $t$ is measured in hours, and it has an initial speed of $50$ mph. Assuming an initial distance of $0,$ how long does it take the car to travel $100$ miles? Enter the time in hours."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$ hours"
  hint="Find the distance as a function of $t,$ set it equal to $100,$ and use a calculator to find where the two sides agree."
>}}

*Source note:* the source’s printed time comes from its expression for the distance, which is not zero at $t=0;$ the key here comes from the expression that is.

{{< fillin
  question="Solve $y'=e^{kt}$ with the initial condition $y(0)=0$ and solve $y'=1$ with the same initial condition. As $k$ approaches $0,$ what do you notice? Enter the solution of $y'=e^{kt}$ in terms of $k$ and $t.$"
  answer="\frac{1}{k}(e^{kt}-1)"
  answerDisplay="$y=\tfrac{1}{k}(e^{kt}-1)$"
  hint="Treat $k$ as a nonzero constant when you integrate, then use the initial condition to find the constant of integration."
>}}

{{< fillin
  question="Solve $y'=e^{kt}$ with the initial condition $y(0)=0$ and solve $y'=1$ with the same initial condition. As $k$ approaches $0,$ what do you notice? Enter the solution of $y'=1$ as an expression in $t.$"
  answer="t"
  answerDisplay="$y=t$"
  hint="Integrate both sides, then use the initial condition to find the constant of integration."
>}}

*Source note:* the source’s printed answer writes this second solution in a different variable from the first; the page keeps one variable for both.

### Identify whether a given function is a solution to a differential equation or an initial-value problem

{{< multiplechoice
  question="Which function is a solution to the differential equation $y'+2y=6x+1?$"
  answer="$y=5e^{-2x}+3x-1$"
  hint="Differentiate each function, substitute it and its derivative into the left-hand side, and compare with the right-hand side."
>}}
$y=5e^{2x}+3x-1$
$y=5e^{2x}+3x+1$
$y=5e^{-2x}+3x-1$
$y=5e^{-2x}+3x+1$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Which function is a solution to the initial-value problem $y'-y=2e^{3t},$ $y(0)=5?$"
  answer="$y=e^{3t}+4e^t$"
  hint="Test each function twice: once in the differential equation and once in the initial condition."
>}}
$y=2e^{3t}+3e^t$
$y=e^{3t}+4e^t$
$y=2e^{3t}+4e^t$
$y=e^{3t}+5e^t$
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 2, Section 4.1: Basics of Differential Equations](https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source’s two graphs and two diagrams are recreated as apfigure specs, each baseball drawn as a circle with two seams, and the constant in the labels of the first graph is written with the capital letter the text uses. Cross-references to numbered examples, figures, tables, and equations are reworded to name the thing or point to it in place, and in the example that solves an initial-value problem the two references for the substitution of the initial values point to the equation that holds the single constant, where the source’s point to the one with two. The initial-value problem missing from the example on the height of a baseball is supplied, and parentheses are added around the integrand there. Each checkpoint is an interactive component; the two that ask the reader to verify a solution ask for the derivative the verification rests on, an item written for this page. Selected end-of-section exercises are adapted into interactive practice: the exercises that give a general solution ask for the particular solution alone; exercises with two initial conditions, or with a solution and a time, are asked as separate items; the graphs of the solutions are not asked, nor are the calculator exercises on families of solutions, whose answers describe a picture; the exercises on the time at which a solution attains one of two given values ask first which one, if either, it attains for positive $t;$ the acceleration due to gravity in feet, which the source leaves unstated, is given in the question on the velocity of a thrown ball; the questions on a ball on Mars and on a car carry the data of the exercises they build on; the Mars question names Earth where the source’s wording does not and gives both values of $g$ as positive numbers, and its answer and both answers on the car are recomputed; the car’s time is asked in hours, not in hours and minutes; the solution of $y'=1$ is asked in the variable of its companion; and what happens as $k$ approaches $0$ is not asked. Instructions on how to enter or round an answer are added, and the technology marker is dropped. The two questions on whether a given function is a solution were written for this page. In the figure of the falling baseball the value of $g$ is written as a positive number, as the text uses it, and the exercise on $\tfrac{du}{dt}=\tan u$ asks for the solution whose graph ends at the given point, where the equation itself is undefined; each has a note in place.</small>
