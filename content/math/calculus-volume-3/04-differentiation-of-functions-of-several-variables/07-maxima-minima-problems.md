---
title: Maxima/Minima Problems
description: >-
  Critical points, the second derivative test, and absolute maxima and minima of functions of two variables — adapted from OpenStax Calculus Volume 3, Section 4.7.
source_section: "4.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Use partial derivatives to locate critical points for a function of two variables.
- Apply a second derivative test to identify a critical point as a local maximum, local minimum, or saddle point for a function of two variables.
- Examine critical points and boundary points to find absolute maximum and minimum values for a function of two variables.
{{< /callout >}}

One of the most useful applications for derivatives of a function of one variable is the determination of maximum and/or minimum values. This application is also important for functions of two or more variables, but as we have seen in earlier sections of this chapter, the introduction of more independent variables leads to more possible outcomes for the calculations. The main ideas of finding critical points and using derivative tests are still valid, but new wrinkles appear when assessing the results.

## Critical Points

For functions of a single variable, we defined critical points as the values of the variable when the derivative equals zero or does not exist. For functions of two or more variables, the concept is essentially the same, except for the fact that we are now working with partial derivatives.

*Source note:* The source has “the values of the function” here. A critical point is a value of the variable $x,$ as in the definition for functions of one variable.

{{< callout type="info" >}}
**Definition.** Let $z=f(x,y)$ be a function of two variables that is defined on an open set containing the point $(x_0,y_0).$ The point $(x_0,y_0)$ is called a **critical point of a function of two variables** $f$ if one of the two following conditions holds:

1. $f_x(x_0,y_0)=f_y(x_0,y_0)=0$
2. Either $f_x(x_0,y_0)$ or $f_y(x_0,y_0)$ does not exist.
{{< /callout >}}

### Example: Finding Critical Points

Find the critical points of each of the following functions:

a. $f(x,y)=\sqrt{4y^2-9x^2+24y+36x+36}$

b. $g(x,y)=x^2+2xy-4y^2+4x-6y+4$

**Solution**

a. First, we calculate $f_x(x,y)$ and $f_y(x,y)\text{:}$

$$
\begin{aligned}f_x(x,y)&=\tfrac12(-18x+36)(4y^2-9x^2+24y+36x+36)^{-1/2}\\[4pt]&=\tfrac{-9x+18}{\sqrt{4y^2-9x^2+24y+36x+36}}\\[4pt]f_y(x,y)&=\tfrac12(8y+24)(4y^2-9x^2+24y+36x+36)^{-1/2}\\[4pt]&=\tfrac{4y+12}{\sqrt{4y^2-9x^2+24y+36x+36}}.\end{aligned}
$$

Next, we set each of these expressions equal to zero:

$$
\begin{aligned}\tfrac{-9x+18}{\sqrt{4y^2-9x^2+24y+36x+36}}&=0\\[4pt]\tfrac{4y+12}{\sqrt{4y^2-9x^2+24y+36x+36}}&=0.\end{aligned}
$$

Then, multiply each equation by its common denominator:

$$
\begin{aligned}-9x+18&=0\\[4pt]4y+12&=0.\end{aligned}
$$

Therefore, $x=2$ and $y=-3,$ so $(2,-3)$ is a critical point of $f.$

We must also check for the possibility that the denominator of each partial derivative can equal zero, thus causing the partial derivative not to exist. Since the denominator is the same in each partial derivative, we need only do this once:

$$4y^2-9x^2+24y+36x+36=0.$$

This equation represents a hyperbola. We should also note that the domain of $f$ consists of points satisfying the inequality

$$4y^2-9x^2+24y+36x+36\ge0.$$

Therefore, the points on the hyperbola are on the boundary of the domain. Neither partial derivative exists at these points, but they are not critical points under the definition above, which needs $f$ to be defined on an open set containing the point. To put the hyperbola in standard form, we use the method of completing the square:

$$
\begin{aligned}4y^2-9x^2+24y+36x+36&=0\\[4pt]4y^2-9x^2+24y+36x&=-36\\[4pt]4y^2+24y-9x^2+36x&=-36\\[4pt]4(y^2+6y)-9(x^2-4x)&=-36\\[4pt]4(y^2+6y+9)-9(x^2-4x+4)&=-36+36-36\\[4pt]4(y+3)^2-9(x-2)^2&=-36.\end{aligned}
$$

Dividing both sides by $-36$ puts the equation in standard form:

$$
\begin{aligned}\tfrac{4(y+3)^2}{-36}-\tfrac{9(x-2)^2}{-36}&=1\\[4pt]\tfrac{(x-2)^2}{4}-\tfrac{(y+3)^2}{9}&=1.\end{aligned}
$$

Notice that point $(2,-3)$ is the center of the hyperbola.

*Source note:* The source calls the points on the hyperbola critical points as well. The function is not defined on one side of the hyperbola, so it is not defined on an open set containing any of these points.

b. First, we calculate $g_x(x,y)$ and $g_y(x,y)\text{:}$

$$
\begin{aligned}g_x(x,y)&=2x+2y+4\\[4pt]g_y(x,y)&=2x-8y-6.\end{aligned}
$$

Next, we set each of these expressions equal to zero, which gives a system of equations in $x$ and $y\text{:}$

$$
\begin{aligned}2x+2y+4&=0\\[4pt]2x-8y-6&=0.\end{aligned}
$$

Subtracting the second equation from the first gives $10y+10=0,$ so $y=-1.$ Substituting this into the first equation gives $2x+2(-1)+4=0,$ so $x=-1.$ Therefore $(-1,-1)$ is a critical point of $g$ (see the following figure). There are no points in $\mathbb{R}^2$ that make either partial derivative not exist.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface g(x, y) = x² + 2xy − 4y² + 4x − 6y + 4 in a box with x and y from −10 to 10. The surface is a ridge that sags in the middle of its length and falls away on both sides. The critical point (−1, −1, 5) is marked on the ridge.","unit":30,"projection":{"x":[-19.98,0.4877],"y":[50.48,0.3457],"z":[90.0,0.004083]},"boxes":[{"from":[-10,-10,-620],"to":[10,10,180],"hidden":"dashed","ticks":[{"edge":"*00","step":5,"from":-10,"to":10,"along":"-y","label":"x"},{"edge":"*00","step":1,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":5,"from":-10,"to":10,"along":"x","label":"y"},{"edge":"1*0","step":1,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":200,"from":-600,"to":0,"along":"-x","label":"z","labelOffset":[-52,4]},{"edge":"00*","step":50,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^2+2u*v-4v^2+4u-6v+4","u":[-10,10],"v":[-10,10],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[-1,-1,5]}],"segments":[{"from":[-1,-1,5],"to":[1.7636,-1,623.9239],"width":"thin","hidden":"show"}],"texts":[{"at":[-1,-1,5],"text":"Critical point (−1, −1, 5)","dx":-30,"dy":-68},{"at":[-10,10,180],"text":"\\mathit{g}(\\mathit{x}, \\mathit{y}) = \\mathit{x}² + 2\\mathit{xy} − 4\\mathit{y}² + 4\\mathit{x} − 6\\mathit{y} + 4","dx":-110,"dy":-22}]}
{{< /apfigure >}}

*The function $g(x,y)$ has a critical point at $(-1,-1,5).$*

{{< fillin
  question="Find the critical point of the function $f(x,y)=x^3+2xy-2x-4y.$ Enter the critical point $(x,y).$"
  answer="(2,-5)"
  answerForm="decimal"
  answerDisplay="$(2,-5)$"
  hint="Calculate $f_x(x,y)$ and $f_y(x,y),$ then set them equal to zero."
>}}

The main purpose for determining critical points is to locate relative maxima and minima, as in single-variable calculus. When working with a function of one variable, the definition of a local extremum involves finding an interval around the critical point such that the function value is either greater than or less than all the other function values in that interval. When working with a function of two or more variables, we work with an open disk around the point.

{{< callout type="info" >}}
**Definition.** Let $z=f(x,y)$ be a function of two variables that is defined and continuous on an open set containing the point $(x_0,y_0).$ Then $f$ has a **local maximum** at $(x_0,y_0)$ if

$$f(x_0,y_0)\ge f(x,y)$$

for all points $(x,y)$ within some disk centered at $(x_0,y_0).$ The number $f(x_0,y_0)$ is called a **local maximum value**. If the preceding inequality holds for every point $(x,y)$ in the domain of $f,$ then $f$ has a **global maximum** (also called an **absolute maximum**) at $(x_0,y_0).$

The function $f$ has a **local minimum** at $(x_0,y_0)$ if

$$f(x_0,y_0)\le f(x,y)$$

for all points $(x,y)$ within some disk centered at $(x_0,y_0).$ The number $f(x_0,y_0)$ is called a **local minimum value**. If the preceding inequality holds for every point $(x,y)$ in the domain of $f,$ then $f$ has a **global minimum** (also called an **absolute minimum**) at $(x_0,y_0).$

If $f(x_0,y_0)$ is either a local maximum or local minimum value, then it is called a **local extremum** (see the following figure).
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of the sphere of radius 4 centered at the origin, labeled z = √(16 − x² − y²). It stands on the circle x² + y² = 16 in the xy-plane, and its highest point is on the z-axis.","unit":38,"projection":{"azimuth":36,"elevation":34},"axes":{"x":[0,7.6],"y":[0,7.6],"z":[0,7]},"surfaces":[{"x":"4*cos(v)*cos(u)","y":"4*cos(v)*sin(u)","z":"4*sin(v)","u":[0,"2*pi"],"v":[0,"pi/2"],"samples":[48,16],"mesh":[24,8]}],"segments":[{"from":[2.4954,-1.9,4.7032],"to":[1.6448,-1.9,3.2232],"width":"thin","hidden":"show","arrows":"end"},{"from":[3.734,2.4626,-1.1426],"to":[3.152,2.4626,-0.127],"width":"thin","hidden":"show","arrows":"end"}],"texts":[{"at":[1.6,-1.9,3.1353],"text":"\\mathit{z} = √(16 − \\mathit{x}² − \\mathit{y}²)","dx":-110,"dy":-42},{"at":[3.152,2.4626,0],"text":"\\mathit{x}² + \\mathit{y}² = 16","dx":-58,"dy":64}]}
{{< /apfigure >}}

*The graph of $z=\sqrt{16-x^2-y^2}$ has a maximum value when $(x,y)=(0,0).$ It attains its minimum value at the boundary of its domain, which is the circle $x^2+y^2=16.$*

In [Maxima and Minima](/math/calculus-volume-1/04-applications-of-derivatives/03-maxima-and-minima/), we showed that extrema of functions of one variable occur at critical points. The same is true for functions of more than one variable, as stated in the following theorem.

{{< callout type="info" >}}
**Fermat’s Theorem for Functions of Two Variables**

Let $z=f(x,y)$ be a function of two variables that is defined and continuous on an open set containing the point $(x_0,y_0).$ Suppose $f_x$ and $f_y$ each exists at $(x_0,y_0).$ If $f$ has a local extremum at $(x_0,y_0),$ then $(x_0,y_0)$ is a critical point of $f.$
{{< /callout >}}

## Second Derivative Test

Consider the function $f(x)=x^3.$ This function has a critical point at $x=0,$ since $f'(0)=3(0)^2=0.$ However, $f$ does not have an extreme value at $x=0.$ Therefore, the existence of a critical value at $x=x_0$ does not guarantee a local extremum at $x=x_0.$ The same is true for a function of two or more variables. One way this can happen is at a **saddle point**. An example of a saddle point appears in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = x² − y² on x-, y-, and z-axes. Along the x-axis it rises on both sides of the origin, and along the y-axis it falls on both sides, so it is shaped like a saddle with the origin at its middle.","unit":100,"projection":{"x":[187.4,0.93],"y":[-28.9,0.5],"z":[90,2.1]},"axes":{"x":[0,1.95],"y":[0,3.7],"z":[0,1.04]},"quadrics":[{"kind":"hyperbolic-paraboloid","a":1,"b":1,"c":1,"x":[-1,1],"y":[-1,1],"mesh":[20,20]}],"texts":[{"at":[1,0,1],"text":"\\mathit{z} = \\mathit{x}² − \\mathit{y}²","dx":-120,"dy":60}]}
{{< /apfigure >}}

*Graph of the function $z=x^2-y^2.$ This graph has a saddle point at the origin.*

In this graph, the origin is a saddle point. This is because the first partial derivatives of $f(x,y)=x^2-y^2$ are both equal to zero at this point, but it is neither a maximum nor a minimum for the function. Furthermore the vertical trace corresponding to $y=0$ is $z=x^2$ (a parabola opening upward), but the vertical trace corresponding to $x=0$ is $z=-y^2$ (a parabola opening downward). Therefore, it is both a global maximum for one trace and a global minimum for another.

{{< callout type="info" >}}
**Definition.** Given the function $z=f(x,y),$ the point $(x_0,y_0,f(x_0,y_0))$ is a saddle point if both $f_x(x_0,y_0)=0$ and $f_y(x_0,y_0)=0,$ but $f$ does not have a local extremum at $(x_0,y_0).$
{{< /callout >}}

The second derivative test for a function of one variable provides a method for determining whether an extremum occurs at a critical point of a function. When extending this result to a function of two variables, an issue arises related to the fact that there are, in fact, four different second-order partial derivatives, although equality of mixed partials reduces this to three. The second derivative test for a function of two variables, stated in the following theorem, uses a **discriminant** $D$ that replaces $f''(x_0)$ in the second derivative test for a function of one variable.

{{< callout type="info" >}}
**Second Derivative Test**

Let $z=f(x,y)$ be a function of two variables for which the first- and second-order partial derivatives are continuous on some disk containing the point $(x_0,y_0).$ Suppose $f_x(x_0,y_0)=0$ and $f_y(x_0,y_0)=0.$ Define the quantity

$$D=f_{xx}(x_0,y_0)f_{yy}(x_0,y_0)-(f_{xy}(x_0,y_0))^2.$$

1. If $D>0$ and $f_{xx}(x_0,y_0)>0,$ then $f$ has a local minimum at $(x_0,y_0).$
2. If $D>0$ and $f_{xx}(x_0,y_0)<0,$ then $f$ has a local maximum at $(x_0,y_0).$
3. If $D<0,$ then $f$ has a saddle point at $(x_0,y_0).$
4. If $D=0,$ then the test is inconclusive.

See the following figure.
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): a surface shaped like a bowl with two rounded bottoms side by side. The lowest point of each is marked, and the two points are labeled local minima.","unit":135,"projection":{"x":[-21.17,2.188],"y":[14.16,1.145],"z":[90,0.26]},"boxes":[{"from":[-0.5,-0.5,-1.54],"to":[0.5,0.5,4],"omit":["*01","*10","*11","0*0","1*0","1*1","01*","10*","11*"],"ticks":[{"edge":"*00","step":0.0715,"along":"y","labels":false,"length":4},{"edge":"00*","step":0.42,"along":"x","labels":false,"length":4},{"edge":"0*1","step":0.0715,"along":"x","labels":false,"length":4}]}],"surfaces":[{"x":"0.1828*1.9053*sin(u)+-0.2835*0.26*v*sqrt(abs(4.23-((1.9053*sin(u))^2-1)^2/(1+0.17499*(1.9053*sin(u))^2)))","y":"0.2835*1.9053*sin(u)+0.1828*0.26*v*sqrt(abs(4.23-((1.9053*sin(u))^2-1)^2/(1+0.17499*(1.9053*sin(u))^2)))","z":"((1.9053*sin(u))^2-1)^2/(1+0.17499*(1.9053*sin(u))^2)+(4.23-((1.9053*sin(u))^2-1)^2/(1+0.17499*(1.9053*sin(u))^2))*v^2","u":["-pi/2","pi/2"],"v":[-1,1],"samples":[48,20],"mesh":[20,8]}],"points":[{"at":[-0.1828,-0.2835,0]},{"at":[0.1828,0.2835,0]}],"segments":[{"from":[-0.1646,-0.2835,-0.1158],"to":[0.0459,-0.2835,-0.3],"width":"thin","hidden":"show"},{"from":[0.1646,0.2835,-0.1976],"to":[0.0049,0.2835,-1.027],"width":"thin","hidden":"show"}],"texts":[{"at":[-0.1828,-0.2835,0],"text":"Local minima","dx":59,"dy":53},{"at":[-0.1828,-0.2835,0],"text":"(a)","dx":-80,"dy":-250}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): a surface with two rounded peaks side by side and a dip between them. The top of each peak is marked, and the two points are labeled local maxima.","unit":135,"projection":{"x":[10.77,2.514],"y":[112.05,1.305],"z":[90,0.46]},"boxes":[{"from":[-0.5,-0.5,-2.5],"to":[0.5,0.5,-0.24],"omit":["*01","*10","*11","0*1","1*0","1*1","00*","01*","11*"],"ticks":[{"edge":"*00","step":0.0635,"along":"y","labels":false,"length":4},{"edge":"0*0","step":0.0715,"along":"x","labels":false,"length":4},{"edge":"10*","step":0.25,"along":"-x","labels":false,"length":4}]}],"surfaces":[{"x":"0.2081*1.8788*sin(u)+0.211*0.27*v*sqrt(abs(2.44-((1.8788*sin(u))^2-1)^2/(1+0.45986*(1.8788*sin(u))^2)))","y":"-0.211*1.8788*sin(u)+0.2081*0.27*v*sqrt(abs(2.44-((1.8788*sin(u))^2-1)^2/(1+0.45986*(1.8788*sin(u))^2)))","z":"-(((1.8788*sin(u))^2-1)^2/(1+0.45986*(1.8788*sin(u))^2)+(2.44-((1.8788*sin(u))^2-1)^2/(1+0.45986*(1.8788*sin(u))^2))*v^2)","u":["-pi/2","pi/2"],"v":[-1,1],"samples":[48,20],"mesh":[20,8]}],"points":[{"at":[-0.2081,0.211,0]},{"at":[0.2081,-0.211,0]}],"segments":[{"from":[-0.1961,0.211,0.0844],"to":[-0.1181,0.211,0.5683],"width":"thin","hidden":"show"},{"from":[0.1991,-0.211,0.1219],"to":[0.1121,-0.211,1.4346],"width":"thin","hidden":"show"}],"texts":[{"at":[-0.2081,0.211,0],"text":"Local maxima","dx":38,"dy":-52},{"at":[-0.2081,0.211,0],"text":"(b)","dx":-80,"dy":-52}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): a saddle-shaped surface in a box. It arches from left to right and rises toward the front and the back. A dot in the middle of the surface is labeled saddle point.","unit":30,"projection":{"x":[-17.42,3.563],"y":[47.12,2.547],"z":[90.0,2.95]},"boxes":[{"from":[-1,-1,-1],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"*00","step":0.2,"along":"y","labels":false,"length":4},{"edge":"00*","step":0.2,"along":"x","labels":false,"length":4},{"edge":"0*1","step":0.2,"along":"x","labels":false,"length":4}]}],"surfaces":[{"x":"u","y":"v","z":"v^2-u^2","u":[-1,1],"v":[-1,1],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[0,0,0]}],"segments":[{"from":[0,0,0],"to":[-0.8627,0,1.9027],"width":"thin","hidden":"show"}],"texts":[{"at":[0,0,0],"text":"Saddle point","dx":-134,"dy":-203},{"at":[0,0,0],"text":"(c)","dx":-134,"dy":-230}]}
{{< /apfigure >}}

*The second derivative test can often determine whether a function of two variables has local minima (a), local maxima (b), or a saddle point (c).*

To apply the second derivative test, it is necessary that we first find the critical points of the function. There are several steps involved in the entire procedure, which are outlined in a problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Using the Second Derivative Test for Functions of Two Variables**

Let $z=f(x,y)$ be a function of two variables for which the first- and second-order partial derivatives are continuous on some disk containing the point $(x_0,y_0).$ To apply the second derivative test to find local extrema, use the following steps:

1. Determine the critical points $(x_0,y_0)$ of the function $f$ where $f_x(x_0,y_0)=f_y(x_0,y_0)=0.$ Discard any points where at least one of the partial derivatives does not exist.
2. Calculate the discriminant $D=f_{xx}(x_0,y_0)f_{yy}(x_0,y_0)-(f_{xy}(x_0,y_0))^2$ for each critical point of $f.$
3. Apply the second derivative test to determine whether each critical point is a local maximum, local minimum, or saddle point, or whether the theorem is inconclusive.
{{< /callout >}}

### Example: Using the Second Derivative Test

Find the critical points for each of the following functions, and use the second derivative test to find the local extrema:

a. $f(x,y)=4x^2+9y^2+8x-36y+24$

b. $g(x,y)=\tfrac13x^3+y^2+2xy-6x-3y+4$

**Solution**

a. Step $1$ of the problem-solving strategy involves finding the critical points of $f.$ To do this, we first calculate $f_x(x,y)$ and $f_y(x,y),$ then set each of them equal to zero:

$$
\begin{aligned}f_x(x,y)&=8x+8\\[4pt]f_y(x,y)&=18y-36.\end{aligned}
$$

Setting them equal to zero yields the system of equations

$$
\begin{aligned}8x+8&=0\\[4pt]18y-36&=0.\end{aligned}
$$

The solution to this system is $x=-1$ and $y=2.$ Therefore $(-1,2)$ is a critical point of $f.$

Step 2 of the problem-solving strategy involves calculating $D.$ To do this, we first calculate the second partial derivatives of $f\text{:}$

$$
\begin{aligned}f_{xx}(x,y)&=8\\[4pt]f_{xy}(x,y)&=0\\[4pt]f_{yy}(x,y)&=18.\end{aligned}
$$

Therefore, $D=f_{xx}(-1,2)f_{yy}(-1,2)-(f_{xy}(-1,2))^2=(8)(18)-(0)^2=144.$

Step 3 states to check the second derivative test for functions of two variables. Since $D>0$ and $f_{xx}(-1,2)>0,$ this corresponds to case 1. Therefore, $f$ has a local minimum at $(-1,2)$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = 4x² + 9y² + 8x − 36y + 24 in a box with x from −13 to 11, y from −21 to 25, and z from −100 to 5,450. The surface is a trough that rises toward every corner of the box. Its lowest point, a local minimum at (−1, 2, −16), is marked.","unit":30,"projection":{"x":[-19.98,0.4064],"y":[51.65,0.146],"z":[90.0,0.0006006]},"boxes":[{"from":[-13,-21,-100],"to":[11,25,5450],"hidden":"dashed","ticks":[{"edge":"*00","step":10,"from":-10,"to":10,"along":"-y","label":"x"},{"edge":"*00","step":2,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":20,"from":-20,"to":20,"along":"x","label":"y"},{"edge":"1*0","step":5,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":2000,"from":0,"to":4000,"along":"-x","label":"z","labelOffset":[-52,4]},{"edge":"00*","step":500,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"4u^2+9v^2+8u-36v+24","u":[-13,11],"v":[-21,25],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[-1,2,-16]}],"segments":[{"from":[-1,2,-16],"to":[-14.9636,2,2970.9091],"width":"thin","hidden":"show"}],"texts":[{"at":[-1,2,-16],"text":"Local minimum at","dx":-285,"dy":-122},{"at":[-1,2,-16],"text":"(−1, 2, −16)","dx":-285,"dy":-104},{"at":[-13,25,5450],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 4\\mathit{x}² + 9\\mathit{y}² + 8\\mathit{x} − 36\\mathit{y} + 24","dx":20,"dy":-14}]}
{{< /apfigure >}}

*The function $f(x,y)$ has a local minimum at $(-1,2,-16).$*

b. For step 1, we first calculate $g_x(x,y)$ and $g_y(x,y),$ then set each of them equal to zero:

$$
\begin{aligned}g_x(x,y)&=x^2+2y-6\\[4pt]g_y(x,y)&=2y+2x-3.\end{aligned}
$$

Setting them equal to zero yields the system of equations

$$
\begin{aligned}x^2+2y-6&=0\\[4pt]2y+2x-3&=0.\end{aligned}
$$

To solve this system, first solve the second equation for $y.$ This gives $y=\tfrac{3-2x}{2}.$ Substituting this into the first equation gives

$$
\begin{aligned}x^2+3-2x-6&=0\\[4pt]x^2-2x-3&=0\\[4pt](x-3)(x+1)&=0.\end{aligned}
$$

Therefore, $x=-1$ or $x=3.$ Substituting these values into the equation $y=\tfrac{3-2x}{2}$ yields the critical points $\left(-1,\tfrac52\right)$ and $\left(3,-\tfrac32\right).$

Step 2 involves calculating the second partial derivatives of $g\text{:}$

$$
\begin{aligned}g_{xx}(x,y)&=2x\\[4pt]g_{xy}(x,y)&=2\\[4pt]g_{yy}(x,y)&=2.\end{aligned}
$$

Then, we find a general formula for $D\text{:}$

$$
\begin{aligned}D&=g_{xx}(x_0,y_0)g_{yy}(x_0,y_0)-(g_{xy}(x_0,y_0))^2\\[4pt]&=(2x_0)(2)-2^2\\[4pt]&=4x_0-4.\end{aligned}
$$

Next, we substitute each critical point into this formula:

$$
\begin{aligned}D\left(-1,\tfrac52\right)&=(2(-1))(2)-(2)^2=-4-4=-8\\[4pt]D\left(3,-\tfrac32\right)&=(2(3))(2)-(2)^2=12-4=8.\end{aligned}
$$

In step 3, we note that, applying the second derivative test for functions of two variables to point $\left(-1,\tfrac52\right)$ leads to case $3,$ which means that $\left(-1,\tfrac52\right)$ is a saddle point. Applying the theorem to point $\left(3,-\tfrac32\right)$ leads to case 1, which means that $\left(3,-\tfrac32\right)$ corresponds to a local minimum as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface g(x, y) = ⅓x³ + y² + 2xy − 6x − 3y + 4 in a box with x from −2 to 4.2, y from −2.7 to 3.7, and z from −8 to 40. Two points are marked: a saddle point at (−1, 5/2, 41/12) toward the back and a local minimum at (3, −3/2, −29/4) near the front.","unit":30,"projection":{"x":[-20.51,1.596],"y":[52.0,1.057],"z":[90.0,0.08194]},"boxes":[{"from":[-2,-2.7,-8],"to":[4.2,3.7,40],"hidden":"dashed","ticks":[{"edge":"*00","step":2,"from":0,"to":4,"along":"-y","label":"x"},{"edge":"*00","step":0.5,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":2,"from":-2,"to":2,"along":"x","label":"y"},{"edge":"1*0","step":0.5,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":10,"from":0,"to":30,"along":"-x","label":"z"},{"edge":"00*","step":2,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^3/3+v^2+2u*v-6u-3v+4","u":[-2,4.2],"v":[-2.7,3.7],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[-1,2.5,3.4167]},{"at":[3,-1.5,-7.25]}],"segments":[{"from":[-1,2.5,3.4167],"to":[-4.3453,2.5,16.3868],"width":"thin","hidden":"show"},{"from":[3,-1.5,-7.25],"to":[6.3453,-1.5,3.3731],"width":"thin","hidden":"show"}],"texts":[{"at":[-1,2.5,3.4167],"text":"Saddle point at","dx":-255,"dy":-108},{"at":[-1,2.5,3.4167],"text":"(−1, \\frac{5}{2}, \\frac{41}{12})","dx":-255,"dy":-78},{"at":[3,-1.5,-7.25],"text":"Local minimum at","dx":155,"dy":30},{"at":[3,-1.5,-7.25],"text":"(3, −\\frac{3}{2}, −\\frac{29}{4})","dx":155,"dy":60},{"at":[-2,3.7,40],"text":"\\mathit{g}(\\mathit{x}, \\mathit{y}) = \\frac{1}{3}\\mathit{x}³ + \\mathit{y}² + 2\\mathit{xy} − 6\\mathit{x} − 3\\mathit{y} + 4","dx":-40,"dy":-26}]}
{{< /apfigure >}}

*The function $g(x,y)$ has a local minimum and a saddle point.*

{{< fillin
  question="Use the second derivative to find the local extrema of the function $f(x,y)=x^3+2xy-6x-4y^2.$ As a first step, enter the critical points $(x,y),$ with exact coordinates, separated by commas."
  answer="(\frac{4}{3},\frac{1}{3}),(-\frac{3}{2},-\frac{3}{8})"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac43,\tfrac13\right),\left(-\tfrac32,-\tfrac38\right)$"
  hint="Follow the problem-solving strategy for applying the second derivative test."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative to find the local extrema of the function $f(x,y)=x^3+2xy-6x-4y^2.$ Classify the critical point $\left(\tfrac43,\tfrac13\right).$"
  answer="saddle point"
  hint="Calculate the discriminant $D$ at this point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the second derivative to find the local extrema of the function $f(x,y)=x^3+2xy-6x-4y^2.$ Classify the critical point $\left(-\tfrac32,-\tfrac38\right).$"
  answer="local maximum"
  hint="Calculate the discriminant $D$ at this point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

## Absolute Maxima and Minima

When finding global extrema of functions of one variable on a closed interval, we start by checking the critical values over that interval and then evaluate the function at the endpoints of the interval. When working with a function of two variables, the closed interval is replaced by a closed, bounded set. A set is **bounded** if all the points in that set can be contained within a ball (or disk) of finite radius. First, we need to find the critical points inside the set and calculate the corresponding critical values. Then, it is necessary to find the maximum and minimum value of the function on the boundary of the set. When we have all these values, the largest function value corresponds to the global maximum and the smallest function value corresponds to the absolute minimum. First, however, we need to be assured that such values exist. The following theorem does this.

{{< callout type="info" >}}
**Extreme Value Theorem**

A continuous function $f(x,y)$ on a closed and bounded set $D$ in the plane attains an absolute maximum value at some point of $D$ and an absolute minimum value at some point of $D.$
{{< /callout >}}

Now that we know any continuous function $f$ defined on a closed, bounded set attains its extreme values, we need to know how to find them.

{{< callout type="info" >}}
**Finding Extreme Values of a Function of Two Variables**

Assume $z=f(x,y)$ is a differentiable function of two variables defined on a closed, bounded set $D.$ Then $f$ will attain the absolute maximum value and the absolute minimum value, which are, respectively, the largest and smallest values found among the following:

1. The values of $f$ at the critical points of $f$ in $D.$
2. The values of $f$ on the boundary of $D.$
{{< /callout >}}

The proof of this theorem is a direct consequence of the extreme value theorem and Fermat’s theorem. In particular, if either extremum is not located on the boundary of $D,$ then it is located at an interior point of $D.$ But an interior point $(x_0,y_0)$ of $D$ that’s an absolute extremum is also a local extremum; hence, $(x_0,y_0)$ is a critical point of $f$ by Fermat’s theorem. Therefore the only possible values for the global extrema of $f$ on $D$ are the extreme values of $f$ on the interior or boundary of $D.$

{{< callout type="info" >}}
**Problem-Solving Strategy: Finding Absolute Maximum and Minimum Values**

Let $z=f(x,y)$ be a continuous function of two variables defined on a closed, bounded set $D,$ and assume $f$ is differentiable on $D.$ To find the absolute maximum and minimum values of $f$ on $D,$ do the following:

1. Determine the critical points of $f$ in $D.$
2. Calculate $f$ at each of these critical points.
3. Determine the maximum and minimum values of $f$ on the boundary of its domain.
4. The maximum and minimum values of $f$ will occur at one of the values obtained in steps $2$ and $3.$
{{< /callout >}}

Finding the maximum and minimum values of $f$ on the boundary of $D$ can be challenging. If the boundary is a rectangle or set of straight lines, then it is possible to parameterize the line segments and determine the maxima on each of these segments, as seen in the next example. The same approach can be used for other shapes such as circles and ellipses.

If the boundary of the set $D$ is a more complicated curve defined by a function $g(x,y)=c$ for some constant $c,$ and the first-order partial derivatives of $g$ exist, then the method of Lagrange multipliers can prove useful for determining the extrema of $f$ on the boundary. The method of Lagrange multipliers is introduced in [Lagrange Multipliers](/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/08-lagrange-multipliers/).

### Example: Finding Absolute Extrema

Use the problem-solving strategy for finding absolute extrema of a function to determine the absolute extrema of each of the following functions:

a. $f(x,y)=x^2-2xy+4y^2-4x-2y+24$ on the domain defined by $0\le x\le4$ and $0\le y\le2$

b. $g(x,y)=x^2+y^2+4x-6y$ on the domain defined by $x^2+y^2\le16$

**Solution**

a. Using the problem-solving strategy, step $1$ involves finding the critical points of $f$ on its domain. Therefore, we first calculate $f_x(x,y)$ and $f_y(x,y),$ then set them each equal to zero:

$$
\begin{aligned}f_x(x,y)&=2x-2y-4\\[4pt]f_y(x,y)&=-2x+8y-2.\end{aligned}
$$

Setting them equal to zero yields the system of equations

$$
\begin{aligned}2x-2y-4&=0\\[4pt]-2x+8y-2&=0.\end{aligned}
$$

The solution to this system is $x=3$ and $y=1.$ Therefore $(3,1)$ is a critical point of $f.$ Calculating $f(3,1)$ gives $f(3,1)=17.$

The next step involves finding the extrema of $f$ on the boundary of its domain. The boundary of its domain consists of four line segments as shown in the following graph:

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rectangle with corners (0, 0), (4, 0), (4, 2), and (0, 2), shaded and labeled D. Its bottom side is labeled L1, its right side L2, its top side L3, and its left side L4.","xMin":-1.5,"xMax":5.5,"yMin":-2.5,"yMax":4.4,"unit":42,"tickLabels":true,"xTickStep":1,"yTickStep":1,"grid":false,"areas":[{"top":2,"from":0,"to":4}],"segments":[{"from":[0,0],"to":[4,0]},{"from":[4,0],"to":[4,2]},{"from":[4,2],"to":[0,2]},{"from":[0,2],"to":[0,0]}],"texts":[{"at":[1.85,0.85],"text":"D","italic":true},{"at":[1.8,-0.95],"text":"L_{1}","italic":true},{"at":[4.2,0.9],"text":"L_{2}","italic":true},{"at":[1.8,2.3],"text":"L_{3}","italic":true},{"at":[-1.15,0.9],"text":"L_{4}","italic":true}]}
{{< /apfigure >}}

*Graph of the domain of the function $f(x,y)=x^2-2xy+4y^2-4x-2y+24.$*

$L_1$ is the line segment connecting $(0,0)$ and $(4,0),$ and it can be parameterized by the equations $x(t)=t,$ $y(t)=0$ for $0\le t\le4.$ Define $g(t)=f(x(t),y(t)).$ This gives $g(t)=t^2-4t+24.$ Differentiating $g$ leads to $g'(t)=2t-4.$ Therefore, $g$ has a critical value at $t=2,$ which corresponds to the point $(2,0).$ Calculating $f(2,0)$ gives the *z*-value $20.$

$L_2$ is the line segment connecting $(4,0)$ and $(4,2),$ and it can be parameterized by the equations $x(t)=4,$ $y(t)=t$ for $0\le t\le2.$ Again, define $g(t)=f(x(t),y(t)).$ This gives $g(t)=4t^2-10t+24.$ Then, $g'(t)=8t-10.$ $g$ has a critical value at $t=\tfrac54,$ which corresponds to the point $\left(4,\tfrac54\right).$ Calculating $f\left(4,\tfrac54\right)$ gives the *z*-value $17.75.$

$L_3$ is the line segment connecting $(0,2)$ and $(4,2),$ and it can be parameterized by the equations $x(t)=t,$ $y(t)=2$ for $0\le t\le4.$ Again, define $g(t)=f(x(t),y(t)).$ This gives $g(t)=t^2-8t+36.$ The critical value $t=4$ corresponds to the point $(4,2).$ So, calculating $f(4,2)$ gives the *z*-value $20.$

*Source note:* The source leaves out the critical value on $L_3.$ It is the solution of $g'(t)=2t-8=0.$

$L_4$ is the line segment connecting $(0,0)$ and $(0,2),$ and it can be parameterized by the equations $x(t)=0,$ $y(t)=t$ for $0\le t\le2.$ This time, $g(t)=4t^2-2t+24$ and the critical value $t=\tfrac14$ corresponds to the point $\left(0,\tfrac14\right).$ Calculating $f\left(0,\tfrac14\right)$ gives the *z*-value $23.75.$

We also need to find the values of $f(x,y)$ at the corners of its domain. These corners are located at $(0,0),(4,0),(4,2)$ and $(0,2)\text{:}$

$$
\begin{aligned}f(0,0)&=(0)^2-2(0)(0)+4(0)^2-4(0)-2(0)+24=24\\[4pt]f(4,0)&=(4)^2-2(4)(0)+4(0)^2-4(4)-2(0)+24=24\\[4pt]f(4,2)&=(4)^2-2(4)(2)+4(2)^2-4(4)-2(2)+24=20\\[4pt]f(0,2)&=(0)^2-2(0)(2)+4(2)^2-4(0)-2(2)+24=36.\end{aligned}
$$

The absolute maximum value is $36,$ which occurs at $(0,2),$ and the global minimum value is $17,$ which occurs at $(3,1)$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = x² − 2xy − 4x + 4y² − 2y + 24 over the rectangle with x from 0 to 4 and y from 0 to 2. It is highest at the back left corner, at (0, 2, 36), marked global maximum, and lowest at (3, 1, 17), marked global minimum. The points (2, 0, 20) and (4, 2, 20) are marked as the lowest points of two edges.","unit":30,"projection":{"x":[-20.6,2.511],"y":[52.33,3.327],"z":[90.0,0.2033]},"boxes":[{"from":[0,0,16.5],"to":[4,2,36.5],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"from":0,"to":4,"along":"-y","label":"x"},{"edge":"*00","step":0.2,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":0.5,"from":0,"to":2,"along":"x","label":"y"},{"edge":"1*0","step":0.1,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":5,"from":20,"to":35,"along":"-x","label":"z"},{"edge":"00*","step":1,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^2-2u*v+4v^2-4u-2v+24","u":[0,4],"v":[0,2],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[0,2,36]},{"at":[4,2,20]},{"at":[2,0,20]},{"at":[3,1,17]}],"segments":[{"from":[0,2,36],"to":[-0.1418,2,41.2854],"width":"thin","hidden":"show"},{"from":[4,2,20],"to":[4.3121,2,26.9294],"width":"thin","hidden":"show"},{"from":[2,0,20],"to":[1.1489,0,4.1716],"width":"thin","hidden":"show"},{"from":[3,1,17],"to":[4.9149,1,18.1057],"width":"thin","hidden":"show"}],"texts":[{"at":[0,2,36],"text":"Global maximum","dx":-70,"dy":-60},{"at":[0,2,36],"text":"(0, 2, 36)","dx":-42,"dy":-43},{"at":[4,2,20],"text":"Minimum on \\mathit{L}_{3}","dx":10,"dy":-58},{"at":[4,2,20],"text":"(4, 2, 20)","dx":10,"dy":-41},{"at":[2,0,20],"text":"(2, 0, 20)","dx":-66,"dy":86,"anchor":"end"},{"at":[2,0,20],"text":"Minimum on \\mathit{L}_{1}","dx":-66,"dy":103,"anchor":"end"},{"at":[3,1,17],"text":"(3, 1, 17)","dx":138,"dy":50},{"at":[3,1,17],"text":"Global minimum","dx":138,"dy":67},{"at":[0,2,36.5],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = \\mathit{x}² − 2\\mathit{xy} − 4\\mathit{x} + 4\\mathit{y}² − 2\\mathit{y} + 24","dx":-80,"dy":-92}]}
{{< /apfigure >}}

*The function $f(x,y)$ has one global minimum and one global maximum over its domain.*

*Source note:* The source’s drawing labels $(2,0,20)$ and $(4,2,20)$ as local minimums. Each is the lowest point of one edge of the surface, but $f$ takes smaller values nearby, inside the rectangle, so neither is a local minimum of $f.$ It labels $(0,2,36)$ a local maximum; it is the global maximum found above. The drawing also numbers the *y*-axis from $0$ to $4,$ although $y$ goes only to $2.$

b. Using the problem-solving strategy, step $1$ involves finding the critical points of $g$ on its domain. Therefore, we first calculate $g_x(x,y)$ and $g_y(x,y),$ then set them each equal to zero:

$$
\begin{aligned}g_x(x,y)&=2x+4\\[4pt]g_y(x,y)&=2y-6.\end{aligned}
$$

Setting them equal to zero yields the system of equations

$$
\begin{aligned}2x+4&=0\\[4pt]2y-6&=0.\end{aligned}
$$

The solution to this system is $x=-2$ and $y=3.$ Therefore, $(-2,3)$ is a critical point of $g.$ Calculating $g(-2,3),$ we get

$$g(-2,3)=(-2)^2+3^2+4(-2)-6(3)=4+9-8-18=-13.$$

The next step involves finding the extrema of $g$ on the boundary of its domain. The boundary of its domain consists of a circle of radius $4$ centered at the origin as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle of radius 4 centered at the origin with its inside shaded, labeled D.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":34,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":4}],"areas":[{"parametric":{"x":"4cos(t)","y":"4sin(t)","from":0,"to":"2pi"}}],"texts":[{"at":[2.7,3.3],"text":"D","italic":true}]}
{{< /apfigure >}}

*Graph of the domain of the function $g(x,y)=x^2+y^2+4x-6y.$*

The boundary of the domain of $g$ can be parameterized using the functions $x(t)=4\cos t,$ $y(t)=4\sin t$ for $0\le t\le2\pi.$ Define $h(t)=g(x(t),y(t))\text{:}$

$$
\begin{aligned}h(t)&=g(x(t),y(t))\\[4pt]&=(4\cos t)^2+(4\sin t)^2+4(4\cos t)-6(4\sin t)\\[4pt]&=16\cos^2t+16\sin^2t+16\cos t-24\sin t\\[4pt]&=16+16\cos t-24\sin t.\end{aligned}
$$

Setting $h'(t)=0$ leads to

$$
\begin{aligned}-16\sin t-24\cos t&=0\\[4pt]-16\sin t&=24\cos t\\[4pt]\tfrac{-16\sin t}{-16\cos t}&=\tfrac{24\cos t}{-16\cos t}\\[4pt]\tan t&=-\tfrac32.\end{aligned}
$$

This equation has two solutions over the interval $0\le t\le2\pi.$ One is $t=\pi-\arctan\left(\tfrac32\right)$ and the other is $t=2\pi-\arctan\left(\tfrac32\right).$ For the first angle,

$$
\begin{aligned}\sin t&=\sin\left(\pi-\arctan\left(\tfrac32\right)\right)=\sin\left(\arctan\left(\tfrac32\right)\right)=\tfrac{3\sqrt{13}}{13}\\[4pt]\cos t&=\cos\left(\pi-\arctan\left(\tfrac32\right)\right)=-\cos\left(\arctan\left(\tfrac32\right)\right)=-\tfrac{2\sqrt{13}}{13}.\end{aligned}
$$

Therefore, $x(t)=4\cos t=-\tfrac{8\sqrt{13}}{13}$ and $y(t)=4\sin t=\tfrac{12\sqrt{13}}{13},$ so $\left(-\tfrac{8\sqrt{13}}{13},\tfrac{12\sqrt{13}}{13}\right)$ is a critical point on the boundary and

$$
\begin{aligned}g\left(-\tfrac{8\sqrt{13}}{13},\tfrac{12\sqrt{13}}{13}\right)&=\left(-\tfrac{8\sqrt{13}}{13}\right)^2+\left(\tfrac{12\sqrt{13}}{13}\right)^2+4\left(-\tfrac{8\sqrt{13}}{13}\right)-6\left(\tfrac{12\sqrt{13}}{13}\right)\\[4pt]&=\tfrac{144}{13}+\tfrac{64}{13}-\tfrac{32\sqrt{13}}{13}-\tfrac{72\sqrt{13}}{13}\\[4pt]&=\tfrac{208-104\sqrt{13}}{13}\approx-12.844.\end{aligned}
$$

For the second angle,

$$
\begin{aligned}\sin t&=\sin\left(2\pi-\arctan\left(\tfrac32\right)\right)=-\sin\left(\arctan\left(\tfrac32\right)\right)=-\tfrac{3\sqrt{13}}{13}\\[4pt]\cos t&=\cos\left(2\pi-\arctan\left(\tfrac32\right)\right)=\cos\left(\arctan\left(\tfrac32\right)\right)=\tfrac{2\sqrt{13}}{13}.\end{aligned}
$$

Therefore, $x(t)=4\cos t=\tfrac{8\sqrt{13}}{13}$ and $y(t)=4\sin t=-\tfrac{12\sqrt{13}}{13},$ so $\left(\tfrac{8\sqrt{13}}{13},-\tfrac{12\sqrt{13}}{13}\right)$ is a critical point on the boundary and

$$
\begin{aligned}g\left(\tfrac{8\sqrt{13}}{13},-\tfrac{12\sqrt{13}}{13}\right)&=\left(\tfrac{8\sqrt{13}}{13}\right)^2+\left(-\tfrac{12\sqrt{13}}{13}\right)^2+4\left(\tfrac{8\sqrt{13}}{13}\right)-6\left(-\tfrac{12\sqrt{13}}{13}\right)\\[4pt]&=\tfrac{144}{13}+\tfrac{64}{13}+\tfrac{32\sqrt{13}}{13}+\tfrac{72\sqrt{13}}{13}\\[4pt]&=\tfrac{208+104\sqrt{13}}{13}\approx44.844.\end{aligned}
$$

The absolute minimum of $g$ is $-13,$ which is attained at the point $(-2,3),$ which is an interior point of $D.$ The absolute maximum of $g$ is approximately equal to 44.844, which is attained at the boundary point $\left(\tfrac{8\sqrt{13}}{13},-\tfrac{12\sqrt{13}}{13}\right).$ These are the absolute extrema of $g$ on $D$ as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface g(x, y) = x² + 4x + y² − 6y over the disk of radius 4 centered at the origin, in a box with x and y from −4 to 4. The minimum point (−2, 3, −13) is marked near the back of the surface, and the maximum point, at about (2.219, −3.328, 44.844), is marked on its front edge.","unit":30,"projection":{"x":[-20.6,1.255],"y":[52.33,0.8317],"z":[90.0,0.04148]},"boxes":[{"from":[-4,-4,-15],"to":[4,4,75],"hidden":"dashed","ticks":[{"edge":"*00","step":2,"from":-4,"to":4,"along":"-y","label":"x"},{"edge":"*00","step":0.4,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":2,"from":-4,"to":4,"along":"x","label":"y"},{"edge":"1*0","step":0.4,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":20,"from":0,"to":60,"along":"-x","label":"z"},{"edge":"00*","step":5,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u*cos(v)","y":"u*sin(v)","z":"u^2+4u*cos(v)-6u*sin(v)","u":[0,4],"v":[0,"2pi"],"samples":[16,64],"mesh":[6,24]}],"points":[{"at":[-2,3,-13]},{"at":[2.2188,-3.3282,44.8444]}],"segments":[{"from":[-2,3,-13],"to":[-5.6879,3,37.7333],"width":"thin","hidden":"show"},{"from":[2.2188,-3.3282,44.8444],"to":[5.0557,-3.3282,-8.5219],"width":"thin","hidden":"show"}],"texts":[{"at":[-2,3,-13],"text":"Minimum point at","dx":-235,"dy":-132},{"at":[-2,3,-13],"text":"(−2, 3, −13)","dx":-235,"dy":-114},{"at":[2.2188,-3.3282,44.8444],"text":"Maximum point at","dx":106,"dy":112},{"at":[2.2188,-3.3282,44.8444],"text":"(\\frac{8√13}{13}, −\\frac{12√13}{13}, 16 + 8√13)","dx":106,"dy":142},{"at":[-4,4,75],"text":"\\mathit{g}(\\mathit{x}, \\mathit{y}) = \\mathit{x}² + 4\\mathit{x} + \\mathit{y}² − 6\\mathit{y}","dx":30,"dy":-16}]}
{{< /apfigure >}}

*The function $g(x,y)$ has an absolute minimum and an absolute maximum on $D.$*

*Source note:* The source’s drawing calls the function $f,$ marks two other points as the minimum and the maximum, and shows the surface over a square that reaches outside $D.$ Its caption calls the two extremes local; the maximum is on the boundary, and both are absolute on $D.$ The surface here is drawn over $D,$ with the points found in this example.

{{< fillin
  question="Use the problem-solving strategy for finding absolute extrema of a function to find the absolute extrema of the function $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\le x\le2$ and $-1\le y\le3.$ Enter the absolute minimum value."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Calculate $f_x(x,y)$ and $f_y(x,y),$ and set them equal to zero. Then, calculate $f$ for each critical point and find the extrema of $f$ on the boundary of $D.$"
>}}

{{< fillin
  question="Use the problem-solving strategy for finding absolute extrema of a function to find the absolute extrema of the function $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\le x\le2$ and $-1\le y\le3.$ Enter the point(s) $(x,y)$ where the absolute minimum occurs."
  answer="(1,0)"
  answerForm="decimal"
  answerDisplay="$(1,0)$"
  hint="Compare the values of $f$ at the critical points inside the rectangle, at the critical points on each side, and at the corners."
>}}

{{< fillin
  question="Use the problem-solving strategy for finding absolute extrema of a function to find the absolute extrema of the function $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\le x\le2$ and $-1\le y\le3.$ Enter the absolute maximum value."
  answer="63"
  answerForm="decimal"
  answerDisplay="$63$"
  hint="Parameterize each side of the rectangle, find the critical values there, and evaluate $f$ at the corners as well."
>}}

{{< fillin
  question="Use the problem-solving strategy for finding absolute extrema of a function to find the absolute extrema of the function $f(x,y)=4x^2-2xy+6y^2-8x+2y+3$ on the domain defined by $0\le x\le2$ and $-1\le y\le3.$ Enter the point(s) $(x,y)$ where the absolute maximum occurs."
  answer="(0,3)"
  answerForm="decimal"
  answerDisplay="$(0,3)$"
  hint="Compare the values of $f$ at the critical points inside the rectangle, at the critical points on each side, and at the corners."
>}}

### Example: Chapter Opener: Profitable Golf Balls

Pro-T company has developed a profit model that depends on the number $x$ of golf balls sold per month (measured in thousands), and the number of hours per month of advertising $y,$ according to the function

$$z=f(x,y)=48x+96y-x^2-2xy-9y^2,$$

where $z$ is measured in thousands of dollars. The maximum number of golf balls that can be produced and sold is $50{,}000,$ and the maximum number of hours of advertising that can be purchased is $25.$ Find the values of $x$ and $y$ that maximize profit, and find the maximum profit.

**Solution**

Using the problem-solving strategy, step $1$ involves finding the critical points of $f$ on its domain. Therefore, we first calculate $f_x(x,y)$ and $f_y(x,y),$ then set them each equal to zero:

$$
\begin{aligned}f_x(x,y)&=48-2x-2y\\[4pt]f_y(x,y)&=96-2x-18y.\end{aligned}
$$

Setting them equal to zero yields the system of equations

$$
\begin{aligned}48-2x-2y&=0\\[4pt]96-2x-18y&=0.\end{aligned}
$$

The solution to this system is $x=21$ and $y=3.$ Therefore $(21,3)$ is a critical point of $f.$ Calculating $f(21,3)$ gives $f(21,3)=48(21)+96(3)-21^2-2(21)(3)-9(3)^2=648.$

The domain of this function is $0\le x\le50$ and $0\le y\le25$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rectangle with corners (0, 0), (50, 0), (50, 25), and (0, 25), shaded and labeled D. Its bottom side is labeled L1, its right side L2, its top side L3, and its left side L4.","xMin":-15,"xMax":65,"yMin":-7.5,"yMax":32,"unit":4,"yUnit":8,"tickLabels":true,"xTickStep":10,"yTickStep":5,"grid":false,"areas":[{"top":25,"from":0,"to":50}],"segments":[{"from":[0,0],"to":[50,0]},{"from":[50,0],"to":[50,25]},{"from":[50,25],"to":[0,25]},{"from":[0,25],"to":[0,0]}],"texts":[{"at":[23,12],"text":"D","italic":true},{"at":[22,-5],"text":"L_{1}","italic":true},{"at":[52,12.5],"text":"L_{2}","italic":true},{"at":[22,26.7],"text":"L_{3}","italic":true},{"at":[-13,12],"text":"L_{4}","italic":true}]}
{{< /apfigure >}}

*Graph of the domain of the function $f(x,y)=48x+96y-x^2-2xy-9y^2.$*

$L_1$ is the line segment connecting $(0,0)$ and $(50,0),$ and it can be parameterized by the equations $x(t)=t,$ $y(t)=0$ for $0\le t\le50.$ We then define $g(t)=f(x(t),y(t))\text{:}$

$$
\begin{aligned}g(t)&=f(x(t),y(t))\\[4pt]&=f(t,0)\\[4pt]&=48t+96(0)-t^2-2(t)(0)-9(0)^2\\[4pt]&=48t-t^2.\end{aligned}
$$

Setting $g'(t)=0$ yields the critical point $t=24,$ which corresponds to the point $(24,0)$ in the domain of $f.$ Calculating $f(24,0)$ gives $576.$

$L_2$ is the line segment connecting $(50,0)$ and $(50,25),$ and it can be parameterized by the equations $x(t)=50,$ $y(t)=t$ for $0\le t\le25.$ Once again, we define $g(t)=f(x(t),y(t))\text{:}$

$$
\begin{aligned}g(t)&=f(x(t),y(t))\\[4pt]&=f(50,t)\\[4pt]&=48(50)+96t-50^2-2(50)t-9t^2\\[4pt]&=-9t^2-4t-100.\end{aligned}
$$

*Source note:* The source leaves out the first endpoint of $L_2.$ It is the point given by $t=0.$

This function has a critical point at $t=-\tfrac29,$ which corresponds to the point $\left(50,-\tfrac29\right).$ This point is not in the domain of $f.$

$L_3$ is the line segment connecting $(0,25)$ and $(50,25),$ and it can be parameterized by the equations $x(t)=t,$ $y(t)=25$ for $0\le t\le50.$ We define $g(t)=f(x(t),y(t))\text{:}$

$$
\begin{aligned}g(t)&=f(x(t),y(t))\\[4pt]&=f(t,25)\\[4pt]&=48t+96(25)-t^2-2t(25)-9(25^2)\\[4pt]&=-t^2-2t-3{,}225.\end{aligned}
$$

This function has a critical point at $t=-1,$ which corresponds to the point $(-1,25),$ which is not in the domain.

$L_4$ is the line segment connecting $(0,0)$ to $(0,25),$ and it can be parameterized by the equations $x(t)=0,$ $y(t)=t$ for $0\le t\le25.$ We define $g(t)=f(x(t),y(t))\text{:}$

$$
\begin{aligned}g(t)&=f(x(t),y(t))\\[4pt]&=f(0,t)\\[4pt]&=48(0)+96t-(0)^2-2(0)t-9t^2\\[4pt]&=96t-9t^2.\end{aligned}
$$

*Source note:* In the last line, the source drops the coefficient $9$ and prints $96t-t^2.$ The critical point it gives next is the one for the function written here.

This function has a critical point at $t=\tfrac{16}{3},$ which corresponds to the point $\left(0,\tfrac{16}{3}\right),$ which is on the boundary of the domain. Calculating $f\left(0,\tfrac{16}{3}\right)$ gives $256.$

We also need to find the values of $f(x,y)$ at the corners of its domain. These corners are located at $(0,0),(50,0),(50,25)$ and $(0,25)\text{:}$

$$
\begin{aligned}f(0,0)&=48(0)+96(0)-(0)^2-2(0)(0)-9(0)^2=0\\[4pt]f(50,0)&=48(50)+96(0)-(50)^2-2(50)(0)-9(0)^2=-100\\[4pt]f(50,25)&=48(50)+96(25)-(50)^2-2(50)(25)-9(25)^2=-5{,}825\\[4pt]f(0,25)&=48(0)+96(25)-(0)^2-2(0)(25)-9(25)^2=-3{,}225.\end{aligned}
$$

The maximum critical value is $648,$ which occurs at $(21,3).$ Therefore, a maximum profit of \$648,000 is realized when $21{,}000$ golf balls are sold and $3$ hours of advertising are purchased per month as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = 48x + 96y − x² − 2xy − 9y² over the rectangle with x from 0 to 50 and y from 0 to 25. The surface is highest near the front, at the marked maximum point (21, 3, 648), and falls toward the back, most steeply toward the corner where x is 50 and y is 25.","unit":30,"projection":{"x":[-20.77,0.2068],"y":[52.33,0.2662],"z":[90.0,0.000596]},"boxes":[{"from":[0,0,-5900],"to":[50,25,700],"hidden":"dashed","ticks":[{"edge":"*00","step":20,"from":0,"to":40,"along":"-y","label":"x"},{"edge":"*00","step":5,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":10,"from":0,"to":20,"along":"x","label":"y"},{"edge":"1*0","step":2,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":2000,"from":-4000,"to":0,"along":"-x","label":"z","labelOffset":[-52,4]},{"edge":"00*","step":500,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"48u+96v-u^2-2u*v-9v^2","u":[0,50],"v":[0,25],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[21,3,648]}],"segments":[{"from":[21,3,648],"to":[8.5862,3,6279.7943],"width":"thin","hidden":"show"}],"texts":[{"at":[21,3,648],"text":"Maximum point at","dx":-172,"dy":-152},{"at":[21,3,648],"text":"(21, 3, 648)","dx":-172,"dy":-134},{"at":[0,25,700],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 48\\mathit{x} + 96\\mathit{y} − \\mathit{x}² − 2\\mathit{xy} − 9\\mathit{y}²","dx":40,"dy":-16}]}
{{< /apfigure >}}

*The profit function $f(x,y)$ has a maximum at $(21,3,648).$*

## Key concepts

- A critical point of the function $f(x,y)$ is any point $(x_0,y_0)$ where either $f_x(x_0,y_0)=f_y(x_0,y_0)=0,$ or at least one of $f_x(x_0,y_0)$ and $f_y(x_0,y_0)$ does not exist.
- A saddle point is a point $(x_0,y_0)$ where $f_x(x_0,y_0)=f_y(x_0,y_0)=0,$ but $f$ has neither a local maximum nor a local minimum at that point.
- To find extrema of functions of two variables, first find the critical points, then calculate the discriminant and apply the second derivative test.

## Key equations

| | |
| :--- | :--- |
| **Discriminant** | $D=f_{xx}(x_0,y_0)f_{yy}(x_0,y_0)-(f_{xy}(x_0,y_0))^2$ |

## Key terms

- **critical point of a function of two variables** — the point $(x_0,y_0)$ is called a critical point of $f(x,y)$ if one of the two following conditions holds: 1. $f_x(x_0,y_0)=f_y(x_0,y_0)=0;$ 2. At least one of $f_x(x_0,y_0)$ and $f_y(x_0,y_0)$ does not exist
- **discriminant** — the discriminant of the function $f(x,y)$ is given by the formula $D=f_{xx}(x_0,y_0)f_{yy}(x_0,y_0)-(f_{xy}(x_0,y_0))^2$
- **saddle point** — given the function $z=f(x,y),$ the point $(x_0,y_0,f(x_0,y_0))$ is a saddle point if both $f_x(x_0,y_0)=0$ and $f_y(x_0,y_0)=0,$ but $f$ does not have a local extremum at $(x_0,y_0)$

## Practice

### Use partial derivatives to locate critical points for a function of two variables

{{< fillin
  question="Find all critical points of the function $f(x,y)=(3x-2)^2+(y-4)^2.$ Enter the critical point(s) $(x,y),$ with exact coordinates."
  answer="(\frac{2}{3},4)"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac23,4\right)$"
  hint="Use the chain rule for each partial derivative, then set each one equal to zero."
>}}

{{< fillin
  question="Find all critical points of the function $f(x,y)=15x^3-3xy+15y^3.$ Enter the critical point(s) $(x,y),$ with exact coordinates, separated by commas."
  answer="(0,0),(\frac{1}{15},\frac{1}{15})"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$(0,0),\left(\tfrac{1}{15},\tfrac{1}{15}\right)$"
  hint="Solve one of the two equations for $y,$ substitute into the other, and factor. Do not divide by a variable that may be zero."
>}}

{{< fillin
  question="Find the critical points of the function $f(x,y)=-x^2-5y^2+8x-10y-13$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Enter the critical point $(x,y).$"
  answer="(4,-1)"
  answerForm="decimal"
  answerDisplay="$(4,-1)$"
  hint="Group the terms in $x$ and the terms in $y,$ factor out each leading coefficient, and complete both squares."
>}}

{{< followup >}}
{{< multiplechoice
  question="Find the critical points of the function $f(x,y)=-x^2-5y^2+8x-10y-13$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Classify the critical point $(4,-1).$"
  answer="local maximum"
  hint="Use the form of the equation to compare the values of $f$ near the point with its value there."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Find the critical points of the function $f(x,y)=-x^2-5y^2+8x-10y-13$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Enter the value of $f$ at the critical point."
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$"
  hint="Substitute the coordinates of the critical point into the function."
>}}

{{< fillin
  question="Find the critical points of the function $f(x,y)=\sqrt{x^2+y^2}+1$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Enter the critical point $(x,y).$"
  answer="(0,0)"
  answerForm="decimal"
  answerDisplay="$(0,0)$"
  hint="The partial derivatives do not have to equal zero at a critical point. Look also for a point where they do not exist."
>}}

{{< followup >}}
{{< multiplechoice
  question="Find the critical points of the function $f(x,y)=\sqrt{x^2+y^2}+1$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Classify the critical point $(0,0).$"
  answer="local minimum"
  hint="Use the form of the equation to compare the values of $f$ near the point with its value there."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Find the critical points of the function $f(x,y)=\sqrt{x^2+y^2}+1$ by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test. Enter the value of $f$ at the critical point."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Substitute the coordinates of the critical point into the function."
>}}

### Apply a second derivative test to identify a critical point as a local maximum, local minimum, or saddle point for a function of two variables

{{< fillin
  question="Use the second derivative test to classify any critical points of $f(x,y)=2xy+3x+4y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Enter the critical point $(x,y).$"
  answer="(-2,-\frac{3}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(-2,-\tfrac32\right)$"
  hint="Each partial derivative holds only one of the variables, so each equation can be solved on its own."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=2xy+3x+4y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $\left(-2,-\tfrac32\right).$"
  answer="saddle point"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=9-x^4y^4$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(0,0).$"
  answer="local maximum"
  hint="The second derivative test gives $D=0$ here, so compare the values of $f$ near the point with its value there."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}

*Source note:* The source’s solution calls this the only critical point. Both partial derivatives are zero at every point of the *x*-axis and the *y*-axis. The solution also prints $f_{xx}f_{xy}$ for $f_{xx}f_{yy}$ in the discriminant.

{{< fillin
  question="Use the second derivative test to classify any critical points of $f(x,y)=3x^2-2xy+y^2-8y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Enter the critical point $(x,y).$"
  answer="(2,6)"
  answerForm="decimal"
  answerDisplay="$(2,6)$"
  hint="The equation $f_x(x,y)=0$ gives $y$ in terms of $x.$ Substitute it into the other equation."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=3x^2-2xy+y^2-8y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(2,6).$"
  answer="local minimum"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Use the second derivative test to classify any critical points of $f(x,y)=x^2+2y^2-x^2y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Enter the critical points $(x,y),$ separated by commas."
  answer="(0,0),(2,1),(-2,1)"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$(0,0),(2,1),(-2,1)$"
  hint="Factor $f_x(x,y).$ Each factor gives a case to finish with the other equation."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=x^2+2y^2-x^2y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(0,0).$"
  answer="local minimum"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=x^2+2y^2-x^2y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(2,1).$"
  answer="saddle point"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=x^2+2y^2-x^2y$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(-2,1).$"
  answer="saddle point"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Use the second derivative test to classify any critical points of $f(x,y)=e^{-(x^2+y^2+2x)}$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Enter the critical point $(x,y).$"
  answer="(-1,0)"
  answerForm="decimal"
  answerDisplay="$(-1,0)$"
  hint="The exponential factor is never zero, so only the derivative of the exponent matters."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=e^{-(x^2+y^2+2x)}$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(-1,0).$"
  answer="local maximum"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Use the second derivative test to classify any critical points of $f(x,y)=120x+120y-xy-x^2-y^2$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Enter the critical point $(x,y).$"
  answer="(40,40)"
  answerForm="decimal"
  answerDisplay="$(40,40)$"
  hint="Set both partial derivatives equal to zero and solve the two linear equations together."
>}}

{{< followup >}}
{{< multiplechoice
  question="Use the second derivative test to classify any critical points of $f(x,y)=120x+120y-xy-x^2-y^2$ and determine whether each critical point is a maximum, minimum, saddle point, or none of these. Classify the critical point $(40,40).$"
  answer="local maximum"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Determine the extreme values and the saddle points of $f(x,y)=ye^x-e^y.$ Use a CAS to graph the function. Enter the critical point $(x,y).$"
  answer="(0,0)"
  answerForm="decimal"
  answerDisplay="$(0,0)$"
  hint="Start with $f_x(x,y)=0,$ and remember that $e^x$ is never zero."
>}}

{{< followup >}}
{{< multiplechoice
  question="Determine the extreme values and the saddle points of $f(x,y)=ye^x-e^y.$ Use a CAS to graph the function. Classify the critical point $(0,0).$"
  answer="saddle point"
  hint="Calculate the discriminant $D$ at the point. If $D>0,$ look at the sign of $f_{xx}$ as well."
>}}
local maximum
local minimum
saddle point
none of these
{{< /multiplechoice >}}
{{< /followup >}}

{{< fillin
  question="Determine the extreme values and the saddle points of $f(x,y)=\sin(x)\sin(y),$ $x\in(0,2\pi),$ $y\in(0,2\pi).$ Use a CAS to graph the function. Enter the point(s) $(x,y)$ where $f$ has a local maximum, separated by commas."
  answer="(\frac{\pi}{2},\frac{\pi}{2}),(\frac{3\pi}{2},\frac{3\pi}{2})"
  answerMode="unordered"
  answerForm="radians single-term"
  answerDisplay="$\left(\tfrac{\pi}{2},\tfrac{\pi}{2}\right),\left(\tfrac{3\pi}{2},\tfrac{3\pi}{2}\right)$"
  hint="Find every critical point in the open square, then calculate $D$ and $f_{xx}$ at each."
>}}

{{< fillin
  question="Determine the extreme values and the saddle points of $f(x,y)=\sin(x)\sin(y),$ $x\in(0,2\pi),$ $y\in(0,2\pi).$ Use a CAS to graph the function. Enter the point(s) $(x,y)$ where $f$ has a saddle point."
  answer="(\pi,\pi)"
  answerForm="radians single-term"
  answerDisplay="$(\pi,\pi)$"
  hint="Find every critical point in the open square, then calculate $D$ at each."
>}}

### Examine critical points and boundary points to find absolute maximum and minimum values for a function of two variables

{{< fillin
  question="Find the absolute maximum and minimum values of $f(x,y)=x^2+y^2-2y+1$ on the region $R=\{(x,y)\mid x^2+y^2\le4\}.$ Enter the absolute minimum value."
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Find the critical points inside the disk, then parameterize the boundary circle, and compare the values of $f.$"
>}}

{{< fillin
  question="Find the absolute maximum and minimum values of $f(x,y)=x^2+y^2-2y+1$ on the region $R=\{(x,y)\mid x^2+y^2\le4\}.$ Enter the point(s) $(x,y)$ where the absolute minimum occurs."
  answer="(0,1)"
  answerForm="decimal"
  answerDisplay="$(0,1)$"
  hint="Compare the value of $f$ at each critical point inside the disk with its values on the boundary circle."
>}}

{{< fillin
  question="Find the absolute maximum and minimum values of $f(x,y)=x^2+y^2-2y+1$ on the region $R=\{(x,y)\mid x^2+y^2\le4\}.$ Enter the absolute maximum value."
  answer="9"
  answerForm="decimal"
  answerDisplay="$9$"
  hint="On the boundary, replace $x^2+y^2$ by its value there, so that $f$ depends on $y$ alone."
>}}

{{< fillin
  question="Find the absolute maximum and minimum values of $f(x,y)=x^2+y^2-2y+1$ on the region $R=\{(x,y)\mid x^2+y^2\le4\}.$ Enter the point(s) $(x,y)$ where the absolute maximum occurs."
  answer="(0,-2)"
  answerForm="decimal"
  answerDisplay="$(0,-2)$"
  hint="On the boundary circle, $f$ can be written in terms of $y$ alone. Then use the equation of the circle to find $x.$"
>}}

{{< fillin
  question="Find the absolute extrema of the function $f(x,y)=\tfrac{-2y}{x^2+y^2+1}$ on the closed and bounded set $R=\{(x,y)\text{: }x^2+y^2\le4\}.$ Enter the absolute minimum value."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Use the quotient rule for both partial derivatives, and find the critical points inside the disk."
>}}

{{< fillin
  question="Find the absolute extrema of the function $f(x,y)=\tfrac{-2y}{x^2+y^2+1}$ on the closed and bounded set $R=\{(x,y)\text{: }x^2+y^2\le4\}.$ Enter the point(s) $(x,y)$ where the absolute minimum occurs."
  answer="(0,1)"
  answerForm="decimal"
  answerDisplay="$(0,1)$"
  hint="Set the numerator of each partial derivative equal to zero, and compare the values of $f$ at the solutions and on the boundary."
>}}

{{< fillin
  question="Find the absolute extrema of the function $f(x,y)=\tfrac{-2y}{x^2+y^2+1}$ on the closed and bounded set $R=\{(x,y)\text{: }x^2+y^2\le4\}.$ Enter the absolute maximum value."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Compare the values of $f$ at the critical points with its values on the boundary circle, where the denominator is constant."
>}}

{{< fillin
  question="Find the absolute extrema of the function $f(x,y)=\tfrac{-2y}{x^2+y^2+1}$ on the closed and bounded set $R=\{(x,y)\text{: }x^2+y^2\le4\}.$ Enter the point(s) $(x,y)$ where the absolute maximum occurs."
  answer="(0,-1)"
  answerForm="decimal"
  answerDisplay="$(0,-1)$"
  hint="Set the numerator of each partial derivative equal to zero, and compare the values of $f$ at the solutions and on the boundary."
>}}

{{< fillin
  question="Find the points on the surface $x^2-yz=5$ that are closest to the origin. Enter the points $(x,y,z),$ with exact coordinates, separated by commas."
  answer="(\sqrt{5},0,0),(-\sqrt{5},0,0)"
  answerMode="unordered"
  answerForm="simplified-radical"
  answerDisplay="$(\sqrt5,0,0),(-\sqrt5,0,0)$"
  hint="Minimize the square of the distance to the origin. Use the equation of the surface to write it in terms of $y$ and $z.$"
>}}

{{< fillin
  question="The sum of the length and the girth (perimeter of a cross-section) of a package carried by a delivery service cannot exceed $108$ in. Find the dimensions of the rectangular package of largest volume that can be sent. Enter the two dimensions of the cross-section, then the length, in inches, separated by commas."
  answer="18,18,36"
  accept="(18,18,36)"
  answerForm="decimal"
  answerDisplay="$18$ by $18$ by $36$ in."
  hint="Let the length be $108$ minus the girth, so that the volume is a function of the two dimensions of the cross-section."
>}}

{{< fillin
  question="Find the point on the surface $f(x,y)=x^2+y^2+10$ nearest the plane $x+2y-z=0.$ Enter the point $(x,y,z)$ on the surface, with exact coordinates."
  answer="(\frac{1}{2},1,\frac{45}{4})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac12,1,\tfrac{45}{4}\right)$"
  hint="Write the distance from a point $(x,y,f(x,y))$ to the plane as a function of $x$ and $y.$ The expression inside its absolute value never changes sign."
>}}

{{< fillin
  question="A company manufactures two types of athletic shoes: jogging shoes and cross-trainers. The total revenue from $x$ jogging shoes and $y$ cross-trainers is given by $R(x,y)=-5x^2-8y^2-2xy+42x+102y,$ where $x$ and $y$ are in thousands of units. Find the values of $x$ and $y$ to maximize the total revenue. Enter the values as a point $(x,y).$"
  answer="(3,6)"
  answerForm="decimal"
  answerDisplay="$x=3$ and $y=6$"
  hint="Set both partial derivatives of $R$ equal to zero and solve the two linear equations together."
>}}

{{< fillin
  question="Find the maximum volume of a cylindrical soda can such that the sum of its height and circumference is $120$ cm. Enter the exact volume in cubic centimeters."
  answer="\frac{64000}{\pi}"
  answerForm="single-fraction"
  answerDisplay="$V=\tfrac{64{,}000}{\pi}\text{ cm}^3$"
  hint="Use the condition to write the height in terms of the radius, so that the volume depends on the radius alone."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.7: Maxima/Minima Problems](https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection; the photograph of golf balls is omitted. The three surfaces that illustrate the second derivative test, which the source draws without formulas, are formulas fitted to its drawings, and they stand one under another. In the figure of the surface over the rectangle, two points labeled local minimums are labeled as the lowest points of their edges, the point labeled local maximum is labeled global maximum, and the *y*-axis is numbered to match the domain, with a note in place. The surface over the disk is drawn over the disk only, with the extreme points found in the example and the function’s name $g$ in its label and caption, and the caption calls the two extremes absolute, not local, with a note in place. Critical points of a function of one variable are called values of the variable, the missing critical value on $L_3$ and the missing endpoint of $L_2$ are supplied, and the coefficient missing from the last line for $L_4$ in the example on golf balls is restored, each with a note in place. In the first example, the points on the hyperbola are no longer called critical points, with a note in place. In the caption for the second derivative test, “a local minima” and “a local maxima” lose their article, in the example on the rectangle “correspond” is “corresponds,” and in the key concepts and key terms “do not exist” is “does not exist” and it is the function that has no extremum at a saddle point. Cross-references to figures, theorems, and examples are reworded to name what they point to, and a stray period after two of them is dropped. Each checkpoint is an interactive component: the one on the second derivative test asks for the critical points and then the kind of each, and the one on absolute extrema is asked in four parts. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with several answers are asked in parts, and “relative” in the source’s answers is “local” here. In the exercise on $f(x,y)=9-x^4y^4,$ only the critical point at the origin is asked about, and a note says what the source’s solution gets wrong. The $[\mathrm{T}]$ markers are dropped, and the graphs that two exercises ask for are not asked; the exercise on $f(x,y)=\sin(x)\sin(y)$ does not ask for the local minimums. The exercises whose answers the source writes as points in space ask for the point $(x,y)$ and the value separately. The exercise on the point nearest a plane does not ask for the point on the plane. The exercise on the soda can asks for the exact volume and not for its decimal value. Instructions on the form of an answer, and hints for the practice exercises, are added.</small>
