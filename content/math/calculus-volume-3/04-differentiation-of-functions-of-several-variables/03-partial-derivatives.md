---
title: Partial Derivatives
description: >-
  Partial derivatives of functions of two or more variables, higher-order derivatives, and partial differential equations — adapted from OpenStax Calculus Volume 3, Section 4.3.
source_section: "4.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the partial derivatives of a function of two variables.
- Calculate the partial derivatives of a function of more than two variables.
- Determine the higher-order derivatives of a function of two variables.
- Explain the meaning of a partial differential equation and give an example.
{{< /callout >}}

Now that we have examined limits and continuity of functions of two variables, we can proceed to study derivatives. Finding derivatives of functions of two variables is the key concept in this chapter, with as many applications in mathematics, science, and engineering as differentiation of single-variable functions. However, we have already seen that limits and continuity of multivariable functions have new issues and require new terminology and ideas to deal with them. This carries over into differentiation as well.

## Derivatives of a Function of Two Variables

When studying derivatives of functions of one variable, we found that one interpretation of the derivative is an instantaneous rate of change of $y$ as a function of $x.$ Leibniz notation for the derivative is $dy/dx,$ which implies that $y$ is the dependent variable and $x$ is the independent variable. For a function $z=f(x,y)$ of two variables, $x$ and $y$ are the independent variables and $z$ is the dependent variable. This raises two questions right away: How do we adapt Leibniz notation for functions of two variables? Also, what is an interpretation of the derivative? The answer lies in partial derivatives.

{{< callout type="info" >}}
**Definition.** Let $f(x,y)$ be a function of two variables. Then the **partial derivative** of $f$ with respect to $x,$ written as $\partial f/\partial x,$ or $f_x,$ is defined as

$$\tfrac{\partial f}{\partial x}=\lim\limits_{h\to0}\tfrac{f(x+h,y)-f(x,y)}{h}.$$

The partial derivative of $f$ with respect to $y,$ written as $\partial f/\partial y,$ or $f_y,$ is defined as

$$\tfrac{\partial f}{\partial y}=\lim\limits_{k\to0}\tfrac{f(x,y+k)-f(x,y)}{k}.$$
{{< /callout >}}

This definition shows two differences already. First, the notation changes, in the sense that we still use a version of Leibniz notation, but the $d$ in the original notation is replaced with the symbol $\partial.$ (This rounded “d” is usually called “partial,” so $\partial f/\partial x$ is spoken as the “partial of $f$ with respect to $x.$”) This is the first hint that we are dealing with partial derivatives. Second, we now have two different derivatives we can take, since there are two different independent variables. Depending on which variable we choose, we can come up with different partial derivatives altogether, and often do.

### Example: Calculating Partial Derivatives from the Definition

Use the definition of the partial derivative as a limit to calculate $\partial f/\partial x$ and $\partial f/\partial y$ for the function

$$f(x,y)=x^2-3xy+2y^2-4x+5y-12.$$

**Solution**

First, calculate $f(x+h,y).$

$$
\begin{aligned}f(x+h,y)&=(x+h)^2-3(x+h)y+2y^2-4(x+h)+5y-12\\[4pt]&=x^2+2xh+h^2-3xy-3hy+2y^2-4x-4h+5y-12.\end{aligned}
$$

Next, substitute this into the definition of $\partial f/\partial x$ and simplify:

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=\lim\limits_{h\to0}\tfrac{f(x+h,y)-f(x,y)}{h}\\[10pt]&=\lim\limits_{h\to0}\tfrac{(x^2+2xh+h^2-3xy-3hy+2y^2-4x-4h+5y-12)-(x^2-3xy+2y^2-4x+5y-12)}{h}\\[10pt]&=\lim\limits_{h\to0}\tfrac{x^2+2xh+h^2-3xy-3hy+2y^2-4x-4h+5y-12-x^2+3xy-2y^2+4x-5y+12}{h}\\[10pt]&=\lim\limits_{h\to0}\tfrac{2xh+h^2-3hy-4h}{h}\\[10pt]&=\lim\limits_{h\to0}\tfrac{h(2x+h-3y-4)}{h}\\[10pt]&=\lim\limits_{h\to0}(2x+h-3y-4)\\[10pt]&=2x-3y-4.\end{aligned}
$$

To calculate $\tfrac{\partial f}{\partial y},$ first calculate $f(x,y+k)\text{:}$

$$
\begin{aligned}f(x,y+k)&=x^2-3x(y+k)+2(y+k)^2-4x+5(y+k)-12\\[4pt]&=x^2-3xy-3xk+2y^2+4yk+2k^2-4x+5y+5k-12.\end{aligned}
$$

Next, substitute this into the definition of $\partial f/\partial y$ and simplify:

$$
\begin{aligned}\tfrac{\partial f}{\partial y}&=\lim\limits_{k\to0}\tfrac{f(x,y+k)-f(x,y)}{k}\\[10pt]&=\lim\limits_{k\to0}\tfrac{(x^2-3xy-3xk+2y^2+4yk+2k^2-4x+5y+5k-12)-(x^2-3xy+2y^2-4x+5y-12)}{k}\\[10pt]&=\lim\limits_{k\to0}\tfrac{x^2-3xy-3xk+2y^2+4yk+2k^2-4x+5y+5k-12-x^2+3xy-2y^2+4x-5y+12}{k}\\[10pt]&=\lim\limits_{k\to0}\tfrac{-3xk+4yk+2k^2+5k}{k}\\[10pt]&=\lim\limits_{k\to0}\tfrac{k(-3x+4y+2k+5)}{k}\\[10pt]&=\lim\limits_{k\to0}(-3x+4y+2k+5)\\[10pt]&=-3x+4y+5.\end{aligned}
$$

*Source note:* In the line that factors the numerator, the source prints $h$ as the common factor. The factor is $k,$ as written here.

{{< fillin
  question="Use the definition of the partial derivative as a limit to calculate $\partial f/\partial x$ and $\partial f/\partial y$ for the function $f(x,y)=4x^2+2xy-y^2+3x-2y+5.$ Enter $\tfrac{\partial f}{\partial x}.$"
  answer="8x+2y+3"
  answerDisplay="$\tfrac{\partial f}{\partial x}=8x+2y+3$"
  hint="Use the two limits from the definition of partial derivatives."
>}}

{{< fillin
  question="Use the definition of the partial derivative as a limit to calculate $\partial f/\partial x$ and $\partial f/\partial y$ for the function $f(x,y)=4x^2+2xy-y^2+3x-2y+5.$ Enter $\tfrac{\partial f}{\partial y}.$"
  answer="2x-2y-2"
  answerDisplay="$\tfrac{\partial f}{\partial y}=2x-2y-2$"
  hint="Use the two limits from the definition of partial derivatives."
>}}

The idea to keep in mind when calculating partial derivatives is to treat all independent variables, other than the variable with respect to which we are differentiating, as constants. Then proceed to differentiate as with a function of a single variable. To see why this is true, first fix $y$ and define $g(x)=f(x,y)$ as a function of $x.$ Then

$$g'(x)=\lim\limits_{h\to0}\tfrac{g(x+h)-g(x)}{h}=\lim\limits_{h\to0}\tfrac{f(x+h,y)-f(x,y)}{h}=\tfrac{\partial f}{\partial x}.$$

The same is true for calculating the partial derivative of $f$ with respect to $y.$ This time, fix $x$ and define $h(y)=f(x,y)$ as a function of $y.$ Then

$$h'(y)=\lim\limits_{k\to0}\tfrac{h(y+k)-h(y)}{k}=\lim\limits_{k\to0}\tfrac{f(x,y+k)-f(x,y)}{k}=\tfrac{\partial f}{\partial y}.$$

*Source note:* The source writes $x$ as the variable of $h$ in this line. The function $h$ was defined as a function of $y,$ so its variable is $y$ here.

All differentiation rules from [Introduction to Derivatives](/math/calculus-volume-1/03-derivatives/) apply.

### Example: Calculating Partial Derivatives

Calculate both partial derivatives for the following functions by holding the opposite variable constant then differentiating:

a. $f(x,y)=x^2-3xy+2y^2-4x+5y-12$

b. $g(x,y)=\sin(x^2y-2x+4)$

**Solution**

a. To calculate $\partial f/\partial x,$ treat the variable $y$ as a constant. Then differentiate $f(x,y)$ with respect to $x$ using the sum, difference, and power rules:

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=\tfrac{\partial}{\partial x}\left[x^2-3xy+2y^2-4x+5y-12\right]\\[4pt]&=\tfrac{\partial}{\partial x}\left[x^2\right]-\tfrac{\partial}{\partial x}[3xy]+\tfrac{\partial}{\partial x}\left[2y^2\right]-\tfrac{\partial}{\partial x}[4x]+\tfrac{\partial}{\partial x}[5y]-\tfrac{\partial}{\partial x}[12]\\[4pt]&=2x-3y+0-4+0-0\\[4pt]&=2x-3y-4.\end{aligned}
$$

The derivatives of the third, fifth, and sixth terms are all zero because they do not contain the variable $x,$ so they are treated as constant terms. The derivative of the second term is equal to the coefficient of $x,$ which is $-3y.$ Calculating $\partial f/\partial y\text{:}$

$$
\begin{aligned}\tfrac{\partial f}{\partial y}&=\tfrac{\partial}{\partial y}\left[x^2-3xy+2y^2-4x+5y-12\right]\\[4pt]&=\tfrac{\partial}{\partial y}\left[x^2\right]-\tfrac{\partial}{\partial y}[3xy]+\tfrac{\partial}{\partial y}\left[2y^2\right]-\tfrac{\partial}{\partial y}[4x]+\tfrac{\partial}{\partial y}[5y]-\tfrac{\partial}{\partial y}[12]\\[4pt]&=-3x+4y-0+5-0\\[4pt]&=-3x+4y+5.\end{aligned}
$$

These are the same answers obtained in the preceding example.

b. To calculate $\partial g/\partial x,$ treat the variable $y$ as a constant. Then differentiate $g(x,y)$ with respect to $x$ using the chain rule and power rule:

$$
\begin{aligned}\tfrac{\partial g}{\partial x}&=\tfrac{\partial}{\partial x}\left[\sin(x^2y-2x+4)\right]\\[4pt]&=\cos(x^2y-2x+4)\,\tfrac{\partial}{\partial x}\left[x^2y-2x+4\right]\\[4pt]&=(2xy-2)\cos(x^2y-2x+4).\end{aligned}
$$

To calculate $\partial g/\partial y,$ treat the variable $x$ as a constant. Then differentiate $g(x,y)$ with respect to $y$ using the chain rule and power rule:

$$
\begin{aligned}\tfrac{\partial g}{\partial y}&=\tfrac{\partial}{\partial y}\left[\sin(x^2y-2x+4)\right]\\[4pt]&=\cos(x^2y-2x+4)\,\tfrac{\partial}{\partial y}\left[x^2y-2x+4\right]\\[4pt]&=x^2\cos(x^2y-2x+4).\end{aligned}
$$

{{< fillin
  question="Calculate $\partial f/\partial x$ and $\partial f/\partial y$ for the function $f(x,y)=\tan(x^3-3x^2y^2+2y^4)$ by holding the opposite variable constant, then differentiating. Enter $\tfrac{\partial f}{\partial x}.$"
  answer="(3x^{2}-6xy^{2})\sec^{2}(x^{3}-3x^{2}y^{2}+2y^{4})"
  answerDisplay="$\tfrac{\partial f}{\partial x}=(3x^2-6xy^2)\sec^2(x^3-3x^2y^2+2y^4)$"
  hint="Use the chain rule, and treat the other variable as a constant when you differentiate the inside function."
>}}

{{< fillin
  question="Calculate $\partial f/\partial x$ and $\partial f/\partial y$ for the function $f(x,y)=\tan(x^3-3x^2y^2+2y^4)$ by holding the opposite variable constant, then differentiating. Enter $\tfrac{\partial f}{\partial y}.$"
  answer="(-6x^{2}y+8y^{3})\sec^{2}(x^{3}-3x^{2}y^{2}+2y^{4})"
  answerDisplay="$\tfrac{\partial f}{\partial y}=(-6x^2y+8y^3)\sec^2(x^3-3x^2y^2+2y^4)$"
  hint="Use the chain rule, and treat the other variable as a constant when you differentiate the inside function."
>}}

How can we interpret these partial derivatives? Recall that the graph of a function of two variables is a surface in $\mathbb{R}^3.$ If we remove the limit from the definition of the partial derivative with respect to $x,$ the difference quotient remains:

$$\tfrac{f(x+h,y)-f(x,y)}{h}.$$

This resembles the difference quotient for the derivative of a function of one variable, except for the presence of the $y$ variable. The figure below illustrates a surface described by an arbitrary function $z=f(x,y).$

{{< apfigure kind="space" >}}
{"ariaLabel":"A wavy surface z = f(x, y) in space with the x-, y-, and z-axes. A straight secant line passes through two marked points near its middle, labeled (x, y, f(x, y)) and (x + h, y, f(x + h, y)); the second point is farther along in the direction of the x-axis. The line is parallel to the xz-plane.","unit":25,"projection":{"x":[208,2.19],"y":[-35.1,1.9],"z":[90,0.7]},"axes":{"x":{"from":0,"to":4.14,"hidden":"omit"},"y":{"from":0,"to":4.73,"dashed":[[0,2.26]]},"z":{"from":0,"to":10.4,"dashed":[[0,8]]}},"surfaces":[{"x":"u","y":"v","z":"u(1.7e^(-v^2)-1)","u":[-2,2],"v":[-2.26,2.26],"samples":[80,120],"mesh":[24,30]}],"segments":[{"from":[-2.7,0,-1.89],"to":[3.95,0,2.765],"width":"heavy","hidden":"show"},{"from":[0,3.0,12.41],"to":[0,2.66,6.25],"arrows":"end","hidden":"show"},{"from":[0,-1.14,6.6],"to":[0,0.06,0.62],"arrows":"end","hidden":"show"},{"from":[0,-3.15,0.55],"to":[0,-0.3,-0.23],"arrows":"end","hidden":"show"}],"points":[{"at":[-0.12,0,-0.084]},{"at":[0.18,0,0.126]}],"texts":[{"at":[0,3.0,12.41],"text":"secant line","dx":0,"dy":-8,"anchor":"middle"},{"at":[0,-1.14,6.6],"text":"(x, y, f(x, y))","dx":-10,"dy":-8,"anchor":"middle","italic":true},{"at":[0,-3.15,0.55],"text":"(x + h, y, f(x + h, y))","dx":-14,"dy":-8,"anchor":"middle","italic":true}]}
{{< /apfigure >}}

*Secant line passing through the points $(x,y,f(x,y))$ and $(x+h,y,f(x+h,y)).$*

In the figure above, the value of $h$ is positive. If we graph $f(x,y)$ and $f(x+h,y)$ for an arbitrary point $(x,y),$ then the slope of the secant line passing through these two points is given by

$$\tfrac{f(x+h,y)-f(x,y)}{h}.$$

This line is parallel to the $x$–$z$ plane. Therefore, the slope of the secant line represents an average rate of change of the function $f$ as we travel parallel to the $x$-axis. As $h$ approaches zero, the slope of the secant line approaches the slope of the tangent line.

If we choose to change $y$ instead of $x$ by the same incremental value $h,$ then the secant line is parallel to the $yz$-plane and so is the tangent line. Therefore, $\partial f/\partial x$ represents the slope of the tangent line passing through the point $(x,y,f(x,y))$ parallel to the $xz$-plane and $\partial f/\partial y$ represents the slope of the tangent line passing through the point $(x,y,f(x,y))$ parallel to the $yz$-plane. If we wish to find the slope of a tangent line passing through the same point in any other direction, then we need what are called *directional derivatives*, which we discuss in [Directional Derivatives and the Gradient](/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/06-directional-derivatives-and-the-gradient/).

*Source note:* The source calls these lines parallel to the $x$-axis and to the $y$-axis, here and at the end of the next example. A line in space that is parallel to one of these axes has slope $0.$ A tangent line whose slope is a partial derivative lies in a plane parallel to the $xz$-plane or to the $yz$-plane.

We now return to the idea of contour maps, which we introduced in [Functions of Several Variables](/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/01-functions-of-several-variables/). We can use a contour map to estimate partial derivatives of a function $g(x,y).$

### Example: Partial Derivatives from a Contour Map

Use a contour map to estimate $\partial g/\partial x$ at the point $(\sqrt5,0)$ for the function $g(x,y)=\sqrt{9-x^2-y^2}.$

**Solution**

The following graph represents a contour map for the function $g(x,y)=\sqrt{9-x^2-y^2}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three concentric circles centered at the origin: the outermost, labeled c = 0, has radius 3; the next, labeled c = 1, crosses the positive x-axis at 2√2, about 2.83; the innermost, labeled c = 2, crosses it at √5, about 2.24. A dot at the origin is labeled c = 3.","xMin":-4.5,"xMax":4.5,"yMin":-4.5,"yMax":4.5,"unit":38,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":3},{"at":[0,0],"r":2.8284271},{"at":[0,0],"r":2.236068}],"points":[{"at":[0,0]}],"segments":[{"from":[-2.75,3.15],"to":[-1.68,2.52]},{"from":[-2.95,2.5],"to":[-2.03,2.0]},{"from":[-3.2,1.85],"to":[-1.98,1.08]}],"texts":[{"at":[-3.75,3.1],"text":"c = 0","italic":true},{"at":[-3.95,2.45],"text":"c = 1","italic":true},{"at":[-4.2,1.8],"text":"c = 2","italic":true},{"at":[0.2,0.3],"text":"c = 3","italic":true},{"at":[0.75,3.7],"text":"g(x, y) = √(9 − x² − y²)","italic":true}]}
{{< /apfigure >}}

*Contour map for the function $g(x,y)=\sqrt{9-x^2-y^2},$ using $c=0,1,2,$ and $3$ ($c=3$ corresponds to the origin).*

The inner circle on the contour map corresponds to $c=2$ and the next circle out corresponds to $c=1.$ The first circle is given by the equation $2=\sqrt{9-x^2-y^2};$ the second circle is given by the equation $1=\sqrt{9-x^2-y^2}.$ The first equation simplifies to $x^2+y^2=5$ and the second equation simplifies to $x^2+y^2=8.$ The $x$-intercept of the first circle is $(\sqrt5,0)$ and the $x$-intercept of the second circle is $(2\sqrt2,0).$ We can estimate the value of $\partial g/\partial x$ evaluated at the point $(\sqrt5,0)$ using the slope formula:

$$\left.\tfrac{\partial g}{\partial x}\right|_{(x,y)=(\sqrt5,0)}\approx\tfrac{g(\sqrt5,0)-g(2\sqrt2,0)}{\sqrt5-2\sqrt2}=\tfrac{2-1}{\sqrt5-2\sqrt2}=\tfrac{1}{\sqrt5-2\sqrt2}\approx-1.688.$$

To calculate the exact value of $\partial g/\partial x$ evaluated at the point $(\sqrt5,0),$ we start by finding $\partial g/\partial x$ using the chain rule. First, we rewrite the function as $g(x,y)=\sqrt{9-x^2-y^2}=(9-x^2-y^2)^{1/2}$ and then differentiate with respect to $x$ while holding $y$ constant:

$$\tfrac{\partial g}{\partial x}=\tfrac12(9-x^2-y^2)^{-1/2}(-2x)=-\tfrac{x}{\sqrt{9-x^2-y^2}}.$$

Next, we evaluate this expression using $x=\sqrt5$ and $y=0\text{:}$

$$\left.\tfrac{\partial g}{\partial x}\right|_{(x,y)=(\sqrt5,0)}=-\tfrac{\sqrt5}{\sqrt{9-(\sqrt5)^2-(0)^2}}=-\tfrac{\sqrt5}{\sqrt4}=-\tfrac{\sqrt5}{2}\approx-1.118.$$

The estimate for the partial derivative corresponds to the slope of the secant line passing through the points $(\sqrt5,0,g(\sqrt5,0))$ and $(2\sqrt2,0,g(2\sqrt2,0)).$ It represents an approximation to the slope of the tangent line to the surface through the point $(\sqrt5,0,g(\sqrt5,0)),$ which is parallel to the $xz$-plane.

{{< fillin
  question="Use a contour map to estimate $\partial f/\partial y$ at point $(0,\sqrt2)$ for the function $f(x,y)=x^2-y^2.$ Use the level curves $c=-2$ and $c=-3.$ Round to three decimal places."
  answer="-3.146"
  answerForm="decimal"
  answerDisplay="$\tfrac{f(0,\sqrt3)-f(0,\sqrt2)}{\sqrt3-\sqrt2}=-\sqrt3-\sqrt2\approx-3.146$"
  hint="Create a contour map for $f$ using values of $c$ from $-3$ to $3.$ Which of these curves passes through point $(0,\sqrt2)?$"
>}}

{{< fillin
  question="For the function $f(x,y)=x^2-y^2,$ compare the estimate of $\partial f/\partial y$ at point $(0,\sqrt2)$ with the exact answer. Enter the exact value of $\partial f/\partial y$ at $(0,\sqrt2).$"
  answer="-2\sqrt{2}"
  answerForm="simplified-radical"
  answerDisplay="$-2\sqrt2\approx-2.828$"
  hint="Differentiate $f$ with respect to $y$ while holding $x$ constant, then evaluate at the point."
>}}

## Functions of More Than Two Variables

Suppose we have a function of three variables, such as $w=f(x,y,z).$ We can calculate partial derivatives of $w$ with respect to any of the independent variables, simply as extensions of the definitions for partial derivatives of functions of two variables.

{{< callout type="info" >}}
**Definition.** Let $f(x,y,z)$ be a function of three variables. Then, the *partial derivative of $f$ with respect to $x,$* written as $\partial f/\partial x,$ or $f_x,$ is defined to be

$$\tfrac{\partial f}{\partial x}=\lim\limits_{h\to0}\tfrac{f(x+h,y,z)-f(x,y,z)}{h}.$$

The *partial derivative of $f$ with respect to $y,$* written as $\partial f/\partial y,$ or $f_y,$ is defined to be

$$\tfrac{\partial f}{\partial y}=\lim\limits_{k\to0}\tfrac{f(x,y+k,z)-f(x,y,z)}{k}.$$

The *partial derivative of $f$ with respect to $z,$* written as $\partial f/\partial z,$ or $f_z,$ is defined to be

$$\tfrac{\partial f}{\partial z}=\lim\limits_{m\to0}\tfrac{f(x,y,z+m)-f(x,y,z)}{m}.$$
{{< /callout >}}

We can calculate a partial derivative of a function of three variables using the same idea we used for a function of two variables. For example, if we have a function $f$ of $x,$ $y,$ and $z,$ and we wish to calculate $\partial f/\partial x,$ then we treat the other two independent variables as if they are constants, then differentiate with respect to $x.$

### Example: Calculating Partial Derivatives for a Function of Three Variables 1

Use the limit definition of partial derivatives to calculate $\partial f/\partial x$ for the function

$$f(x,y,z)=x^2-3xy+2y^2-4xz+5yz^2-12x+4y-3z.$$

Then, find $\partial f/\partial y$ and $\partial f/\partial z$ by setting the other two variables constant and differentiating accordingly.

**Solution**

We first calculate $\partial f/\partial x$ using the limit in the definition above, then we calculate the other two partial derivatives by holding the remaining variables constant. To use the equation to find $\partial f/\partial x,$ we first need to calculate $f(x+h,y,z)\text{:}$

$$
\begin{aligned}f(x+h,y,z)&=(x+h)^2-3(x+h)y+2y^2-4(x+h)z\\[4pt]&\quad+5yz^2-12(x+h)+4y-3z\\[4pt]&=x^2+2xh+h^2-3xy-3hy+2y^2-4xz-4hz\\[4pt]&\quad+5yz^2-12x-12h+4y-3z\end{aligned}
$$

and recall that $f(x,y,z)=x^2-3xy+2y^2-4zx+5yz^2-12x+4y-3z.$ Next, we substitute these two expressions into the equation:

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=\lim\limits_{h\to0}\left[\tfrac{x^2+2xh+h^2-3xy-3hy+2y^2-4xz-4hz+5yz^2-12x-12h+4y-3z}{h}\right.\\[10pt]&\qquad\qquad\left.-\tfrac{x^2-3xy+2y^2-4xz+5yz^2-12x+4y-3z}{h}\right]\\[4pt]&=\lim\limits_{h\to0}\left[\tfrac{2xh+h^2-3hy-4hz-12h}{h}\right]\\[10pt]&=\lim\limits_{h\to0}\left[\tfrac{h(2x+h-3y-4z-12)}{h}\right]\\[10pt]&=\lim\limits_{h\to0}(2x+h-3y-4z-12)\\[10pt]&=2x-3y-4z-12.\end{aligned}
$$

*Source note:* Where it multiplies out $f(x+h,y,z),$ the source prints the fifth term as $-3xh.$ The product $-3(x+h)y$ gives $-3hy,$ which the source uses when it substitutes.

Then we find $\partial f/\partial y$ by holding $x$ and $z$ constant. Therefore, any term that does not include the variable $y$ is constant, and its derivative is zero. We can apply the sum, difference, and power rules for functions of one variable:

$$
\begin{aligned}&\tfrac{\partial}{\partial y}\left[x^2-3xy+2y^2-4xz+5yz^2-12x+4y-3z\right]\\[4pt]&\quad=\tfrac{\partial}{\partial y}\left[x^2\right]-\tfrac{\partial}{\partial y}[3xy]+\tfrac{\partial}{\partial y}\left[2y^2\right]-\tfrac{\partial}{\partial y}[4xz]+\tfrac{\partial}{\partial y}\left[5yz^2\right]-\tfrac{\partial}{\partial y}[12x]+\tfrac{\partial}{\partial y}[4y]-\tfrac{\partial}{\partial y}[3z]\\[4pt]&\quad=0-3x+4y-0+5z^2-0+4-0\\[4pt]&\quad=-3x+4y+5z^2+4.\end{aligned}
$$

To calculate $\partial f/\partial z,$ we hold $x$ and $y$ constant and apply the sum, difference, and power rules for functions of one variable:

$$
\begin{aligned}&\tfrac{\partial}{\partial z}\left[x^2-3xy+2y^2-4xz+5yz^2-12x+4y-3z\right]\\[4pt]&\quad=\tfrac{\partial}{\partial z}\left[x^2\right]-\tfrac{\partial}{\partial z}[3xy]+\tfrac{\partial}{\partial z}\left[2y^2\right]-\tfrac{\partial}{\partial z}[4xz]+\tfrac{\partial}{\partial z}\left[5yz^2\right]-\tfrac{\partial}{\partial z}[12x]+\tfrac{\partial}{\partial z}[4y]-\tfrac{\partial}{\partial z}[3z]\\[4pt]&\quad=0-0+0-4x+10yz-0+0-3\\[4pt]&\quad=-4x+10yz-3.\end{aligned}
$$

{{< fillin
  question="Use the limit definition of partial derivatives to calculate $\partial f/\partial x$ for the function $f(x,y,z)=2x^2-4x^2y+2y^2+5xz^2-6x+3z-8.$ Enter $\tfrac{\partial f}{\partial x}.$"
  answer="4x-8xy+5z^{2}-6"
  answerDisplay="$\tfrac{\partial f}{\partial x}=4x-8xy+5z^2-6$"
  hint="Use the strategy in the preceding example."
>}}

{{< fillin
  question="For the function $f(x,y,z)=2x^2-4x^2y+2y^2+5xz^2-6x+3z-8,$ find $\partial f/\partial y$ by setting the other two variables constant and differentiating accordingly. Enter $\tfrac{\partial f}{\partial y}.$"
  answer="-4x^{2}+4y"
  answerDisplay="$\tfrac{\partial f}{\partial y}=-4x^2+4y$"
  hint="Use the strategy in the preceding example."
>}}

{{< fillin
  question="For the function $f(x,y,z)=2x^2-4x^2y+2y^2+5xz^2-6x+3z-8,$ find $\partial f/\partial z$ by setting the other two variables constant and differentiating accordingly. Enter $\tfrac{\partial f}{\partial z}.$"
  answer="10xz+3"
  answerDisplay="$\tfrac{\partial f}{\partial z}=10xz+3$"
  hint="Use the strategy in the preceding example."
>}}

### Example: Calculating Partial Derivatives for a Function of Three Variables 2

Calculate the three partial derivatives of the following functions.

a. $f(x,y,z)=\tfrac{x^2y-4xz+y^2}{x-3yz}$

b. $g(x,y,z)=\sin(x^2y-z)+\cos(x^2-yz)$

**Solution**

In each case, treat all variables as constants except the one whose partial derivative you are calculating.

a.

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=\tfrac{\partial}{\partial x}\left[\tfrac{x^2y-4xz+y^2}{x-3yz}\right]\\[4pt]&=\cfrac{\tfrac{\partial}{\partial x}(x^2y-4xz+y^2)(x-3yz)-(x^2y-4xz+y^2)\tfrac{\partial}{\partial x}(x-3yz)}{(x-3yz)^2}\\[4pt]&=\tfrac{(2xy-4z)(x-3yz)-(x^2y-4xz+y^2)(1)}{(x-3yz)^2}\\[4pt]&=\tfrac{2x^2y-6xy^2z-4xz+12yz^2-x^2y+4xz-y^2}{(x-3yz)^2}\\[4pt]&=\tfrac{x^2y-6xy^2z+12yz^2-y^2}{(x-3yz)^2}\end{aligned}
$$

$$
\begin{aligned}\tfrac{\partial f}{\partial y}&=\tfrac{\partial}{\partial y}\left[\tfrac{x^2y-4xz+y^2}{x-3yz}\right]\\[4pt]&=\cfrac{\tfrac{\partial}{\partial y}(x^2y-4xz+y^2)(x-3yz)-(x^2y-4xz+y^2)\tfrac{\partial}{\partial y}(x-3yz)}{(x-3yz)^2}\\[4pt]&=\tfrac{(x^2+2y)(x-3yz)-(x^2y-4xz+y^2)(-3z)}{(x-3yz)^2}\\[4pt]&=\tfrac{x^3-3x^2yz+2xy-6y^2z+3x^2yz-12xz^2+3y^2z}{(x-3yz)^2}\\[4pt]&=\tfrac{x^3+2xy-3y^2z-12xz^2}{(x-3yz)^2}\end{aligned}
$$

$$
\begin{aligned}\tfrac{\partial f}{\partial z}&=\tfrac{\partial}{\partial z}\left[\tfrac{x^2y-4xz+y^2}{x-3yz}\right]\\[4pt]&=\cfrac{\tfrac{\partial}{\partial z}(x^2y-4xz+y^2)(x-3yz)-(x^2y-4xz+y^2)\tfrac{\partial}{\partial z}(x-3yz)}{(x-3yz)^2}\\[4pt]&=\tfrac{(-4x)(x-3yz)-(x^2y-4xz+y^2)(-3y)}{(x-3yz)^2}\\[4pt]&=\tfrac{-4x^2+12xyz+3x^2y^2-12xyz+3y^3}{(x-3yz)^2}\\[4pt]&=\tfrac{-4x^2+3x^2y^2+3y^3}{(x-3yz)^2}\end{aligned}
$$

b.

$$
\begin{aligned}\tfrac{\partial g}{\partial x}&=\tfrac{\partial}{\partial x}\left[\sin(x^2y-z)+\cos(x^2-yz)\right]\\[4pt]&=(\cos(x^2y-z))\tfrac{\partial}{\partial x}(x^2y-z)-(\sin(x^2-yz))\tfrac{\partial}{\partial x}(x^2-yz)\\[4pt]&=2xy\cos(x^2y-z)-2x\sin(x^2-yz)\\[4pt]\tfrac{\partial g}{\partial y}&=\tfrac{\partial}{\partial y}\left[\sin(x^2y-z)+\cos(x^2-yz)\right]\\[4pt]&=(\cos(x^2y-z))\tfrac{\partial}{\partial y}(x^2y-z)-(\sin(x^2-yz))\tfrac{\partial}{\partial y}(x^2-yz)\\[4pt]&=x^2\cos(x^2y-z)+z\sin(x^2-yz)\\[4pt]\tfrac{\partial g}{\partial z}&=\tfrac{\partial}{\partial z}\left[\sin(x^2y-z)+\cos(x^2-yz)\right]\\[4pt]&=(\cos(x^2y-z))\tfrac{\partial}{\partial z}(x^2y-z)-(\sin(x^2-yz))\tfrac{\partial}{\partial z}(x^2-yz)\\[4pt]&=-\cos(x^2y-z)+y\sin(x^2-yz)\end{aligned}
$$

*Source note:* The source writes $f$ in the three derivatives of part b. The function there is $g,$ as written here.

{{< fillin
  question="Calculate $\partial f/\partial x,$ $\partial f/\partial y,$ and $\partial f/\partial z$ for the function $f(x,y,z)=\sec(x^2y)-\tan(x^3yz^2).$ Enter $\tfrac{\partial f}{\partial x}.$"
  answer="2xy\sec(x^{2}y)\tan(x^{2}y)-3x^{2}yz^{2}\sec^{2}(x^{3}yz^{2})"
  answerDisplay="$\tfrac{\partial f}{\partial x}=2xy\sec(x^2y)\tan(x^2y)-3x^2yz^2\sec^2(x^3yz^2)$"
  hint="Use the strategy in the preceding example."
>}}

{{< fillin
  question="Calculate $\partial f/\partial x,$ $\partial f/\partial y,$ and $\partial f/\partial z$ for the function $f(x,y,z)=\sec(x^2y)-\tan(x^3yz^2).$ Enter $\tfrac{\partial f}{\partial y}.$"
  answer="x^{2}\sec(x^{2}y)\tan(x^{2}y)-x^{3}z^{2}\sec^{2}(x^{3}yz^{2})"
  answerDisplay="$\tfrac{\partial f}{\partial y}=x^2\sec(x^2y)\tan(x^2y)-x^3z^2\sec^2(x^3yz^2)$"
  hint="Use the strategy in the preceding example."
>}}

{{< fillin
  question="Calculate $\partial f/\partial x,$ $\partial f/\partial y,$ and $\partial f/\partial z$ for the function $f(x,y,z)=\sec(x^2y)-\tan(x^3yz^2).$ Enter $\tfrac{\partial f}{\partial z}.$"
  answer="-2x^{3}yz\sec^{2}(x^{3}yz^{2})"
  answerDisplay="$\tfrac{\partial f}{\partial z}=-2x^3yz\sec^2(x^3yz^2)$"
  hint="Use the strategy in the preceding example."
>}}

## Higher-Order Partial Derivatives

Consider the function

$$f(x,y)=2x^3-4xy^2+5y^3-6xy+5x-4y+12.$$

Its partial derivatives are

$$\tfrac{\partial f}{\partial x}=6x^2-4y^2-6y+5\quad\text{and}\quad\tfrac{\partial f}{\partial y}=-8xy+15y^2-6x-4.$$

Each of these partial derivatives is a function of two variables, so we can calculate partial derivatives of these functions. Just as with derivatives of single-variable functions, we can call these *second-order derivatives, third-order derivatives*, and so on. In general, they are referred to as **higher-order partial derivatives**. There are four second-order partial derivatives for any function (provided they all exist):

$$\tfrac{\partial^2f}{\partial x^2}=\tfrac{\partial}{\partial x}\left[\tfrac{\partial f}{\partial x}\right],\quad\tfrac{\partial^2f}{\partial x\,\partial y}=\tfrac{\partial}{\partial x}\left[\tfrac{\partial f}{\partial y}\right],\quad\tfrac{\partial^2f}{\partial y\,\partial x}=\tfrac{\partial}{\partial y}\left[\tfrac{\partial f}{\partial x}\right],\quad\tfrac{\partial^2f}{\partial y^2}=\tfrac{\partial}{\partial y}\left[\tfrac{\partial f}{\partial y}\right].$$

An alternative notation for each is $f_{xx},$ $f_{yx},$ $f_{xy},$ and $f_{yy},$ respectively. Higher-order partial derivatives calculated with respect to different variables, such as $f_{xy}$ and $f_{yx},$ are commonly called **mixed partial derivatives**.

### Example: Calculating Second Partial Derivatives

Calculate all four second partial derivatives for the function

$$f(x,y)=xe^{-3y}+\sin(2x-5y).$$

**Solution**

To calculate $\partial^2f/\partial x^2$ and $\partial^2f/\partial y\,\partial x,$ we first calculate $\partial f/\partial x\text{:}$

$$\tfrac{\partial f}{\partial x}=e^{-3y}+2\cos(2x-5y).$$

To calculate $\partial^2f/\partial x^2,$ differentiate $\partial f/\partial x$ with respect to $x\text{:}$

$$
\begin{aligned}\tfrac{\partial^2f}{\partial x^2}&=\tfrac{\partial}{\partial x}\left[\tfrac{\partial f}{\partial x}\right]\\[4pt]&=\tfrac{\partial}{\partial x}\left[e^{-3y}+2\cos(2x-5y)\right]\\[4pt]&=-4\sin(2x-5y).\end{aligned}
$$

To calculate $\partial^2f/\partial y\,\partial x,$ differentiate $\partial f/\partial x$ with respect to $y\text{:}$

$$
\begin{aligned}\tfrac{\partial^2f}{\partial y\,\partial x}&=\tfrac{\partial}{\partial y}\left[\tfrac{\partial f}{\partial x}\right]\\[4pt]&=\tfrac{\partial}{\partial y}\left[e^{-3y}+2\cos(2x-5y)\right]\\[4pt]&=-3e^{-3y}+10\sin(2x-5y).\end{aligned}
$$

To calculate $\partial^2f/\partial x\,\partial y$ and $\partial^2f/\partial y^2,$ first calculate $\partial f/\partial y\text{:}$

$$\tfrac{\partial f}{\partial y}=-3xe^{-3y}-5\cos(2x-5y).$$

*Source note:* In the text of this solution the source writes the denominators of the two unmixed second derivatives as $dx^2$ and $dy^2.$ They are $\partial x^2$ and $\partial y^2,$ as in its displayed equations.

To calculate $\partial^2f/\partial x\,\partial y,$ differentiate $\partial f/\partial y$ with respect to $x\text{:}$

$$
\begin{aligned}\tfrac{\partial^2f}{\partial x\,\partial y}&=\tfrac{\partial}{\partial x}\left[\tfrac{\partial f}{\partial y}\right]\\[4pt]&=\tfrac{\partial}{\partial x}\left[-3xe^{-3y}-5\cos(2x-5y)\right]\\[4pt]&=-3e^{-3y}+10\sin(2x-5y).\end{aligned}
$$

To calculate $\partial^2f/\partial y^2,$ differentiate $\partial f/\partial y$ with respect to $y\text{:}$

$$
\begin{aligned}\tfrac{\partial^2f}{\partial y^2}&=\tfrac{\partial}{\partial y}\left[\tfrac{\partial f}{\partial y}\right]\\[4pt]&=\tfrac{\partial}{\partial y}\left[-3xe^{-3y}-5\cos(2x-5y)\right]\\[4pt]&=9xe^{-3y}-25\sin(2x-5y).\end{aligned}
$$

{{< fillin
  question="Calculate the second partial derivatives for the function $f(x,y)=\sin(3x-2y)+\cos(x+4y).$ Enter $\tfrac{\partial^2f}{\partial x^2}.$"
  answer="-9\sin(3x-2y)-\cos(x+4y)"
  answerDisplay="$\tfrac{\partial^2f}{\partial x^2}=-9\sin(3x-2y)-\cos(x+4y)$"
  hint="Follow the same steps as in the previous example."
>}}

{{< fillin
  question="Calculate the second partial derivatives for the function $f(x,y)=\sin(3x-2y)+\cos(x+4y).$ Enter $\tfrac{\partial^2f}{\partial x\,\partial y}.$"
  answer="6\sin(3x-2y)-4\cos(x+4y)"
  answerDisplay="$\tfrac{\partial^2f}{\partial x\,\partial y}=6\sin(3x-2y)-4\cos(x+4y)$"
  hint="Follow the same steps as in the previous example."
>}}

{{< fillin
  question="Calculate the second partial derivatives for the function $f(x,y)=\sin(3x-2y)+\cos(x+4y).$ Enter $\tfrac{\partial^2f}{\partial y^2}.$"
  answer="-4\sin(3x-2y)-16\cos(x+4y)"
  answerDisplay="$\tfrac{\partial^2f}{\partial y^2}=-4\sin(3x-2y)-16\cos(x+4y)$"
  hint="Follow the same steps as in the previous example."
>}}

At this point we should notice that, in both the preceding example and the checkpoint, it was true that $\partial^2f/\partial x\,\partial y=\partial^2f/\partial y\,\partial x.$ Under certain conditions, this is always true. In fact, it is a direct consequence of the following theorem.

{{< callout type="info" >}}
**Equality of Mixed Partial Derivatives (Clairaut’s Theorem)**

Suppose that $f(x,y)$ is defined on an open disk $D$ that contains the point $(a,b).$ If the functions $f_{xy}$ and $f_{yx}$ are continuous on $D,$ then $f_{xy}=f_{yx}.$
{{< /callout >}}

Clairaut’s theorem guarantees that as long as mixed second-order derivatives are continuous, the order in which we choose to differentiate the functions (i.e., which variable goes first, then second, and so on) does not matter. It can be extended to higher-order derivatives as well. The proof of Clairaut’s theorem can be found in most advanced calculus books.

Two other second-order partial derivatives can be calculated for any function $f(x,y).$ The partial derivative $f_{xx}$ is equal to the partial derivative of $f_x$ with respect to $x,$ and $f_{yy}$ is equal to the partial derivative of $f_y$ with respect to $y.$

## Partial Differential Equations

In [Introduction to Differential Equations](/math/calculus-volume-2/04-introduction-to-differential-equations/), we studied differential equations in which the unknown function had one independent variable. A **partial differential equation** is an equation that involves an unknown function of more than one independent variable and one or more of its partial derivatives. Examples of partial differential equations are

$$u_t=c^2(u_{xx}+u_{yy})$$

(heat equation in two dimensions)

$$u_{tt}=c^2(u_{xx}+u_{yy})$$

(wave equation in two dimensions)

$$u_{xx}+u_{yy}=0$$

(Laplace’s equation in two dimensions)

In the first two equations, the unknown function $u$ has three independent variables—$t,$ $x,$ and $y$—and $c$ is an arbitrary constant. The independent variables $x$ and $y$ are considered to be spatial variables, and the variable $t$ represents time. In Laplace’s equation, the unknown function $u$ has two independent variables $x$ and $y.$

### Example: A Solution to the Wave Equation

Verify that

$$u(x,y,t)=5\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)$$

is a solution to the wave equation

$$u_{tt}=4(u_{xx}+u_{yy}).$$

**Solution**

First, we calculate $u_{tt},$ $u_{xx},$ and $u_{yy}\text{:}$

$$
\begin{aligned}u_{tt}&=\tfrac{\partial}{\partial t}\left[\tfrac{\partial u}{\partial t}\right]\\[4pt]&=\tfrac{\partial}{\partial t}\left[5\sin(3\pi x)\sin(4\pi y)(-10\pi\sin(10\pi t))\right]\\[4pt]&=\tfrac{\partial}{\partial t}\left[-50\pi\sin(3\pi x)\sin(4\pi y)\sin(10\pi t)\right]\\[4pt]&=-500\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\\[4pt]u_{xx}&=\tfrac{\partial}{\partial x}\left[\tfrac{\partial u}{\partial x}\right]\\[4pt]&=\tfrac{\partial}{\partial x}\left[15\pi\cos(3\pi x)\sin(4\pi y)\cos(10\pi t)\right]\\[4pt]&=-45\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\\[4pt]u_{yy}&=\tfrac{\partial}{\partial y}\left[\tfrac{\partial u}{\partial y}\right]\\[4pt]&=\tfrac{\partial}{\partial y}\left[5\sin(3\pi x)(4\pi\cos(4\pi y))\cos(10\pi t)\right]\\[4pt]&=\tfrac{\partial}{\partial y}\left[20\pi\sin(3\pi x)\cos(4\pi y)\cos(10\pi t)\right]\\[4pt]&=-80\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t).\end{aligned}
$$

Next, we substitute each of these into the right-hand side of the wave equation and simplify:

$$
\begin{aligned}4(u_{xx}+u_{yy})&=4\bigl(-45\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\\[4pt]&\qquad{}+{-80}\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\bigr)\\[4pt]&=4\left(-125\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\right)\\[4pt]&=-500\pi^2\sin(3\pi x)\sin(4\pi y)\cos(10\pi t)\\[4pt]&=u_{tt}.\end{aligned}
$$

This verifies the solution.

{{< fillin
  question="Verify that $u(x,y,t)=2\sin(\tfrac{x}{3})\sin(\tfrac{y}{4})e^{-25t/16}$ is a solution to the heat equation $u_t=9(u_{xx}+u_{yy}).$ Enter $u_t.$"
  answer="-\frac{25}{8}\sin(\frac{x}{3})\sin(\frac{y}{4})e^{-\frac{25t}{16}}"
  answerDisplay="$u_t=-\tfrac{25}{8}\sin(\tfrac{x}{3})\sin(\tfrac{y}{4})e^{-25t/16}$"
  hint="Calculate the partial derivatives and substitute into the right-hand side."
>}}

{{< fillin
  question="Verify that $u(x,y,t)=2\sin(\tfrac{x}{3})\sin(\tfrac{y}{4})e^{-25t/16}$ is a solution to the heat equation $u_t=9(u_{xx}+u_{yy}).$ Enter $u_{xx}.$"
  answer="-\frac{2}{9}\sin(\frac{x}{3})\sin(\frac{y}{4})e^{-\frac{25t}{16}}"
  answerDisplay="$u_{xx}=-\tfrac29\sin(\tfrac{x}{3})\sin(\tfrac{y}{4})e^{-25t/16}$"
  hint="Calculate the partial derivatives and substitute into the right-hand side."
>}}

To complete the check, calculate $u_{yy}$ in the same way. Each of $u_t,$ $u_{xx},$ and $u_{yy}$ is a constant multiple of $u,$ and $9$ times the sum of the constants for $u_{xx}$ and $u_{yy}$ equals the constant for $u_t.$ Therefore, $u$ satisfies the heat equation.

Since the solution to the two-dimensional heat equation is a function of three variables, it is not easy to create a visual representation of the solution. We can graph the solution for fixed values of $t,$ which amounts to snapshots of the heat distributions at fixed times. These snapshots show how the heat is distributed over a two-dimensional surface as time progresses. The graph of the preceding solution at time $t=0$ appears in the following figure. As time progresses, the extremes level out, approaching zero as $t$ approaches infinity.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = 2 sin(x/3) sin(y/4) in a box frame, for x from −20 to 20 and y from −26 to 26: rows of rounded hills that rise to 2 and hollows that sink to −2, alternating in both directions like an egg carton.","unit":20,"projection":{"x":[-21.4,0.38],"y":[56,0.225],"z":[90,1.1]},"boxes":[{"from":[-20,-26,-2],"to":[20,26,2],"hidden":"dashed","ticks":[{"edge":"*00","step":10,"along":"-y","label":"x"},{"edge":"1*0","step":20,"from":-20,"to":20,"along":"x","label":"y"},{"edge":"00*","step":1,"along":"-x"},{"edge":"1*0","step":5,"from":-25,"to":25,"along":"x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"2sin(u/3)sin(v/4)","u":[-20,20],"v":[-26,26],"samples":[120,120],"mesh":[32,32],"inside":0.22}]}
{{< /apfigure >}}

If we consider the heat equation in one dimension, then it is possible to graph the solution over time. The heat equation in one dimension becomes

$$u_t=c^2u_{xx},$$

where $c^2$ represents the thermal diffusivity of the material in question. A solution of this differential equation can be written in the form

$$u_m(x,t)=e^{-\pi^2m^2c^2t}\sin(m\pi x)$$

where $m$ is any positive integer. A graph of this solution using $m=1$ appears in the figure below, where the initial temperature distribution over a wire of length $1$ is given by $u(x,0)=\sin\pi x.$ Notice that as time progresses, the wire cools off. This is seen because, from left to right, the highest temperature (which occurs in the middle of the wire) decreases.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface u(x, t) = e^(−0.003π²t) sin(πx) in a box frame, for x from 0 to 1 and t from 0 to 100. Along the edge t = 0 it is an arch that rises from 0 at x = 0 to 1 at x = 0.5 and returns to 0 at x = 1. As t increases the arch sinks toward 0, and the edges x = 0 and x = 1 stay at height 0.","unit":20,"projection":{"x":[213,9.2],"y":[-24.4,0.1],"z":[90,11.2]},"boxes":[{"from":[0,0,0],"to":[1,100,1],"hidden":"dashed","omit":["11*","1*1","*11"],"ticks":[{"edge":"1*0","step":20,"along":"x","label":"t"},{"edge":"*10","step":0.25,"along":"y","label":"x"},{"edge":"10*","step":0.25,"along":"-y","label":"u"},{"edge":"1*0","step":10,"along":"x","labels":false,"length":2.5},{"edge":"*10","step":0.125,"along":"y","labels":false,"length":2.5},{"edge":"10*","step":0.125,"along":"-y","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"e^(-0.0296088v)*sin(pi*u)","u":[0,1],"v":[0,100],"samples":[60,100],"mesh":[16,20],"inside":0.22}]}
{{< /apfigure >}}

*Graph of a solution of the heat equation in one dimension over time.*

*Source note:* The source numbers the vertical axis from $0$ to $12.5.$ The initial temperature stated in the text, $\sin\pi x,$ is never greater than $1,$ so the axis here runs from $0$ to $1.$

### Student Project: Lord Kelvin and the Age of Earth

During the late 1800s, the scientists of the new field of geology were coming to the conclusion that Earth must be “millions and millions” of years old. At about the same time, Charles Darwin had published his treatise on evolution. Darwin’s view was that evolution needed many millions of years to take place, and he made a bold claim that the Weald chalk fields, where important fossils were found, were the result of $300$ million years of erosion.

At that time, eminent physicist William Thomson (Lord Kelvin) used an important partial differential equation, known as the *heat diffusion equation*, to estimate the age of Earth by determining how long it would take Earth to cool from molten rock to what we had at that time. His conclusion was a range of $20$ to $400$ million years, but most likely about $50$ million years. For many decades, the proclamations of this irrefutable icon of science did not sit well with geologists or with Darwin.

Read Kelvin’s [paper](http://www.openstax.org/l/20_KelEarthAge) on estimating the age of the Earth.

Kelvin made reasonable assumptions based on what was known in his time, but he also made several assumptions that turned out to be wrong. One incorrect assumption was that Earth is solid and that the cooling was therefore via conduction only, hence justifying the use of the diffusion equation. But the most serious error was a forgivable one—omission of the fact that Earth contains radioactive elements that continually supply heat beneath Earth’s mantle. The discovery of radioactivity came near the end of Kelvin’s life and he acknowledged that his calculation would have to be modified.

Kelvin used the simple one-dimensional model applied only to Earth’s outer shell, and derived the age from graphs and the roughly known temperature gradient near Earth’s surface. Let’s take a look at a more appropriate version of the diffusion equation in radial coordinates, which has the form

$$\tfrac{\partial T}{\partial t}=K\left[\tfrac{\partial^2T}{\partial r^2}+\tfrac2r\tfrac{\partial T}{\partial r}\right].$$

*Source note:* The source prints the denominator of the second derivative as $\partial^2r.$ It is $\partial r^2,$ as the source writes it in the equations that follow.

Here, $T(r,t)$ is temperature as a function of $r$ (measured from the center of Earth) and time $t.$ $K$ is the heat conductivity—for molten rock, in this case. The standard method of solving such a partial differential equation is by separation of variables, where we express the solution as the product of functions containing each variable separately. In this case, we would write the temperature as

$$T(r,t)=R(r)f(t).$$

1. Substitute this form into the diffusion equation above and, noting that $f(t)$ is constant with respect to distance $(r)$ and $R(r)$ is constant with respect to time $(t),$ show that

   $$\tfrac1f\tfrac{\partial f}{\partial t}=\tfrac KR\left[\tfrac{\partial^2R}{\partial r^2}+\tfrac2r\tfrac{\partial R}{\partial r}\right].$$

2. This equation represents the separation of variables we want. The left-hand side is only a function of $t$ and the right-hand side is only a function of $r,$ and they must be equal for all values of $r$ and $t.$ Therefore, they both must be equal to a constant. Let’s call that constant $-\lambda^2.$ (The convenience of this choice is seen on substitution.) So, we have

   $$\tfrac1f\tfrac{\partial f}{\partial t}=-\lambda^2\quad\text{and}\quad\tfrac KR\left[\tfrac{\partial^2R}{\partial r^2}+\tfrac2r\tfrac{\partial R}{\partial r}\right]=-\lambda^2.$$

   Now, we can verify through direct substitution for each equation that the solutions are $f(t)=Ae^{-\lambda^2t}$ and $R(r)=B\left(\tfrac{\sin\alpha r}{r}\right)+C\left(\tfrac{\cos\alpha r}{r}\right),$ where $\alpha=\lambda/\sqrt K.$ Note that $f(t)=Ae^{+\lambda^2t}$ is also a valid solution, so we could have chosen $+\lambda^2$ for our constant. Can you see why it would not be valid for this case as time increases?

   *Source note:* The source prints the exponent of the second solution as $+\lambda n^2t.$ The choice of $+\lambda^2$ for the constant gives $+\lambda^2t.$

3. Let’s now apply boundary conditions.

   a. The temperature must be finite at the center of Earth, $r=0.$ Which of the two constants, $B$ or $C,$ must therefore be zero to keep $R$ finite at $r=0?$ (Recall that $\sin(\alpha r)/r\to\alpha$ as $r\to0,$ but $\cos(\alpha r)/r$ behaves very differently.)

   b. Kelvin argued that when magma reaches Earth’s surface, it cools very rapidly. A person can often touch the surface within weeks of the flow. Therefore, the surface reached a moderate temperature very early and remained nearly constant at a surface temperature $T_s.$ For simplicity, let’s set $T=0$ at $r=R_E$ and find $\alpha$ such that this is the temperature there for all time $t.$ (Kelvin took the value to be $300\ \text{K}\approx80^\circ\text{F}.$ We can add this $300\ \text{K}$ constant to our solution later.) For this to be true, the sine argument must be zero at $r=R_E.$ Note that $\alpha$ has an infinite series of values that satisfies this condition. Each value of $\alpha$ represents a valid solution (each with its own value for $A).$ The total or general solution is the sum of all these solutions.

   c. At $t=0,$ we assume that all of Earth was at an initial hot temperature $T_0$ (Kelvin took this to be about $7{,}000\ \text{K}.)$ The application of this boundary condition involves the more advanced application of Fourier coefficients. As noted in part b, each value of $\alpha_n$ represents a valid solution, and the general solution is a sum of all these solutions. This results in a series solution:

   $$T(r,t)=\left(\tfrac{2T_0R_E}{\pi}\right)\sum_n\tfrac{(-1)^{n-1}}{n}e^{-\lambda_n^2t}\tfrac{\sin(\alpha_nr)}{r},\quad\text{where }\alpha_n=n\pi/R_E.$$

Note how the values of $\alpha_n$ come from the boundary condition applied in part b. The term $\tfrac{(-1)^{n-1}}{n}$ is the constant $A_n$ for each term in the series, determined from applying the Fourier method. Letting $\beta=\tfrac{\pi}{R_E},$ examine the first few terms of this solution shown here and note how $\lambda^2$ in the exponential causes the higher terms to decrease quickly as time progresses:

$$T(r,t)=\tfrac{2T_0R_E}{\pi r}\left(\begin{aligned}&e^{-K\beta^2t}(\sin\beta r)-\tfrac12e^{-4K\beta^2t}(\sin2\beta r)+\tfrac13e^{-9K\beta^2t}(\sin3\beta r)\\[4pt]&\quad-\tfrac14e^{-16K\beta^2t}(\sin4\beta r)+\tfrac15e^{-25K\beta^2t}(\sin5\beta r)\ldots\end{aligned}\right).$$

*Source note:* The source omits the factor $2$ in front of both forms of the series. Without it, the series at $t=0$ adds up to $T_0/2,$ not to the initial temperature $T_0.$ The source also prints the exponent in the series as $-\lambda n^2t$ and drops the parentheses around $-1$ in the constant $A_n.$

Near time $t=0,$ many terms of the solution are needed for accuracy; as $t$ increases, fewer terms make a significant contribution. Kelvin only needed to look at the solution near Earth’s surface (the figure below) and, after a long time, determine what time best yielded the estimated temperature gradient known during his era ($1^\circ\text{F}$ increase per $50$ ft). He simply chose a range of times with a gradient close to this value. In the figure below, the solutions are plotted and scaled, with the $300$-K surface temperature added. Note that the center of Earth would be relatively cool. At the time, it was thought Earth must be solid.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): temperature in kelvins against the fraction of Earth’s radius, from 0 to 1. Three curves, for 20, 50, and 200 million years, start at about 1,515, 1,403, and 1,200 at the center, fall slowly at first and then more steeply, and meet at 300 at the surface.","caption":"(a)","xLabel":"","yLabel":"","xMin":0,"xMax":1.08,"yMin":0,"yMax":1700,"xUnit":290,"yUnit":0.2,"grid":true,"xTickStep":0.2,"yTickStep":200,"xGridStep":0.2,"yGridStep":200,"tickLabels":true,"functions":[{"f":"300+1215sin(pi*x)/(pi*x)","from":0.0005,"to":1,"arrows":false},{"f":"300+1103sin(pi*x)/(pi*x)","from":0.0005,"to":1,"arrows":false},{"f":"300+900sin(pi*x)/(pi*x)","from":0.0005,"to":1,"arrows":false}],"segments":[{"from":[0.5,1500],"to":[0.225,1417]},{"from":[0.6,1300],"to":[0.372,1168]},{"from":[0.2,740],"to":[0.392,990]}],"texts":[{"at":[0.51,1475],"text":"20 million years","knockout":true},{"at":[0.61,1275],"text":"50 million years","knockout":true},{"at":[0.06,675],"text":"200 million years","knockout":true},{"at":[0.03,1610],"text":"Temperature (K)"},{"at":[0.3,-210],"text":"Fraction of Earth’s radius"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): temperature in kelvins against the fraction of Earth’s radius, on an axis from 0.999 to 1. Three straight falling lines run from 0.99909 to 1. The line for 20 million years is the steepest, from 351.5 down to 288; the line for 50 million years falls from 349.4 to 292; the line for 200 million years is the least steep, from 343.8 to 296.4.","caption":"(b)","xLabel":"","yLabel":"","xMin":0.999,"xMax":1.00004,"yMin":280,"yMax":366,"xUnit":240000,"yUnit":4,"grid":true,"xTickStep":0.0002,"yTickStep":10,"xGridStep":0.0002,"yGridStep":10,"tickLabels":"y","xMarks":[{"at":0.999,"label":"0.999","italic":false},{"at":0.9992,"label":"0.9992","italic":false},{"at":0.9994,"label":"0.9994","italic":false},{"at":0.9996,"label":"0.9996","italic":false},{"at":0.9998,"label":"0.9998","italic":false},{"at":1.0,"label":"1","italic":false}],"segments":[{"from":[0.99909,351.5],"to":[1,288]},{"from":[0.99909,349.4],"to":[1,292]},{"from":[0.99909,343.8],"to":[1,296.4]}],"texts":[{"at":[1.00002,287],"text":"20 million years"},{"at":[1.00002,291.6],"text":"50 million years"},{"at":[1.00002,296.2],"text":"200 million years"},{"at":[0.99903,362],"text":"Temperature (K)"},{"at":[0.99926,269.5],"text":"Fraction of Earth’s radius"}]}
{{< /apfigure >}}

*Temperature versus radial distance from the center of Earth. (a) Kelvin’s results, plotted to scale. (b) A close-up of the results at a depth of $4.0$ mi below Earth’s surface.*

*Source note:* The source titles the horizontal axis of graph (b) “4.0 miles below Earth’s Radius.” The axis shows the fraction of Earth’s radius, as in graph (a), over the last $4.0$ miles below the surface. The source’s two graphs do not agree with each other: the lines in graph (b) are much steeper than the curves in graph (a) are near the surface, and they do not end at the $300$ K where those curves end.

*Source note:* In the paragraph before these graphs, the source says that after merely thousands of years only the first few terms make a significant contribution. The factor $e^{-n^2K\beta^2t}$ does not cut the series off so soon: for rock, $K$ is about $10^{-6}\ \text{m}^2/\text{s},$ so $K\beta^2t$ is only about $0.0002$ at $20$ million years, and dozens of terms still count.

**Epilog**

On May 20, 1904, physicist Ernest Rutherford spoke at the Royal Institution to announce a revised calculation that included the contribution of radioactivity as a source of Earth’s heat. In Rutherford’s own words:

“I came into the room, which was half-dark, and presently spotted Lord Kelvin in the audience, and realised that I was in for trouble at the last part of my speech dealing with the age of the Earth, where my views conflicted with his. To my relief, Kelvin fell fast asleep, but as I came to the important point, I saw the old bird sit up, open an eye and cock a baleful glance at me.

Then a sudden inspiration came, and I said Lord Kelvin had limited the age of the Earth, *provided no new source* [*of heat*] *was discovered*. That prophetic utterance referred to what we are now considering tonight, radium! Behold! The old boy beamed upon me.”

Rutherford calculated an age for Earth of about $500$ million years. Today’s accepted value of Earth’s age is about $4.6$ billion years.

## Key concepts

- A partial derivative is a derivative involving a function of more than one independent variable.
- To calculate a partial derivative with respect to a given variable, treat all the other variables as constants and use the usual differentiation rules.
- Higher-order partial derivatives can be calculated in the same way as higher-order derivatives.

## Key equations

| Name | Equation |
| :--- | :--- |
| Partial derivative of $f$ with respect to $x$ | $\tfrac{\partial f}{\partial x}=\lim_{h\to0}\tfrac{f(x+h,y)-f(x,y)}{h}$ |
| Partial derivative of $f$ with respect to $y$ | $\tfrac{\partial f}{\partial y}=\lim_{k\to0}\tfrac{f(x,y+k)-f(x,y)}{k}$ |

## Key terms

- **higher-order partial derivatives** — second-order or higher partial derivatives, regardless of whether they are mixed partial derivatives
- **mixed partial derivatives** — second-order or higher partial derivatives, in which at least two of the differentiations are with respect to different variables
- **partial derivative** — a derivative of a function of more than one independent variable in which all the variables but one are held constant
- **partial differential equation** — an equation that involves an unknown function of more than one independent variable and one or more of its partial derivatives

## Practice

### Calculate the partial derivatives of a function of two variables

{{< fillin
  question="Calculate the partial derivative using the limit definitions only: $\tfrac{\partial z}{\partial y}$ for $z=x^2-3xy+y^2.$"
  answer="-3x+2y"
  answerDisplay="$\tfrac{\partial z}{\partial y}=-3x+2y$"
  hint="Replace $y$ with $y+k,$ subtract $z,$ and divide by $k$ before you let $k$ approach $0.$"
>}}

{{< fillin
  question="Find $\lim_{\Delta y\to0}\tfrac{f(x,y+\Delta y)-f(x,y)}{\Delta y}$ for $f(x,y)=-7x-2xy+7y.$"
  answer="-2x+7"
  answerDisplay="$\tfrac{\partial f}{\partial y}=-2x+7$"
  hint="Which partial derivative does this limit define?"
>}}

{{< fillin
  question="Find $\lim_{\Delta x\to0}\tfrac{\Delta f}{\Delta x}=\lim_{\Delta x\to0}\tfrac{f(x+\Delta x,y)-f(x,y)}{\Delta x}$ for $f(x,y)=\sin(xy).$"
  answer="y\cos(xy)"
  answerDisplay="$\tfrac{\partial f}{\partial x}=y\cos xy$"
  hint="Decide which partial derivative the limit defines, then use the chain rule."
>}}

For the next three exercises, calculate the sign of the partial derivative using this graph of the surface $z=f(x,y).$

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = f(x, y) in a box frame, for x and y from −2 to 2 and z from −1 to 7: a bowl that opens upward, lowest over the middle of the square and highest over its four corners.","unit":20,"projection":{"x":[-13.7,3.28],"y":[29.7,2.12],"z":[90,0.8]},"boxes":[{"from":[-2,-2,-1],"to":[2,2,7],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"along":"-y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"00*","step":2,"from":0,"to":6,"along":"-x","label":"z"}]}],"surfaces":[{"x":"u","y":"v","z":"u^2+v^2-1","u":[-2,2],"v":[-2,2],"samples":[80,80],"mesh":[16,16],"inside":0.22}]}
{{< /apfigure >}}

{{< multiplechoice
  question="What is the sign of the partial derivative $f_x(-1,1)$ for the surface in the graph above?"
  answer="negative"
  hint="Find the point over $(-1,1),$ hold $y$ fixed, and move in the direction of increasing $x.$ Does the surface rise, fall, or neither?"
>}}
positive
negative
zero
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the sign of the partial derivative $f_y(-1,1)$ for the surface in the graph above?"
  answer="positive"
  hint="Find the point over $(-1,1),$ hold $x$ fixed, and move in the direction of increasing $y.$ Does the surface rise, fall, or neither?"
>}}
positive
negative
zero
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the sign of the partial derivative $f_x(0,0)$ for the surface in the graph above?"
  answer="zero"
  hint="Find the point over $(0,0),$ hold $y$ fixed, and move in the direction of increasing $x.$ Does the surface rise, fall, or neither?"
>}}
positive
negative
zero
{{< /multiplechoice >}}

{{< fillin
  question="Calculate the partial derivative $\tfrac{\partial z}{\partial y}$ for $z=\sin(3x)\cos(3y).$"
  answer="-3\sin(3x)\sin(3y)"
  answerDisplay="$\tfrac{\partial z}{\partial y}=-3\sin(3x)\sin(3y)$"
  hint="One of the two factors is a constant here."
>}}

{{< fillin
  question="Calculate the partial derivatives $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}$ for $z=\ln(x^6+y^4).$ Enter $\tfrac{\partial z}{\partial x}.$"
  answer="\frac{6x^{5}}{x^{6}+y^{4}}"
  answerDisplay="$\tfrac{\partial z}{\partial x}=\tfrac{6x^5}{x^6+y^4}$"
  hint="Use the chain rule with the natural logarithm as the outside function."
>}}

{{< fillin
  question="Calculate the partial derivatives $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}$ for $z=\ln(x^6+y^4).$ Enter $\tfrac{\partial z}{\partial y}.$"
  answer="\frac{4y^{3}}{x^{6}+y^{4}}"
  answerDisplay="$\tfrac{\partial z}{\partial y}=\tfrac{4y^3}{x^6+y^4}$"
  hint="Use the chain rule with the natural logarithm as the outside function."
>}}

{{< fillin
  question="Let $z=e^{xy}.$ Find $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}.$ Enter $\tfrac{\partial z}{\partial x}.$"
  answer="ye^{xy}"
  answerDisplay="$\tfrac{\partial z}{\partial x}=ye^{xy}$"
  hint="Use the chain rule. What is the derivative of the exponent with respect to $x?$"
>}}

{{< fillin
  question="Let $z=e^{xy}.$ Find $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}.$ Enter $\tfrac{\partial z}{\partial y}.$"
  answer="xe^{xy}"
  answerDisplay="$\tfrac{\partial z}{\partial y}=xe^{xy}$"
  hint="Use the chain rule. What is the derivative of the exponent with respect to $y?$"
>}}

{{< fillin
  question="Let $z=\tan(2x-y).$ Find $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}.$ Enter $\tfrac{\partial z}{\partial x}.$"
  answer="2\sec^{2}(2x-y)"
  answerDisplay="$\tfrac{\partial z}{\partial x}=2\sec^2(2x-y)$"
  hint="Differentiate the tangent, then multiply by the derivative of the inside function with respect to $x.$"
>}}

{{< fillin
  question="Let $z=\tan(2x-y).$ Find $\tfrac{\partial z}{\partial x}$ and $\tfrac{\partial z}{\partial y}.$ Enter $\tfrac{\partial z}{\partial y}.$"
  answer="-\sec^{2}(2x-y)"
  answerDisplay="$\tfrac{\partial z}{\partial y}=-\sec^2(2x-y)$"
  hint="Differentiate the tangent, then multiply by the derivative of the inside function with respect to $y.$"
>}}

{{< fillin
  question="Let $f(x,y)=\arctan\left(\tfrac{y}{x}\right).$ Evaluate $f_x(2,-2)$ and $f_y(2,-2).$ Enter the values in that order, separated by commas."
  answer="\frac{1}{4},\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$f_x(2,-2)=\tfrac14,$ $f_y(2,-2)=\tfrac14$"
  hint="Differentiate first, holding the other variable constant, and substitute the point last."
>}}

{{< fillin
  question="Find $\tfrac{\partial z}{\partial x}$ at $(0,1)$ for $z=e^{-x}\cos(y).$ Enter the exact value."
  answer="-\cos(1)"
  answerForm="exact"
  answerDisplay="$\tfrac{\partial z}{\partial x}=-\cos(1)$"
  hint="Treat $\cos(y)$ as a constant when you differentiate, then substitute the point."
>}}

{{< fillin
  question="Express the volume of a right circular cylinder as a function of two variables: its radius $r$ and its height $h.$ Enter $V(r,h).$"
  answer="\pi r^{2}h"
  answerDisplay="$V(r,h)=\pi r^2h$"
  hint="Multiply the area of the base by the height."
>}}

{{< fillin
  question="The volume $V$ of a right circular cylinder is a function of its radius $r$ and its height $h.$ Show that the rate of change of the volume of the cylinder with respect to its radius is the product of its circumference multiplied by its height. Enter $\tfrac{\partial V}{\partial r}.$"
  answer="2\pi rh"
  answerDisplay="$\tfrac{\partial V}{\partial r}=2\pi rh$"
  hint="Write the volume formula and differentiate it with $h$ held constant."
>}}

{{< fillin
  question="The volume $V$ of a right circular cylinder is a function of its radius $r$ and its height $h.$ Show that the rate of change of the volume of the cylinder with respect to its height is equal to the area of the circular base. Enter $\tfrac{\partial V}{\partial h}.$"
  answer="\pi r^{2}"
  answerDisplay="$\tfrac{\partial V}{\partial h}=\pi r^2$"
  hint="Write the volume formula and differentiate it with $r$ held constant."
>}}

{{< fillin
  question="A Cobb-Douglas production function is $f(x,y)=200x^{0.7}y^{0.3},$ where $x$ and $y$ represent the amount of labor and capital available. Let $x=500$ and $y=1{,}000.$ Find $\tfrac{\partial f}{\partial x}$ and $\tfrac{\partial f}{\partial y}$ at these values, which represent the marginal productivity of labor and capital, respectively. Enter $\tfrac{\partial f}{\partial x},$ rounded to two decimal places."
  answer="172.36"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial f}{\partial x}\approx172.36$ at $(500,1{,}000)$"
  hint="Use the power rule with $y$ held constant, and round only at the end."
>}}

{{< fillin
  question="A Cobb-Douglas production function is $f(x,y)=200x^{0.7}y^{0.3},$ where $x$ and $y$ represent the amount of labor and capital available. Let $x=500$ and $y=1{,}000.$ Find $\tfrac{\partial f}{\partial x}$ and $\tfrac{\partial f}{\partial y}$ at these values, which represent the marginal productivity of labor and capital, respectively. Enter $\tfrac{\partial f}{\partial y},$ rounded to two decimal places."
  answer="36.93"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial f}{\partial y}\approx36.93$ at $(500,1{,}000)$"
  hint="Use the power rule with $x$ held constant, and round only at the end."
>}}

{{< fillin
  question="Given $f(x,y)=x^2+x-3xy+y^3-5,$ find all points at which $f_x=f_y=0$ simultaneously. Enter the points $(x,y),$ separated by commas."
  answer="(\frac{1}{4},\frac{1}{2}),(1,1)"
  answerMode="unordered"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac14,\tfrac12\right),$ $(1,1)$"
  hint="Solve $f_y=0$ for $x$ in terms of $y,$ and substitute into $f_x=0.$"
>}}

{{< fillin
  question="Given $f(x,y)=y^3-3yx^2-3y^2-3x^2+1,$ find all points on $f$ at which $f_x=f_y=0$ simultaneously. Enter the points $(x,y),$ separated by commas."
  answer="(0,0),(0,2),(\sqrt{3},-1),(-\sqrt{3},-1)"
  answerMode="unordered"
  answerForm="simplified-radical"
  answerDisplay="$(0,0),$ $(0,2),$ $(\sqrt3,-1),$ $(-\sqrt3,-1)$"
  hint="Factor $f_x.$ Each factor gives a case to substitute into $f_y=0.$"
>}}

### Calculate the partial derivatives of a function of more than two variables

{{< fillin
  question="Given $f(x,y,z)=2\sin(x+y),$ find $f_x(0,\tfrac{\pi}{2},-4),$ $f_y(0,\tfrac{\pi}{2},-4),$ and $f_z(0,\tfrac{\pi}{2},-4).$ Enter the values in that order, separated by commas."
  answer="0,0,0"
  answerForm="decimal"
  answerDisplay="$f_x=0,$ $f_y=0,$ $f_z=0$"
  hint="Find each partial derivative as a function first. Which of the three variables does the formula contain?"
>}}

{{< fillin
  question="The law of cosines can be thought of as a function of three variables. Let $x$ and $y$ be two sides of any triangle, and let $\theta$ be the included angle between the two sides. Then, $F(x,y,\theta)=x^2+y^2-2xy\cos\theta$ gives the square of the third side of the triangle. Find $\tfrac{\partial F}{\partial\theta}$ and $\tfrac{\partial F}{\partial x}$ when $x=2,$ $y=3,$ and $\theta=\tfrac{\pi}{6}.$ Enter $\tfrac{\partial F}{\partial\theta}.$"
  answer="6"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial F}{\partial\theta}=6$"
  hint="Hold $x$ and $y$ constant. Only one term of $F$ contains $\theta.$"
>}}

{{< fillin
  question="The law of cosines can be thought of as a function of three variables. Let $x$ and $y$ be two sides of any triangle, and let $\theta$ be the included angle between the two sides. Then, $F(x,y,\theta)=x^2+y^2-2xy\cos\theta$ gives the square of the third side of the triangle. Find $\tfrac{\partial F}{\partial\theta}$ and $\tfrac{\partial F}{\partial x}$ when $x=2,$ $y=3,$ and $\theta=\tfrac{\pi}{6}.$ Enter the exact value of $\tfrac{\partial F}{\partial x}.$"
  answer="4-3\sqrt{3}"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\tfrac{\partial F}{\partial x}=4-3\sqrt3$"
  hint="Hold $y$ and $\theta$ constant, so that $\cos\theta$ is part of a coefficient."
>}}

{{< fillin
  question="Given $f(x,y,z)=xyz,$ find $f_{xyy},$ $f_{yxy},$ and $f_{yyx}.$ Enter $f_{xyy}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$f_{xyy}=0$"
  hint="Differentiate one variable at a time, in the order of the subscripts."
>}}

{{< fillin
  question="Let $f(x,y,z)=x^2y^3z-3xy^2z^3+5x^2z-y^3z.$ Find $f_{xyz}.$"
  answer="6y^{2}x-18yz^{2}"
  answerDisplay="$f_{xyz}=6y^2x-18yz^2$"
  hint="Differentiate with respect to $x,$ then $y,$ then $z.$ At each step, drop the terms that do not contain the variable."
>}}

### Determine the higher-order derivatives of a function of two variables

{{< fillin
  question="Find the indicated higher-order partial derivative: $f_{xy}$ for $z=\ln(x-y).$"
  answer="\frac{1}{(x-y)^{2}}"
  answerDisplay="$f_{xy}=\tfrac{1}{(x-y)^2}$"
  hint="Find $f_x$ first and write it as a power of $x-y.$"
>}}

{{< fillin
  question="Let $z=x^2+3xy+2y^2.$ Find $\tfrac{\partial^2z}{\partial x^2}$ and $\tfrac{\partial^2z}{\partial y^2}.$ Enter $\tfrac{\partial^2z}{\partial x^2}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial^2z}{\partial x^2}=2$"
  hint="Differentiate twice with respect to $x,$ holding $y$ constant both times."
>}}

{{< fillin
  question="Let $z=x^2+3xy+2y^2.$ Find $\tfrac{\partial^2z}{\partial x^2}$ and $\tfrac{\partial^2z}{\partial y^2}.$ Enter $\tfrac{\partial^2z}{\partial y^2}.$"
  answer="4"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial^2z}{\partial y^2}=4$"
  hint="Differentiate twice with respect to $y,$ holding $x$ constant both times."
>}}

### Explain the meaning of a partial differential equation and give an example

{{< fillin
  question="Show that $z=e^x\sin y$ satisfies the equation $\tfrac{\partial^2z}{\partial x^2}+\tfrac{\partial^2z}{\partial y^2}=0.$ Enter $\tfrac{\partial^2z}{\partial y^2}.$"
  answer="-e^{x}\sin y"
  answerDisplay="$\tfrac{\partial^2z}{\partial y^2}=-e^x\sin y$"
  hint="Differentiate twice with respect to $y.$ The factor $e^x$ is a constant."
>}}

{{< fillin
  question="Show that $z=e^{-t}\cos\left(\tfrac{x}{c}\right)$ satisfies the heat equation $\tfrac{\partial z}{\partial t}=c^2\tfrac{\partial^2z}{\partial x^2}.$ Enter $\tfrac{\partial^2z}{\partial x^2}.$"
  answer="-\frac{1}{c^{2}}e^{-t}\cos(\frac{x}{c})"
  answerDisplay="$\tfrac{\partial^2z}{\partial x^2}=-\tfrac{1}{c^2}e^{-t}\cos\left(\tfrac{x}{c}\right)$"
  hint="Differentiate twice with respect to $x.$ Each derivative of $\tfrac{x}{c}$ brings out a constant factor."
>}}

*Source note:* The source’s printed answer to this exercise has a sign error. The answer checked here comes from differentiating the function as stated.

---

<small>This section is adapted from [Calculus Volume 3, Section 4.3: Partial Derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and the sentence that describes the cooling wire by its colors is shortened. The surface with the secant line is a formula fitted to the source’s drawing. The graph of the heat equation in one dimension is drawn from its stated function with $c^2=0.003$ and a vertical axis from $0$ to $1,$ with a note in place, and its color key and the second set of numbers along its top edges are left out. The temperature curves of the Student Project are fitted to the source’s graph and labeled directly, and the horizontal axis of the close-up is retitled, with a note in place; the photographs of Lord Kelvin and of Earth are omitted. Cross-references to numbered equations, examples, and figures are reworded to name what they point to, and the first step of the Student Project refers to the diffusion equation, where the source’s reference points to the definition of a partial derivative. Corrected with a note in place: the planes to which the secant and tangent lines are parallel, the common factor in the first example, the variable of $h$ in the paragraph on why the method works, a term in the first example with three variables, the name of the function in part b of the second, the second-derivative notation in the example on second partial derivatives, and, in the Student Project, the second derivative in the diffusion equation, the exponent of the second solution for $f(t),$ and the leading factor, the exponent, and the constant $A_n$ of the series, and the statement on how many of its terms count. A stray equals sign after a limit in the Student Project is dropped, and a period after “part b” there is a comma. Two terms that cancel are left out of the last line for $\partial f/\partial x$ in the second example with three variables. In the exercise on the law of cosines, $\theta$ is no longer listed among the sides. The two examples that share a title are numbered $1$ and $2.$ Each checkpoint is an interactive component, with one question for each derivative. Whether a derivative was found from the limit definition is not checked. The hint of the checkpoint on the tangent function names the chain rule in place of the limit definitions, and the hint of the first checkpoint names the limits it refers to. The checkpoint on the contour map says which level curves to use, and the hint of its second question is written for this page. The checkpoint on second partial derivatives asks three of the four, because the two mixed derivatives are equal, and leaves “all four” out of its question. The checkpoint on the heat equation, which has no printed answer in the source, asks two of the derivatives used in the verification, and a paragraph that completes the check is added. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with more than one answer are asked in parts, except where the values are entered as one list. One question about the sign of a partial derivative is written for this page. The exercise on $z=e^{-x}\cos(y)$ asks for the one derivative that the source’s answer gives; a second sentence, which asks for the partial derivatives at the point, is dropped. Of the three equal derivatives of $f(x,y,z)=xyz,$ one is asked. The exercises that ask to show that a function satisfies an equation ask for one derivative used in the check, and the one on the heat equation is checked against a corrected answer, with a note in place. The exercises on the volume of a cylinder name the volume $V$ and say what it depends on. Two third-order derivatives of functions of three variables are placed with the other exercises on three variables, and the exercises on points where both partial derivatives are zero are placed with the first partial derivatives. Instructions on the form of an answer and hints for the practice exercises are added.</small>
