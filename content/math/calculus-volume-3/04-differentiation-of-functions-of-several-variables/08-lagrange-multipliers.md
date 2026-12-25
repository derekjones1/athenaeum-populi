---
title: Lagrange Multipliers
description: >-
  The method of Lagrange multipliers for optimization with one or two constraints — adapted from OpenStax Calculus Volume 3, Section 4.8.
source_section: "4.8"
weight: 8
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use the method of Lagrange multipliers to solve optimization problems with one constraint.
- Use the method of Lagrange multipliers to solve optimization problems with two constraints.
{{< /callout >}}

Solving optimization problems for functions of two or more variables can be similar to solving such problems in single-variable calculus. However, techniques for dealing with multiple variables allow us to solve more varied optimization problems for which we need to deal with additional conditions or constraints. In this section, we examine one of the more common and useful methods for solving optimization problems with constraints.

## Lagrange Multipliers

The example on profitable golf balls in [Maxima/Minima Problems](/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/07-maxima-minima-problems/) was an applied situation involving maximizing a profit function, subject to certain **constraints**. In that example, the constraints involved a maximum number of golf balls that could be produced and sold in $1$ month $(x),$ and a maximum number of advertising hours that could be purchased per month $(y).$ Suppose these were combined into a budgetary constraint, such as $20x+4y\le216,$ that took into account the cost of producing the golf balls and the number of advertising hours purchased per month. The goal is, still, to maximize profit, but now there is a different type of constraint on the values of $x$ and $y.$ This constraint, when combined with the profit function $f(x,y)=48x+96y-x^2-2xy-9y^2,$ is an example of an **optimization problem**, and the function $f(x,y)$ is called the **objective function**. A graph of various level curves of the function $f(x,y)$ follows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four level curves drawn from x = 20 around to the left and back to x = 20, one inside another. The outermost is labeled f(x, y) = 150 and reaches left to about x = −2.7. The next two reach left to about x = −0.2 and x = 2.7. The innermost is labeled f(x, y) = 400 and reaches left to about x = 4.3.","xMin":-6.3,"xMax":21,"yMin":-6.3,"yMax":15.8,"unit":15,"grid":false,"tickLabels":true,"tickStep":2.5,"xBareTicks":[-2.5,2.5,7.5,12.5,17.5],"yBareTicks":[-2.5,2.5,7.5,12.5],"parametric":[{"x":"21-sqrt(498/8)*sin(t)+sqrt(498)*cos(t)","y":"3+sqrt(498/8)*sin(t)","from":1.27322,"to":4.33029},{"x":"21-sqrt(398/8)*sin(t)+sqrt(398)*cos(t)","y":"3+sqrt(398/8)*sin(t)","from":1.27824,"to":4.32528},{"x":"21-sqrt(298/8)*sin(t)+sqrt(298)*cos(t)","y":"3+sqrt(298/8)*sin(t)","from":1.2856,"to":4.31791},{"x":"21-sqrt(248/8)*sin(t)+sqrt(248)*cos(t)","y":"3+sqrt(248/8)*sin(t)","from":1.29086,"to":4.31265}],"texts":[{"at":[2.3,11.7],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 150"},{"at":[9.9,6.7],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 400"}]}
{{< /apfigure >}}

*Graph of level curves of the function $f(x,y)=48x+96y-x^2-2xy-9y^2$ corresponding to $c=150,250,350,\ \text{and}\ 400.$*

In the figure above, the value $c$ represents different profit levels (i.e., values of the function $f).$ As the value of $c$ increases, the curve shifts to the right. Since our goal is to maximize profit, we want to choose a curve as far to the right as possible. If there was no restriction on the number of golf balls the company could produce, or the number of units of advertising available, then we could produce as many golf balls as we want, and advertise as much as we want, and the maximum profit would be the one at the critical point $(21,3)$ found in the earlier example. Unfortunately, we have a budgetary constraint that is modeled by the inequality $20x+4y\le216.$ To see how this constraint interacts with the profit function, the next figure shows the graph of the line $20x+4y=216$ superimposed on the previous graph.

*Source note:* The source says that with no restriction there would not be a maximum profit. The profit function has an absolute maximum at $(21,3),$ the critical point found in the earlier example, and the level curves close in on that point as $c$ increases.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four ellipses, one inside another, all centered at (21, 3) and tilted slightly downward to the right. The outermost is labeled x² + 2xy + 9y² − 48x − 96y = 0. A line segment labeled 20x + 4y = 216 falls steeply from (0, 54) to (10.8, 0), crosses the three outer ellipses, and touches the innermost one at (10, 4).","xMin":-14,"xMax":66,"yMin":-14,"yMax":62,"unit":5,"xTickOffset":28,"yTickOffset":22,"grid":false,"tickLabels":true,"tickStep":10,"xBareTicks":[-10],"yBareTicks":[-10],"parametric":[{"x":"21-sqrt(648/8)*sin(t)+sqrt(648)*cos(t)","y":"3+sqrt(648/8)*sin(t)","from":0,"to":"2pi"},{"x":"21-sqrt(448/8)*sin(t)+sqrt(448)*cos(t)","y":"3+sqrt(448/8)*sin(t)","from":0,"to":"2pi"},{"x":"21-sqrt(248/8)*sin(t)+sqrt(248)*cos(t)","y":"3+sqrt(248/8)*sin(t)","from":0,"to":"2pi"},{"x":"21-sqrt(108/8)*sin(t)+sqrt(108)*cos(t)","y":"3+sqrt(108/8)*sin(t)","from":0,"to":"2pi"}],"segments":[{"from":[0,54],"to":[10.8,0]}],"texts":[{"at":[6,38],"text":"20\\mathit{x} + 4\\mathit{y} = 216"},{"at":[10.5,14.5],"text":"\\mathit{x}^{2} + 2\\mathit{x}\\mathit{y} + 9\\mathit{y}^{2} − 48\\mathit{x} − 96\\mathit{y} = 0"}]}
{{< /apfigure >}}

*Graph of level curves of the function $f(x,y)=48x+96y-x^2-2xy-9y^2$ corresponding to $c=0,200,400,\ \text{and}\ 540.$ The line is the graph of the constraint function.*

*Source note:* The source’s caption gives the levels as $c=150,250,350,$ and $395.$ The curves in its drawing are the ones named here: the equation printed beside the outermost is the level curve for $c=0,$ and the innermost, which touches the line, is the one for $c=540.$

As mentioned previously, the maximum profit occurs when the level curve is as far to the right as possible. However, the level of production corresponding to this maximum profit must also satisfy the budgetary constraint, so the point at which this profit occurs must also lie on (or to the left of) the line in the figure above. Inspection of this graph reveals that this point exists where the line is tangent to the level curve of $f.$ Trial and error reveals that this profit level seems to be around $540,$ when $x\approx10$ and $y\approx4.$ We return to the solution of this problem later in this section. From a theoretical standpoint, at the point where the profit curve is tangent to the constraint line, the gradient of both of the functions evaluated at that point must point in the same (or opposite) direction. Recall that the gradient of a function of more than one variable is a vector. If two vectors point in the same (or opposite) directions, then one must be a constant multiple of the other. This idea is the basis of the **method of Lagrange multipliers**.

{{< callout type="info" >}}
**Method of Lagrange Multipliers: One Constraint**

Let $f$ and $g$ be functions of two variables with continuous partial derivatives at every point of some open set containing the smooth curve $g(x,y)=0.$ Suppose that $f,$ when restricted to points on the curve $g(x,y)=0,$ has a local extremum at the point $(x_0,y_0)$ and that $\nabla g(x_0,y_0)\ne\mathbf{0}.$ Then there is a number $\lambda$ called a **Lagrange multiplier**, for which

$$\nabla f(x_0,y_0)=\lambda\nabla g(x_0,y_0).$$
{{< /callout >}}

**Proof**

Assume that a constrained extremum occurs at the point $(x_0,y_0).$ Furthermore, we assume that the equation $g(x,y)=0$ can be smoothly parameterized as

$$x=x(s)\ \text{and}\ y=y(s)$$

where $s$ is an arc length parameter with reference point $(x_0,y_0)$ at $s=0.$ Therefore, the quantity $z=f(x(s),y(s))$ has a relative maximum or relative minimum at $s=0,$ and this implies that $\tfrac{dz}{ds}=0$ at that point. From the chain rule,

$$\tfrac{dz}{ds}=\tfrac{\partial f}{\partial x}\cdot\tfrac{dx}{ds}+\tfrac{\partial f}{\partial y}\cdot\tfrac{dy}{ds}=\left(\tfrac{\partial f}{\partial x}\mathbf{i}+\tfrac{\partial f}{\partial y}\mathbf{j}\right)\cdot\left(\tfrac{dx}{ds}\mathbf{i}+\tfrac{dy}{ds}\mathbf{j}\right)=0,$$

where the derivatives are all evaluated at $s=0.$ However, the first factor in the dot product is the gradient of $f,$ and the second factor is the unit tangent vector $\mathbf{T}(0)$ to the constraint curve. Since the point $(x_0,y_0)$ corresponds to $s=0,$ it follows from this equation that

$$\nabla f(x_0,y_0)\cdot\mathbf{T}(0)=0,$$

which implies that the gradient is either $\mathbf{0}$ or is normal to the constraint curve at a constrained relative extremum. However, the constraint curve $g(x,y)=0$ is a level curve for the function $g(x,y)$ so that if $\nabla g(x_0,y_0)\ne\mathbf{0}$ then $\nabla g(x_0,y_0)$ is normal to this curve at $(x_0,y_0).$ It follows, then, that there is some scalar $\lambda$ such that

$$\nabla f(x_0,y_0)=\lambda\nabla g(x_0,y_0).$$

□

To apply this theorem to an optimization problem similar to that for the golf ball manufacturer, we need a problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Steps for Using Lagrange Multipliers**

1. Determine the objective function $f(x,y)$ and the constraint function $g(x,y).$ Does the optimization problem involve maximizing or minimizing the objective function?
2. Set up a system of equations using the following template:

   $$\begin{aligned}\nabla f(x_0,y_0)&=\lambda\nabla g(x_0,y_0)\\[4pt]g(x_0,y_0)&=0.\end{aligned}$$

3. Solve for $x_0$ and $y_0.$
4. The largest of the values of $f$ at the solutions found in step $3$ maximizes $f;$ the smallest of those values minimizes $f.$
{{< /callout >}}

### Example: Using Lagrange Multipliers

Use the method of Lagrange multipliers to find the minimum value of $f(x,y)=x^2+4y^2-2x+8y$ subject to the constraint $x+2y=7.$

**Solution**

Let’s follow the problem-solving strategy:

1. The optimization function is $f(x,y)=x^2+4y^2-2x+8y.$ To determine the constraint function, we must first subtract $7$ from both sides of the constraint. This gives $x+2y-7=0.$ The constraint function is equal to the left-hand side, so $g(x,y)=x+2y-7.$ The problem asks us to solve for the minimum value of $f,$ subject to the constraint (see the following graph).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two ellipses, one inside the other, both centered at (1, −1) and wider than they are tall. The larger is labeled f(x, y) = 27. A line segment labeled x + 2y = 7 falls from (0, 3.5) to (7, 0) and touches the larger ellipse at (5, 1).","xMin":-9,"xMax":9,"yMin":-9,"yMax":9,"unit":20,"grid":false,"tickLabels":true,"tickStep":2,"parametric":[{"x":"1+sqrt(15)*cos(t)","y":"-1+sqrt(15)/2*sin(t)","from":0,"to":"2pi"},{"x":"1+sqrt(32)*cos(t)","y":"-1+sqrt(32)/2*sin(t)","from":0,"to":"2pi"}],"segments":[{"from":[0,3.5],"to":[7,0]}],"texts":[{"at":[1.2,3.7],"text":"\\mathit{x} + 2\\mathit{y} = 7"},{"at":[-8.6,-4],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 27"}]}
{{< /apfigure >}}

*Graph of level curves of the function $f(x,y)=x^2+4y^2-2x+8y$ corresponding to $c=10$ and $27.$ The line is the graph of the constraint function.*

*Source note:* The source labels the larger curve $f(x,y)=26$ and gives $26$ in the caption. That level curve does not meet the line. The one that touches the line, as the source’s drawing intends, passes through the point $(5,1)$ found below, where $f$ is $27.$

2. We then must calculate the gradients of both $f$ and $g\text{:}$

   $$\begin{aligned}\nabla f(x,y)&=(2x-2)\mathbf{i}+(8y+8)\mathbf{j}\\[4pt]\nabla g(x,y)&=\mathbf{i}+2\mathbf{j}.\end{aligned}$$

   The equation $\nabla f(x_0,y_0)=\lambda\nabla g(x_0,y_0)$ becomes

   $$(2x_0-2)\mathbf{i}+(8y_0+8)\mathbf{j}=\lambda(\mathbf{i}+2\mathbf{j}),$$

   which can be rewritten as

   $$(2x_0-2)\mathbf{i}+(8y_0+8)\mathbf{j}=\lambda\mathbf{i}+2\lambda\mathbf{j}.$$

   Next, we set the coefficients of $\mathbf{i}$ and $\mathbf{j}$ equal to each other:

   $$\begin{aligned}2x_0-2&=\lambda\\[4pt]8y_0+8&=2\lambda.\end{aligned}$$

   The equation $g(x_0,y_0)=0$ becomes $x_0+2y_0-7=0.$ Therefore, the system of equations that needs to be solved is

   $$\begin{aligned}2x_0-2&=\lambda\\[4pt]8y_0+8&=2\lambda\\[4pt]x_0+2y_0-7&=0.\end{aligned}$$

3. This is a linear system of three equations in three variables. We start by solving the second equation for $\lambda$ and substituting it into the first equation. This gives $\lambda=4y_0+4,$ so substituting this into the first equation gives

   $$2x_0-2=4y_0+4.$$

   Solving this equation for $x_0$ gives $x_0=2y_0+3.$ We then substitute this into the third equation:

   $$\begin{aligned}(2y_0+3)+2y_0-7&=0\\[4pt]4y_0-4&=0\\[4pt]y_0&=1.\end{aligned}$$

   Since $x_0=2y_0+3,$ this gives $x_0=5.$

4. Next, we substitute $(5,1)$ into $f(x,y)=x^2+4y^2-2x+8y,$ which gives $f(5,1)=5^2+4(1)^2-2(5)+8(1)=27.$ To ensure this corresponds to a minimum value on the constraint function, let’s try some other values, such as the intercepts of $g(x,y)=0,$ which are $(7,0)$ and $(0,3.5).$ We get $f(7,0)=35$ and $f(0,3.5)=77,$ so it appears $f$ has a minimum at $(5,1).$

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=9x^2+36xy-4y^2-18x-8y$ subject to the constraint $3x+4y=32.$ Enter the maximum value."
  answer="976"
  answerForm="decimal"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=9x^2+36xy-4y^2-18x-8y$ subject to the constraint $3x+4y=32.$ Enter the point $(x,y)$ where the maximum value occurs."
  answer="(8,2)"
  answerForm="decimal"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers."
>}}

Let’s now return to the problem posed at the beginning of the section.

### Example: Golf Balls and Lagrange Multipliers

The golf ball manufacturer, Pro-T, has developed a profit model that depends on the number $x$ of golf balls sold per month (measured in thousands), and the number of hours per month of advertising $y,$ according to the function

$$z=f(x,y)=48x+96y-x^2-2xy-9y^2,$$

where $z$ is measured in thousands of dollars. The budgetary constraint function relating the cost of the production of thousands of golf balls and advertising units is given by $20x+4y=216.$ Find the values of $x$ and $y$ that maximize profit, and find the maximum profit.

**Solution**

Again, we follow the problem-solving strategy:

1. The optimization function is $f(x,y)=48x+96y-x^2-2xy-9y^2.$ To determine the constraint function, we first subtract $216$ from both sides of the constraint, then divide both sides by $4,$ which gives $5x+y-54=0.$ The constraint function is equal to the left-hand side, so $g(x,y)=5x+y-54.$ The problem asks us to solve for the maximum value of $f,$ subject to this constraint.

2. So, we calculate the gradients of both $f$ and $g\text{:}$

   $$\begin{aligned}\nabla f(x,y)&=(48-2x-2y)\mathbf{i}+(96-2x-18y)\mathbf{j}\\[4pt]\nabla g(x,y)&=5\mathbf{i}+\mathbf{j}.\end{aligned}$$

   The equation $\nabla f(x_0,y_0)=\lambda\nabla g(x_0,y_0)$ becomes

   $$(48-2x_0-2y_0)\mathbf{i}+(96-2x_0-18y_0)\mathbf{j}=\lambda(5\mathbf{i}+\mathbf{j}),$$

   which can be rewritten as

   $$(48-2x_0-2y_0)\mathbf{i}+(96-2x_0-18y_0)\mathbf{j}=\lambda5\mathbf{i}+\lambda\mathbf{j}.$$

   We then set the coefficients of $\mathbf{i}$ and $\mathbf{j}$ equal to each other:

   $$\begin{aligned}48-2x_0-2y_0&=5\lambda\\[4pt]96-2x_0-18y_0&=\lambda.\end{aligned}$$

   The equation $g(x_0,y_0)=0$ becomes $5x_0+y_0-54=0.$ Therefore, the system of equations that needs to be solved is

   $$\begin{aligned}48-2x_0-2y_0&=5\lambda\\[4pt]96-2x_0-18y_0&=\lambda\\[4pt]5x_0+y_0-54&=0.\end{aligned}$$

3. We use the left-hand side of the second equation to replace $\lambda$ in the first equation:

   $$\begin{aligned}48-2x_0-2y_0&=5(96-2x_0-18y_0)\\[4pt]48-2x_0-2y_0&=480-10x_0-90y_0\\[4pt]8x_0&=432-88y_0\\[4pt]x_0&=54-11y_0.\end{aligned}$$

   Then we substitute this into the third equation:

   $$\begin{aligned}5(54-11y_0)+y_0-54&=0\\[4pt]270-55y_0+y_0-54&=0\\[4pt]216-54y_0&=0\\[4pt]y_0&=4.\end{aligned}$$

   *Source note:* In the second line, the source leaves out the term $-54.$ It is needed to reach the third line.

   Since $x_0=54-11y_0,$ this gives $x_0=10.$

4. We then substitute $(10,4)$ into $f(x,y)=48x+96y-x^2-2xy-9y^2,$ which gives

   $$\begin{aligned}f(10,4)&=48(10)+96(4)-(10)^2-2(10)(4)-9(4)^2\\[4pt]&=480+384-100-80-144=540.\end{aligned}$$

   Therefore the maximum profit that can be attained, subject to budgetary constraints, is \$540,000 with a production level of $10{,}000$ golf balls and $4$ hours of advertising bought per month. Let’s check to make sure this truly is a maximum. The endpoints of the line that defines the constraint are $(10.8,0)$ and $(0,54).$ Let’s evaluate $f$ at both of these points:

   $$\begin{aligned}f(10.8,0)&=48(10.8)+96(0)-10.8^2-2(10.8)(0)-9(0^2)=401.76\\[4pt]f(0,54)&=48(0)+96(54)-0^2-2(0)(54)-9(54^2)=-21{,}060.\end{aligned}$$

   The second value represents a loss, since no golf balls are produced. Neither of these values exceeds $540,$ so it seems that our extremum is a maximum value of $f.$

{{< fillin
  question="A company has determined that its production level is given by the Cobb-Douglas function $f(x,y)=2.5x^{0.45}y^{0.55}$ where $x$ represents the total number of labor hours in $1$ year and $y$ represents the total capital input for the company, in units. Suppose $1$ unit of labor costs \$40 and $1$ unit of capital costs \$50. Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=2.5x^{0.45}y^{0.55}$ subject to a budgetary constraint of \$500,000 per year. Enter the maximum production level, rounded to the nearest whole number."
  answer="13890"
  answerForm="decimal"
  answerDisplay="$13{,}890$"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers."
>}}

{{< fillin
  question="A company has determined that its production level is given by the Cobb-Douglas function $f(x,y)=2.5x^{0.45}y^{0.55}$ where $x$ represents the total number of labor hours in $1$ year and $y$ represents the total capital input for the company, in units. Suppose $1$ unit of labor costs \$40 and $1$ unit of capital costs \$50. Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=2.5x^{0.45}y^{0.55}$ subject to a budgetary constraint of \$500,000 per year. Enter the values of $x$ and $y$ that give the maximum as a point $(x,y).$"
  answer="(5625,5500)"
  answerForm="decimal"
  answerDisplay="$(5{,}625,5{,}500)$"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers."
>}}

*Source note:* The source does not say how the capital input $y$ is counted, and its solution writes it as an amount of money. The budget prices capital by the unit, so $y$ is a number of units here.

In the case of an optimization function with three variables and a single constraint function, it is possible to use the method of Lagrange multipliers to solve an optimization problem as well. An example of an optimization function with three variables could be a **Cobb-Douglas function** such as $f(x,y,z)=x^{0.2}y^{0.4}z^{0.4},$ where $x$ represents the cost of labor, $y$ represents capital input, and $z$ represents the cost of advertising. The method is the same as for the method with a function of two variables; the equations to be solved are

$$\begin{aligned}\nabla f(x,y,z)&=\lambda\nabla g(x,y,z)\\[4pt]g(x,y,z)&=0.\end{aligned}$$

*Source note:* The source calls this “the Cobb-Douglas function in the previous example.” No earlier example has this function, and the Cobb-Douglas function in the checkpoint above has two variables, not three.

### Example: Lagrange Multipliers with a Three-Variable Optimization Function

Find the minimum of the function $f(x,y,z)=x^2+y^2+z^2$ subject to the constraint $x+y+z=1.$

**Solution**

1. The optimization function is $f(x,y,z)=x^2+y^2+z^2.$ To determine the constraint function, we subtract $1$ from each side of the constraint: $x+y+z-1=0$ which gives the constraint function as $g(x,y,z)=x+y+z-1.$

2. Next, we calculate $\nabla f(x,y,z)$ and $\nabla g(x,y,z)\text{:}$

   $$\begin{aligned}\nabla f(x,y,z)&=\langle2x,2y,2z\rangle\\[4pt]\nabla g(x,y,z)&=\langle1,1,1\rangle.\end{aligned}$$

   This leads to the equations

   $$\begin{aligned}\langle2x_0,2y_0,2z_0\rangle&=\lambda\langle1,1,1\rangle\\[4pt]x_0+y_0+z_0-1&=0\end{aligned}$$

   which can be rewritten in the following form:

   $$\begin{aligned}2x_0&=\lambda\\[4pt]2y_0&=\lambda\\[4pt]2z_0&=\lambda\\[4pt]x_0+y_0+z_0-1&=0.\end{aligned}$$

3. Since each of the first three equations has $\lambda$ on the right-hand side, we know that $2x_0=2y_0=2z_0$ and all three variables are equal to each other. Substituting $y_0=x_0$ and $z_0=x_0$ into the last equation yields $3x_0-1=0,$ so $x_0=\tfrac13$ and $y_0=\tfrac13$ and $z_0=\tfrac13$ which corresponds to a critical point on the constraint plane.

4. Then, we evaluate $f$ at the point $\left(\tfrac13,\tfrac13,\tfrac13\right)\text{:}$

   $$f\left(\tfrac13,\tfrac13,\tfrac13\right)=\left(\tfrac13\right)^2+\left(\tfrac13\right)^2+\left(\tfrac13\right)^2=\tfrac39=\tfrac13.$$

   Therefore, an extremum of the function is $\tfrac13.$ To verify it is a minimum, choose other points that satisfy the constraint and calculate $f$ at those points. For example,

   $$\begin{aligned}f(1,0,0)&=1^2+0^2+0^2=1\\[4pt]f(0,-2,3)&=0^2+(-2)^2+3^2=13.\end{aligned}$$

   Both of these values are greater than $\tfrac13,$ leading us to believe the extremum is a minimum.

{{< fillin
  question="Use the method of Lagrange multipliers to find the minimum value of the function $f(x,y,z)=x+y+z$ subject to the constraint $x^2+y^2+z^2=1.$ Enter the exact minimum value."
  answer="-\sqrt{3}"
  answerForm="simplified-radical"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers with an optimization function of three variables."
>}}

## Problems with Two Constraints

The method of Lagrange multipliers can be applied to problems with more than one constraint. In this case the optimization function, $w,$ is a function of three variables:

$$w=f(x,y,z)$$

and it is subject to two constraints:

$$g(x,y,z)=0\ \text{and}\ h(x,y,z)=0.$$

There are two Lagrange multipliers, $\lambda_1$ and $\lambda_2,$ and the system of equations becomes

$$\begin{aligned}\nabla f(x_0,y_0,z_0)&=\lambda_1\nabla g(x_0,y_0,z_0)+\lambda_2\nabla h(x_0,y_0,z_0)\\[4pt]g(x_0,y_0,z_0)&=0\\[4pt]h(x_0,y_0,z_0)&=0.\end{aligned}$$

### Example: Lagrange Multipliers with Two Constraints

Find the local extreme values of the function

$$f(x,y,z)=x^2+y^2+z^2$$

subject to the constraints $z^2=x^2+y^2$ and $x+y-z+1=0.$

**Solution**

Let’s follow the problem-solving strategy:

1. The optimization function is $f(x,y,z)=x^2+y^2+z^2.$ To determine the constraint functions, we first subtract $z^2$ from both sides of the first constraint, which gives $x^2+y^2-z^2=0,$ so $g(x,y,z)=x^2+y^2-z^2.$ The second constraint function is $h(x,y,z)=x+y-z+1.$

2. We then calculate the gradients of $f,g,$ and $h\text{:}$

   $$\begin{aligned}\nabla f(x,y,z)&=2x\mathbf{i}+2y\mathbf{j}+2z\mathbf{k}\\[4pt]\nabla g(x,y,z)&=2x\mathbf{i}+2y\mathbf{j}-2z\mathbf{k}\\[4pt]\nabla h(x,y,z)&=\mathbf{i}+\mathbf{j}-\mathbf{k}.\end{aligned}$$

   The equation $\nabla f(x_0,y_0,z_0)=\lambda_1\nabla g(x_0,y_0,z_0)+\lambda_2\nabla h(x_0,y_0,z_0)$ becomes

   $$2x_0\mathbf{i}+2y_0\mathbf{j}+2z_0\mathbf{k}=\lambda_1(2x_0\mathbf{i}+2y_0\mathbf{j}-2z_0\mathbf{k})+\lambda_2(\mathbf{i}+\mathbf{j}-\mathbf{k}),$$

   which can be rewritten as

   $$2x_0\mathbf{i}+2y_0\mathbf{j}+2z_0\mathbf{k}=(2\lambda_1x_0+\lambda_2)\mathbf{i}+(2\lambda_1y_0+\lambda_2)\mathbf{j}-(2\lambda_1z_0+\lambda_2)\mathbf{k}.$$

   Next, we set the coefficients of $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$ equal to each other:

   $$\begin{aligned}2x_0&=2\lambda_1x_0+\lambda_2\\[4pt]2y_0&=2\lambda_1y_0+\lambda_2\\[4pt]2z_0&=-2\lambda_1z_0-\lambda_2.\end{aligned}$$

   The two equations that arise from the constraints are $z_0^2=x_0^2+y_0^2$ and $x_0+y_0-z_0+1=0.$ Combining these equations with the previous three equations gives

   $$\begin{aligned}2x_0&=2\lambda_1x_0+\lambda_2\\[4pt]2y_0&=2\lambda_1y_0+\lambda_2\\[4pt]2z_0&=-2\lambda_1z_0-\lambda_2\\[4pt]z_0^2&=x_0^2+y_0^2\\[4pt]x_0+y_0-z_0+1&=0.\end{aligned}$$

3. The first three equations contain the variable $\lambda_2.$ Solving the third equation for $\lambda_2$ and replacing into the first and second equations reduces the number of equations to four:

   $$\begin{aligned}2x_0&=2\lambda_1x_0-2\lambda_1z_0-2z_0\\[4pt]2y_0&=2\lambda_1y_0-2\lambda_1z_0-2z_0\\[4pt]z_0^2&=x_0^2+y_0^2\\[4pt]x_0+y_0-z_0+1&=0.\end{aligned}$$

   Next, we solve the first and second equation for $\lambda_1.$ The first equation gives $\lambda_1=\tfrac{x_0+z_0}{x_0-z_0},$ the second equation gives $\lambda_1=\tfrac{y_0+z_0}{y_0-z_0}.$ We set the right-hand side of each equation equal to each other and cross-multiply:

   $$\begin{aligned}\tfrac{x_0+z_0}{x_0-z_0}&=\tfrac{y_0+z_0}{y_0-z_0}\\[4pt](x_0+z_0)(y_0-z_0)&=(x_0-z_0)(y_0+z_0)\\[4pt]x_0y_0-x_0z_0+y_0z_0-z_0^2&=x_0y_0+x_0z_0-y_0z_0-z_0^2\\[4pt]2y_0z_0-2x_0z_0&=0\\[4pt]2z_0(y_0-x_0)&=0.\end{aligned}$$

   Therefore, either $z_0=0$ or $y_0=x_0.$ If $z_0=0,$ then the first constraint becomes $0=x_0^2+y_0^2.$ The only real solution to this equation is $x_0=0$ and $y_0=0,$ which gives the ordered triple $(0,0,0).$ This point does not satisfy the second constraint, so it is not a solution.

   Next, we consider $y_0=x_0,$ which reduces the number of equations to three:

   $$\begin{aligned}y_0&=x_0\\[4pt]z_0^2&=x_0^2+y_0^2\\[4pt]x_0+y_0-z_0+1&=0.\end{aligned}$$

   We substitute the first equation into the second and third equations:

   $$\begin{aligned}z_0^2&=x_0^2+x_0^2\\[4pt]x_0+x_0-z_0+1&=0.\end{aligned}$$

   Then, we solve the second equation for $z_0,$ which gives $z_0=2x_0+1.$ We then substitute this into the first equation,

   $$\begin{aligned}z_0^2&=2x_0^2\\[4pt](2x_0+1)^2&=2x_0^2\\[4pt]4x_0^2+4x_0+1&=2x_0^2\\[4pt]2x_0^2+4x_0+1&=0,\end{aligned}$$

   and use the quadratic formula to solve for $x_0\text{:}$

   $$x_0=\tfrac{-4\pm\sqrt{4^2-4(2)(1)}}{2(2)}=\tfrac{-4\pm\sqrt8}{4}=\tfrac{-4\pm2\sqrt2}{4}=-1\pm\tfrac{\sqrt2}{2}.$$

   Recall $y_0=x_0,$ so this solves for $y_0$ as well. Then, $z_0=2x_0+1,$ so

   $$z_0=2x_0+1=2\left(-1\pm\tfrac{\sqrt2}{2}\right)+1=-2+1\pm\sqrt2=-1\pm\sqrt2.$$

   Therefore, there are two ordered triplet solutions:

   $$\left(-1+\tfrac{\sqrt2}{2},-1+\tfrac{\sqrt2}{2},-1+\sqrt2\right)\ \text{and}\ \left(-1-\tfrac{\sqrt2}{2},-1-\tfrac{\sqrt2}{2},-1-\sqrt2\right).$$

4. We substitute $\left(-1+\tfrac{\sqrt2}{2},-1+\tfrac{\sqrt2}{2},-1+\sqrt2\right)$ into $f(x,y,z)=x^2+y^2+z^2,$ which gives

   $$\begin{aligned}&f\left(-1+\tfrac{\sqrt2}{2},-1+\tfrac{\sqrt2}{2},-1+\sqrt2\right)\\[4pt]&\quad=\left(-1+\tfrac{\sqrt2}{2}\right)^2+\left(-1+\tfrac{\sqrt2}{2}\right)^2+(-1+\sqrt2)^2\\[4pt]&\quad=\left(1-\sqrt2+\tfrac12\right)+\left(1-\sqrt2+\tfrac12\right)+(1-2\sqrt2+2)\\[4pt]&\quad=6-4\sqrt2.\end{aligned}$$

   Then, we substitute $\left(-1-\tfrac{\sqrt2}{2},-1-\tfrac{\sqrt2}{2},-1-\sqrt2\right)$ into $f(x,y,z)=x^2+y^2+z^2,$ which gives

   $$\begin{aligned}&f\left(-1-\tfrac{\sqrt2}{2},-1-\tfrac{\sqrt2}{2},-1-\sqrt2\right)\\[4pt]&\quad=\left(-1-\tfrac{\sqrt2}{2}\right)^2+\left(-1-\tfrac{\sqrt2}{2}\right)^2+(-1-\sqrt2)^2\\[4pt]&\quad=\left(1+\sqrt2+\tfrac12\right)+\left(1+\sqrt2+\tfrac12\right)+(1+2\sqrt2+2)\\[4pt]&\quad=6+4\sqrt2.\end{aligned}$$

   $6+4\sqrt2$ and $6-4\sqrt2$ are the local extreme values of $f(x,y,z),$ subject to the given constraints.

{{< fillin
  question="Use the method of Lagrange multipliers to find the minimum value of the function $f(x,y,z)=x^2+y^2+z^2$ subject to the constraints $2x+y+2z=9$ and $5x+5y+7z=29.$ Enter the minimum value."
  answer="9"
  answerForm="decimal"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers with two constraints."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the minimum value of the function $f(x,y,z)=x^2+y^2+z^2$ subject to the constraints $2x+y+2z=9$ and $5x+5y+7z=29.$ Enter the point $(x,y,z)$ where the minimum value occurs."
  answer="(2,1,2)"
  answerForm="decimal"
  hint="Use the problem-solving strategy for the method of Lagrange multipliers with two constraints."
>}}

## Key concepts

- An objective function combined with one or more constraints is an example of an optimization problem.
- To solve optimization problems, we apply the method of Lagrange multipliers using a four-step problem-solving strategy.

## Key equations

| | |
| :--- | :--- |
| **Method of Lagrange multipliers, one constraint** | $\begin{aligned}\nabla f(x_0,y_0)&=\lambda\nabla g(x_0,y_0)\\[4pt]g(x_0,y_0)&=0\end{aligned}$ |
| **Method of Lagrange multipliers, two constraints** | $\begin{aligned}\nabla f(x_0,y_0,z_0)&=\lambda_1\nabla g(x_0,y_0,z_0)+\lambda_2\nabla h(x_0,y_0,z_0)\\[4pt]g(x_0,y_0,z_0)&=0\\[4pt]h(x_0,y_0,z_0)&=0\end{aligned}$ |

## Key terms

- **constraint** — an inequality or equation involving one or more variables that is used in an optimization problem; the constraint enforces a limit on the possible solutions for the problem
- **Lagrange multiplier** — the constant (or constants) used in the method of Lagrange multipliers; in the case of one constant, it is represented by the variable $\lambda$
- **method of Lagrange multipliers** — a method of solving an optimization problem subject to one or more constraints
- **objective function** — the function that is to be maximized or minimized in an optimization problem
- **optimization problem** — calculation of a maximum or minimum value of a function of several variables, often using Lagrange multipliers

## Practice

### Use the method of Lagrange multipliers to solve optimization problems with one constraint

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=xyz$ subject to the constraint $x^2+2y^2+3z^2=6.$ Enter the exact maximum value."
  answer="\frac{2\sqrt{3}}{3}"
  answerForm="exact"
  hint="Multiply the three gradient equations by $x,$ $y,$ and $z,$ in that order, and compare the results."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=xyz$ subject to the constraint $x^2+2y^2+3z^2=6.$ Enter the exact minimum value."
  answer="-\frac{2\sqrt{3}}{3}"
  answerForm="exact"
  hint="Multiply the three gradient equations by $x,$ $y,$ and $z,$ in that order, and compare the results."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4x^3+y^2$ subject to the constraint $2x^2+y^2=1.$ Enter the exact maximum value."
  answer="\sqrt{2}"
  answerForm="simplified-radical"
  hint="When you compare the coefficients of $\mathbf{j},$ do not divide by a quantity that could be zero: treat each case separately, then compare the values of $f.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4x^3+y^2$ subject to the constraint $2x^2+y^2=1.$ Enter the point(s) $(x,y)$ where the maximum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(\frac{\sqrt{2}}{2},0)"
  answerForm="simplified-radical"
  hint="When you compare the coefficients of $\mathbf{j},$ do not divide by a quantity that could be zero: treat each case separately, then compare the values of $f.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4x^3+y^2$ subject to the constraint $2x^2+y^2=1.$ Enter the exact minimum value."
  answer="-\sqrt{2}"
  answerForm="simplified-radical"
  hint="When you compare the coefficients of $\mathbf{j},$ do not divide by a quantity that could be zero: treat each case separately, then compare the values of $f.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4x^3+y^2$ subject to the constraint $2x^2+y^2=1.$ Enter the point(s) $(x,y)$ where the minimum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(-\frac{\sqrt{2}}{2},0)"
  answerForm="simplified-radical"
  hint="When you compare the coefficients of $\mathbf{j},$ do not divide by a quantity that could be zero: treat each case separately, then compare the values of $f.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4xy$ subject to the constraint $\tfrac{x^2}{9}+\tfrac{y^2}{16}=1.$ Enter the maximum value."
  answer="24"
  answerForm="decimal"
  hint="Solve the first two equations for $\lambda$ and set the results equal; that gives one relation between $x^2$ and $y^2.$ Then test every point the constraint allows."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4xy$ subject to the constraint $\tfrac{x^2}{9}+\tfrac{y^2}{16}=1.$ Enter the point(s) $(x,y)$ where the maximum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(\frac{3\sqrt{2}}{2},2\sqrt{2}),(-\frac{3\sqrt{2}}{2},-2\sqrt{2})"
  answerForm="simplified-radical"
  answerMode="unordered"
  hint="Solve the first two equations for $\lambda$ and set the results equal; that gives one relation between $x^2$ and $y^2.$ Then test every point the constraint allows."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4xy$ subject to the constraint $\tfrac{x^2}{9}+\tfrac{y^2}{16}=1.$ Enter the minimum value."
  answer="-24"
  answerForm="decimal"
  hint="Solve the first two equations for $\lambda$ and set the results equal; that gives one relation between $x^2$ and $y^2.$ Then test every point the constraint allows."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y)=4xy$ subject to the constraint $\tfrac{x^2}{9}+\tfrac{y^2}{16}=1.$ Enter the point(s) $(x,y)$ where the minimum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(-\frac{3\sqrt{2}}{2},2\sqrt{2}),(\frac{3\sqrt{2}}{2},-2\sqrt{2})"
  answerForm="simplified-radical"
  answerMode="unordered"
  hint="Solve the first two equations for $\lambda$ and set the results equal; that gives one relation between $x^2$ and $y^2.$ Then test every point the constraint allows."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=x+3y-z$ subject to the constraint $x^2+y^2+z^2=4.$ Enter the exact maximum value."
  answer="2\sqrt{11}"
  answerForm="simplified-radical"
  hint="Write $x,$ $y,$ and $z$ in terms of $\lambda,$ and substitute all three into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=x+3y-z$ subject to the constraint $x^2+y^2+z^2=4.$ Enter the point(s) $(x,y,z)$ where the maximum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(\frac{2}{\sqrt{11}},\frac{6}{\sqrt{11}},-\frac{2}{\sqrt{11}})"
  answerForm="exact"
  hint="Write $x,$ $y,$ and $z$ in terms of $\lambda,$ and substitute all three into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=x+3y-z$ subject to the constraint $x^2+y^2+z^2=4.$ Enter the exact minimum value."
  answer="-2\sqrt{11}"
  answerForm="simplified-radical"
  hint="Write $x,$ $y,$ and $z$ in terms of $\lambda,$ and substitute all three into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=x+3y-z$ subject to the constraint $x^2+y^2+z^2=4.$ Enter the point(s) $(x,y,z)$ where the minimum value occurs, with exact coordinates, separated by commas if there is more than one."
  answer="(-\frac{2}{\sqrt{11}},-\frac{6}{\sqrt{11}},\frac{2}{\sqrt{11}})"
  answerForm="exact"
  hint="Write $x,$ $y,$ and $z$ in terms of $\lambda,$ and substitute all three into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to minimize $f(x,y)=x^2+y^2$ on the hyperbola $xy=1.$ Enter the minimum value."
  answer="2"
  answerForm="decimal"
  hint="Set $\nabla f=\lambda\nabla g$ with $g(x,y)=xy-1,$ and compare the two equations to relate $x$ and $y.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to maximize $f(x,y,z)=2x+3y+5z$ on the sphere $x^2+y^2+z^2=19.$ Enter the exact maximum value."
  answer="19\sqrt{2}"
  answerForm="simplified-radical"
  hint="The gradient of $f$ is constant, so each coordinate is a multiple of one number. Substitute into the equation of the sphere, and simplify the radical."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers. The curve $x^3-y^3=1$ is asymptotic to the line $y=x.$ Find the point(s) on the curve $x^3-y^3=1$ farthest from the line $y=x.$ Enter the point(s) $(x,y)$ with exact coordinates."
  answer="(\frac{1}{\sqrt[3]{2}},-\frac{1}{\sqrt[3]{2}})"
  answerForm="exact"
  hint="The distance from a point to the line $y=x$ is proportional to $|x-y|,$ so take $f(x,y)=x-y$ as the objective function."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to minimize $f(x,y)=x^2+y^2$ subject to the constraint $x+2y-5=0.$ Enter the minimum value."
  answer="5"
  answerForm="decimal"
  hint="Write $x$ and $y$ in terms of $\lambda$ and substitute into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to minimize $f(x,y)=x^2+y^2$ subject to the constraint $x+2y-5=0.$ Enter the point $(x,y)$ where the minimum value occurs."
  answer="(1,2)"
  answerForm="decimal"
  hint="Write $x$ and $y$ in terms of $\lambda$ and substitute into the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. A rectangular box without a top (a topless box) is to be made from $12\ \text{ft}^2$ of cardboard. Find the maximum volume of such a box. Enter the volume in cubic feet."
  answer="4"
  answerForm="decimal"
  hint="Let the box have base $x$ by $y$ and height $z.$ The constraint adds the areas of the base and the four sides."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. A rectangular box without a top (a topless box) is to be made from $12\ \text{ft}^2$ of cardboard. Find the dimensions of the box of maximum volume. Enter the three dimensions in feet, separated by commas."
  answer="1,2,2"
  answerForm="decimal"
  answerMode="unordered"
  accept="(1,2,2);;(2,1,2);;(2,2,1)"
  hint="Let the box have base $x$ by $y$ and height $z.$ The constraint adds the areas of the base and the four sides."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. Find the point on the surface $x^2-2xy+y^2-x+y=0$ closest to the point $(1,2,-3).$ Enter the point $(x,y,z).$"
  answer="(\frac{3}{2},\frac{3}{2},-3)"
  answerForm="decimal-or-fraction"
  hint="Minimize the square of the distance. The left side of the surface’s equation factors if you group the terms as powers of $x-y.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. Find the minimum distance from point $(0,1)$ to the parabola $x^2=4y.$"
  answer="1"
  answerForm="decimal"
  hint="Minimize the square of the distance, and keep in mind which values of $y$ the parabola allows."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. Find the minimum distance from the plane $x+y+z=1$ to point $(2,1,1).$ Enter the exact distance."
  answer="\sqrt{3}"
  answerForm="simplified-radical"
  hint="Minimize the square of the distance from $(x,y,z)$ to the given point, with the equation of the plane as the constraint."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. Find the point on the line $y=2x+3$ that is closest to point $(4,2).$ Enter the point $(x,y).$"
  answer="(\frac{2}{5},\frac{19}{5})"
  answerForm="decimal-or-fraction"
  hint="Minimize the square of the distance from $(x,y)$ to the given point, and write the line as $g(x,y)=0.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. Find the maximum value of $f(x,y)=\sin x\sin y,$ where $x$ and $y$ denote the acute angles of a right triangle. Draw the contours of the function using a CAS. Enter the maximum value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  hint="The constraint is what the two acute angles of a right triangle add up to."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. By investing $x$ units of labor and $y$ units of capital, a watch manufacturer can produce $P(x,y)=50x^{0.4}y^{0.6}$ watches. Find the maximum number of watches that can be produced on a budget of \$20,000 if labor costs \$100/unit and capital costs \$200/unit. Use a CAS to sketch a contour plot of the function. Enter the largest whole number of watches the budget allows."
  answer="3365"
  answerForm="decimal"
  answerDisplay="$3{,}365$"
  hint="Write the budget as a constraint on $x$ and $y,$ then divide one gradient equation by the other to remove $\lambda.$"
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to solve the problem. By investing $x$ units of labor and $y$ units of capital, a watch manufacturer can produce $P(x,y)=50x^{0.4}y^{0.6}$ watches. Find the maximum number of watches that can be produced on a budget of \$20,000 if labor costs \$100/unit and capital costs \$200/unit. Use a CAS to sketch a contour plot of the function. Enter the values of $x$ and $y$ that give the maximum as a point $(x,y).$"
  answer="(80,60)"
  answerForm="decimal"
  hint="Write the budget as a constraint on $x$ and $y,$ then divide one gradient equation by the other to remove $\lambda.$"
>}}

### Use the method of Lagrange multipliers to solve optimization problems with two constraints

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=yz+xy$ subject to the constraints $xy=1$ and $y^2+z^2=1.$ Enter the exact maximum value."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  hint="Write one equation for each component, with a multiplier for each constraint. The first constraint also simplifies $f$ itself."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to find the maximum and minimum values of the function $f(x,y,z)=yz+xy$ subject to the constraints $xy=1$ and $y^2+z^2=1.$ Enter the exact minimum value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  hint="Write one equation for each component, with a multiplier for each constraint. The first constraint also simplifies $f$ itself."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to minimize $f(x,y,z)=x^2+y^2+z^2$ when $x+y+z=9$ and $x+2y+3z=20.$ Enter the minimum value."
  answer="29"
  answerForm="decimal"
  hint="Set $\nabla f$ equal to a combination of the two normal vectors, write $x,$ $y,$ and $z$ in terms of the two multipliers, and substitute into both constraints."
>}}

{{< fillin
  question="Use the method of Lagrange multipliers to minimize $f(x,y,z)=x^2+y^2+z^2$ when $x+y+z=9$ and $x+2y+3z=20.$ Enter the point $(x,y,z)$ where the minimum value occurs."
  answer="(2,3,4)"
  answerForm="decimal"
  hint="Set $\nabla f$ equal to a combination of the two normal vectors, write $x,$ $y,$ and $z$ in terms of the two multipliers, and substitute into both constraints."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.8: Lagrange Multipliers](https://openstax.org/books/calculus-volume-3/pages/4-8-lagrange-multipliers) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and the words that named the color of the constraint line are reworded. Cross-references to numbered examples, theorems, and figures are reworded to name what they point to. The sentence on profit with no restriction names the maximum that the earlier example finds, the caption of the second figure gives the levels of the curves that are drawn, the larger level curve in the first worked example is drawn and labeled at the level that touches the line, and a missing term is restored in the golf ball example, each with a note in place. The Cobb-Douglas function of three variables is given as an example of its own, not as one from the previous example, with a note in place. The word “of” is added in “thousands of golf balls” and the word “which” before a value of $f$ in the first worked example, the unit tangent vector and a zero vector are set in bold, the unit vectors $\mathbf{i}$ and $\mathbf{j}$ have no hats, “exceed” is “exceeds,” “at that point” is “at those points,” the plane $x+y+z=1$ is called the constraint plane and not a curve, an exponent printed on the line is raised, a capital letter inside a sentence is made small, missing periods and a comma are added, and a stray period after a set of equations is dropped. The checkpoint on the Cobb-Douglas function says that capital input is counted in units, with a note in place. Each checkpoint is an interactive component; those whose answers give a value and a point are asked in two parts. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question and its function and constraint joined in one sentence; those with several answers are asked in parts, and where the source prints a point together with the value of the function, the point is asked by its own coordinates. The two contour plots drawn with software are not asked, and a technology marker is dropped. The exercise that repeats the worked example with three variables is omitted. Instructions on the form of an answer and hints for the practice exercises are added.</small>
