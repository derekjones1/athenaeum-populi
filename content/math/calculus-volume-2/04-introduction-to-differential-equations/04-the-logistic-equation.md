---
title: "The Logistic Equation"
description: >-
  Carrying capacity, the logistic differential equation and its phase line,
  the solution of the logistic initial-value problem by separation of
  variables, and the threshold population — adapted from OpenStax Calculus
  Volume 2, Section 4.4.
source_section: "4.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the concept of environmental carrying capacity in the logistic model of population growth.
- Draw a direction field for a logistic equation and interpret the solution curves.
- Solve a logistic equation and interpret the results.
{{< /callout >}}

Differential equations can be used to represent the size of a population as it varies over time. We saw this in an earlier chapter in the section on exponential growth and decay, which is the simplest model. A more realistic model includes other factors that affect the growth of the population. In this section, we study the logistic differential equation and see how it applies to the study of population dynamics in the context of biology.

## Population Growth and Carrying Capacity

To model population growth using a differential equation, we first need to introduce some variables and relevant terms. The variable $t$ will represent time. The units of time can be hours, days, weeks, months, or even years. Any given problem must specify the units used in that particular problem. The variable $P$ will represent population. Since the population varies over time, it is understood to be a function of time. Therefore we use the notation $P(t)$ for the population as a function of time. If $P(t)$ is a differentiable function, then the first derivative $\tfrac{dP}{dt}$ represents the instantaneous rate of change of the population as a function of time.

In [Exponential Growth and Decay](/math/calculus-volume-2/02-applications-of-integration/08-exponential-growth-and-decay/), we studied the exponential growth and decay of populations and radioactive substances. An example of an exponential growth function is $P(t)=P_0e^{rt}.$ In this function, $P(t)$ represents the population at time $t,$ $P_0$ represents the **initial population** (population at time $t=0),$ and the constant $r>0$ is called the **growth rate**. The following figure shows a graph of $P(t)=100e^{0.03t}.$ Here $P_0=100$ and $r=0.03.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of P(t) = 100e^(0.03t) for t from about −10 to 50, with the t-axis numbered every 10 from 10 to 50 and the P(t)-axis numbered at 200 and 400. The curve rises ever more steeply from about 74 at its left end, crosses the vertical axis at 100, and reaches about 448 at t = 50.","xMin":-9.99,"xMax":54,"yMin":0,"yMax":540,"xUnit":4.6,"yUnit":0.46,"grid":false,"tickLabels":true,"xTickStep":10,"yTickStep":100,"yBareTicks":[100,300,500],"xLabel":"t","yLabel":"P(t)","curves":[{"kind":"exp","a":100,"b":1.030454533953517,"from":-9.99,"to":50,"arrows":false}],"texts":[{"at":[32,205],"text":"P(t) = 100e^{0.03t}","italic":true}]}
{{< /apfigure >}}

*An exponential growth model of population.*

We can verify that the function $P(t)=P_0e^{rt}$ satisfies the initial-value problem

$$\tfrac{dP}{dt}=rP,\quad P(0)=P_0.$$

This differential equation has an interesting interpretation. The left-hand side represents the rate at which the population increases (or decreases). The right-hand side is equal to a positive constant multiplied by the current population. Therefore the differential equation states that the rate at which the population increases is proportional to the population at that point in time. Furthermore, it states that the constant of proportionality never changes.

One problem with this function is its prediction that as time goes on, the population grows without bound. This is unrealistic in a real-world setting. Various factors limit the rate of growth of a particular population, including birth rate, death rate, food supply, predators, and so on. The growth constant $r$ usually takes into consideration the birth and death rates but none of the other factors, and it can be interpreted as a net (birth minus death) percent growth rate per unit time. A natural question to ask is whether the population growth rate stays constant, or whether it changes over time. Biologists have found that in many biological systems, the population grows until a certain steady-state population is reached. This possibility is not taken into account with exponential growth. However, the concept of carrying capacity allows for the possibility that in a given area, only a certain number of a given organism or animal can thrive without running into resource issues.

{{< callout type="info" >}}
**Definition.** The **carrying capacity** of an organism in a given environment is defined to be the maximum population of that organism that the environment can sustain indefinitely.
{{< /callout >}}

We use the variable $K$ to denote the carrying capacity. The growth rate is represented by the variable $r.$ Using these variables, we can define the logistic differential equation.

{{< callout type="info" >}}
**Definition.** Let $K$ represent the carrying capacity for a particular organism in a given environment, and let $r$ be a real number that represents the growth rate. The function $P(t)$ represents the population of this organism as a function of time $t,$ and the constant $P_0$ represents the initial population (population of the organism at time $t=0).$ Then the **logistic differential equation** is

$$\tfrac{dP}{dt}=rP\left(1-\tfrac{P}{K}\right).$$
{{< /callout >}}

See this [website](http://www.openstax.org/l/20_logisticEq) for more information on the logistic equation.

The logistic equation was first published by Pierre Verhulst in 1845. This differential equation can be coupled with the initial condition $P(0)=P_0$ to form an initial-value problem for $P(t).$

Suppose that the initial population is small relative to the carrying capacity. Then $\tfrac{P}{K}$ is small, possibly close to zero. Thus, the quantity in parentheses on the right-hand side of the logistic differential equation is close to $1,$ and the right-hand side of this equation is close to $rP.$ If $r>0,$ then the population grows rapidly, resembling exponential growth.

However, as the population grows, the ratio $\tfrac{P}{K}$ also grows, because $K$ is constant. If the population remains below the carrying capacity, then $\tfrac{P}{K}$ is less than $1,$ so $1-\tfrac{P}{K}>0.$ Therefore the right-hand side of the logistic differential equation is still positive, but the quantity in parentheses gets smaller, and the growth rate decreases as a result. If $P=K$ then the right-hand side is equal to zero, and the population does not change.

Now suppose that the population starts at a value higher than the carrying capacity. Then $\tfrac{P}{K}>1,$ and $1-\tfrac{P}{K}<0.$ Then the right-hand side of the logistic differential equation is negative, and the population decreases. As long as $P>K,$ the population decreases. It never actually reaches $K$ because $\tfrac{dP}{dt}$ will get smaller and smaller, but the population approaches the carrying capacity as $t$ approaches infinity. This analysis can be represented visually by way of a phase line. A **phase line** describes the general behavior of a solution to an autonomous differential equation, depending on the initial condition. For the case of a carrying capacity in the logistic equation, the phase line is as shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A vertical line with an arrowhead at each end and two points marked on it, the upper one labeled P = K and the lower one labeled P = 0. To the left of the line, an arrow above P = K points down, an arrow between P = 0 and P = K points up, and an arrow below P = 0 points down.","unit":30,"segments":[{"from":[1.5,-2.75],"to":[1.5,5.75],"arrow":"both"},{"from":[0,5.15],"to":[0,3.6],"arrow":true},{"from":[0,0.7],"to":[0,2.3],"arrow":true},{"from":[0,-0.7],"to":[0,-2.1],"arrow":true}],"points":[{"at":[1.5,3]},{"at":[1.5,0]}],"texts":[{"at":[0,3],"text":"P = K","italic":true,"anchor":"middle","dy":4},{"at":[0,0],"text":"P = 0","italic":true,"anchor":"middle","dy":4}]}
{{< /apfigure >}}

*A phase line for the differential equation $\tfrac{dP}{dt}=rP\left(1-\tfrac{P}{K}\right).$*

This phase line shows that when $P$ is less than zero or greater than $K,$ the population decreases over time. When $P$ is between $0$ and $K,$ the population increases over time.

### Example: Chapter Opener: Examining the Carrying Capacity of a Deer Population

Let’s consider the population of white-tailed deer (*Odocoileus virginianus*) in the state of Kentucky. The Kentucky Department of Fish and Wildlife Resources (KDFWR) sets guidelines for hunting and fishing in the state. Before the hunting season of 2004, it estimated a population of $900{,}000$ deer. Johnson notes: “A deer population that has plenty to eat and is not hunted by humans or other predators will double every three years.” (George Johnson, “The Problem of Exploding Deer Populations Has No Attractive Solutions,” January 12, 2001, accessed April 9, 2015, http://www.txtwriter.com/onscience/Articles/deerpops.html.) This observation corresponds to a rate of increase $r=\tfrac{\ln(2)}{3}=0.2311,$ so the approximate growth rate is $23.11\%$ per year. (This assumes that the population grows exponentially, which is reasonable––at least in the short term––with plentiful food supply and no predators.) The KDFWR also reports deer population densities for $32$ counties in Kentucky, the average of which is approximately $27$ deer per square mile. Suppose this is the deer density for the whole state $(39{,}732$ square miles). The carrying capacity $K$ is $39{,}732$ square miles times $27$ deer per square mile, or $1{,}072{,}764$ deer.

a. For this application, we have $P_0=900{,}000,$ $K=1{,}072{,}764,$ and $r=0.2311.$ Substitute these values into the logistic differential equation and form the initial-value problem.

b. Solve the initial-value problem from part a.

c. According to this model, what will be the population in $3$ years? Recall that the doubling time predicted by Johnson for the deer population was $3$ years. How do these values compare?

d. Suppose the population managed to reach $1{,}200{,}000$ deer. What does the logistic equation predict will happen to the population in this scenario?

**Solution**

a. The initial-value problem is

$$\tfrac{dP}{dt}=0.2311P\left(1-\tfrac{P}{1{,}072{,}764}\right),\quad P(0)=900{,}000.$$

b. The logistic equation is an autonomous differential equation, so we can use the method of separation of variables.

Step 1: Setting the right-hand side equal to zero gives $P=0$ and $P=1{,}072{,}764.$ This means that if the population starts at zero it will never change, and if it starts at the carrying capacity, it will never change.

Step 2: Rewrite the differential equation and multiply both sides by $dt\text{:}$

$$\begin{aligned}\tfrac{dP}{dt}&=0.2311P\left(\tfrac{1{,}072{,}764-P}{1{,}072{,}764}\right)\\[4pt]dP&=0.2311P\left(\tfrac{1{,}072{,}764-P}{1{,}072{,}764}\right)dt.\end{aligned}$$

*Source note:* the source’s sentence for Step 2 ends at “multiply both sides by” and does not say by what; $dt$ is supplied here from the second line.

Divide both sides by $P(1{,}072{,}764-P)\text{:}$

$$\tfrac{dP}{P(1{,}072{,}764-P)}=\tfrac{0.2311}{1{,}072{,}764}\,dt.$$

Step 3: Integrate both sides of the equation using partial fraction decomposition:

$$\begin{aligned}\int\tfrac{dP}{P(1{,}072{,}764-P)}&=\int\tfrac{0.2311}{1{,}072{,}764}\,dt\\[4pt]\tfrac{1}{1{,}072{,}764}\int\left(\tfrac{1}{P}+\tfrac{1}{1{,}072{,}764-P}\right)dP&=\tfrac{0.2311t}{1{,}072{,}764}+C\\[4pt]\tfrac{1}{1{,}072{,}764}\left(\ln|P|-\ln|1{,}072{,}764-P|\right)&=\tfrac{0.2311t}{1{,}072{,}764}+C.\end{aligned}$$

Step 4: Multiply both sides by $1{,}072{,}764$ and use the quotient rule for logarithms:

$$\ln\left|\tfrac{P}{1{,}072{,}764-P}\right|=0.2311t+C_1.$$

Here $C_1=1{,}072{,}764C.$ Next exponentiate both sides and eliminate the absolute value:

$$\begin{aligned}e^{\ln\left|\tfrac{P}{1{,}072{,}764-P}\right|}&=e^{0.2311t+C_1}\\[4pt]\left|\tfrac{P}{1{,}072{,}764-P}\right|&=C_2e^{0.2311t}\\[4pt]\tfrac{P}{1{,}072{,}764-P}&=C_2e^{0.2311t}.\end{aligned}$$

Here $C_2=e^{C_1}$ but after eliminating the absolute value, it can be negative as well. Now solve for $P\text{:}$

$$\begin{aligned}P&=C_2e^{0.2311t}(1{,}072{,}764-P)\\[4pt]P&=1{,}072{,}764C_2e^{0.2311t}-C_2Pe^{0.2311t}\\[4pt]P+C_2Pe^{0.2311t}&=1{,}072{,}764C_2e^{0.2311t}\\[4pt]P\left(1+C_2e^{0.2311t}\right)&=1{,}072{,}764C_2e^{0.2311t}\\[4pt]P(t)&=\cfrac{1{,}072{,}764C_2e^{0.2311t}}{1+C_2e^{0.2311t}}.\end{aligned}$$

*Source note:* the source’s sentence before these lines ends at “solve for” and does not name the variable; $P$ is supplied here.

Step 5: To determine the value of $C_2,$ it is actually easier to go back a couple of steps to where $C_2$ was defined. In particular, use the equation

$$\tfrac{P}{1{,}072{,}764-P}=C_2e^{0.2311t}.$$

The initial condition is $P(0)=900{,}000.$ Replace $P$ with $900{,}000$ and $t$ with zero:

$$\begin{aligned}\tfrac{P}{1{,}072{,}764-P}&=C_2e^{0.2311t}\\[4pt]\tfrac{900{,}000}{1{,}072{,}764-900{,}000}&=C_2e^{0.2311(0)}\\[4pt]\tfrac{900{,}000}{172{,}764}&=C_2\\[4pt]C_2&=\tfrac{25{,}000}{4{,}799}\approx5.209.\end{aligned}$$

Therefore

$$\begin{aligned}P(t)&=\cfrac{1{,}072{,}764\left(\tfrac{25{,}000}{4{,}799}\right)e^{0.2311t}}{1+\left(\tfrac{25{,}000}{4{,}799}\right)e^{0.2311t}}\\[8pt]&=\cfrac{1{,}072{,}764(25{,}000)e^{0.2311t}}{4{,}799+25{,}000e^{0.2311t}}.\end{aligned}$$

Dividing the numerator and denominator by $25{,}000$ gives

$$P(t)=\cfrac{1{,}072{,}764e^{0.2311t}}{0.19196+e^{0.2311t}}.$$

The following figure is a graph of this equation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"An S-shaped curve for t from −25 to 25, with the t-axis numbered every 5 from −20 to 20 and the P-axis numbered every 200,000 from −200,000 to 1,400,000. The curve starts just above the t-axis at the left, rises ever more steeply until about t = −7, then less steeply, crosses the P-axis at a point an arrow labels P₀ = 900,000, and levels off along the dashed horizontal line labeled P = 1,072,764.","xMin":-27.5,"xMax":28,"yMin":-300000,"yMax":1500000,"xUnit":6.8,"yUnit":0.00018,"grid":false,"tickLabels":true,"xTickStep":5,"xBareTicks":[-25,25],"yTickStep":200000,"xLabel":"t","yLabel":"P","curves":[{"kind":"logistic","c":1072764,"a":0.19196,"b":0.2311,"from":-25,"to":25,"arrows":false}],"segments":[{"from":[-25,1072764],"to":[25,1072764],"dashed":true},{"from":[9,845000],"to":[0.6,894000],"arrows":"end"}],"texts":[{"at":[3,1125000],"text":"P = 1,072,764","italic":true},{"at":[9.5,820000],"text":"P₀ = 900,000","italic":true}]}
{{< /apfigure >}}

*Logistic curve for the deer population with an initial population of $900{,}000$ deer.*

*Source note:* the source letters the axes of this graph, and of the graph in part d, $x$ and $y;$ the letters here are those of the equation.

c. Using this model we can predict the population in $3$ years.

$$P(3)=\tfrac{1{,}072{,}764e^{0.2311(3)}}{0.19196+e^{0.2311(3)}}\approx978{,}830\text{ deer}$$

This is far short of twice the initial population of $900{,}000.$ Remember that the doubling time is based on the assumption that the growth rate never changes, but the logistic model takes this possibility into account.

d. If the population reached $1{,}200{,}000$ deer, then the new initial-value problem would be

$$\tfrac{dP}{dt}=0.2311P\left(1-\tfrac{P}{1{,}072{,}764}\right),\quad P(0)=1{,}200{,}000.$$

The general solution to the differential equation would remain the same.

$$P(t)=\cfrac{1{,}072{,}764C_2e^{0.2311t}}{1+C_2e^{0.2311t}}$$

To determine the value of the constant, return to the equation

$$\tfrac{P}{1{,}072{,}764-P}=C_2e^{0.2311t}.$$

Substituting the values $t=0$ and $P=1{,}200{,}000,$ you get

$$\begin{aligned}C_2e^{0.2311(0)}&=\tfrac{1{,}200{,}000}{1{,}072{,}764-1{,}200{,}000}\\[4pt]C_2&=-\tfrac{100{,}000}{10{,}603}\approx-9.431.\end{aligned}$$

Therefore

$$\begin{aligned}P(t)&=\cfrac{1{,}072{,}764C_2e^{0.2311t}}{1+C_2e^{0.2311t}}\\[8pt]&=\cfrac{1{,}072{,}764\left(-\tfrac{100{,}000}{10{,}603}\right)e^{0.2311t}}{1+\left(-\tfrac{100{,}000}{10{,}603}\right)e^{0.2311t}}\\[8pt]&=\cfrac{107{,}276{,}400{,}000e^{0.2311t}}{100{,}000e^{0.2311t}-10{,}603}\\[8pt]&\approx\cfrac{10{,}117{,}551e^{0.2311t}}{9.43129e^{0.2311t}-1}.\end{aligned}$$

*Source note:* the source prints a minus sign in front of the third of these four expressions. Multiplying the numerator and the denominator of the second by $-10{,}603$ leaves none, and the fourth, which follows from the third, is positive in the source too.

This equation is graphed in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve for t from about −3.4 to 25, with the t-axis numbered at −5 and every 5 from 5 to 20 and the P-axis numbered every 200,000 from −200,000 to 1,400,000. The curve falls from 1,400,000 at its left end, ever less steeply, crosses the P-axis at a point an arrow labels P₀ = 1,200,000, and levels off along the dashed horizontal line labeled P = 1,072,764.","xMin":-12,"xMax":28,"yMin":-300000,"yMax":1500000,"xUnit":6.8,"yUnit":0.00018,"grid":false,"tickLabels":true,"xTickStep":5,"xBareTicks":[-10,25],"yTickStep":200000,"xLabel":"t","yLabel":"P","functions":[{"f":"10117551e^(0.2311x)/(9.43129e^(0.2311x)-1)","from":-3.421,"to":25,"arrows":false}],"segments":[{"from":[-10,1072764],"to":[25,1072764],"dashed":true},{"from":[4.2,1285000],"to":[0.5,1207000],"arrows":"end"}],"texts":[{"at":[4.8,1265000],"text":"P₀ = 1,200,000","italic":true},{"at":[3,965000],"text":"P = 1,072,764","italic":true}]}
{{< /apfigure >}}

*Logistic curve for the deer population with an initial population of $1{,}200{,}000$ deer.*

## Solving the Logistic Differential Equation

The logistic differential equation is an autonomous differential equation, so we can use separation of variables to find the general solution, as we just did in the example above.

Step 1: Setting the right-hand side equal to zero leads to $P=0$ and $P=K$ as constant solutions. The first solution indicates that when there are no organisms present, the population will never grow. The second solution indicates that when the population starts at the carrying capacity, it will never change.

Step 2: Rewrite the differential equation in the form

$$\tfrac{dP}{dt}=\tfrac{rP(K-P)}{K}.$$

Then multiply both sides by $dt$ and divide both sides by $P(K-P).$ This leads to

$$\tfrac{dP}{P(K-P)}=\tfrac{r}{K}\,dt.$$

Multiply both sides of the equation by $K$ and integrate:

$$\int\tfrac{K}{P(K-P)}\,dP=\int r\,dt.$$

The left-hand side of this equation can be integrated using partial fraction decomposition. We leave it to you to verify that

$$\tfrac{K}{P(K-P)}=\tfrac{1}{P}+\tfrac{1}{K-P}.$$

Then the equation becomes

$$\begin{aligned}\int\tfrac{1}{P}+\tfrac{1}{K-P}\,dP&=\int r\,dt\\[4pt]\ln|P|-\ln|K-P|&=rt+C\\[4pt]\ln\left|\tfrac{P}{K-P}\right|&=rt+C.\end{aligned}$$

Now exponentiate both sides of the equation to eliminate the natural logarithm:

$$\begin{aligned}e^{\ln\left|\tfrac{P}{K-P}\right|}&=e^{rt+C}\\[4pt]\left|\tfrac{P}{K-P}\right|&=e^Ce^{rt}.\end{aligned}$$

We define $C_1=e^C$ and, noting that $K,P>0$ and $P<K,$ so that $\tfrac{P}{K-P}>0,$ we can drop the absolute value sign, and the equation becomes

$$\tfrac{P}{K-P}=C_1e^{rt}.$$

*Source note:* the source writes the exponent in the definition of $C_1$ as a small $c;$ it is the constant of integration $C$ of the lines above.

To solve this equation for $P(t),$ first multiply both sides by $K-P$ and collect the terms containing $P$ on the left-hand side of the equation:

$$\begin{aligned}P&=C_1e^{rt}(K-P)\\[4pt]P&=C_1Ke^{rt}-C_1Pe^{rt}\\[4pt]P+C_1Pe^{rt}&=C_1Ke^{rt}.\end{aligned}$$

Next, factor $P$ from the left-hand side and divide both sides by the other factor:

$$\begin{aligned}P\left(1+C_1e^{rt}\right)&=C_1Ke^{rt}\\[4pt]P(t)&=\cfrac{C_1Ke^{rt}}{1+C_1e^{rt}}.\end{aligned}$$

The last step is to determine the value of $C_1.$ The easiest way to do this is to substitute $t=0$ and $P_0$ in place of $P$ in the equation $\tfrac{P}{K-P}=C_1e^{rt}$ and solve for $C_1\text{:}$

$$\begin{aligned}\tfrac{P}{K-P}&=C_1e^{rt}\\[4pt]\tfrac{P_0}{K-P_0}&=C_1e^{r(0)}\\[4pt]C_1&=\tfrac{P_0}{K-P_0}.\end{aligned}$$

Finally, substitute the expression for $C_1$ into the equation for $P(t)$ above:

$$P(t)=\cfrac{C_1Ke^{rt}}{1+C_1e^{rt}}=\cfrac{\tfrac{P_0}{K-P_0}Ke^{rt}}{1+\tfrac{P_0}{K-P_0}e^{rt}}$$

Now multiply the numerator and denominator of the right-hand side by $(K-P_0)$ and simplify:

$$\begin{aligned}P(t)&=\cfrac{\tfrac{P_0}{K-P_0}Ke^{rt}}{1+\tfrac{P_0}{K-P_0}e^{rt}}\\[8pt]&=\cfrac{\tfrac{P_0}{K-P_0}Ke^{rt}}{1+\tfrac{P_0}{K-P_0}e^{rt}}\cdot\tfrac{K-P_0}{K-P_0}\\[8pt]&=\cfrac{P_0Ke^{rt}}{(K-P_0)+P_0e^{rt}}.\end{aligned}$$

We state this result as a theorem.

{{< callout type="info" >}}
**Solution of the Logistic Differential Equation**

Consider the logistic differential equation subject to an initial population of $P_0$ with carrying capacity $K$ and growth rate $r.$ The solution to the corresponding initial-value problem is given by

$$P(t)=\cfrac{P_0Ke^{rt}}{(K-P_0)+P_0e^{rt}}.$$
{{< /callout >}}

Now that we have the solution to the initial-value problem, we can choose values for $P_0,r,$ and $K$ and study the solution curve. For example, in the example above we used the values $r=0.2311,$ $K=1{,}072{,}764,$ and an initial population of $900{,}000$ deer. This leads to the solution

$$\begin{aligned}P(t)&=\cfrac{P_0Ke^{rt}}{(K-P_0)+P_0e^{rt}}\\[8pt]&=\cfrac{900{,}000(1{,}072{,}764)e^{0.2311t}}{(1{,}072{,}764-900{,}000)+900{,}000e^{0.2311t}}\\[8pt]&=\cfrac{900{,}000(1{,}072{,}764)e^{0.2311t}}{172{,}764+900{,}000e^{0.2311t}}.\end{aligned}$$

Dividing top and bottom by $900{,}000$ gives

$$P(t)=\cfrac{1{,}072{,}764e^{0.2311t}}{0.19196+e^{0.2311t}}.$$

This is the same as the original solution. The graph of this solution is shown again in the following figure, superimposed over the graph of the exponential growth model with initial population $900{,}000$ and growth rate $0.2311$ (labeled “Exponential growth”). The dashed line represents the carrying capacity, and is a horizontal asymptote for the solution to the logistic equation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two curves that start together just above the t-axis at t = −20, with the t-axis numbered every 5 from −15 to 15 and the P-axis numbered every 200,000 from −200,000 to 1,400,000. The curve labeled Exponential growth rises ever more steeply, crosses the dashed horizontal line P = 1,072,764 near t = −7, and reaches 1,400,000 near t = −6. The other curve, S-shaped, falls below it from about t = −15 on, crosses the P-axis at a point an arrow labels P₀ = 900,000, and levels off along the dashed line toward t = 20.","xMin":-22.5,"xMax":23,"yMin":-300000,"yMax":1500000,"xUnit":12,"yUnit":0.00018,"grid":false,"tickLabels":true,"xTickStep":5,"xBareTicks":[-20,20],"yTickStep":200000,"xLabel":"t","yLabel":"P","curves":[{"kind":"logistic","c":1072764,"a":0.19196,"b":0.2311,"from":-20,"to":20,"arrows":false},{"kind":"exp","a":5588477,"b":1.2599852,"from":-20,"to":-5.99,"arrows":false}],"segments":[{"from":[-20,1072764],"to":[20,1072764],"dashed":true},{"from":[9,845000],"to":[0.5,894000],"arrows":"end"}],"texts":[{"at":[8.5,1115000],"text":"P = 1,072,764","italic":true},{"at":[9.4,820000],"text":"P₀ = 900,000","italic":true},{"at":[-22,810000],"text":"Exponential"},{"at":[-22,695000],"text":"growth"}]}
{{< /apfigure >}}

*A comparison of exponential versus logistic growth for the same initial population of $900{,}000$ organisms and growth rate of $23.11\%.$*

*Source note:* the exponential curve is drawn here as the source draws it, and it is not the graph of $900{,}000e^{0.2311t},$ as the paragraph above and the caption say: that graph would cross the vertical axis at $900{,}000,$ where the logistic curve does. The curve drawn has the same growth rate and is the one the logistic curve follows at the left, while the population is still small compared with the carrying capacity; the next paragraph describes this curve.

Working under the assumption that the population grows according to the logistic differential equation, this graph predicts that approximately $20$ years earlier (1984), the growth of the population was very close to exponential. The net growth rate at that time would have been around $23.1\%$ per year. As time goes on, the two graphs separate. This happens because the population increases, and the logistic differential equation states that the growth rate decreases as the population increases. At the time the population was measured (2004), it was close to carrying capacity, and the population was starting to level off.

The solution to the logistic differential equation has a point of inflection. To find this point, set the second derivative equal to zero:

$$\begin{aligned}P(t)&=\cfrac{P_0Ke^{rt}}{(K-P_0)+P_0e^{rt}}\\[8pt]P'(t)&=\cfrac{rP_0K(K-P_0)e^{rt}}{\left((K-P_0)+P_0e^{rt}\right)^2}\\[8pt]P''(t)&=\cfrac{r^2P_0K(K-P_0)^2e^{rt}-r^2P_0^2K(K-P_0)e^{2rt}}{\left((K-P_0)+P_0e^{rt}\right)^3}\\[8pt]&=\cfrac{r^2P_0K(K-P_0)e^{rt}\left((K-P_0)-P_0e^{rt}\right)}{\left((K-P_0)+P_0e^{rt}\right)^3}.\end{aligned}$$

Setting the numerator equal to zero,

$$r^2P_0K(K-P_0)e^{rt}\left((K-P_0)-P_0e^{rt}\right)=0.$$

As long as $P_0\ne K,$ the entire quantity before and including $e^{rt}$ is nonzero, so we can divide it out:

$$(K-P_0)-P_0e^{rt}=0.$$

Solving for $t,$

$$\begin{aligned}P_0e^{rt}&=K-P_0\\[4pt]e^{rt}&=\tfrac{K-P_0}{P_0}\\[4pt]\ln e^{rt}&=\ln\tfrac{K-P_0}{P_0}\\[4pt]rt&=\ln\tfrac{K-P_0}{P_0}\\[4pt]t&=\tfrac{1}{r}\ln\tfrac{K-P_0}{P_0}.\end{aligned}$$

Notice that if $P_0>K,$ then this quantity is undefined, and the graph does not have a point of inflection. In the logistic graph, the point of inflection can be seen as the point where the graph changes from concave up to concave down. This is where the “leveling off” starts to occur, because the net growth rate becomes slower as the population starts to approach the carrying capacity.

{{< fillin
  question="A population of rabbits in a meadow is observed to be $200$ rabbits at time $t=0.$ After a month, the rabbit population is observed to have increased by $4\%.$ Using an initial population of $200$ and a growth rate of $0.04,$ with a carrying capacity of $750$ rabbits, write the logistic differential equation and initial condition for this model. Enter the right-hand side of the differential equation, $\tfrac{dP}{dt}=\ldots,$ as an expression in $P.$"
  answer="0.04P\cdot\left(1-\frac{P}{750}\right)"
  answerDisplay="$\tfrac{dP}{dt}=0.04P\left(1-\tfrac{P}{750}\right),\ P(0)=200$"
  hint="First determine the values of $r,K,$ and $P_0.$ Then create the initial-value problem, draw the direction field, and solve the problem."
>}}

*Source note:* the source’s printed answer to this question leaves a factor out of the right-hand side; the key here has the form the definition of the logistic differential equation gives.

{{< fillin
  question="A population of rabbits in a meadow is observed to be $200$ rabbits at time $t=0.$ After a month, the rabbit population is observed to have increased by $4\%.$ Using an initial population of $200$ and a growth rate of $0.04,$ with a carrying capacity of $750$ rabbits, solve the initial-value problem for $P(t).$ Enter the solution as an expression in $t.$"
  answer="\frac{3000e^{0.04t}}{11+4e^{0.04t}}"
  answerDisplay="$P(t)=\tfrac{3{,}000e^{0.04t}}{11+4e^{0.04t}}$"
  hint="First determine the values of $r,K,$ and $P_0.$ Then create the initial-value problem, draw the direction field, and solve the problem."
>}}

{{< fillin
  question="A population of rabbits in a meadow is observed to be $200$ rabbits at time $t=0.$ After a month, the rabbit population is observed to have increased by $4\%.$ Using an initial population of $200$ and a growth rate of $0.04,$ with a carrying capacity of $750$ rabbits, use the solution of the initial-value problem to predict the population after $1$ year. Round to the nearest whole number."
  answer="278"
  answerForm="decimal"
  answerDisplay="$278$ rabbits"
  hint="The growth rate is a rate per month, so write $1$ year in months before you evaluate the solution."
>}}

### Student Project: Logistic Equation with a Threshold Population

An improvement to the logistic model includes a **threshold population**. The threshold population is defined to be the minimum population that is necessary for the species to survive. We use the variable $T$ to represent the threshold population. A differential equation that incorporates both the threshold population $T$ and carrying capacity $K$ is

$$\tfrac{dP}{dt}=-rP\left(1-\tfrac{P}{K}\right)\left(1-\tfrac{P}{T}\right)$$

where $r$ represents the growth rate, as before.

1. The threshold population is useful to biologists and can be utilized to determine whether a given species should be placed on the endangered list. A group of Australian researchers say they have determined the threshold population for any species to survive: $5{,}000$ adults. (Catherine Clabby, “A Magic Number,” *American Scientist* 98(1): 24, doi:10.1511/2010.82.24. accessed April 9, 2015, <http://www.americanscientist.org/issues/pub/a-magic-number>). Therefore we use $T=5{,}000$ as the threshold population in this project. Suppose that the environmental carrying capacity in Montana for elk is $25{,}000.$ Set up the differential equation above using the carrying capacity of $25{,}000$ and threshold population of $5{,}000.$ Assume an annual net growth rate of $18\%.$
2. Draw the direction field for the differential equation from step $1,$ along with several solutions for different initial populations. What are the constant solutions of the differential equation? What do these solutions correspond to in the original population model (i.e., in a biological context)?
3. What is the limiting population for each initial population you chose in step $2?$ (Hint: use the slope field to see what happens for various initial populations, i.e., look for the horizontal asymptotes of your solutions.)
4. This equation can be solved using the method of separation of variables. However, it is very difficult to get the solution as an explicit function of $t.$ Using an initial population of $18{,}000$ elk, solve the initial-value problem and express the solution as an implicit function of $t,$ or solve the general initial-value problem, finding a solution in terms of $r,K,T,$ and $P_0.$

## Key concepts

- When studying population functions, different assumptions—such as exponential growth, logistic growth, or threshold population—lead to different rates of growth.
- The logistic differential equation incorporates the concept of a carrying capacity. This value is a limiting value on the population for any given environment.
- The logistic differential equation can be solved for any positive growth rate, initial population, and carrying capacity.

## Key equations

| | |
| :--- | :--- |
| **Logistic differential equation and initial-value problem** | $\tfrac{dP}{dt}=rP\left(1-\tfrac{P}{K}\right),\ P(0)=P_0$ |
| **Solution to the logistic differential equation/initial-value problem** | $P(t)=\tfrac{P_0Ke^{rt}}{(K-P_0)+P_0e^{rt}}$ |
| **Threshold population model** | $\tfrac{dP}{dt}=-rP\left(1-\tfrac{P}{K}\right)\left(1-\tfrac{P}{T}\right)$ |

## Key terms

- **carrying capacity** — the maximum population of an organism that the environment can sustain indefinitely
- **growth rate** — the constant $r>0$ in the exponential growth function $P(t)=P_0e^{rt}$
- **initial population** — the population at time $t=0$
- **logistic differential equation** — a differential equation that incorporates the carrying capacity $K$ and growth rate $r$ into a population model
- **phase line** — a visual representation of the behavior of solutions to an autonomous differential equation subject to various initial conditions
- **threshold population** — the minimum population that is necessary for a species to survive

## Practice

### Describe the concept of environmental carrying capacity in the logistic model of population growth

{{< fillin
  question="The population $P(t)$ of trout in a lake, with $t$ in years, satisfies $\tfrac{dP}{dt}=0.06P-0.00002P^2.$ What is the carrying capacity of the lake, in trout?"
  answer="3000"
  answerForm="decimal"
  answerDisplay="$3{,}000$ trout"
  hint="Factor the right-hand side so that it has the form of the logistic differential equation, and compare the two."
>}}

{{< multiplechoice
  question="A population of voles in a field satisfies $\tfrac{dP}{dt}=0.3P\left(1-\tfrac{P}{800}\right),$ and $P(0)=950.$ What does the model predict for the population as $t$ increases?"
  answer="It decreases and approaches $800.$"
  hint="Compare the initial population with the carrying capacity, and find the sign of the right-hand side there."
>}}
It increases without bound.
It increases and approaches a limit above $950.$
It decreases and approaches $800.$
It decreases and approaches $0.$
{{< /multiplechoice >}}

{{< fillin
  question="A herd of elk grows according to the logistic differential equation with growth rate $r=0.25$ per year in a valley whose carrying capacity is $1{,}200$ elk. How fast is the herd growing when it has $900$ elk? Enter the rate in elk per year."
  answer="56.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$56.25$ elk per year"
  hint="Write the logistic differential equation with these values of $r$ and $K,$ and evaluate its right-hand side at the present population."
>}}

### Draw a direction field for a logistic equation and interpret the solution curves

{{< fillin
  question="When does population increase the fastest in the threshold logistic equation $P'(t)=rP\left(1-\tfrac{P}{K}\right)\left(1-\tfrac{T}{P}\right)?$ Enter the population $P$ at which it does, in terms of $K$ and $T.$"
  answer="\frac{K+T}{2}"
  answerDisplay="when $P=\tfrac{K+T}{2}$"
  hint="Multiply out the right-hand side as a function of $P$ and find where that function has its maximum."
>}}

As in [Direction Fields and Numerical Methods](/math/calculus-volume-2/04-introduction-to-differential-equations/02-direction-fields-and-numerical-methods/), an equilibrium solution is (asymptotically) *stable* if every solution that starts close enough to it, above it or below it, approaches it as time increases, *unstable* if no other solution that starts close to it ever approaches it, and *semi-stable* if it is neither stable nor unstable.

{{< fillin
  question="Consider the logistic equation in the form $P'=CP-P^2.$ Draw the direction field for $C=0.$ Enter every equilibrium solution in the form $P=c,$ separated by commas."
  answer="P=0"
  answerForm="solved:P decimal"
  answerDisplay="$P=0$"
  hint="Put the value of $C$ into the equation, set the right-hand side equal to zero, and solve for $P.$"
>}}

{{< multiplechoice
  question="Consider the logistic equation in the form $P'=CP-P^2.$ Draw the direction field for $C=0$ and find the stability of the equilibrium."
  answer="semi-stable"
  hint="Find the sign of $P'$ just above the equilibrium and just below it."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< multiplechoice
  question="The population of trout in a pond is given by $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-400,$ where $400$ trout are caught per year. The equation has two equilibria, $0<P_1<P_2.$ What is the stability of $P_1?$"
  answer="unstable"
  hint="Find the sign of $P'$ just above the equilibrium and just below it."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< multiplechoice
  question="The population of trout in a pond is given by $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-400,$ where $400$ trout are caught per year. The equation has two equilibria, $0<P_1<P_2.$ What is the stability of $P_2?$"
  answer="stable"
  hint="Find the sign of $P'$ just above the equilibrium and just below it."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

*Source note:* for $400$ trout caught per year the source’s printed answer names one equilibrium and a different behavior. The equation with this number has two equilibria, as the source’s own direction field for it shows two exercises earlier, and the keys here are the ones the equation gives.

{{< multiplechoice
  question="The population of trout in a pond is given by $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-f,$ where $f$ trout are caught per year. Consider the case where a certain number of fish are added to the pond, or $f=-200.$ What is the stability of the positive equilibrium?"
  answer="stable"
  hint="Find the sign of $P'$ just above the equilibrium and just below it."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

{{< fillin
  question="Suppose the number of fish caught is proportional to the current number of fish present, with proportionality constant $k,$ so that $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-kP.$ What are the nonnegative equilibria for $k=0.4?$ Enter every nonnegative equilibrium in the form $P=c,$ separated by commas."
  answer="P=0"
  answerForm="solved:P decimal"
  answerDisplay="$P=0$"
  hint="Put the value of $k$ into the equation and combine the terms in $P$ before you set the right-hand side equal to zero."
>}}

{{< multiplechoice
  question="Suppose the number of fish caught is proportional to the current number of fish present, with proportionality constant $k,$ so that $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-kP.$ Classify the nonnegative equilibrium for $k=0.4$ as an equilibrium of the differential equation, from the sign of $P'$ on both sides of it."
  answer="semi-stable"
  hint="Find the sign of $P'$ just above the equilibrium and just below it, although a population cannot be negative."
>}}
stable
unstable
semi-stable
{{< /multiplechoice >}}

### Solve a logistic equation and interpret the results

{{< fillin
  question="Consider the logistic equation in the form $P'=CP-P^2.$ Solve the logistic equation for $C=10$ and an initial condition of $P(0)=2.$ Enter the solution as an expression in $x.$"
  answer="\frac{10e^{10x}}{e^{10x}+4}"
  answerDisplay="$P=\tfrac{10e^{10x}}{e^{10x}+4}$"
  hint="Factor $P$ out of the right-hand side to read off the growth rate and the carrying capacity."
>}}

{{< fillin
  question="A population of deer inside a park has a carrying capacity of $200$ and a growth rate of $2\%.$ If the initial population is $50$ deer, what is the population of deer at any given time? Enter the solution as an expression in $t.$"
  answer="\frac{10000e^{0.02t}}{150+50e^{0.02t}}"
  answerDisplay="$P(t)=\tfrac{10{,}000e^{0.02t}}{150+50e^{0.02t}}$"
  hint="Write the growth rate as a decimal, and use the solution of the logistic differential equation with the given $P_0,K,$ and $r.$"
>}}

{{< fillin
  question="Bacteria grow at a rate of $20\%$ per hour in a petri dish. If there is initially one bacterium and a carrying capacity of $1$ million cells, how long does it take to reach $500{,}000$ cells? Enter the time in hours, rounded to two decimal places."
  answer="69.08"
  answerForm="decimal"
  answerDisplay="$69.08$ hours"
  hint="Use $\tfrac{P}{K-P}=\tfrac{P_0}{K-P_0}e^{rt},$ which is quicker to solve for $t$ than the formula for $P(t).$"
>}}

{{< fillin
  question="Two monkeys are placed on an island. After $5$ years, there are $8$ monkeys, and the estimated carrying capacity is $25$ monkeys. When does the population of monkeys reach $16$ monkeys? Enter the time in years after the two monkeys are placed there, rounded to two decimal places."
  answer="8.94"
  answerForm="decimal"
  answerDisplay="$8.94$ years"
  hint="Use the population after $5$ years to find $r,$ then solve for $t.$ Keep $r$ unrounded."
>}}

{{< fillin
  question="Suppose the number of fish caught is proportional to the current number of fish present, with proportionality constant $k,$ so that $P'=0.4P\left(1-\tfrac{P}{10{,}000}\right)-kP.$ Solve this equation, assuming a value of $k=0.05$ and an initial condition of $2{,}000$ fish. Enter the solution as an expression in $t.$"
  answer="\frac{70000}{8+27e^{-0.35t}}"
  answerDisplay="$P(t)=\tfrac{70{,}000}{8+27e^{-0.35t}}$"
  hint="Combine the terms in $P$ and rewrite the right-hand side in the form $rP\left(1-\tfrac{P}{K}\right)$ with a new $r$ and a new $K.$"
>}}

*Source note:* the source’s printed answer to this exercise does not have the value $2{,}000$ at $t=0$ and does not satisfy the equation; the key here is the solution the exercise’s own numbers give.

{{< fillin
  question="A minimal threshold value for the species to survive, $T,$ changes the differential equation to $P'(t)=rP\left(1-\tfrac{P}{K}\right)\left(1-\tfrac{T}{P}\right).$ Bengal tigers in a conservation park have a carrying capacity of $100$ and need a minimum of $10$ to survive. If they grow in population at a rate of $1\%$ per year, with an initial population of $15$ tigers, solve for the number of tigers present. Enter the solution as an expression in $t.$"
  answer="\frac{850+500e^{0.009t}}{85+5e^{0.009t}}"
  answerDisplay="$P(t)=\tfrac{850+500e^{0.009t}}{85+5e^{0.009t}}$"
  hint="Multiply $P$ into the last factor, separate the variables, and use partial fractions with the denominators $P-T$ and $K-P.$"
>}}

{{< fillin
  question="The Gompertz equation, $P(t)'=\alpha\ln\left(\tfrac{K}{P(t)}\right)P(t),$ is a modification for logistic growth. It has been used to model tumor growth in the human body. Starting from one tumor cell on day $1$ and assuming $\alpha=0.1$ and a carrying capacity of $10$ million cells, how long does it take to reach “detection” stage at $5$ million cells? Enter the time in days, rounded to three decimal places."
  answer="31.465"
  answerForm="decimal"
  answerDisplay="$31.465$ days"
  hint="Let $u=\ln\left(\tfrac{K}{P}\right)$ and show that $u'=-\alpha u,$ so $u$ decays exponentially."
>}}

{{< fillin
  question="The Gompertz equation, $P(t)'=\alpha\ln\left(\tfrac{K}{P(t)}\right)P(t),$ is a modification for logistic growth. It is estimated that the world human population reached $3$ billion people in 1959 and $6$ billion in 1999. Assuming a carrying capacity of $16$ billion humans, write and solve the differential equation for Gompertz growth, and determine when the population reached $7$ billion. Enter the time in years after 1959, rounded to two decimal places."
  answer="52.79"
  answerForm="decimal"
  answerDisplay="$52.79$ years after 1959"
  hint="Count $t$ in years from 1959 and let $u=\ln\left(\tfrac{K}{P}\right),$ which satisfies $u'=-\alpha u.$ Use the population in 1999 to find $\alpha,$ and keep it unrounded."
>}}

*Source note:* the date the source prints as the answer to this exercise is not the one its own numbers give; the key here is the time they give.

---

<small>This section is adapted from [Calculus Volume 2, Section 4.4: The Logistic Equation](https://openstax.org/books/calculus-volume-2/pages/4-4-the-logistic-equation) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The source’s graphs and its phase line are recreated as apfigure specs, drawn in one color, and the sentences that name a color of the art name the label or the line instead; the photograph of the deer is omitted. The exponential curve in the comparison of exponential and logistic growth is drawn as the source draws it, and a note says how it differs from the curve the text names. Equation, example, and figure numbers are dropped, and cross-references to them are reworded to point to them in place. In the example on the deer population the words that name what both sides are multiplied by and what is solved for, which the source drops, are supplied, with notes, and a minus sign in front of one expression in part d is removed, with a note. In the general solution the exponent in the definition of the constant is written with the capital letter of the constant of integration, with a note. Punctuation is corrected at the variable for time, in the date of the cited article, and in the displayed equations. The checkpoint is asked as three interactive items; the initial condition and the drawing of the slope field are not asked, and the key of its first item supplies a factor the source’s answer leaves out, with a note; the hint of its last item is written for this page. The questions of the student project are not graded. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem, and the [T] technology marker is dropped. The three items under the first objective are written for this page. The meanings of stable, unstable, and semi-stable are restated from Section 4.2 before the exercises that use them. The direction fields and sample solutions are not asked to be drawn for a grade, and the exercises whose answer is a direction field alone are not included. An exercise that refers to the one before it carries that exercise’s equation in its own stem. The exercise on trout with 400 caught per year asks the stability of each equilibrium, with keys that differ from the source’s answer, and in the exercise with fish added only the stability is asked. The exercise on fishing in proportion to the population, solved from an initial 2,000 fish, and the exercise on Gompertz growth of the world population have corrected keys; each correction has a note. The Gompertz exercise asks the time in years, and whether logistic or Gompertz growth was more accurate is not asked. The times for the bacteria and the monkeys, which the source prints in hours and minutes and in years and months, are asked in hours and in years to two decimal places, and rounding instructions are added where an answer is rounded. The exercise on Florida panthers, whose printed answer is incomplete and does not agree with its growth rate, and the exercises on whooping cranes, which need curve-fitting software, are not included. The other exercises of the section are not included. The axes of the two graphs in the example on the deer population are lettered $t$ and $P,$ with a note. A comma, a missing hyphen in “initial-value problem”, a repeated “so that”, and “direction field” for “directional field” are wording corrections.</small>
