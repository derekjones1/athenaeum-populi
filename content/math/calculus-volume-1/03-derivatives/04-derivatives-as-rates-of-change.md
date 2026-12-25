---
title: Derivatives as Rates of Change
description: >-
  Amount of change, velocity and acceleration, population growth, and marginal cost and revenue — adapted from OpenStax Calculus Volume 1, Section 3.4.
source_section: "3.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine a new value of a quantity from the old value and the amount of change.
- Calculate the average rate of change and explain how it differs from the instantaneous rate of change.
- Apply rates of change to displacement, velocity, and acceleration of an object moving along a straight line.
- Predict the future population from the present value and the population growth rate.
- Use derivatives to calculate marginal cost and revenue in a business situation.
{{< /callout >}}

In this section we look at some applications of the derivative by focusing on the interpretation of the derivative as the rate of change of a function. These applications include **acceleration** and velocity in physics, **population growth rates** in biology, and marginal functions in economics.

## Amount of Change Formula

One application for derivatives is to estimate an unknown value of a function at a point by using a known value of a function at some given point together with its rate of change at the given point. If $f(x)$ is a function defined on an interval $[a,a+h],$ then the **amount of change** of $f(x)$ over the interval is the change in the $y$ values of the function over that interval and is given by

$$f(a+h)-f(a).$$

The **average rate of change** of the function $f$ over that same interval is the ratio of the amount of change over that interval to the corresponding change in the $x$ values. It is given by

$$\tfrac{f(a+h)-f(a)}{h}.$$

As we already know, the instantaneous rate of change of $f(x)$ at $a$ is its derivative

$$f'(a)=\lim\limits_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$$

For small enough values of $h,$ $f'(a)\approx\tfrac{f(a+h)-f(a)}{h}.$ We can then solve for $f(a+h)$ to get the amount of change formula:

$$f(a+h)\approx f(a)+f'(a)h.$$

We can use this formula if we know only $f(a)$ and $f'(a)$ and wish to estimate the value of $f(a+h).$ For example, we may use the current population of a city and the rate at which it is growing to estimate its population in the near future. As we can see in the figure below, we are approximating $f(a+h)$ by the $y$ coordinate at $a+h$ on the line tangent to $f(x)$ at $x=a.$ Observe that the accuracy of this estimate depends on the value of $h$ as well as on how quickly the slope of $f$ changes near $a.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A decreasing curve f, concave up, falling from the upper left to the lower right. The point (a, f(a)) on the curve is marked, and the line tangent to f at that point falls more steeply and crosses the x-axis. Above x = a + h, the curve passes through the marked point (a + h, f(a + h)), and the tangent line passes below it through the marked point (a + h, f(a) + f′(a)h). A vertical segment joins these two points, and a leader from the words error in using f(a) + f′(a)h to estimate f(a + h) runs down and then left as an arrow that points to it.","xMin":-1.5,"xMax":11.5,"yMin":-1.2,"yMax":11,"unit":20,"grid":false,"tickLabels":false,"rationals":[{"num":[25.9,-1],"den":[3.1,1],"from":-0.5,"to":10.85,"arrows":false}],"segments":[{"from":[-1.2,9.4215],"to":[5.5,-0.8467]},{"from":[4,1.4521],"to":[4,3.0845]},{"from":[9.5,4.1],"to":[9.5,2.3]},{"from":[9.5,2.3],"to":[4.15,2.3],"arrows":"end"}],"points":[{"at":[1.25,5.6667],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))"},{"at":[4,3.0845],"label":"(\\mathit{a} + \\mathit{h}, \\mathit{f}(\\mathit{a} + \\mathit{h}))"},{"at":[4,1.4521],"label":"(\\mathit{a} + \\mathit{h}, \\mathit{f}(\\mathit{a}) + \\mathit{f}′(\\mathit{a})\\mathit{h})","labelSide":"se","labelNudge":[10,2]}],"xMarks":[{"at":1.25,"label":"a"},{"at":4,"label":"a + h"}],"texts":[{"at":[8.6,5.2],"text":"error in using \\mathit{f}(\\mathit{a}) + \\mathit{f}′(\\mathit{a})\\mathit{h}","anchor":"middle"},{"at":[8.6,4.4],"text":"to estimate \\mathit{f}(\\mathit{a} + \\mathit{h})","anchor":"middle"},{"at":[10.6,1.9],"text":"f","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The new value of a changed quantity equals the original value plus the rate of change times the interval of change: $f(a+h)\approx f(a)+f'(a)h.$*

*Source note:* the source says that the accuracy depends on $h$ and on the value of $f'(a).$ The slope itself does not matter: for a linear function the estimate is exact for every $h,$ however steep the line. What matters is how the slope changes between $a$ and $a+h.$

Here is an interesting [demonstration](http://www.openstax.org/l/20_chainrule) of rate of change.

### Example: Estimating the Value of a Function

If $f(3)=2$ and $f'(3)=5,$ estimate $f(3.2).$

**Solution**

Begin by finding $h.$ We have $h=3.2-3=0.2.$ Thus,

$$f(3.2)=f(3+0.2)\approx f(3)+(0.2)f'(3)=2+0.2(5)=3.$$

{{< fillin
  question="Given $f(10)=-5$ and $f'(10)=6,$ estimate $f(10.1).$"
  answer="-4.4"
  answerForm="decimal"
  answerDisplay="$f(10.1)\approx-4.4$"
  hint="Use the same process as in the preceding example."
>}}

## Motion along a Line

Another use for the derivative is to analyze motion along a line. We have described velocity as the rate of change of position. If we take the derivative of the velocity, we can find the acceleration, or the rate of change of velocity. It is also important to introduce the idea of **speed**, which is the magnitude of velocity. Thus, we can state the following mathematical definitions.

{{< callout type="info" >}}
**Definition.** Let $s(t)$ be a function giving the position of an object at time $t.$

The velocity of the object at time $t$ is given by $v(t)=s'(t).$

The speed of the object at time $t$ is given by $|v(t)|.$

The acceleration of the object at $t$ is given by $a(t)=v'(t)=s''(t).$
{{< /callout >}}

### Example: Comparing Instantaneous Velocity and Average Velocity

A ball is dropped from a height of 64 feet. Its height above ground (in feet) $t$ seconds later is given by $s(t)=-16t^2+64.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of s(t) = −16t² + 64 for t from 0 to 2: the curve starts at (0, 64), falls slowly at first and then more steeply, and reaches the t-axis at (2, 0).","xMin":0,"xMax":2.3,"yMin":0,"yMax":72,"xUnit":120,"yUnit":3.2,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":10,"xLabel":"t","yLabel":"s","xMarks":[{"at":0.25},{"at":0.75},{"at":1.25},{"at":1.75}],"quadratics":[{"a":-16,"b":0,"c":64,"from":0,"to":2,"arrows":false}],"texts":[{"at":[1.45,52],"text":"s(t) = −16t² + 64","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

a. What is the instantaneous velocity of the ball when it hits the ground?

b. What is the average velocity during its fall?

**Solution**

The first thing to do is determine how long it takes the ball to reach the ground. To do this, set $s(t)=0.$ Solving $-16t^2+64=0,$ we get $t=2,$ so it takes 2 seconds for the ball to reach the ground.

a. The instantaneous velocity of the ball as it strikes the ground is $v(2).$ Since $v(t)=s'(t)=-32t,$ we obtain $v(2)=-64\text{ ft/s}.$

b. The average velocity of the ball during its fall is

$$v_{\text{ave}}=\tfrac{s(2)-s(0)}{2-0}=\tfrac{0-64}{2}=-32\text{ ft/s}.$$

*Source note:* the source prints “we obtain $v(t)=-64$ ft/s” in part a; the value $-64$ ft/s is the velocity at $t=2,$ as the sentence before it says, so $v(2)$ is written here.

### Example: Interpreting the Relationship between $v(t)$ and $a(t)$

A particle moves along a coordinate axis in the positive direction to the right. Its position at time $t$ is given by $s(t)=t^3-4t+2.$ Find $v(1)$ and $a(1)$ and use these values to answer the following questions.

a. Is the particle moving from left to right or from right to left at time $t=1?$

b. Is the particle speeding up or slowing down at time $t=1?$

**Solution**

Begin by finding $v(t)$ and $a(t).$

$$v(t)=s'(t)=3t^2-4\quad\text{and}\quad a(t)=v'(t)=s''(t)=6t.$$

Evaluating these functions at $t=1,$ we obtain $v(1)=-1$ and $a(1)=6.$

a. Because $v(1)<0,$ the particle is moving from right to left.

b. Because $v(1)<0$ and $a(1)>0,$ velocity and acceleration are acting in opposite directions. In other words, the particle is being accelerated in the direction opposite the direction in which it is traveling, causing $|v(t)|$ to decrease. The particle is slowing down.

### Example: Position and Velocity

The position of a particle moving along a coordinate axis is given by $s(t)=t^3-9t^2+24t+4,$ $t\ge0.$

a. Find $v(t).$

b. At what time(s) is the particle at rest?

c. On what time intervals is the particle moving from left to right? From right to left?

d. Use the information obtained to sketch the path of the particle along a coordinate axis.

**Solution**

a. The velocity is the derivative of the position function:

$$v(t)=s'(t)=3t^2-18t+24.$$

b. The particle is at rest when $v(t)=0,$ so set $3t^2-18t+24=0.$ Factoring the left-hand side of the equation produces $3(t-2)(t-4)=0.$ Solving, we find that the particle is at rest at $t=2$ and $t=4.$

c. The particle is moving from left to right when $v(t)>0$ and from right to left when $v(t)<0.$ The figure below gives the analysis of the sign of $v(t)$ for $t\ge0,$ but it does not represent the axis along which the particle is moving.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A line for t that starts at a closed dot at 0 and ends in an arrow at the right, with closed dots also at 2 and 4 and unnumbered ticks at 1, 3, and 5. Above it, a row of signs labeled v(t) reads plus between 0 and 2, zero at 2, minus between 2 and 4, zero at 4, and plus after 4. The line is lettered t at its right end.","unit":52,"segments":[{"from":[0,0],"to":[5.7,0],"arrow":true},{"from":[1,-0.1],"to":[1,0.1]},{"from":[3,-0.1],"to":[3,0.1]},{"from":[5,-0.1],"to":[5,0.1]}],"points":[{"at":[0,0]},{"at":[2,0]},{"at":[4,0]}],"texts":[{"at":[0,-0.48],"text":"0","anchor":"middle"},{"at":[2,-0.48],"text":"2","anchor":"middle"},{"at":[4,-0.48],"text":"4","anchor":"middle"},{"at":[5.85,-0.09],"text":"t","italic":true},{"at":[-0.35,0.6],"text":"v(t)","italic":true,"anchor":"end"},{"at":[1,0.6],"text":"+","anchor":"middle"},{"at":[2,0.6],"text":"0","anchor":"middle"},{"at":[3,0.6],"text":"−","anchor":"middle"},{"at":[4,0.6],"text":"0","anchor":"middle"},{"at":[5,0.6],"text":"+","anchor":"middle"}]}
{{< /apfigure >}}

*The sign of $v(t)$ determines the direction of the particle.*

Since $3t^2-18t+24>0$ on $[0,2)\cup(4,+\infty),$ the particle is moving from left to right on these intervals.

Since $3t^2-18t+24<0$ on $(2,4),$ the particle is moving from right to left on this interval.

d. Before we can sketch the path of the particle, we need to know its position at the time it starts moving $(t=0)$ and at the times that it changes direction $(t=2,4).$ We have $s(0)=4,$ $s(2)=24,$ and $s(4)=20.$ This means that the particle begins on the coordinate axis at 4 and changes direction at 24 and 20 on the coordinate axis. The path of the particle is shown on a coordinate axis in the figure below.

{{< apfigure kind="numberline" >}}
{"ariaLabel":"A coordinate axis from −8 to 24, numbered every 4. Above it, the particle's path: a dot at 4 labeled t = 0, a path running right to 24, where it turns around at a dot labeled t = 2, runs left to 20, turns around again at a dot labeled t = 4, and runs right past the end of the axis.","min":-8,"max":24,"step":4,"path":{"stops":[{"at":4,"label":"\\mathit{t} = 0"},{"at":24,"label":"\\mathit{t} = 2"},{"at":20,"label":"\\mathit{t} = 4"}],"beyond":true}}
{{< /apfigure >}}

*The path of the particle can be determined by analyzing $v(t).$*

{{< multiplechoice
  question="A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=t^2-5t+1.$ Is the particle moving from right to left or from left to right at time $t=3?$"
  answer="from left to right"
  hint="Find $v(3)$ and look at the sign."
>}}
from right to left
from left to right
{{< /multiplechoice >}}

## Population Change

In addition to analyzing velocity, speed, acceleration, and position, we can use derivatives to analyze various types of populations, including those as diverse as bacteria colonies and cities. We can use a current population, together with a growth rate, to estimate the size of a population in the future. The population growth rate is the rate of change of a population and consequently can be represented by the derivative of the size of the population.

{{< callout type="info" >}}
**Definition.** If $P(t)$ is the number of entities present in a population, then the population growth rate of $P(t)$ is defined to be $P'(t).$
{{< /callout >}}

### Example: Estimating a Population

The population of a city is tripling every 5 years. If its current population is 10,000, what will be its approximate population 2 years from now?

**Solution**

Let $P(t)$ be the population (in thousands) $t$ years from now. Thus, we know that $P(0)=10$ and based on the information, we anticipate $P(5)=30.$ Now estimate $P'(0),$ the current growth rate, using

$$P'(0)\approx\tfrac{P(5)-P(0)}{5-0}=\tfrac{30-10}{5}=4.$$

By applying the amount of change formula to $P(t),$ we can estimate the population 2 years from now by writing

$$P(2)\approx P(0)+(2)P'(0)\approx10+2(4)=18;$$

thus, in 2 years the population will be 18,000.

{{< fillin
  question="The current population of a mosquito colony is known to be 3,000; that is, $P(0)=3{,}000.$ If $P'(0)=100,$ estimate the size of the population in 3 days, where $t$ is measured in days."
  answer="3300"
  answerForm="decimal"
  answerDisplay="$3{,}300$"
  hint="Use $P(3)\approx P(0)+3P'(0).$"
>}}

## Changes in Cost and Revenue

In addition to analyzing motion along a line and population growth, derivatives are useful in analyzing changes in cost, revenue, and profit. The concept of a marginal function is common in the fields of business and economics and implies the use of derivatives. The marginal cost is the derivative of the cost function. The marginal revenue is the derivative of the revenue function. The marginal profit is the derivative of the profit function, which is based on the cost function and the revenue function.

{{< callout type="info" >}}
**Definition.** If $C(x)$ is the cost of producing $x$ items, then the **marginal cost** $MC(x)$ is $MC(x)=C'(x).$

If $R(x)$ is the revenue obtained from selling $x$ items, then the marginal revenue $MR(x)$ is $MR(x)=R'(x).$

If $P(x)=R(x)-C(x)$ is the profit obtained from selling $x$ items, then the **marginal profit** $MP(x)$ is defined to be $MP(x)=P'(x)=MR(x)-MC(x)=R'(x)-C'(x).$
{{< /callout >}}

We can roughly approximate

$$MC(x)=C'(x)=\lim\limits_{h\to0}\tfrac{C(x+h)-C(x)}{h}$$

by choosing an appropriate value for $h.$ Since $x$ represents objects, a reasonable and small value for $h$ is 1. Thus, by substituting $h=1,$ we get the approximation $MC(x)=C'(x)\approx C(x+1)-C(x).$ Consequently, $C'(x)$ for a given value of $x$ can be thought of as the change in cost associated with producing one additional item. In a similar way, $MR(x)=R'(x)$ approximates the revenue obtained by selling one additional item, and $MP(x)=P'(x)$ approximates the profit obtained by producing and selling one additional item.

### Example: Applying Marginal Revenue

Assume that the number of barbeque dinners that can be sold, $x,$ can be related to the price charged, $p,$ by the equation $p(x)=9-0.03x,$ $0\le x\le300.$

In this case, the revenue in dollars obtained by selling $x$ barbeque dinners is given by

$$R(x)=xp(x)=x(9-0.03x)=-0.03x^2+9x\quad\text{for }0\le x\le300.$$

Use the marginal revenue function to estimate the revenue obtained from selling the 101st barbeque dinner. Compare this to the actual revenue obtained from the sale of this dinner.

**Solution**

First, find the marginal revenue function: $MR(x)=R'(x)=-0.06x+9.$

Next, use $R'(100)$ to approximate $R(101)-R(100),$ the revenue obtained from the sale of the 101st dinner. Since $R'(100)=3,$ the revenue obtained from the sale of the 101st dinner is approximately \$3.

The actual revenue obtained from the sale of the 101st dinner is

$$R(101)-R(100)=602.97-600=2.97,\text{ or }\$2.97.$$

The marginal revenue is a fairly good estimate in this case and has the advantage of being easy to compute.

{{< fillin
  question="Suppose that the profit obtained from the sale of $x$ fish-fry dinners is given by $P(x)=-0.03x^2+8x-50.$ Use the marginal profit function to estimate the profit from the sale of the 101st fish-fry dinner. Enter the profit in dollars."
  answer="2"
  answerForm="decimal"
  answerDisplay="\$2"
  hint="Use $P'(100)$ to approximate $P(101)-P(100).$"
>}}

## Key concepts

- Using $f(a+h)\approx f(a)+f'(a)h,$ it is possible to estimate $f(a+h)$ given $f'(a)$ and $f(a).$
- The rate of change of position is velocity, and the rate of change of velocity is acceleration. Speed is the absolute value, or magnitude, of velocity.
- The population growth rate and the present population can be used to predict the size of a future population.
- Marginal cost, marginal revenue, and marginal profit functions can be used to predict, respectively, the cost of producing one more item, the revenue obtained by selling one more item, and the profit obtained by producing and selling one more item.

## Key terms

- **acceleration** — is the rate of change of the velocity, that is, the derivative of velocity
- **amount of change** — the amount of change of a function $f(x)$ over an interval $[x,x+h]$ is $f(x+h)-f(x)$
- **average rate of change** — the average rate of change of a function $f(x)$ over an interval $[x,x+h]$ is $\tfrac{f(x+h)-f(x)}{h}$
- **marginal cost** — is the derivative of the cost function, or the approximate cost of producing one more item
- **marginal revenue** — is the derivative of the revenue function, or the approximate revenue obtained by selling one more item
- **marginal profit** — is the derivative of the profit function, or the approximate profit obtained by producing and selling one more item
- **population growth rate** — is the derivative of the population with respect to time
- **speed** — is the absolute value of velocity, that is, $|v(t)|$ is the speed of an object at time $t$ whose velocity is given by $v(t)$

*Source note:* the source's entry for average rate of change reads “is a function $f(x)$ over an interval $[x,x+h]$ is $\tfrac{f(a+h)-f(a)}{h}$”, which mixes $x$ and $a$; the entry is written here to match the section's definition of the average rate of change.

## Practice

### Determine a new value of a quantity from the old value and the amount of change

{{< fillin
  question="If $f(2)=7$ and $f'(2)=-3,$ estimate $f(2.1).$"
  answer="6.7"
  answerForm="decimal"
  answerDisplay="$f(2.1)\approx6.7$"
  hint="Find $h,$ then use the amount of change formula."
>}}

{{< fillin
  question="If $g(-1)=4$ and $g'(-1)=2.5,$ estimate $g(-0.8).$"
  answer="4.5"
  answerForm="decimal"
  answerDisplay="$g(-0.8)\approx4.5$"
  hint="Here $h$ is the distance from $-1$ to $-0.8;$ multiply it by the rate of change and add the result to the known value."
>}}

### Calculate the average rate of change and explain how it differs from the instantaneous rate of change

{{< fillin
  question="Find the average rate of change of $f(x)=x^3$ over the interval $[1,3].$"
  answer="13"
  answerForm="decimal"
  answerDisplay="$13$"
  hint="Divide the amount of change $f(3)-f(1)$ by the length of the interval."
>}}

{{< fillin
  question="Find the instantaneous rate of change of $f(x)=x^3$ at $x=1.$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$f'(1)=3$"
  hint="The instantaneous rate of change is the derivative; differentiate, then evaluate at $x=1.$"
>}}

### Apply rates of change to displacement, velocity, and acceleration of an object moving along a straight line

The given function $s(t)=2t^3-15t^2+36t-10$ represents the position of a particle traveling along a horizontal line; $t\ge0.$

{{< fillin
  question="Find the velocity function $v(t).$"
  answer="6t^2-30t+36"
  answerDisplay="$v(t)=6t^2-30t+36$"
  hint="Velocity is the derivative of position."
>}}

{{< fillin
  question="Find the acceleration function $a(t).$"
  answer="12t-30"
  answerDisplay="$a(t)=12t-30$"
  hint="Acceleration is the derivative of velocity, the second derivative of position."
>}}

{{< fillin
  question="Determine the time intervals when the object is speeding up. Enter the open interval(s) in interval notation."
  answer="(2,2.5)\cup(3,\infty)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(2,2.5)\cup(3,\infty)$"
  hint="Find where $v(t)$ and $a(t)$ are zero, then look for the intervals on which they have the same sign."
>}}

{{< fillin
  question="Determine the time intervals when the object is slowing down. Enter the open interval(s) in interval notation."
  answer="(0,2)\cup(2.5,3)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(0,2)\cup(2.5,3)$"
  hint="Find where $v(t)$ and $a(t)$ are zero, then look for the intervals on which they have opposite signs."
>}}

A potato is launched vertically upward with an initial velocity of 100 ft/s from a potato gun at the top of an 85-foot-tall building. The position of the potato relative to the ground after $t$ seconds is given by $s(t)=-16t^2+100t+85.$

{{< fillin
  question="Find the velocity of the potato after $0.5$ s and $5.75$ s. Enter the two velocities, in feet per second, in that order, separated by a comma."
  answer="84,-84"
  answerForm="decimal"
  answerDisplay="$84$ ft/s, $-84$ ft/s"
  hint="Differentiate $s(t)$ and evaluate the velocity at each time."
>}}

{{< fillin
  question="Find the speed of the potato at 0.5 s and 5.75 s. Enter the two speeds, in feet per second, in that order, separated by a comma."
  answer="84,84"
  answerForm="decimal"
  answerDisplay="$84$ ft/s at both times"
  hint="Speed is the absolute value of velocity."
>}}

{{< fillin
  question="Determine when the potato reaches its maximum height. Enter the time in seconds."
  answer="\frac{25}{8}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{25}{8}$ s"
  hint="At the maximum height the potato is momentarily at rest: set the velocity equal to zero."
>}}

{{< fillin
  question="Find the acceleration of the potato at 0.5 s and 1.5 s. Enter the two accelerations, in feet per second squared, in that order, separated by a comma."
  answer="-32,-32"
  answerForm="decimal"
  answerDisplay="$-32\text{ ft/s}^2$ in both cases"
  hint="Acceleration is the derivative of velocity."
>}}

{{< fillin
  question="Determine how long the potato is in the air. Enter the exact time in seconds."
  answer="\frac{25+\sqrt{965}}{8}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{1}{8}(25+\sqrt{965})$ s"
  hint="The potato lands when $s(t)=0;$ solve with the quadratic formula and keep the positive root."
>}}

{{< fillin
  question="Determine the velocity of the potato upon hitting the ground. Enter the exact velocity in feet per second."
  answer="-4\sqrt{965}"
  answerForm="exact-radical"
  answerDisplay="$-4\sqrt{965}$ ft/s"
  hint="Evaluate the velocity at the time the potato lands."
>}}

The following graph shows the position $y=s(t)$ of an object moving along a straight line.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph of position against time on axes numbered 1 to 10 across and 0.5 to 4.5 up in steps of 0.5. From the origin the graph rises along a parabola to a peak at (1.5, 2.25) and falls to (2, 2); it is then a horizontal segment at height 2 from (2, 2) to (5, 2); then a parabola falls to a low point at (6, 1) and rises to (7, 2), where the graph ends.","xMin":0,"xMax":10.5,"yMin":0,"yMax":4.8,"xUnit":26,"yUnit":44,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"quadratics":[{"a":-1,"b":3,"c":0,"from":0,"to":2,"arrows":false},{"a":1,"b":-12,"c":37,"from":5,"to":7,"arrows":false}],"segments":[{"from":[2,2],"to":[5,2]}],"xLabel":"t"}
{{< /apfigure >}}

{{< fillin
  question="Use the graph of the position function above to determine the time intervals when the velocity is positive. Enter the open interval(s) in interval notation."
  answer="(0,1.5)\cup(6,7)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(0,1.5)\cup(6,7)$"
  hint="The velocity is positive where the position graph is rising."
>}}

{{< fillin
  question="Use the graph of the position function above to determine the time intervals when the velocity is negative. Enter the open interval(s) in interval notation."
  answer="(1.5,2)\cup(5,6)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(1.5,2)\cup(5,6)$"
  hint="The velocity is negative where the position graph is falling."
>}}

{{< fillin
  question="Use the graph of the position function above to determine the time intervals when the velocity is zero. Enter the open interval on which the velocity is zero throughout, in interval notation."
  answer="(2,5)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(2,5)$"
  hint="The velocity is zero where the position does not change."
>}}

{{< fillin
  question="For the position graph above, determine the time intervals when the object is speeding up. Enter the open interval(s) in interval notation."
  answer="(6,7)\cup(1.5,2)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(6,7)\cup(1.5,2)$"
  hint="Read the sign of the velocity from the slope of the graph and the sign of the acceleration from its concavity; the object speeds up where the two signs agree."
>}}

{{< fillin
  question="For the position graph above, determine the time intervals when the object is slowing down. Enter the open interval(s) in interval notation."
  answer="(0,1.5)\cup(5,6)"
  answerForm="decimal-or-fraction"
  answerDisplay="$(0,1.5)\cup(5,6)$"
  hint="Read the sign of the velocity from the slope of the graph and the sign of the acceleration from its concavity; the object slows down where the two signs differ."
>}}

### Predict the future population from the present value and the population growth rate

{{< fillin
  question="The current population of a town is $P(0)=12{,}500,$ and its population growth rate is $P'(0)=340$ people per year, where $t$ is measured in years. Estimate the population of the town 2 years from now."
  answer="13180"
  answerForm="decimal"
  answerDisplay="$13{,}180$"
  hint="Apply the amount of change formula to $P(t)$ with $h=2.$"
>}}

A culture of bacteria grows in number according to the function $N(t)=3{,}000\left(1+\tfrac{4t}{t^2+100}\right),$ where $t$ is measured in hours.

{{< fillin
  question="Find the rate of change of the number of bacteria, $N'(t).$"
  answer="3{,}000\left(\frac{-4t^2+400}{(t^2+100)^2}\right)"
  answerDisplay="$N'(t)=3{,}000\left(\tfrac{-4t^2+400}{(t^2+100)^2}\right)$"
  hint="Differentiate the fraction inside the parentheses with the quotient rule, and keep the factor $3{,}000.$"
>}}

{{< fillin
  question="Find $N'(0),$ $N'(10),$ $N'(20),$ and $N'(30).$ Enter the four values in that order, separated by commas."
  answer="120,0,-14.4,-9.6"
  answerForm="decimal"
  answerDisplay="$120,$ $0,$ $-14.4,$ $-9.6$"
  hint="Substitute each time into $N'(t).$"
>}}

{{< multiplechoice
  question="Interpret the values of $N'(0),$ $N'(10),$ $N'(20),$ and $N'(30).$"
  answer="The bacteria population increases from time 0 to 10 hours; afterwards, the bacteria population decreases."
  hint="The sign of $N'(t)$ tells whether the number of bacteria is rising or falling."
>}}
The bacteria population decreases from time 0 to 10 hours; afterwards, the bacteria population increases.
The bacteria population increases from time 0 to 10 hours; afterwards, the bacteria population decreases.
The bacteria population increases at every time, and it grows more slowly after 10 hours.
{{< /multiplechoice >}}

{{< fillin
  question="Use the present number of bacteria $N(0)$ and the rate of change $N'(0)$ to estimate the number of bacteria 1 hour from now."
  answer="3120"
  answerForm="decimal"
  answerDisplay="$3{,}120$"
  hint="Apply the amount of change formula $N(0+h)\approx N(0)+N'(0)h$ with $h=1.$"
>}}

{{< fillin
  question="Find $N''(0),$ $N''(10),$ $N''(20),$ and $N''(30).$ Enter the four values in that order, separated by commas."
  answer="0,-6,0.384,0.432"
  answerForm="decimal"
  answerDisplay="$0,$ $-6,$ $0.384,$ $0.432$"
  hint="Differentiate $N'(t)$ with the quotient rule, then substitute each time."
>}}

{{< multiplechoice
  question="What do the values of $N''(0),$ $N''(10),$ $N''(20),$ and $N''(30)$ imply about the bacteria population growth?"
  answer="The rate at which the bacteria population is increasing is decreasing during the first 10 hours. At 20 and 30 hours, the bacteria population is decreasing at a decreasing rate."
  hint="Read the sign of $N''$ together with the sign of $N'$ on each stretch of time."
>}}
The rate at which the bacteria population is increasing is increasing during the first 10 hours. At 20 and 30 hours, the bacteria population is decreasing at an increasing rate.
The bacteria population is decreasing during the first 10 hours. At 20 and 30 hours, the bacteria population is increasing.
The rate at which the bacteria population is increasing is decreasing during the first 10 hours. At 20 and 30 hours, the bacteria population is decreasing at a decreasing rate.
{{< /multiplechoice >}}

*Source note:* the source's answer speaks of all the time after 10 hours. What it says of that time holds only from about $t=17.3$ hours on, where $N''$ changes sign, so each choice here speaks of the times 20 and 30 hours.

### Use derivatives to calculate marginal cost and revenue in a business situation

In general, the profit function is the difference between the revenue and cost functions: $P(x)=R(x)-C(x).$ Suppose the price-demand and cost functions for the production of cordless drills are given respectively by $p=143-0.03x$ and $C(x)=75{,}000+65x,$ where $x$ is the number of cordless drills that are sold at a price of $p$ dollars per drill and $C(x)$ is the cost of producing $x$ cordless drills.

{{< fillin
  question="Find the marginal cost function."
  answer="65"
  answerForm="decimal"
  answerDisplay="$C'(x)=65$"
  hint="Differentiate the cost function."
>}}

{{< fillin
  question="Find the revenue function $R(x).$"
  answer="143x-0.03x^2"
  answerDisplay="$R(x)=143x-0.03x^2$"
  hint="Revenue is the number of drills sold times the price per drill."
>}}

{{< fillin
  question="Find the marginal revenue function $R'(x).$"
  answer="143-0.06x"
  answerDisplay="$R'(x)=143-0.06x$"
  hint="Differentiate the revenue function."
>}}

{{< fillin
  question="Find $R'(1{,}000)$ and $R'(4{,}000).$ Enter the two values, in dollars per drill, in that order, separated by a comma."
  answer="83,-97"
  answerForm="decimal"
  answerDisplay="$83,$ $-97$"
  hint="Substitute each production level into the marginal revenue function."
>}}

{{< multiplechoice
  question="Interpret the values of $R'(1{,}000)$ and $R'(4{,}000).$"
  answer="At a production level of 1,000 cordless drills, revenue is increasing with each additional drill; at a production level of 4,000 cordless drills, revenue is decreasing with each additional drill."
  hint="Marginal revenue approximates the revenue obtained by selling one more item; read its sign."
>}}
At a production level of 1,000 cordless drills, revenue is increasing with each additional drill; at a production level of 4,000 cordless drills, revenue is decreasing with each additional drill.
At a production level of 1,000 cordless drills, revenue is decreasing with each additional drill; at a production level of 4,000 cordless drills, revenue is increasing with each additional drill.
At a production level of 1,000 cordless drills, the total revenue is positive; at a production level of 4,000 cordless drills, the total revenue is negative.
{{< /multiplechoice >}}

{{< fillin
  question="Find the profit function $P(x).$"
  answer="-0.03x^2+78x-75000"
  answerDisplay="$P(x)=-0.03x^2+78x-75{,}000$"
  hint="Subtract the cost function from the revenue function and combine like terms."
>}}

{{< fillin
  question="Find the marginal profit function $P'(x).$"
  answer="-0.06x+78"
  answerDisplay="$P'(x)=-0.06x+78$"
  hint="Differentiate the profit function."
>}}

{{< fillin
  question="Find $P'(1{,}000)$ and $P'(4{,}000).$ Enter the two values, in dollars per drill, in that order, separated by a comma."
  answer="18,-162"
  answerForm="decimal"
  answerDisplay="$18,$ $-162$"
  hint="Substitute each production level into the marginal profit function."
>}}

{{< multiplechoice
  question="Interpret the values of $P'(1{,}000)$ and $P'(4{,}000).$"
  answer="At a production level of 1,000 cordless drills, profit is increasing with each additional drill; at a production level of 4,000 cordless drills, profit is decreasing with each additional drill."
  hint="Marginal profit approximates the profit obtained by producing and selling one more item; read its sign."
>}}
At a production level of 1,000 cordless drills, the total profit is positive; at a production level of 4,000 cordless drills, the total profit is negative.
At a production level of 1,000 cordless drills, profit is decreasing with each additional drill; at a production level of 4,000 cordless drills, profit is increasing with each additional drill.
At a production level of 1,000 cordless drills, profit is increasing with each additional drill; at a production level of 4,000 cordless drills, profit is decreasing with each additional drill.
{{< /multiplechoice >}}

<small>This section is adapted from [Calculus Volume 1, Section 3.4: Derivatives as Rates of Change](https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec; the curve of the amount-of-change figure is fitted to a formula read off the source art. The sign chart labels its sign row at the left of the line and draws unnumbered ticks at 1, 3, and 5. The equation number of the amount of change formula is dropped, and cross-references to numbered figures and equations are reworded to point to them in place. In the ball-drop example, the velocity at impact is written $v(2)$ where the source prints $v(t)$ (a note marks it), and “it take 2 seconds” reads “it takes 2 seconds”. The accuracy of the amount of change estimate is said to depend on how quickly the slope changes, where the source names the slope (a note marks it). Small slips of wording are corrected: the position example sketches the path of the particle, not its graph; the glossary entry for amount of change has the words “of change”; “population” is supplied after “bacteria” in the choices on the second derivative; and the price-demand and cost functions “are given”. The horizontal axis of the position graph is lettered $t$ where the source has $x.$ Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, with their lettered parts asked one at a time, every interval of speeding up or slowing down asked in interval notation, each set of values asked as one ordered list, and each interpretation asked as one multiple choice among descriptions; the [T] technology marker is dropped. The keys for the potato’s speeds and accelerations list the value once for each time, where the source prints it once for both. In the exercise on the growth of a bacteria population, the choices on the second derivative speak of 20 and 30 hours where the source’s answer speaks of all the time after 10 hours (a note marks it). In the graph-reading exercise on an object’s position, the velocity sketch is not asked, nor the part that reads it. The exercises that ask for a best-fit curve from calculator or computer regression are not used. The glossary entry for average rate of change, which mixes $x$ and $a,$ is written to match the section’s definition (a note marks it). The first two objectives, which no exercise with a printed answer serves, take two items each written from the section’s amount of change formula and its average rate of change, and the population objective, whose one exercise with a printed answer asks no prediction, takes two items written from the amount of change formula, one of them on that exercise’s bacteria.</small>
