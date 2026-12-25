---
title: "Separable Equations"
description: >-
  Separation of variables for differential equations of the form y′ = f(x)g(y)
  — general solutions and initial-value problems — with applications to
  solution concentrations and Newton’s law of cooling — adapted from OpenStax
  Calculus Volume 2, Section 4.3.
source_section: "4.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use separation of variables to solve a differential equation.
- Solve applications using separation of variables.
{{< /callout >}}

We now examine a solution technique for finding exact solutions to a class of differential equations known as separable differential equations. These equations are common in a wide variety of disciplines, including physics, chemistry, and engineering. We illustrate a few applications at the end of the section.

## Separation of Variables

We start with a definition and some examples.

{{< callout type="info" >}}
**Definition.** A **separable differential equation** is any equation that can be written in the form

$$y'=f(x)g(y).$$
{{< /callout >}}

The term ‘separable’ refers to the fact that the right-hand side of the equation can be separated into a function of $x$ times a function of $y.$ Examples of separable differential equations include

$$\begin{aligned}y'&=(x^2-4)(3y+2)\\[4pt]y'&=6x^2+4x\\[4pt]y'&=\sec y+\tan y\\[4pt]y'&=xy+3x-2y-6.\end{aligned}$$

The second equation is separable with $f(x)=6x^2+4x$ and $g(y)=1,$ the third equation is separable with $f(x)=1$ and $g(y)=\sec y+\tan y,$ and the right-hand side of the fourth equation can be factored as $(x-2)(y+3),$ so it is separable as well. The third equation is also called an **autonomous differential equation** because the right-hand side of the equation is a function of $y$ alone. If a differential equation is separable, then it is possible to solve the equation using the method of **separation of variables**.

{{< callout type="info" >}}
**Problem-Solving Strategy: Separation of Variables**

1. Check for any values of $y$ that make $g(y)=0.$ These correspond to constant solutions.
2. Rewrite the differential equation in the form $\tfrac{dy}{g(y)}=f(x)\,dx.$
3. Integrate both sides of the equation.
4. Solve the resulting equation for $y$ if possible.
5. If an initial condition exists, substitute the appropriate values for $x$ and $y$ into the equation and solve for the constant.

Note that Step 4 states “Solve the resulting equation for $y$ if possible.” It is not always possible to obtain $y$ as an explicit function of $x.$ Quite often we have to be satisfied with finding $y$ as an implicit function of $x.$
{{< /callout >}}

### Example: Using Separation of Variables

Find a general solution to the differential equation $y'=(x^2-4)(3y+2)$ using the method of separation of variables.

**Solution**

Follow the five-step method of separation of variables.

1. In this example, $f(x)=x^2-4$ and $g(y)=3y+2.$ Setting $g(y)=0$ gives $y=-\tfrac{2}{3}$ as a constant solution.

2. Rewrite the differential equation in the form

   $$\tfrac{dy}{3y+2}=(x^2-4)\,dx.$$

3. Integrate both sides of the equation:

   $$\int\tfrac{dy}{3y+2}=\int(x^2-4)\,dx.$$

   Let $u=3y+2.$ Then $du=3\tfrac{dy}{dx}dx,$ so the equation becomes

   $$\begin{aligned}\tfrac{1}{3}\int\tfrac{1}{u}\,du&=\tfrac{1}{3}x^3-4x+C\\[4pt]\tfrac{1}{3}\ln|u|&=\tfrac{1}{3}x^3-4x+C\\[4pt]\tfrac{1}{3}\ln|3y+2|&=\tfrac{1}{3}x^3-4x+C.\end{aligned}$$

4. To solve this equation for $y,$ first multiply both sides of the equation by $3.$

   $$\ln|3y+2|=x^3-12x+3C$$

   Now we use some logic in dealing with the constant $C.$ Since $C$ represents an arbitrary constant, $3C$ also represents an arbitrary constant. If we call the second arbitrary constant $C_1,$ the equation becomes

   $$\ln|3y+2|=x^3-12x+C_1.$$

   Now exponentiate both sides of the equation (i.e., make each side of the equation the exponent for the base $e).$

   $$\begin{aligned}e^{\ln|3y+2|}&=e^{x^3-12x+C_1}\\[4pt]|3y+2|&=e^{C_1}e^{x^3-12x}\end{aligned}$$

   Again define a new constant $C_2=e^{C_1}$ (note that $C_2>0$):

   $$|3y+2|=C_2e^{x^3-12x}.$$

   This corresponds to two separate equations: $3y+2=C_2e^{x^3-12x}$ and $3y+2=-C_2e^{x^3-12x}.$

   The solution to either equation can be written in the form $y=\tfrac{-2\pm C_2e^{x^3-12x}}{3}.$

   Since $C_2>0,$ it does not matter whether we use plus or minus, so the constant can actually have either sign. Furthermore, the subscript on the constant $C$ is entirely arbitrary, and can be dropped. Therefore the solution can be written as

   $$y=\tfrac{-2+Ce^{x^3-12x}}{3}.$$

5. No initial condition is imposed, so we are finished.

{{< fillin
  question="Use the method of separation of variables to find a general solution to the differential equation $y'=2xy+3y-4x-6.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="2+Ce^{x^{2}+3x}"
  answerForm="general-solution"
  answerDisplay="$y=2+Ce^{x^2+3x}$"
  hint="First factor the right-hand side of the equation by grouping, then use the five-step strategy of separation of variables."
>}}

### Example: Solving an Initial-Value Problem

Using the method of separation of variables, solve the initial-value problem

$$y'=(2x+3)(y^2-4),\quad y(0)=-1.$$

**Solution**

Follow the five-step method of separation of variables.

1. In this example, $f(x)=2x+3$ and $g(y)=y^2-4.$ Setting $g(y)=0$ gives $y=\pm2$ as constant solutions.

2. Divide both sides of the equation by $y^2-4$ and multiply by $dx.$ This gives the equation

   $$\tfrac{dy}{y^2-4}=(2x+3)\,dx.$$

3. Next integrate both sides:

   $$\int\tfrac{1}{y^2-4}\,dy=\int(2x+3)\,dx.$$

   To evaluate the left-hand side, use the method of partial fraction decomposition. This leads to the identity

   $$\tfrac{1}{y^2-4}=\tfrac{1}{4}\left(\tfrac{1}{y-2}-\tfrac{1}{y+2}\right).$$

   Then the integrated equation becomes

   $$\begin{aligned}\tfrac{1}{4}\int\left(\tfrac{1}{y-2}-\tfrac{1}{y+2}\right)dy&=\int(2x+3)\,dx\\[4pt]\tfrac{1}{4}(\ln|y-2|-\ln|y+2|)&=x^2+3x+C.\end{aligned}$$

   Multiplying both sides of this equation by $4$ and replacing $4C$ with $C_1$ gives

   $$\begin{aligned}\ln|y-2|-\ln|y+2|&=4x^2+12x+C_1\\[4pt]\ln\left|\tfrac{y-2}{y+2}\right|&=4x^2+12x+C_1.\end{aligned}$$

4. It is possible to solve this equation for $y.$ First exponentiate both sides of the equation and define $C_2=e^{C_1}$:

   $$\left|\tfrac{y-2}{y+2}\right|=C_2e^{4x^2+12x}.$$

   Next we can remove the absolute value and let $C_2$ be either positive or negative. Then multiply both sides by $y+2.$

   $$\begin{aligned}y-2&=C_2(y+2)e^{4x^2+12x}\\[4pt]y-2&=C_2ye^{4x^2+12x}+2C_2e^{4x^2+12x}.\end{aligned}$$

   Now collect all terms involving $y$ on one side of the equation, and solve for $y$:

   $$\begin{aligned}y-C_2ye^{4x^2+12x}&=2+2C_2e^{4x^2+12x}\\[4pt]y(1-C_2e^{4x^2+12x})&=2+2C_2e^{4x^2+12x}\\[4pt]y&=\cfrac{2+2C_2e^{4x^2+12x}}{1-C_2e^{4x^2+12x}}.\end{aligned}$$

5. To determine the value of $C_2,$ substitute $x=0$ and $y=-1$ into the general solution. Alternatively, we can put the same values into an earlier equation, namely the equation $\tfrac{y-2}{y+2}=C_2e^{4x^2+12x}.$ This is much easier to solve for $C_2$:

   $$\begin{aligned}\tfrac{y-2}{y+2}&=C_2e^{4x^2+12x}\\[4pt]\tfrac{-1-2}{-1+2}&=C_2e^{4(0)^2+12(0)}\\[4pt]C_2&=-3.\end{aligned}$$

   Therefore the solution to the initial-value problem is

   $$y=\cfrac{2-6e^{4x^2+12x}}{1+3e^{4x^2+12x}}.$$

*Source note:* where step 5 first names the earlier equation, the source leaves the $x$ off the $12x$ in its exponent; it is supplied here.

A graph of this solution appears in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of the solution for x from −5 to 3. The curve runs level at y = −2 from x = −5, climbs steeply across the x-axis just to the right of x = −3, runs level at y = 2 between about x = −2.4 and x = −0.6, falls steeply across the x-axis just to the left of the y-axis, passes through (0, −1), and runs level at y = −2 as far as x = 3.","xMin":-5.5,"xMax":3.5,"yMin":-3.5,"yMax":3.5,"unit":32,"grid":false,"tickLabels":true,"functions":[{"f":"(2-6e^(4x^2+12x))/(1+3e^(4x^2+12x))","from":-5,"to":3,"arrows":false}]}
{{< /apfigure >}}

*Graph of the solution to the initial-value problem $y'=(2x+3)(y^2-4),$ $y(0)=-1.$*

{{< fillin
  question="Find the solution to the initial-value problem $6y'=(2x+1)(y^2-2y-8),$ $y(0)=-3$ using the method of separation of variables. Enter the solution as an expression in $x.$"
  answer="\frac{4+14e^{x^{2}+x}}{1-7e^{x^{2}+x}}"
  answerDisplay="$y=\tfrac{4+14e^{x^2+x}}{1-7e^{x^2+x}}$"
  hint="Follow the steps for separation of variables to solve the initial-value problem."
>}}

## Applications of Separation of Variables

Many interesting problems can be described by separable equations. We illustrate two types of problems: solution concentrations and Newton’s law of cooling.

### Solution concentrations

Consider a tank being filled with a salt solution. We would like to determine the amount of salt present in the tank as a function of time. We can apply the process of separation of variables to solve this problem and similar problems involving **solution concentrations**.

### Example: Determining Salt Concentration over Time

A tank containing $100\text{ L}$ of a brine solution initially has $4\text{ kg}$ of salt dissolved in the solution. At time $t=0,$ another brine solution flows into the tank at a rate of $2\text{ L/min}.$ This brine solution contains a concentration of $0.5\text{ kg/L}$ of salt. At the same time, a stopcock is opened at the bottom of the tank, allowing the combined solution to flow out at a rate of $2\text{ L/min},$ so that the level of liquid in the tank remains constant (see the following figure). Find the amount of salt in the tank as a function of time (measured in minutes), and find the limiting amount of salt in the tank, assuming that the solution in the tank is well mixed at all times.

{{< apfigure kind="figure" >}}
{"unit":30,"polygons":[{"points":[[2.55,5.3],[2.547,5.342],[2.536,5.384],[2.519,5.425],[2.494,5.466],[2.463,5.507],[2.425,5.547],[2.381,5.587],[2.33,5.625],[2.272,5.663],[2.208,5.7],[2.139,5.736],[2.063,5.77],[1.982,5.803],[1.895,5.835],[1.803,5.866],[1.706,5.895],[1.605,5.922],[1.499,5.947],[1.389,5.971],[1.275,5.993],[1.158,6.013],[1.037,6.031],[0.914,6.047],[0.788,6.061],[0.66,6.073],[0.53,6.083],[0.399,6.09],[0.267,6.096],[0.133,6.099],[0.0,6.1],[-0.133,6.099],[-0.267,6.096],[-0.399,6.09],[-0.53,6.083],[-0.66,6.073],[-0.788,6.061],[-0.914,6.047],[-1.037,6.031],[-1.158,6.013],[-1.275,5.993],[-1.389,5.971],[-1.499,5.947],[-1.605,5.922],[-1.706,5.895],[-1.803,5.866],[-1.895,5.835],[-1.982,5.803],[-2.063,5.77],[-2.139,5.736],[-2.208,5.7],[-2.272,5.663],[-2.33,5.625],[-2.381,5.587],[-2.425,5.547],[-2.463,5.507],[-2.494,5.466],[-2.519,5.425],[-2.536,5.384],[-2.547,5.342],[-2.55,5.3],[-2.547,5.258],[-2.536,5.216],[-2.519,5.175],[-2.494,5.134],[-2.463,5.093],[-2.425,5.053],[-2.381,5.013],[-2.33,4.975],[-2.272,4.937],[-2.208,4.9],[-2.139,4.864],[-2.063,4.83],[-1.982,4.797],[-1.895,4.765],[-1.803,4.734],[-1.706,4.705],[-1.605,4.678],[-1.499,4.653],[-1.389,4.629],[-1.275,4.607],[-1.158,4.587],[-1.037,4.569],[-0.914,4.553],[-0.788,4.539],[-0.66,4.527],[-0.53,4.517],[-0.399,4.51],[-0.267,4.504],[-0.133,4.501],[0.0,4.5],[0.133,4.501],[0.267,4.504],[0.399,4.51],[0.53,4.517],[0.66,4.527],[0.788,4.539],[0.914,4.553],[1.037,4.569],[1.158,4.587],[1.275,4.607],[1.389,4.629],[1.499,4.653],[1.605,4.678],[1.706,4.705],[1.803,4.734],[1.895,4.765],[1.982,4.797],[2.063,4.83],[2.139,4.864],[2.208,4.9],[2.272,4.937],[2.33,4.975],[2.381,5.013],[2.425,5.053],[2.463,5.093],[2.494,5.134],[2.519,5.175],[2.536,5.216],[2.547,5.258]]},{"points":[[-2.55,0.8],[-2.547,0.758],[-2.536,0.716],[-2.519,0.675],[-2.494,0.634],[-2.463,0.593],[-2.425,0.553],[-2.381,0.513],[-2.33,0.475],[-2.272,0.437],[-2.208,0.4],[-2.139,0.364],[-2.063,0.33],[-1.982,0.297],[-1.895,0.265],[-1.803,0.234],[-1.706,0.205],[-1.605,0.178],[-1.499,0.153],[-1.389,0.129],[-1.275,0.107],[-1.158,0.087],[-1.037,0.069],[-0.914,0.053],[-0.788,0.039],[-0.66,0.027],[-0.53,0.017],[-0.399,0.01],[-0.267,0.004],[-0.133,0.001],[0.0,0.0],[0.133,0.001],[0.267,0.004],[0.399,0.01],[0.53,0.017],[0.66,0.027],[0.788,0.039],[0.914,0.053],[1.037,0.069],[1.158,0.087],[1.275,0.107],[1.389,0.129],[1.499,0.153],[1.605,0.178],[1.706,0.205],[1.803,0.234],[1.895,0.265],[1.982,0.297],[2.063,0.33],[2.139,0.364],[2.208,0.4],[2.272,0.437],[2.33,0.475],[2.381,0.513],[2.425,0.553],[2.463,0.593],[2.494,0.634],[2.519,0.675],[2.536,0.716],[2.547,0.758],[2.55,0.8],[2.55,3.0],[2.547,3.041],[2.536,3.081],[2.519,3.121],[2.494,3.161],[2.463,3.201],[2.425,3.239],[2.381,3.278],[2.33,3.315],[2.272,3.352],[2.208,3.388],[2.139,3.422],[2.063,3.456],[1.982,3.488],[1.895,3.519],[1.803,3.548],[1.706,3.576],[1.605,3.602],[1.499,3.627],[1.389,3.65],[1.275,3.671],[1.158,3.691],[1.037,3.708],[0.914,3.724],[0.788,3.737],[0.66,3.749],[0.53,3.758],[0.399,3.765],[0.267,3.771],[0.133,3.774],[0.0,3.775],[-0.133,3.774],[-0.267,3.771],[-0.399,3.765],[-0.53,3.758],[-0.66,3.749],[-0.788,3.737],[-0.914,3.724],[-1.037,3.708],[-1.158,3.691],[-1.275,3.671],[-1.389,3.65],[-1.499,3.627],[-1.605,3.602],[-1.706,3.576],[-1.803,3.548],[-1.895,3.519],[-1.982,3.488],[-2.063,3.456],[-2.139,3.422],[-2.208,3.388],[-2.272,3.352],[-2.33,3.315],[-2.381,3.278],[-2.425,3.239],[-2.463,3.201],[-2.494,3.161],[-2.519,3.121],[-2.536,3.081],[-2.547,3.041],[-2.55,3.0]],"fill":true}],"segments":[{"from":[-2.55,5.3],"to":[-2.55,0.8]},{"from":[2.55,5.3],"to":[2.55,0.8]},{"from":[-2.55,3.0],"to":[-2.547,2.959]},{"from":[-2.547,2.959],"to":[-2.536,2.919]},{"from":[-2.536,2.919],"to":[-2.519,2.879]},{"from":[-2.519,2.879],"to":[-2.494,2.839]},{"from":[-2.494,2.839],"to":[-2.463,2.799]},{"from":[-2.463,2.799],"to":[-2.425,2.761]},{"from":[-2.425,2.761],"to":[-2.381,2.722]},{"from":[-2.381,2.722],"to":[-2.33,2.685]},{"from":[-2.33,2.685],"to":[-2.272,2.648]},{"from":[-2.272,2.648],"to":[-2.208,2.612]},{"from":[-2.208,2.612],"to":[-2.139,2.578]},{"from":[-2.139,2.578],"to":[-2.063,2.544]},{"from":[-2.063,2.544],"to":[-1.982,2.512]},{"from":[-1.982,2.512],"to":[-1.895,2.481]},{"from":[-1.895,2.481],"to":[-1.803,2.452]},{"from":[-1.803,2.452],"to":[-1.706,2.424]},{"from":[-1.706,2.424],"to":[-1.605,2.398]},{"from":[-1.605,2.398],"to":[-1.499,2.373]},{"from":[-1.499,2.373],"to":[-1.389,2.35]},{"from":[-1.389,2.35],"to":[-1.275,2.329]},{"from":[-1.275,2.329],"to":[-1.158,2.309]},{"from":[-1.158,2.309],"to":[-1.037,2.292]},{"from":[-1.037,2.292],"to":[-0.914,2.276]},{"from":[-0.914,2.276],"to":[-0.788,2.263]},{"from":[-0.788,2.263],"to":[-0.66,2.251]},{"from":[-0.66,2.251],"to":[-0.53,2.242]},{"from":[-0.53,2.242],"to":[-0.399,2.235]},{"from":[-0.399,2.235],"to":[-0.267,2.229]},{"from":[-0.267,2.229],"to":[-0.133,2.226]},{"from":[-0.133,2.226],"to":[0.0,2.225]},{"from":[0.0,2.225],"to":[0.133,2.226]},{"from":[0.133,2.226],"to":[0.267,2.229]},{"from":[0.267,2.229],"to":[0.399,2.235]},{"from":[0.399,2.235],"to":[0.53,2.242]},{"from":[0.53,2.242],"to":[0.66,2.251]},{"from":[0.66,2.251],"to":[0.788,2.263]},{"from":[0.788,2.263],"to":[0.914,2.276]},{"from":[0.914,2.276],"to":[1.037,2.292]},{"from":[1.037,2.292],"to":[1.158,2.309]},{"from":[1.158,2.309],"to":[1.275,2.329]},{"from":[1.275,2.329],"to":[1.389,2.35]},{"from":[1.389,2.35],"to":[1.499,2.373]},{"from":[1.499,2.373],"to":[1.605,2.398]},{"from":[1.605,2.398],"to":[1.706,2.424]},{"from":[1.706,2.424],"to":[1.803,2.452]},{"from":[1.803,2.452],"to":[1.895,2.481]},{"from":[1.895,2.481],"to":[1.982,2.512]},{"from":[1.982,2.512],"to":[2.063,2.544]},{"from":[2.063,2.544],"to":[2.139,2.578]},{"from":[2.139,2.578],"to":[2.208,2.612]},{"from":[2.208,2.612],"to":[2.272,2.648]},{"from":[2.272,2.648],"to":[2.33,2.685]},{"from":[2.33,2.685],"to":[2.381,2.722]},{"from":[2.381,2.722],"to":[2.425,2.761]},{"from":[2.425,2.761],"to":[2.463,2.799]},{"from":[2.463,2.799],"to":[2.494,2.839]},{"from":[2.494,2.839],"to":[2.519,2.879]},{"from":[2.519,2.879],"to":[2.536,2.919]},{"from":[2.536,2.919],"to":[2.547,2.959]},{"from":[2.547,2.959],"to":[2.55,3.0]},{"from":[-1.125,7.95],"to":[-0.325,7.95]},{"from":[-0.025,7.65],"to":[-0.025,5.55],"arrow":true},{"from":[1.675,1.55],"to":[2.875,1.55]},{"from":[3.175,1.25],"to":[3.175,-0.55],"arrow":true}],"circles":[{"at":[-0.325,7.65],"r":0.3,"from":0,"to":90},{"at":[2.875,1.25],"r":0.3,"from":0,"to":90}],"texts":[{"at":[-4.3,8.1],"text":"0.5 kg salt/liter"},{"at":[-4.3,7.4],"text":"2 liters/minute"},{"at":[1.775,6.95],"text":"100 liter tank"},{"at":[-5.925,-1.2],"text":"initially contains"},{"at":[-5.925,-1.9],"text":"4 kg of salt"},{"at":[1.525,-1.2],"text":"2 liters/minute"}],"ariaLabel":"A cylindrical tank partly filled with liquid, labeled 100 liter tank. A pipe with an arrow pointing down into the open top is labeled 0.5 kg salt/liter, 2 liters/minute. A pipe leading from the liquid out through the side, with an arrow pointing down, is labeled 2 liters/minute. A label under the tank reads initially contains 4 kg of salt."}
{{< /apfigure >}}

*A brine tank with an initial amount of salt solution accepts an input flow and delivers an output flow. How does the amount of salt change with time?*

**Solution**

First we define a function $u(t)$ that represents the amount of salt in kilograms in the tank as a function of time. Then $\tfrac{du}{dt}$ represents the rate at which the amount of salt in the tank changes as a function of time. Also, $u(0)$ represents the amount of salt in the tank at time $t=0,$ which is $4$ kilograms.

The general setup for the differential equation we will solve is of the form

$$\tfrac{du}{dt}=\text{INFLOW RATE}-\text{OUTFLOW RATE}.$$

INFLOW RATE represents the rate at which salt enters the tank, and OUTFLOW RATE represents the rate at which salt leaves the tank. Because solution enters the tank at a rate of $2$ L/min, and each liter of solution contains $0.5$ kilogram of salt, every minute $2(0.5)=1\text{ kilogram}$ of salt enters the tank. Therefore INFLOW RATE = $1.$

To calculate the rate at which salt leaves the tank, we need the concentration of salt in the tank at any point in time. Since the actual amount of salt varies over time, so does the concentration of salt. However, the volume of the solution remains fixed at 100 liters. The number of kilograms of salt in the tank at time $t$ is equal to $u(t).$ Thus, the concentration of salt is $\tfrac{u(t)}{100}$ kg/L, and the solution leaves the tank at a rate of $2$ L/min. Therefore salt leaves the tank at a rate of $\tfrac{u(t)}{100}\cdot2=\tfrac{u(t)}{50}$ kg/min, and OUTFLOW RATE is equal to $\tfrac{u(t)}{50}.$ Therefore the differential equation becomes $\tfrac{du}{dt}=1-\tfrac{u}{50},$ and the initial condition is $u(0)=4.$ The initial-value problem to be solved is

$$\tfrac{du}{dt}=1-\tfrac{u}{50},\quad u(0)=4.$$

The differential equation is a separable equation, so we can apply the five-step strategy for solution.

Step 1. Setting $1-\tfrac{u}{50}=0$ gives $u=50$ as a constant solution. Since the initial amount of salt in the tank is $4$ kilograms, this solution does not apply.

Step 2. Rewrite the equation as

$$\tfrac{du}{dt}=\tfrac{50-u}{50}.$$

Then multiply both sides by $dt$ and divide both sides by $50-u$:

$$\tfrac{du}{50-u}=\tfrac{dt}{50}.$$

Step 3. Integrate both sides:

$$\begin{aligned}\int\tfrac{du}{50-u}&=\int\tfrac{dt}{50}\\[4pt]-\ln|50-u|&=\tfrac{t}{50}+C.\end{aligned}$$

Step 4. Solve for $u(t)$:

$$\begin{aligned}\ln|50-u|&=-\tfrac{t}{50}-C\\[4pt]e^{\ln|50-u|}&=e^{-(t/50)-C}\\[4pt]|50-u|&=C_1e^{-t/50}.\end{aligned}$$

Eliminate the absolute value by allowing the constant to be either positive or negative:

$$50-u=C_1e^{-t/50}.$$

Finally, solve for $u(t)$:

$$u(t)=50-C_1e^{-t/50}.$$

Step 5. Solve for $C_1$:

$$\begin{aligned}u(0)&=50-C_1e^{-0/50}\\[4pt]4&=50-C_1\\[4pt]C_1&=46.\end{aligned}$$

The solution to the initial-value problem is $u(t)=50-46e^{-t/50}.$ To find the limiting amount of salt in the tank, take the limit as $t$ approaches infinity:

$$\begin{aligned}\lim_{t\to\infty}u(t)&=\lim_{t\to\infty}\left(50-46e^{-t/50}\right)\\[4pt]&=50-46(0)\\[4pt]&=50.\end{aligned}$$

*Source note:* the source drops the limit sign from the right-hand side of the first line of this calculation; it is supplied here.

Note that this was the constant solution to the differential equation. If the initial amount of salt in the tank is $50$ kilograms, then it remains constant. If it starts at less than 50 kilograms, then it approaches 50 kilograms over time.

{{< fillin
  question="A tank contains $3$ kilograms of salt dissolved in $75$ liters of water. A salt solution of $0.4\text{ kg salt/L}$ is pumped into the tank at a rate of $6\text{ L/min}$ and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed at all times. First, enter the amount of salt in the tank, $u(t),$ in kilograms, as an expression in $t.$"
  answer="30-27e^{-\frac{2t}{25}}"
  answerDisplay="$u(t)=30-27e^{-2t/25}$"
  hint="Follow the steps in the example above and determine an expression for INFLOW and OUTFLOW. Formulate an initial-value problem, and then solve it."
>}}

{{< fillin
  question="A tank contains $3$ kilograms of salt dissolved in $75$ liters of water. A salt solution of $0.4\text{ kg salt/L}$ is pumped into the tank at a rate of $6\text{ L/min}$ and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed at all times. Now enter the salt concentration, in kilograms per liter, as an expression in $t.$"
  answer="\frac{30-27e^{-\frac{2t}{25}}}{75}"
  answerDisplay="$\tfrac{30-27e^{-2t/25}}{75}$ kg/L"
  hint="A concentration is an amount of salt per liter of solution. The volume of solution in the tank does not change."
>}}

*Source note:* the source’s answer to this checkpoint labels the amount of salt in the tank, in kilograms, as its concentration; the two are asked separately here.

### Newton’s law of cooling

**Newton’s law of cooling** states that the rate of change of an object’s temperature is proportional to the difference between its own temperature and the ambient temperature (i.e., the temperature of its surroundings). If we let $T(t)$ represent the temperature of an object as a function of time, then $\tfrac{dT}{dt}$ represents the rate at which that temperature changes. The temperature of the object’s surroundings can be represented by $T_s.$ Then Newton’s law of cooling can be written in the form

$$\tfrac{dT}{dt}=k(T(t)-T_s)$$

or simply

$$\tfrac{dT}{dt}=k(T-T_s).$$

The temperature of the object at the beginning of any experiment is the initial value for the initial-value problem. We call this temperature $T_0.$ Therefore the initial-value problem that needs to be solved takes the form

$$\tfrac{dT}{dt}=k(T-T_s),\quad T(0)=T_0,$$

where $k$ is a constant that needs to be either given or determined in the context of the problem. We use these equations in the following example.

### Example: Waiting for a Pizza to Cool

A pizza is removed from the oven after baking thoroughly, and the temperature of the pizza when it comes out of the oven is $200^\circ\text{F}.$ The temperature of the kitchen is $75^\circ\text{F},$ and after $1$ minute the temperature of the pizza is $190^\circ\text{F}.$ We would like to wait until the temperature of the pizza reaches $150^\circ\text{F}$ before cutting and serving it (see the following figure). How much longer will we have to wait?

{{< apfigure kind="figure" >}}
{"unit":30,"polygons":[{"points":[[5.1,2.85],[5.093,2.973],[5.072,3.096],[5.037,3.218],[4.989,3.339],[4.926,3.458],[4.85,3.576],[4.761,3.692],[4.659,3.806],[4.544,3.917],[4.417,4.025],[4.277,4.13],[4.126,4.231],[3.963,4.329],[3.79,4.422],[3.606,4.512],[3.413,4.596],[3.21,4.676],[2.998,4.751],[2.778,4.821],[2.55,4.885],[2.315,4.944],[2.074,4.997],[1.828,5.044],[1.576,5.085],[1.32,5.12],[1.06,5.149],[0.798,5.171],[0.533,5.187],[0.267,5.197],[0.0,5.2],[-0.267,5.197],[-0.533,5.187],[-0.798,5.171],[-1.06,5.149],[-1.32,5.12],[-1.576,5.085],[-1.828,5.044],[-2.074,4.997],[-2.315,4.944],[-2.55,4.885],[-2.778,4.821],[-2.998,4.751],[-3.21,4.676],[-3.413,4.596],[-3.606,4.512],[-3.79,4.422],[-3.963,4.329],[-4.126,4.231],[-4.277,4.13],[-4.417,4.025],[-4.544,3.917],[-4.659,3.806],[-4.761,3.692],[-4.85,3.576],[-4.926,3.458],[-4.989,3.339],[-5.037,3.218],[-5.072,3.096],[-5.093,2.973],[-5.1,2.85],[-5.093,2.727],[-5.072,2.604],[-5.037,2.482],[-4.989,2.361],[-4.926,2.242],[-4.85,2.124],[-4.761,2.008],[-4.659,1.894],[-4.544,1.783],[-4.417,1.675],[-4.277,1.57],[-4.126,1.469],[-3.963,1.371],[-3.79,1.278],[-3.606,1.188],[-3.413,1.104],[-3.21,1.024],[-2.998,0.949],[-2.778,0.879],[-2.55,0.815],[-2.315,0.756],[-2.074,0.703],[-1.828,0.656],[-1.576,0.615],[-1.32,0.58],[-1.06,0.551],[-0.798,0.529],[-0.533,0.513],[-0.267,0.503],[0.0,0.5],[0.267,0.503],[0.533,0.513],[0.798,0.529],[1.06,0.551],[1.32,0.58],[1.576,0.615],[1.828,0.656],[2.074,0.703],[2.315,0.756],[2.55,0.815],[2.778,0.879],[2.998,0.949],[3.21,1.024],[3.413,1.104],[3.606,1.188],[3.79,1.278],[3.963,1.371],[4.126,1.469],[4.277,1.57],[4.417,1.675],[4.544,1.783],[4.659,1.894],[4.761,2.008],[4.85,2.124],[4.926,2.242],[4.989,2.361],[5.037,2.482],[5.072,2.604],[5.093,2.727]]},{"points":[[4.35,2.85],[4.344,2.952],[4.326,3.054],[4.296,3.155],[4.255,3.255],[4.202,3.355],[4.137,3.453],[4.061,3.549],[3.974,3.643],[3.876,3.735],[3.767,3.825],[3.648,3.912],[3.519,3.996],[3.381,4.077],[3.233,4.155],[3.076,4.229],[2.911,4.299],[2.738,4.365],[2.557,4.428],[2.369,4.485],[2.175,4.539],[1.975,4.587],[1.769,4.631],[1.559,4.67],[1.344,4.705],[1.126,4.734],[0.904,4.757],[0.68,4.776],[0.455,4.789],[0.228,4.797],[0.0,4.8],[-0.228,4.797],[-0.455,4.789],[-0.68,4.776],[-0.904,4.757],[-1.126,4.734],[-1.344,4.705],[-1.559,4.67],[-1.769,4.631],[-1.975,4.587],[-2.175,4.539],[-2.369,4.485],[-2.557,4.428],[-2.738,4.365],[-2.911,4.299],[-3.076,4.229],[-3.233,4.155],[-3.381,4.077],[-3.519,3.996],[-3.648,3.912],[-3.767,3.825],[-3.876,3.735],[-3.974,3.643],[-4.061,3.549],[-4.137,3.453],[-4.202,3.355],[-4.255,3.255],[-4.296,3.155],[-4.326,3.054],[-4.344,2.952],[-4.35,2.85],[-4.344,2.748],[-4.326,2.646],[-4.296,2.545],[-4.255,2.445],[-4.202,2.345],[-4.137,2.247],[-4.061,2.151],[-3.974,2.057],[-3.876,1.965],[-3.767,1.875],[-3.648,1.788],[-3.519,1.704],[-3.381,1.623],[-3.233,1.545],[-3.076,1.471],[-2.911,1.401],[-2.738,1.335],[-2.557,1.272],[-2.369,1.215],[-2.175,1.161],[-1.975,1.113],[-1.769,1.069],[-1.559,1.03],[-1.344,0.995],[-1.126,0.966],[-0.904,0.943],[-0.68,0.924],[-0.455,0.911],[-0.228,0.903],[0.0,0.9],[0.228,0.903],[0.455,0.911],[0.68,0.924],[0.904,0.943],[1.126,0.966],[1.344,0.995],[1.559,1.03],[1.769,1.069],[1.975,1.113],[2.175,1.161],[2.369,1.215],[2.557,1.272],[2.738,1.335],[2.911,1.401],[3.076,1.471],[3.233,1.545],[3.381,1.623],[3.519,1.704],[3.648,1.788],[3.767,1.875],[3.876,1.965],[3.974,2.057],[4.061,2.151],[4.137,2.247],[4.202,2.345],[4.255,2.445],[4.296,2.545],[4.326,2.646],[4.344,2.748]],"fill":true}],"segments":[{"from":[-5.1,2.85],"to":[-5.1,2.35]},{"from":[5.1,2.85],"to":[5.1,2.35]},{"from":[-5.1,2.35],"to":[-5.095,2.247]},{"from":[-5.095,2.247],"to":[-5.081,2.145]},{"from":[-5.081,2.145],"to":[-5.056,2.043]},{"from":[-5.056,2.043],"to":[-5.023,1.942]},{"from":[-5.023,1.942],"to":[-4.979,1.841]},{"from":[-4.979,1.841],"to":[-4.926,1.742]},{"from":[-4.926,1.742],"to":[-4.864,1.643]},{"from":[-4.864,1.643],"to":[-4.792,1.546]},{"from":[-4.792,1.546],"to":[-4.712,1.451]},{"from":[-4.712,1.451],"to":[-4.622,1.357]},{"from":[-4.622,1.357],"to":[-4.524,1.265]},{"from":[-4.524,1.265],"to":[-4.417,1.175]},{"from":[-4.417,1.175],"to":[-4.301,1.087]},{"from":[-4.301,1.087],"to":[-4.178,1.002]},{"from":[-4.178,1.002],"to":[-4.046,0.919]},{"from":[-4.046,0.919],"to":[-3.907,0.839]},{"from":[-3.907,0.839],"to":[-3.76,0.762]},{"from":[-3.76,0.762],"to":[-3.606,0.688]},{"from":[-3.606,0.688],"to":[-3.446,0.617]},{"from":[-3.446,0.617],"to":[-3.278,0.55]},{"from":[-3.278,0.55],"to":[-3.105,0.486]},{"from":[-3.105,0.486],"to":[-2.925,0.425]},{"from":[-2.925,0.425],"to":[-2.74,0.368]},{"from":[-2.74,0.368],"to":[-2.55,0.315]},{"from":[-2.55,0.315],"to":[-2.355,0.266]},{"from":[-2.355,0.266],"to":[-2.155,0.22]},{"from":[-2.155,0.22],"to":[-1.952,0.179]},{"from":[-1.952,0.179],"to":[-1.744,0.142]},{"from":[-1.744,0.142],"to":[-1.534,0.109]},{"from":[-1.534,0.109],"to":[-1.32,0.08]},{"from":[-1.32,0.08],"to":[-1.104,0.056]},{"from":[-1.104,0.056],"to":[-0.886,0.036]},{"from":[-0.886,0.036],"to":[-0.666,0.02]},{"from":[-0.666,0.02],"to":[-0.444,0.009]},{"from":[-0.444,0.009],"to":[-0.222,0.002]},{"from":[-0.222,0.002],"to":[0.0,0.0]},{"from":[0.0,0.0],"to":[0.222,0.002]},{"from":[0.222,0.002],"to":[0.444,0.009]},{"from":[0.444,0.009],"to":[0.666,0.02]},{"from":[0.666,0.02],"to":[0.886,0.036]},{"from":[0.886,0.036],"to":[1.104,0.056]},{"from":[1.104,0.056],"to":[1.32,0.08]},{"from":[1.32,0.08],"to":[1.534,0.109]},{"from":[1.534,0.109],"to":[1.744,0.142]},{"from":[1.744,0.142],"to":[1.952,0.179]},{"from":[1.952,0.179],"to":[2.155,0.22]},{"from":[2.155,0.22],"to":[2.355,0.266]},{"from":[2.355,0.266],"to":[2.55,0.315]},{"from":[2.55,0.315],"to":[2.74,0.368]},{"from":[2.74,0.368],"to":[2.925,0.425]},{"from":[2.925,0.425],"to":[3.105,0.486]},{"from":[3.105,0.486],"to":[3.278,0.55]},{"from":[3.278,0.55],"to":[3.446,0.617]},{"from":[3.446,0.617],"to":[3.606,0.688]},{"from":[3.606,0.688],"to":[3.76,0.762]},{"from":[3.76,0.762],"to":[3.907,0.839]},{"from":[3.907,0.839],"to":[4.046,0.919]},{"from":[4.046,0.919],"to":[4.178,1.002]},{"from":[4.178,1.002],"to":[4.301,1.087]},{"from":[4.301,1.087],"to":[4.417,1.175]},{"from":[4.417,1.175],"to":[4.524,1.265]},{"from":[4.524,1.265],"to":[4.622,1.357]},{"from":[4.622,1.357],"to":[4.712,1.451]},{"from":[4.712,1.451],"to":[4.792,1.546]},{"from":[4.792,1.546],"to":[4.864,1.643]},{"from":[4.864,1.643],"to":[4.926,1.742]},{"from":[4.926,1.742],"to":[4.979,1.841]},{"from":[4.979,1.841],"to":[5.023,1.942]},{"from":[5.023,1.942],"to":[5.056,2.043]},{"from":[5.056,2.043],"to":[5.081,2.145]},{"from":[5.081,2.145],"to":[5.095,2.247]},{"from":[5.095,2.247],"to":[5.1,2.35]}],"texts":[{"at":[0,7.15],"text":"Room temperature","anchor":"middle"},{"at":[0,6.45],"text":"is 75 degrees","anchor":"middle"},{"at":[0,-1.4],"text":"Pizza temperature","anchor":"middle"},{"at":[0,-2.1],"text":"is 200 degrees","anchor":"middle"}],"ariaLabel":"A round pizza seen from above at an angle, drawn as a disk with a raised crust. The label above it reads Room temperature is 75 degrees, and the label below it reads Pizza temperature is 200 degrees."}
{{< /apfigure >}}

*From Newton’s law of cooling, if the pizza cools $10^\circ\text{F}$ in $1$ minute, how long before it cools to $150^\circ\text{F}?$*

**Solution**

The ambient temperature (surrounding temperature) is $75^\circ\text{F},$ so $T_s=75.$ The temperature of the pizza when it comes out of the oven is $200^\circ\text{F},$ which is the initial temperature (i.e., initial value), so $T_0=200.$ Therefore the initial-value problem above becomes

$$\tfrac{dT}{dt}=k(T-75),\quad T(0)=200.$$

To solve the differential equation, we use the five-step technique for solving separable equations.

1. Setting the right-hand side equal to zero gives $T=75$ as a constant solution. Since the pizza starts at $200^\circ\text{F},$ this is not the solution we are seeking.

2. Rewrite the differential equation by multiplying both sides by $dt$ and dividing both sides by $T-75$:

   $$\tfrac{dT}{T-75}=k\,dt.$$

3. Integrate both sides:

   $$\begin{aligned}\int\tfrac{dT}{T-75}&=\int k\,dt\\[4pt]\ln|T-75|&=kt+C.\end{aligned}$$

4. Solve for $T$ by first exponentiating both sides:

   $$\begin{aligned}e^{\ln|T-75|}&=e^{kt+C}\\[4pt]|T-75|&=C_1e^{kt}\\[4pt]T-75&=C_1e^{kt}\\[4pt]T(t)&=75+C_1e^{kt}.\end{aligned}$$

5. Solve for $C_1$ by using the initial condition $T(0)=200$:

   $$\begin{aligned}T(t)&=75+C_1e^{kt}\\[4pt]T(0)&=75+C_1e^{k(0)}\\[4pt]200&=75+C_1\\[4pt]C_1&=125.\end{aligned}$$

   Therefore the solution to the initial-value problem is

   $$T(t)=75+125e^{kt}.$$

   To determine the value of $k,$ we need to use the fact that after $1$ minute the temperature of the pizza is $190^\circ\text{F}.$ Therefore $T(1)=190.$ Substituting this information into the solution to the initial-value problem, we have

   $$\begin{aligned}T(t)&=75+125e^{kt}\\[4pt]T(1)&=190=75+125e^k\\[4pt]115&=125e^k\\[4pt]\tfrac{115}{125}&=\tfrac{23}{25}=e^k\\[4pt]\ln e^k&=\ln\left(\tfrac{23}{25}\right)\\[4pt]k&=\ln\left(\tfrac{23}{25}\right)\approx-0.08338.\end{aligned}$$

   So now we have $T(t)=75+125e^{-0.08338t}.$ When is the temperature $150^\circ\text{F}?$ Solving for $t,$ we find

   $$\begin{aligned}T(t)&=75+125e^{-0.08338t}\\[4pt]150&=75+125e^{-0.08338t}\\[4pt]75&=125e^{-0.08338t}\\[4pt]\tfrac{75}{125}&=\tfrac{3}{5}=e^{-0.08338t}\\[4pt]-0.08338t&=\ln\tfrac{3}{5}\\[4pt]t&=\tfrac{\ln\left(\tfrac{3}{5}\right)}{-0.08338}\approx6.13.\end{aligned}$$

Therefore we need to wait an additional $6.13$ minutes (after the temperature of the pizza reached $200^\circ\text{F}).$ That should be just enough time to finish this calculation.

*Source note:* the source prints this time as $6.12$ minutes; the quotient is $6.126\ldots,$ which rounds to the value given here.

{{< multiplechoice
  question="A cake is removed from the oven after baking thoroughly, and the temperature of the cake when it comes out of the oven is $450^\circ\text{F}.$ The temperature of the kitchen is $70^\circ\text{F},$ and after $10$ minutes the temperature of the cake is $330^\circ\text{F}.$ Which is the appropriate initial-value problem to describe this situation?"
  answer="$\tfrac{dT}{dt}=k(T-70),$ $T(0)=450$"
  hint="Determine the values of $T_s$ and $T_0,$ then use the initial-value problem for Newton’s law of cooling."
>}}
$\tfrac{dT}{dt}=k(T-450),$ $T(0)=330$
$\tfrac{dT}{dt}=k(T-70),$ $T(0)=330$
$\tfrac{dT}{dt}=k(T-70),$ $T(0)=450$
$\tfrac{dT}{dt}=k(T-450),$ $T(0)=450$
{{< /multiplechoice >}}

{{< fillin
  question="A cake is removed from the oven after baking thoroughly, and the temperature of the cake when it comes out of the oven is $450^\circ\text{F}.$ The temperature of the kitchen is $70^\circ\text{F},$ and after $10$ minutes the temperature of the cake is $330^\circ\text{F}.$ Solve the initial-value problem for $T(t).$ Enter $T(t)$ in terms of $k$ and $t.$"
  answer="70+380e^{kt}"
  answerDisplay="$T(t)=70+380e^{kt}$"
  hint="Separate the variables, integrate, and use the temperature at $t=0$ to find the constant; leave $k$ as a letter."
>}}

{{< fillin
  question="A cake is removed from the oven after baking thoroughly, and the temperature of the cake when it comes out of the oven is $450^\circ\text{F}.$ The temperature of the kitchen is $70^\circ\text{F},$ and after $10$ minutes the temperature of the cake is $330^\circ\text{F}.$ How long will it take until the temperature of the cake is within $5^\circ\text{F}$ of room temperature? Enter the time in minutes, rounded to the nearest minute."
  answer="114"
  answerForm="decimal"
  answerDisplay="approximately $114$ minutes"
  hint="Find $k$ from the temperature after $10$ minutes. Then decide what temperature the question names, and solve for the time."
>}}

## Key concepts

- A separable differential equation is any equation that can be written in the form $y'=f(x)g(y).$
- The method of separation of variables is used to find the general solution to a separable differential equation.

## Key equations

- **Separable differential equation**

  $$y'=f(x)g(y)$$

- **Solution concentration**

  $$\tfrac{du}{dt}=\text{INFLOW RATE}-\text{OUTFLOW RATE}$$

- **Newton’s law of cooling**

  $$\tfrac{dT}{dt}=k(T-T_s)$$

## Key terms

- **autonomous differential equation** — an equation in which the right-hand side is a function of $y$ alone
- **separable differential equation** — any equation that can be written in the form $y'=f(x)g(y)$
- **separation of variables** — a method used to solve a separable differential equation

## Practice

### Use separation of variables to solve a differential equation

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=y+1$ with the initial condition $y_0=0.$ Enter the solution as an expression in $t.$"
  answer="e^{t}-1"
  answerDisplay="$y=e^t-1$"
  hint="Divide both sides by $y+1$ and multiply by $dt,$ then integrate. Use the initial condition last."
>}}

{{< fillin
  question="Solve the initial-value problem $\tfrac{dy}{dt}=-y+1$ with the initial condition $y_0=0.$ Enter the solution as an expression in $t.$"
  answer="1-e^{-t}"
  answerDisplay="$y=1-e^{-t}$"
  hint="Separate the variables with $1-y$ in the denominator, and watch the sign its antiderivative brings. Use the initial condition last."
>}}

*Source note:* the source’s answer to this exercise leaves an arbitrary constant in the solution; the initial condition given with the exercise fixes it, and the answer here uses that condition.

{{< fillin
  question="Find the general solution to the differential equation $x^2y'=(x+1)y.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Cxe^{-\frac{1}{x}}"
  accept="C|x|e^{-\frac{1}{x}}"
  answerForm="general-solution"
  answerDisplay="$y=Cxe^{-1/x}$"
  hint="Divide by $x^2$ and by $y,$ and split the fraction in $x$ into two terms before you integrate."
>}}

{{< fillin
  question="Find the general solution to the differential equation $y'=2xy^2.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="\frac{1}{C-x^{2}}"
  answerForm="general-solution"
  answerDisplay="$y=\tfrac{1}{C-x^2}$"
  hint="Divide both sides by $y^2,$ integrate with the power rule, and solve for $y.$"
>}}

{{< fillin
  question="Find the general solution to the differential equation $2x\tfrac{dy}{dx}=y^2.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="-\frac{2}{C+\ln x}"
  answerForm="general-solution"
  answerDisplay="$y=-\tfrac{2}{C+\ln x}$"
  hint="Collect $y$ and $dy$ on one side and $x$ and $dx$ on the other. A constant multiple of an arbitrary constant is again an arbitrary constant."
>}}

{{< fillin
  question="Find the general solution to the differential equation $(1+x)y'=(x+2)(y-1).$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{x}(x+1)+1"
  accept="C|x+1|e^{x}+1"
  answerForm="general-solution"
  answerDisplay="$y=Ce^x(x+1)+1$"
  hint="After you separate the variables, divide $x+2$ by $x+1$ to write the quotient as a constant plus a fraction."
>}}

{{< fillin
  question="Find the general solution to the differential equation $t\tfrac{dy}{dt}=\sqrt{1-y^2}.$ Enter the general solution as an expression in $t$ with the arbitrary constant $C.$"
  answer="\sin(\ln t+C)"
  answerForm="general-solution"
  answerDisplay="$y=\sin(\ln t+C)$"
  hint="Once the variables are separated, the integral in $y$ gives an inverse trigonometric function."
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y'=e^{y-x},$ $y(0)=0.$ Enter the solution as an expression in $x.$"
  answer="x"
  answerDisplay="$y=x$"
  hint="Write $e^{y-x}$ as a product of a function of $y$ and a function of $x,$ then separate the variables."
>}}

{{< fillin
  question="Find the solution to the initial-value problem $\tfrac{dy}{dx}=y^3xe^{x^2},$ $y(0)=1.$ Enter the solution as an expression in $x.$"
  answer="\frac{1}{\sqrt{2-e^{x^{2}}}}"
  answerDisplay="$y=\tfrac{1}{\sqrt{2-e^{x^2}}}$"
  hint="Integrate the side in $x$ by substitution. When you solve for $y,$ let the initial condition choose the sign of the root."
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y'=\tfrac{x}{\operatorname{sech}^2y},$ $y(0)=0.$ Enter the solution as an expression in $x.$"
  answer="\tanh^{-1}(\frac{x^{2}}{2})"
  answerDisplay="$y=\tanh^{-1}\left(\tfrac{x^2}{2}\right)$"
  hint="Multiply both sides by $\operatorname{sech}^2y,$ and recall which hyperbolic function has that derivative."
>}}

{{< fillin
  question="Find the solution to the initial-value problem $\tfrac{dx}{dt}=\ln(t)\sqrt{1-x^2},$ $x(1)=0.$ Enter the solution as an expression in $t.$"
  answer="\sin(1-t+t\ln t)"
  answerDisplay="$x=\sin(1-t+t\ln t)$"
  hint="Here $x$ is the unknown function and $t$ is the variable. Integrate $\ln t$ by parts."
>}}

{{< fillin
  question="Find the solution to the initial-value problem $y'=e^y5^x,$ $y(0)=\ln(\ln(5)).$ Enter the solution as an expression in $x.$"
  answer="\ln(\ln(5))-\ln(2-5^{x})"
  answerDisplay="$y=\ln(\ln(5))-\ln(2-5^x)$"
  hint="Integrate $e^{-y}$ on one side and $5^x$ on the other. Simplify $e^{-y}$ at the initial condition before you solve for the constant."
>}}

{{< fillin
  question="Solve explicitly the differential equation $y'=1-2y.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{-2x}+\frac{1}{2}"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{-2x}+\tfrac{1}{2}$"
  hint="Divide both sides by $1-2y$ and multiply by $dx;$ use a substitution for the integral in $y.$"
>}}

{{< fillin
  question="Solve explicitly the differential equation $y'=y^3e^x$ for the solutions with $y>0.$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="\frac{1}{\sqrt{2}\sqrt{C-e^{x}}}"
  answerForm="general-solution"
  answerDisplay="$y=\tfrac{1}{\sqrt{2}\sqrt{C-e^x}}$"
  hint="Divide both sides by $y^3,$ integrate, and solve for $y^2$ first."
>}}

*Source note:* the source’s answer to this exercise gives only the solutions with $y>0,$ though its question does not say so; the question here asks for those.

{{< fillin
  question="Solve explicitly the differential equation $y'=y\ln(x).$ Enter the general solution as an expression in $x$ with the arbitrary constant $C.$"
  answer="Ce^{-x}x^{x}"
  answerForm="general-solution"
  answerDisplay="$y=Ce^{-x}x^x$"
  hint="Integrate $\ln x$ by parts, then exponentiate both sides to solve for $y.$"
>}}

{{< fillin
  question="Solve the generic problem $y'=ay+b$ with initial condition $y(0)=c.$ Enter the solution as an expression in $x,$ $a,$ $b,$ and $c.$"
  answer="(c+\frac{b}{a})e^{ax}-\frac{b}{a}"
  answerDisplay="$y=\left(c+\tfrac{b}{a}\right)e^{ax}-\tfrac{b}{a}$"
  hint="Treat $a,$ $b,$ and $c$ as constants. Separate the variables with $ay+b$ in the denominator."
>}}

### Solve applications using separation of variables

{{< fillin
  question="A drug is administered intravenously to a patient at a rate $r$ mg/h and is cleared from the body at a rate proportional to the amount of drug still present in the body, with constant of proportionality $d.$ Set up and solve the differential equation, assuming there is no drug initially present in the body. Enter the amount of drug in the body at time $t$ in terms of $r,$ $d,$ and $t.$"
  answer="\frac{r}{d}(1-e^{-dt})"
  answerDisplay="$y=\tfrac{r}{d}(1-e^{-dt})$"
  hint="The rate of change of the amount is the rate at which the drug enters minus the rate at which it is cleared."
>}}

{{< fillin
  question="A tank contains $1$ kilogram of salt dissolved in $100$ liters of water. A salt solution of $0.1$ kg salt/L is pumped into the tank at a rate of $2$ L/min and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed. First, enter the amount of salt in the tank, in kilograms, as an expression in $t.$"
  answer="10-9e^{-\frac{t}{50}}"
  answerDisplay="$10-9e^{-t/50}$ kg"
  hint="Write the rate at which salt enters and the rate at which it leaves, both in kilograms per minute, and solve the initial-value problem they give."
>}}

{{< fillin
  question="A tank contains $1$ kilogram of salt dissolved in $100$ liters of water. A salt solution of $0.1$ kg salt/L is pumped into the tank at a rate of $2$ L/min and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed. Now enter the salt concentration, in kilograms per liter, as an expression in $t.$"
  answer="\frac{10-9e^{-\frac{t}{50}}}{100}"
  answerDisplay="$\tfrac{10-9e^{-t/50}}{100}$ kg/L"
  hint="A concentration is an amount of salt per liter of solution. The volume of solution in the tank does not change."
>}}

*Source note:* the source’s answer to this exercise is the amount of salt in the tank, in kilograms, where the question asks for the concentration, and it writes $x$ for the time $t;$ the two are asked separately here, both in $t.$

{{< fillin
  question="A tank containing $10$ kilograms of salt dissolved in $1{,}000$ liters of water has two salt solutions pumped in. The first solution of $0.2$ kg salt/L is pumped in at a rate of $20$ L/min and the second solution of $0.05$ kg salt/L is pumped in at a rate of $5$ L/min. The tank drains at $25$ L/min. Assume the tank is well mixed. Find how much salt is in the tank $1$ hour after the process begins. Enter the amount in kilograms, rounded to one decimal place."
  answer="134.3"
  answerForm="decimal"
  answerDisplay="$134.3$ kilograms"
  hint="Add the two inflow rates of salt. Solve the initial-value problem for the amount of salt, and write the time in minutes before you substitute."
>}}

{{< fillin
  question="Torricelli’s law states that for a water tank with a hole in the bottom that has a cross-sectional area of $A_H$ with a height of water $h$ above the bottom of the tank, the rate of change of volume of water flowing from the tank is proportional to the square root of the height of water, according to $\tfrac{dV}{dt}=-A_H\sqrt{2gh},$ where $g$ is the acceleration due to gravity. Note that $\tfrac{dV}{dt}=A_T\tfrac{dh}{dt},$ where $A_T$ is the cross-sectional area of the tank. Assume a tank of radius $24\sqrt{2}$ ft with a circular hole of radius $2$ ft. The initial height of water is $100$ ft. Determine how long it takes the tank to drain. Use $g=32\text{ ft/s}^2$ and enter the time in seconds."
  answer="720"
  answerForm="decimal"
  answerDisplay="$720$ seconds"
  hint="Set the two expressions for $\tfrac{dV}{dt}$ equal, separate $h$ from $t,$ and use the initial height to find the constant. The tank is empty when $h=0.$"
>}}

*Source note:* the source gives neither a value for $g$ nor the unit of the tank’s radius; both are supplied here, chosen to agree with the feet and seconds of the exercise and its answer.

{{< fillin
  question="Use Newton’s law of cooling. The liquid base of an ice cream has an initial temperature of $210^\circ\text{F}$ before it is placed in a freezer with a constant temperature of $20^\circ\text{F}.$ After $2$ hours, the temperature of the ice-cream base has decreased to $170^\circ\text{F}.$ At what time will the ice cream be ready to eat? (Assume $30^\circ\text{F}$ is the optimal eating temperature.) Enter the time in hours after the base is placed in the freezer, rounded to two decimal places."
  answer="24.91"
  answerForm="decimal"
  answerDisplay="about $24.91$ hours"
  hint="Find $k$ from the temperature after $2$ hours and keep it exact, then solve for the time at which the optimal temperature is reached."
>}}

*Source note:* the source’s printed time for this exercise, in hours and minutes, is about two minutes later than its own data give, as if the cooling constant had been rounded first; the key here is computed from the exact constant.

{{< fillin
  question="Assume a cooling constant of $k=-0.125$ and assume time $t$ is in minutes. You have a cup of coffee at temperature $70^\circ\text{C}$ and the ambient temperature in the room is $20^\circ\text{C}.$ Assuming a cooling rate of $0.125,$ write and solve the differential equation to describe the temperature of the coffee with respect to time. Enter $T(t)$ as an expression in $t.$"
  answer="20+50e^{-0.125t}"
  answerDisplay="$T(t)=20+50e^{-0.125t}$"
  hint="Identify $T_s$ and $T_0,$ write the initial-value problem for Newton’s law of cooling, and solve it with the given cooling constant."
>}}

{{< fillin
  question="Assume a cooling constant of $k=-0.125$ and assume time $t$ is in minutes. You have a cup of coffee at temperature $70^\circ\text{C}$ and you immediately pour in $1$ part milk to $5$ parts coffee. The milk is initially at temperature $1^\circ\text{C},$ and the ambient temperature in the room is $20^\circ\text{C}.$ Write and solve the differential equation that governs the temperature of this coffee. Enter $T(t)$ as an expression in $t.$"
  answer="20+38.5e^{-0.125t}"
  answerDisplay="$T(t)=20+38.5e^{-0.125t}$"
  hint="Find the starting temperature of the mixture first: average the two temperatures, weighting each by its number of parts."
>}}

*Source note:* the source does not give the room temperature in this exercise; it is supplied here from the first exercise of the same set.

{{< fillin
  question="Assume an initial nutrient amount of $I$ kilograms in a tank with $L$ liters. Assume a concentration of $c$ kg/L being pumped in at a rate of $r$ L/min. The tank is well mixed and is drained at a rate of $r$ L/min. Find the equation describing the amount of nutrient in the tank. Enter the amount $y(t),$ in kilograms, in terms of $I,$ $L,$ $c,$ $r,$ and $t.$"
  answer="cL+(I-cL)e^{-\frac{rt}{L}}"
  answerDisplay="$y(t)=cL+(I-cL)e^{-rt/L}$"
  hint="Set up inflow minus outflow as in the brine-tank example, with letters in place of the numbers."
>}}

{{< fillin
  question="Leaves accumulate on the forest floor at a rate of $4$ g/cm²/yr. These leaves decompose at a rate of $10\%$ per year. Write a differential equation governing the number of grams of leaf litter per square centimeter of forest floor, assuming at time $0$ there is no leaf litter on the ground. Solve it, and enter the number of grams per square centimeter as an expression in the time $t$ in years."
  answer="40(1-e^{-0.1t})"
  answerDisplay="$y=40(1-e^{-0.1t})$"
  hint="Litter is added at a constant rate and lost at a rate proportional to the amount on the ground."
>}}

*Source note:* the source does not say how much litter is on the ground at the start, though its answer assumes there is none; the condition is supplied here, as the source’s preceding exercise on leaf litter states it.

{{< fillin
  question="Leaves accumulate on the forest floor at a rate of $4$ g/cm²/yr. These leaves decompose at a rate of $10\%$ per year. Does the number of grams of leaf litter per square centimeter of forest floor approach a steady value? What is that value? Enter the value in grams per square centimeter."
  answer="40"
  answerForm="decimal"
  answerDisplay="$40$ g/cm²"
  hint="At a steady value the amount no longer changes, so the rate of accumulation equals the rate of decomposition."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 4.3: Separable Equations](https://openstax.org/books/calculus-volume-2/pages/4-3-separable-equations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: The three source figures are recreated as apfigure specs, drawn in one color; the graph is drawn from the solution’s own formula, and the pizza is drawn as a plain disk without its toppings. Equation numbers are dropped, and cross-references to numbered figures, equations, and examples are reworded to name the thing or point to it in place; two of them, in the pizza example and in the hint to the cake checkpoint, cite the integral of an earlier example in the source and point to the initial-value problem for Newton’s law of cooling here. In the first example the constant in the exponent that defines $C_2$ is set as a capital letter, and a stray period after “Step 4” in the strategy is dropped. In the initial-value example a missing $x$ in one exponent is supplied, in the brine-tank example a missing limit sign is supplied, and in the pizza example the waiting time is rounded correctly and the decimals are written with a leading zero. Each checkpoint is an interactive component, and the checkpoint on the cake is three items, its initial-value problem asked as a multiple choice. In the checkpoint on the salt tank and the exercise like it, the amount of salt and its concentration are asked separately, since the source’s answers give the amount where the concentration is asked. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem, with a note on the form of the answer, a rounding instruction where the answer is rounded, and the [T] technology marker dropped. Graphs of solutions, direction fields, solution curves for several initial conditions, and the question about critical initial conditions are not asked, and the source’s answer graphs are not drawn. The answer to the exercise on $\tfrac{dy}{dt}=-y+1$ uses the initial condition its set states, which the source’s answer does not; the exercise on $y'=y^3e^x$ asks for the positive solutions, the only ones the source’s answer gives. The exercise on the drug uses the letter $d$ only for the constant of proportionality, as the source’s answer does, where the source’s question sets it beside the amount of drug in the body. The exercises on the tank fed by two solutions and on Torricelli’s law carry the setting of the unanswered exercise before them, the second with the unit of the tank’s radius and a value for $g$ added. The exercise on the freezer, whose time the source prints in hours and minutes, is asked in hours to two decimal places and keyed from the exact cooling constant. The exercise on coffee drops the letter $k$ from its cooling rate, since its set gives $k$ a negative value; the exercise on coffee with milk states the room temperature given two exercises earlier. The exercise on leaf litter states that the ground starts bare, as the exercise before it does, and asks for the solution and the steady value, not for the differential equation itself. The exercises the source leaves without an answer are not included. A missing hyphen in “initial-value problem” is supplied, and the answer to the exercise on $y'=e^{y-x}$ is written in simplest form.</small>
