---
title: Directional Derivatives and the Gradient
description: >-
  Directional derivatives, the gradient vector, tangents to level curves, and gradients in three dimensions — adapted from OpenStax Calculus Volume 3, Section 4.6.
source_section: "4.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the directional derivative in a given direction for a function of two variables.
- Determine the gradient vector of a given real-valued function.
- Explain the significance of the gradient vector with regard to direction of change along a surface.
- Use the gradient to find the tangent to a level curve of a given function.
- Calculate directional derivatives and gradients in three dimensions.
{{< /callout >}}

In [Partial Derivatives](/math/calculus-volume-3/04-differentiation-of-functions-of-several-variables/03-partial-derivatives/) we introduced the partial derivative. A function $z=f(x,y)$ has two partial derivatives: $\partial z/\partial x$ and $\partial z/\partial y.$ These derivatives correspond to each of the independent variables and can be interpreted as instantaneous rates of change (that is, as slopes of a tangent line). For example, $\partial z/\partial x$ represents the slope of a tangent line passing through a given point on the surface defined by $z=f(x,y),$ assuming the tangent line is parallel to the *x*-axis. Similarly, $\partial z/\partial y$ represents the slope of the tangent line parallel to the $y\text{-axis.}$ Now we consider the possibility of a tangent line parallel to neither axis.

## Directional Derivatives

We start with the graph of a surface defined by the equation $z=f(x,y).$ Given a point $(a,b)$ in the domain of $f,$ we choose a direction to travel from that point. We measure the direction using an angle $\theta,$ which is measured counterclockwise in the *x*, *y*-plane, starting at zero from the positive *x*-axis (see the figure below). The distance we travel is $h$ and the direction we travel is given by the unit vector $\mathbf{u}=(\cos\theta)\mathbf{i}+(\sin\theta)\mathbf{j}.$ Therefore, the *z*-coordinate of the second point on the graph is given by $z=f(a+h\cos\theta,b+h\sin\theta).$

{{< apfigure kind="space" >}}
{"ariaLabel":"A wavy surface above the xy-plane on x-, y-, and z-axes. An arrow starts at the point (a, b, f(a, b)) on the surface and points down along it. Directly below, two arrows start at the point (a, b) in the xy-plane: one is parallel to the x-axis, the other points the same way as the arrow on the surface, and the angle from the first to the second is marked θ.","unit":30,"projection":{"x":[219.5,0.96],"y":[-22.9,1.13],"z":[90,0.75]},"axes":{"x":{"from":0,"to":7.3,"hidden":"omit"},"y":{"from":0,"to":7.3,"hidden":"omit"},"z":{"from":0,"to":9.1}},"surfaces":[{"x":"u","y":"v","z":"4+cos(u)*sin(v)","u":[-3.5,3.5],"v":[-3.5,3.5],"samples":[28,28],"mesh":[14,14]}],"points":[{"at":[1.7,2.14,3.8915]}],"vectors":[{"from":[1.7,2.14,3.8915],"to":[2.5136,2.8803,3.2633],"hidden":"show"},{"from":[1.7,2.14,0],"to":[3.2,2.14,0],"hidden":"show"},{"from":[1.7,2.14,0],"to":[3.1793,3.486,0.0],"hidden":"show"}],"angles":[{"at":[1.7,2.14,0],"from":[1,0,0],"to":[0.7396,0.673,0.0],"r":0.6,"label":"θ"}],"segments":[{"from":[0.4193,3.9185,3.8915],"to":[1.517,2.3941,3.8915],"arrows":"end","width":"thin","hidden":"show"}],"texts":[{"at":[1.7,2.14,3.8915],"text":"(a, b, f(a, b))","dx":88,"dy":4,"italic":true},{"at":[1.7,2.14,0],"text":"(a, b)","dx":8,"dy":-4,"italic":true}]}
{{< /apfigure >}}

*Finding the directional derivative at a point on the graph of $z=f(x,y).$ The slope of the arrow on the graph indicates the value of the directional derivative at that point.*

We can calculate the slope of the secant line by dividing the difference in $z\text{-values}$ by the length of the line segment connecting the two points in the domain. The length of the line segment is $h.$ Therefore, the slope of the secant line is

$$
m_{\text{sec}}=\tfrac{f(a+h\cos\theta,b+h\sin\theta)-f(a,b)}{h}.
$$

To find the slope of the tangent line in the same direction, we take the limit as $h$ approaches zero.

{{< callout type="info" >}}
**Definition.** Suppose $z=f(x,y)$ is a function of two variables with a domain of $D.$ Let $(a,b)\in D$ and define $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}.$ Then the **directional derivative** of $f$ in the direction of $\mathbf{u}$ is given by

$$
D_{\mathbf{u}}f(a,b)=\lim_{h\to0}\tfrac{f(a+h\cos\theta,b+h\sin\theta)-f(a,b)}{h},
$$

provided the limit exists.
{{< /callout >}}

This equation provides a formal definition of the directional derivative that can be used in many cases to calculate a directional derivative.

### Example: Finding a Directional Derivative from the Definition

Let $\theta=\arccos(3/5).$ Find the directional derivative $D_{\mathbf{u}}f(x,y)$ of $f(x,y)=x^2-xy+3y^2$ in the direction of $\mathbf{u}=(\cos\theta)\mathbf{i}+(\sin\theta)\mathbf{j}.$ What is $D_{\mathbf{u}}f(-1,2)?$

**Solution**

First of all, since $\cos\theta=3/5$ and $\theta$ is acute, this implies

$$
\sin\theta=\sqrt{1-\left(\tfrac{3}{5}\right)^2}=\sqrt{\tfrac{16}{25}}=\tfrac{4}{5}.
$$

Using $f(x,y)=x^2-xy+3y^2,$ we first calculate $f(x+h\cos\theta,y+h\sin\theta)\text{:}$

$$
\begin{aligned}&f(x+h\cos\theta,y+h\sin\theta)\\[4pt]&\quad=(x+h\cos\theta)^2-(x+h\cos\theta)(y+h\sin\theta)+3(y+h\sin\theta)^2\\[4pt]&\quad=x^2+2xh\cos\theta+h^2\cos^2\theta-xy-xh\sin\theta-yh\cos\theta\\[4pt]&\qquad-h^2\sin\theta\cos\theta+3y^2+6yh\sin\theta+3h^2\sin^2\theta\\[4pt]&\quad=x^2+2xh\left(\tfrac{3}{5}\right)+\tfrac{9h^2}{25}-xy-\tfrac{4xh}{5}-\tfrac{3yh}{5}-\tfrac{12h^2}{25}+3y^2\\[4pt]&\qquad+6yh\left(\tfrac{4}{5}\right)+3h^2\left(\tfrac{16}{25}\right)\\[4pt]&\quad=x^2-xy+3y^2+\tfrac{2xh}{5}+\tfrac{9h^2}{5}+\tfrac{21yh}{5}.\end{aligned}
$$

We substitute this expression into the definition of the directional derivative above, with $(x,y)$ in place of $(a,b)\text{:}$

$$
\begin{aligned}D_{\mathbf{u}}f(x,y)&=\lim_{h\to0}\cfrac{f(x+h\cos\theta,y+h\sin\theta)-f(x,y)}{h}\\[10pt]&=\lim_{h\to0}\cfrac{\left(x^2-xy+3y^2+\tfrac{2xh}{5}+\tfrac{9h^2}{5}+\tfrac{21yh}{5}\right)-(x^2-xy+3y^2)}{h}\\[10pt]&=\lim_{h\to0}\cfrac{\tfrac{2xh}{5}+\tfrac{9h^2}{5}+\tfrac{21yh}{5}}{h}\\[10pt]&=\lim_{h\to0}\left(\tfrac{2x}{5}+\tfrac{9h}{5}+\tfrac{21y}{5}\right)\\[10pt]&=\tfrac{2x+21y}{5}.\end{aligned}
$$

*Source note:* The source begins this limit with $D_{\mathbf{u}}f(a,b)$ and $f(a+h\cos\theta,b+h\sin\theta)-f(a,b),$ although the function in the next line is written in $x$ and $y.$ It is written in $x$ and $y$ throughout here.

To calculate $D_{\mathbf{u}}f(-1,2),$ we substitute $x=-1$ and $y=2$ into this answer:

$$
\begin{aligned}D_{\mathbf{u}}f(-1,2)&=\tfrac{2(-1)+21(2)}{5}\\[4pt]&=\tfrac{-2+42}{5}\\[4pt]&=8.\end{aligned}
$$

(See the following figure.)

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = x² − xy + 3y² above its tangent plane at the point (−1, 2, 15), in a box with x and y from −3 to 3 and z from −70 to 50. Two arrows start at the point. One is level and points in the direction u = (3/5)i + (4/5)j. The other rises above it in the tangent plane, in the same direction.","unit":44,"projection":{"x":[-18.3,1.01],"y":[47.9,0.78],"z":[90,0.0195]},"boxes":[{"from":[-3,-3,-70],"to":[3,3,50],"hidden":"dashed","ticks":[{"edge":"*00","step":2,"from":-2,"to":2,"along":"-y","label":"x"},{"edge":"1*0","step":2,"from":-2,"to":2,"along":"x","label":"y"},{"edge":"00*","step":50,"from":-50,"to":0,"along":"-x","label":"z"},{"edge":"*00","step":0.5,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":0.5,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":10,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"u^2-u*v+3v^2","u":[-3,3],"v":[-3,3],"samples":[14,14],"mesh":[14,14]},{"x":"u","y":"v","z":"-4u+13v-15","u":[-3,3],"v":[-3,3],"samples":[14,14],"mesh":[14,14],"fill":0.3}],"points":[{"at":[-1,2,15]}],"vectors":[{"from":[-1,2,15],"to":[-0.25,3,15],"hidden":"show"},{"from":[-1,2,15],"to":[-0.25,3,25],"hidden":"show"}],"texts":[{"at":[-1,2,15],"text":"(−1, 2, 15)","dx":-120,"dy":-92},{"at":[-0.25,3,15],"text":"\\mathbf{u} = \\frac{3}{5}\\mathbf{i} + \\frac{4}{5}\\mathbf{j}","dx":102,"dy":-38},{"at":[-3,3,50],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = \\mathit{x}^{2} − \\mathit{xy} + 3\\mathit{y}^{2}","dx":20,"dy":-34}],"segments":[{"from":[-1,2,15],"to":[-3.7719,3.7798,15],"width":"thin","hidden":"show"},{"from":[-0.1788,2.9998,15],"to":[0.8788,5.1893,15],"width":"thin","hidden":"show"}]}
{{< /apfigure >}}

*Finding the directional derivative in a given direction $\mathbf{u}$ at a given point on a surface. The plane is tangent to the surface at the given point $(-1,2,15).$*

*Source note:* The source’s drawing letters its horizontal axes the other way around, which does not fit the function, and its two arrows do not point in the direction of $\mathbf{u}.$ The axes here are lettered to match the function, and the arrows follow $\mathbf{u}.$

Another approach to calculating a directional derivative involves partial derivatives, as outlined in the following theorem.

{{< callout type="info" >}}
**Directional Derivative of a Function of Two Variables**

Let $z=f(x,y)$ be a function of two variables $x$ and $y,$ and assume that $f_x$ and $f_y$ exist and $f(x,y)$ is differentiable everywhere. Then the directional derivative of $f$ in the direction of $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}$ is given by

$$
D_{\mathbf{u}}f(x,y)=f_x(x,y)\cos\theta+f_y(x,y)\sin\theta.
$$
{{< /callout >}}

**Proof**

The definition above states that the directional derivative of $f$ in the direction of $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}$ is given by

$$
D_{\mathbf{u}}f(a,b)=\lim_{t\to0}\tfrac{f(a+t\cos\theta,b+t\sin\theta)-f(a,b)}{t}.
$$

Let $x=a+t\cos\theta$ and $y=b+t\sin\theta,$ and define $g(t)=f(x,y).$ Since $f_x$ and $f_y$ both exist and $f$ is differentiable, we can use the chain rule for functions of two variables to calculate $g'(t)\text{:}$

$$
\begin{aligned}g'(t)&=\tfrac{\partial f}{\partial x}\,\tfrac{dx}{dt}+\tfrac{\partial f}{\partial y}\,\tfrac{dy}{dt}\\[4pt]&=f_x(x,y)\cos\theta+f_y(x,y)\sin\theta.\end{aligned}
$$

If $t=0,$ then $x=x_0(=a)$ and $y=y_0(=b),$ so

$$
g'(0)=f_x(x_0,y_0)\cos\theta+f_y(x_0,y_0)\sin\theta.
$$

By the definition of $g'(t),$ it is also true that

$$
\begin{aligned}g'(0)&=\lim_{t\to0}\tfrac{g(t)-g(0)}{t}\\[10pt]&=\lim_{t\to0}\tfrac{f(x_0+t\cos\theta,y_0+t\sin\theta)-f(x_0,y_0)}{t}.\end{aligned}
$$

Therefore, $D_{\mathbf{u}}f(x_0,y_0)=f_x(x_0,y_0)\cos\theta+f_y(x_0,y_0)\sin\theta.$

□

*Source note:* The source says that $f$ is differentiable because $f_x$ and $f_y$ both exist. That does not follow; the theorem assumes that $f$ is differentiable. In the last line, the source prints $f_x(x,y)$ and $f_y(x,y),$ where the two sides must be taken at the same point $(x_0,y_0).$

### Example: Finding a Directional Derivative: Alternative Method

Let $\theta=\arccos(3/5).$ Find the directional derivative $D_{\mathbf{u}}f(x,y)$ of $f(x,y)=x^2-xy+3y^2$ in the direction of $\mathbf{u}=(\cos\theta)\mathbf{i}+(\sin\theta)\mathbf{j}.$ What is $D_{\mathbf{u}}f(-1,2)?$

**Solution**

First, we must calculate the partial derivatives of $f\text{:}$

$$
\begin{aligned}f_x&=2x-y\\[4pt]f_y&=-x+6y.\end{aligned}
$$

Then we use the theorem above with $\theta=\arccos(3/5)\text{:}$

$$
\begin{aligned}D_{\mathbf{u}}f(x,y)&=f_x(x,y)\cos\theta+f_y(x,y)\sin\theta\\[4pt]&=(2x-y)\tfrac{3}{5}+(-x+6y)\tfrac{4}{5}\\[4pt]&=\tfrac{6x}{5}-\tfrac{3y}{5}-\tfrac{4x}{5}+\tfrac{24y}{5}\\[4pt]&=\tfrac{2x+21y}{5}.\end{aligned}
$$

To calculate $D_{\mathbf{u}}f(-1,2),$ let $x=-1$ and $y=2\text{:}$

$$
D_{\mathbf{u}}f(-1,2)=\tfrac{2(-1)+21(2)}{5}=\tfrac{-2+42}{5}=8.
$$

This is the same answer obtained in the preceding example.

{{< fillin
  question="Find the directional derivative $D_{\mathbf{u}}f(x,y)$ of $f(x,y)=3x^2y-4xy^3+3y^2-4x$ in the direction of $\mathbf{u}=(\cos\tfrac{\pi}{3})\mathbf{i}+(\sin\tfrac{\pi}{3})\mathbf{j}$ using the theorem above. Enter $D_{\mathbf{u}}f(x,y).$"
  answer="\frac{6xy-4y^{3}-4}{2}+\frac{(3x^{2}-12xy^{2}+6y)\sqrt{3}}{2}"
  answerDisplay="$D_{\mathbf{u}}f(x,y)=\tfrac{(6xy-4y^3-4)(1)}{2}+\tfrac{(3x^2-12xy^2+6y)\sqrt{3}}{2}$"
  hint="Calculate the partial derivatives and determine the value of $\theta.$"
>}}

{{< fillin
  question="Let $f(x,y)=3x^2y-4xy^3+3y^2-4x$ and $\mathbf{u}=(\cos\tfrac{\pi}{3})\mathbf{i}+(\sin\tfrac{\pi}{3})\mathbf{j}.$ What is $D_{\mathbf{u}}f(3,4)?$ Enter the exact value."
  answer="-94-\frac{525\sqrt{3}}{2}"
  answerForm="simplified-radical"
  answerDisplay="$D_{\mathbf{u}}f(3,4)=\tfrac{72-256-4}{2}+\tfrac{(27-576+24)\sqrt{3}}{2}=-94-\tfrac{525\sqrt{3}}{2}$"
  hint="Substitute $x=3$ and $y=4$ into both partial derivatives, then multiply them by the cosine and the sine of $\theta$ and add."
>}}

## Gradient

The right-hand side of the equation in the theorem above is equal to $f_x(x,y)\cos\theta+f_y(x,y)\sin\theta,$ which can be written as the dot product of two vectors. Define the first vector as $\nabla f(x,y)=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}$ and the second vector as $\mathbf{u}=(\cos\theta)\mathbf{i}+(\sin\theta)\mathbf{j}.$ Then the right-hand side of the equation can be written as the dot product of these two vectors:

$$
D_{\mathbf{u}}f(x,y)=\nabla f(x,y)\cdot\mathbf{u}.
$$

The first vector in this equation has a special name: the gradient of the function $f.$ The symbol $\nabla$ is called *nabla* and the vector $\nabla f$ is read “del $f.$”

{{< callout type="info" >}}
**Definition.** Let $z=f(x,y)$ be a function of $x$ and $y$ such that $f_x$ and $f_y$ exist. The vector $\nabla f(x,y)$ is called the **gradient** of $f$ and is defined as

$$
\nabla f(x,y)=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}.
$$

The vector $\nabla f(x,y)$ is also written as “grad $f.$”
{{< /callout >}}

If the vector that is given for the direction of the derivative is not a unit vector, then it is only necessary to divide by the norm of the vector. For example, if we wished to find the directional derivative of the function in the preceding example in the direction of the vector $\langle-5,12\rangle,$ we would first divide by its magnitude to get $\mathbf{u}.$ This gives us $\mathbf{u}=\langle-(5/13),12/13\rangle.$ Then

$$
\begin{aligned}D_{\mathbf{u}}f(x,y)&=\nabla f(x,y)\cdot\mathbf{u}\\[4pt]&=-\tfrac{5}{13}(2x-y)+\tfrac{12}{13}(-x+6y)\\[4pt]&=-\tfrac{22}{13}x+\tfrac{77}{13}y.\end{aligned}
$$

*Source note:* The source prints $2x-\tfrac{77}{12}y$ in the first parentheses and $\tfrac{17}{13}y$ in the last line. The partial derivative found in the preceding example is $f_x(x,y)=2x-y,$ and the sum is as written here.

### Example: Finding Gradients

Find the gradient $\nabla f(x,y)$ of each of the following functions:

a. $f(x,y)=x^2-xy+3y^2$

b. $f(x,y)=\sin3x\cos3y$

**Solution**

For both parts a. and b., we first calculate the partial derivatives $f_x$ and $f_y,$ then use the definition of the gradient.

a. We have $f_x(x,y)=2x-y$ and $f_y(x,y)=-x+6y,$ so

$$
\begin{aligned}\nabla f(x,y)&=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}\\[4pt]&=(2x-y)\mathbf{i}+(-x+6y)\mathbf{j}.\end{aligned}
$$

b. We have $f_x(x,y)=3\cos3x\cos3y$ and $f_y(x,y)=-3\sin3x\sin3y,$ so

$$
\begin{aligned}\nabla f(x,y)&=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}\\[4pt]&=(3\cos3x\cos3y)\mathbf{i}-(3\sin3x\sin3y)\mathbf{j}.\end{aligned}
$$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the gradient $\nabla f(x,y)$ of $f(x,y)=(x^2-3y^2)/(2x+y).$"
  answer="\langle\frac{2x^{2}+2xy+6y^{2}}{(2x+y)^{2}},-\frac{x^{2}+12xy+3y^{2}}{(2x+y)^{2}}\rangle"
  answerDisplay="$\nabla f(x,y)=\tfrac{2x^2+2xy+6y^2}{(2x+y)^2}\mathbf{i}-\tfrac{x^2+12xy+3y^2}{(2x+y)^2}\mathbf{j}$"
  hint="Calculate the partial derivatives, then use the definition of the gradient."
>}}

The gradient has some important properties. We have already seen one formula that uses the gradient: the formula for the directional derivative. Recall from [The Dot Product](/math/calculus-volume-3/02-vectors-in-space/03-the-dot-product/) that if the angle between two vectors $\mathbf{a}$ and $\mathbf{b}$ is $\varphi,$ then $\mathbf{a}\cdot\mathbf{b}=\|\mathbf{a}\|\|\mathbf{b}\|\cos\varphi.$ Therefore, if the angle between $\nabla f(x_0,y_0)$ and $\mathbf{u}=(\cos\theta)\mathbf{i}+(\sin\theta)\mathbf{j}$ is $\varphi,$ we have

$$
D_{\mathbf{u}}f(x_0,y_0)=\nabla f(x_0,y_0)\cdot\mathbf{u}=\|\nabla f(x_0,y_0)\|\|\mathbf{u}\|\cos\varphi=\|\nabla f(x_0,y_0)\|\cos\varphi.
$$

The $\|\mathbf{u}\|$ disappears because $\mathbf{u}$ is a unit vector. Therefore, the directional derivative is equal to the magnitude of the gradient evaluated at $(x_0,y_0)$ multiplied by $\cos\varphi.$ Recall that $\cos\varphi$ ranges from $-1$ to $1.$ If $\varphi=0,$ then $\cos\varphi=1$ and $\nabla f(x_0,y_0)$ and $\mathbf{u}$ both point in the same direction. If $\varphi=\pi,$ then $\cos\varphi=-1$ and $\nabla f(x_0,y_0)$ and $\mathbf{u}$ point in opposite directions. In the first case, the value of $D_{\mathbf{u}}f(x_0,y_0)$ is maximized; in the second case, the value of $D_{\mathbf{u}}f(x_0,y_0)$ is minimized. If $\nabla f(x_0,y_0)=\mathbf{0},$ then $D_{\mathbf{u}}f(x_0,y_0)=\nabla f(x_0,y_0)\cdot\mathbf{u}=0$ for any vector $\mathbf{u}.$ These three cases are outlined in the following theorem.

{{< callout type="info" >}}
**Properties of the Gradient**

Suppose the function $z=f(x,y)$ is differentiable at $(x_0,y_0)$ (see the figure below).

i. If $\nabla f(x_0,y_0)=\mathbf{0},$ then $D_{\mathbf{u}}f(x_0,y_0)=0$ for any unit vector $\mathbf{u}.$

ii. If $\nabla f(x_0,y_0)\ne\mathbf{0},$ then $D_{\mathbf{u}}f(x_0,y_0)$ is maximized when $\mathbf{u}$ points in the same direction as $\nabla f(x_0,y_0).$ The maximum value of $D_{\mathbf{u}}f(x_0,y_0)$ is $\|\nabla f(x_0,y_0)\|.$

iii. If $\nabla f(x_0,y_0)\ne\mathbf{0},$ then $D_{\mathbf{u}}f(x_0,y_0)$ is minimized when $\mathbf{u}$ points in the opposite direction from $\nabla f(x_0,y_0).$ The minimum value of $D_{\mathbf{u}}f(x_0,y_0)$ is $-\|\nabla f(x_0,y_0)\|.$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A bowl opening upward on x-, y-, and z-axes, with a point P0 on its side. From P0 one arrow points up the bowl and one points down it, and two arrowheads on the level curve through P0 point both ways around the bowl. Directly below, the same directions are drawn from (x0, y0) in the xy-plane: ∇f, the most rapid increase in f, points away from the origin; −∇f, the most rapid decrease, points toward it; and the two directions of zero change in f are at right angles to both.","unit":78,"projection":{"azimuth":30,"elevation":19.6},"axes":{"x":[0,3.7],"y":[0,4.0],"z":[0,3.55]},"quadrics":[{"kind":"paraboloid","a":1.7643,"b":1.7643,"c":1,"to":1.96}],"curves":[{"x":"2.22000*cos(t)","y":"2.22000*sin(t)","z":"1.58349","from":1.0891,"to":2.0944,"hidden":"show","orientation":[1.3891]},{"x":"2.22000*cos(-t)","y":"2.22000*sin(-t)","z":"1.58349","from":-1.0891,"to":1.0472,"hidden":"show","orientation":[-0.7291]}],"points":[{"at":[1.0285,1.9674,1.5835]},{"at":[1.0285,1.9674,0.0]}],"vectors":[{"from":[1.0285,1.9674,1.5835],"to":[1.4686,2.8093,2.9387],"hidden":"show"},{"from":[1.0285,1.9674,1.5835],"to":[0.6579,1.2584,0.4422],"hidden":"show"},{"from":[1.0285,1.9674,0.0],"to":[1.4686,2.8093,0],"hidden":"show"},{"from":[1.0285,1.9674,0.0],"to":[0.6579,1.2584,0],"hidden":"show"},{"from":[1.0285,1.9674,0.0],"to":[0.2752,2.3612,0.0],"hidden":"show"},{"from":[1.0285,1.9674,0.0],"to":[1.7818,1.5736,0.0],"hidden":"show"}],"segments":[{"from":[1.0285,1.9674,1.5835],"to":[1.0285,1.9674,0.0],"dashed":true,"hidden":"show"},{"from":[1.4686,2.8093,2.9387],"to":[1.4686,2.8093,0],"dashed":true,"hidden":"show"},{"from":[0.6579,1.2584,0.4422],"to":[0.6579,1.2584,0],"dashed":true,"hidden":"show"},{"from":[1.0285,1.9674,1.5835],"to":[0.9683,3.2946,1.5835],"width":"thin","hidden":"show"},{"from":[0.8432,1.6129,0.0],"to":[2.9617,1.9182,0.0],"width":"thin","hidden":"show"},{"from":[1.2706,2.4304,0.0],"to":[3.4509,3.3931,0.0],"width":"thin","hidden":"show"},{"from":[0.4259,2.2824,0.0],"to":[2.6677,4.8202,0.0],"width":"thin","hidden":"show"},{"from":[1.6311,1.6523,0.0],"to":[2.6677,4.8202,0.0],"width":"thin","hidden":"show"}],"angles":[{"at":[1.0285,1.9674,0.0],"from":[-0.4633,-0.8862,0.0],"to":[0.8862,-0.4633,0.0],"r":0.22,"rightAngle":true}],"texts":[{"at":[1.0285,1.9674,1.5835],"text":"P_{0}(x_{0}, y_{0}, z_{0})","dx":96,"dy":21,"italic":true},{"at":[0.8432,1.6129,0.0],"text":"Most rapid","dx":-150,"dy":60},{"at":[0.8432,1.6129,0.0],"text":"decrease in \\mathit{f}","dx":-150,"dy":76},{"at":[1.2706,2.4304,0.0],"text":"Most rapid","dx":-70,"dy":78},{"at":[1.2706,2.4304,0.0],"text":"increase in \\mathit{f}","dx":-70,"dy":94},{"at":[0.4259,2.2824,0.0],"text":"Zero change","dx":88,"dy":88},{"at":[0.4259,2.2824,0.0],"text":"in \\mathit{f}","dx":88,"dy":104},{"at":[1.4686,2.8093,0],"text":"∇f","dx":7,"dy":4,"italic":true},{"at":[0.6579,1.2584,0],"text":"−∇f","dx":-34,"dy":0,"italic":true}]}
{{< /apfigure >}}

*The gradient indicates the maximum and minimum values of the directional derivative at a point.*

### Example: Finding a Maximum Directional Derivative

Find the direction for which the directional derivative of $f(x,y)=3x^2-4xy+2y^2$ at $(-2,3)$ is a maximum. What is the maximum value?

**Solution**

The maximum value of the directional derivative occurs when $\nabla f$ and the unit vector point in the same direction. Therefore, we start by calculating $\nabla f(x,y).$ We have $f_x(x,y)=6x-4y$ and $f_y(x,y)=-4x+4y,$ so

$$
\nabla f(x,y)=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}=(6x-4y)\mathbf{i}+(-4x+4y)\mathbf{j}.
$$

Next, we evaluate the gradient at $(-2,3)\text{:}$

$$
\nabla f(-2,3)=(6(-2)-4(3))\mathbf{i}+(-4(-2)+4(3))\mathbf{j}=-24\mathbf{i}+20\mathbf{j}.
$$

We need to find a unit vector that points in the same direction as $\nabla f(-2,3),$ so the next step is to divide $\nabla f(-2,3)$ by its magnitude, which is $\sqrt{(-24)^2+(20)^2}=\sqrt{976}=4\sqrt{61}.$ Therefore,

$$
\tfrac{\nabla f(-2,3)}{\|\nabla f(-2,3)\|}=\tfrac{-24}{4\sqrt{61}}\mathbf{i}+\tfrac{20}{4\sqrt{61}}\mathbf{j}=\tfrac{-6\sqrt{61}}{61}\mathbf{i}+\tfrac{5\sqrt{61}}{61}\mathbf{j}.
$$

This is the unit vector that points in the same direction as $\nabla f(-2,3).$ To find the angle corresponding to this unit vector, we solve the equations

$$
\cos\theta=\tfrac{-6\sqrt{61}}{61}\quad\text{and}\quad\sin\theta=\tfrac{5\sqrt{61}}{61}
$$

for $\theta.$ Since cosine is negative and sine is positive, the angle must be in the second quadrant. Therefore, $\theta=\pi-\arcsin((5\sqrt{61})/61)\approx2.45$ rad.

The maximum value of the directional derivative at $(-2,3)$ is $\|\nabla f(-2,3)\|=4\sqrt{61}$ (see the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = 3x² − 4xy + 2y², a bowl opening upward, in front of a flat sheet, its tangent plane z = −24x + 20y − 54. The plane touches the back of the bowl at the point (−2, 3, 54), which is seen through the open top, just below the rim.","unit":20,"projection":{"x":[336.89,0.47816],"y":[46.21,0.35603],"z":[90,0.117115]},"polygons":[{"points":[[-14.346763,-11.485359,60.615134],[6.782447,13.882534,60.871955],[7.911758,11.866701,-6.548171],[-13.217452,-13.501191,-6.804991]],"fill":0.2}],"surfaces":[{"x":"u*cos(v)","y":"u*cos(v)+u*sin(v)/sqrt(2)","z":"u^2","u":[0,7.8102],"v":[0,"2pi"],"samples":[14,48],"mesh":[7,16]}],"points":[{"at":[-2,3,54]}],"segments":[{"from":[-2,3,54],"to":[4.9647,18.9804,54],"width":"thin","hidden":"show"}],"texts":[{"at":[-2,3,54],"text":"(−2, 3, 54)","dx":144,"dy":-54},{"at":[-2,3,54],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 3\\mathit{x}^{2} − 4\\mathit{xy} + 2\\mathit{y}^{2}","dx":-130,"dy":-72},{"at":[-2,3,54],"text":"Tangent plane","dx":74,"dy":164},{"at":[-2,3,54],"text":"\\mathit{z} = −24\\mathit{x} + 20\\mathit{y} − 54","dx":74,"dy":181}]}
{{< /apfigure >}}

*The maximum value of the directional derivative at $(-2,3)$ is in the direction of the gradient.*

{{< fillin
  question="For which direction is the directional derivative of $g(x,y)=4x-xy+2y^2$ at $(-2,3)$ a maximum, and what is the maximum value? Enter the exact maximum value."
  answer="\sqrt{197}"
  answerForm="exact"
  answerDisplay="$\|\nabla g(-2,3)\|=\sqrt{197}$"
  hint="Evaluate the gradient of $g$ at point $(-2,3).$"
>}}

{{< fillin
  question="Find the direction for which the directional derivative of $g(x,y)=4x-xy+2y^2$ at $(-2,3)$ is a maximum. Enter the direction as a unit vector."
  answer="\langle\frac{\sqrt{197}}{197},\frac{14\sqrt{197}}{197}\rangle"
  answerForm="exact"
  answerDisplay="$\tfrac{\nabla g(-2,3)}{\|\nabla g(-2,3)\|}=\tfrac{\sqrt{197}}{197}\mathbf{i}+\tfrac{14\sqrt{197}}{197}\mathbf{j},$ which gives an angle of $\theta=\arcsin((14\sqrt{197})/197)\approx1.499$ rad"
  hint="Divide the gradient of $g$ at the point by its magnitude."
>}}

The figure below shows a portion of the graph of the function $f(x,y)=3+\sin x\sin y.$ Given a point $(a,b)$ in the domain of $f,$ the maximum value of the directional derivative at that point is given by $\|\nabla f(a,b)\|.$ This would equal the rate of greatest ascent if the surface represented a topographical map. If we went in the opposite direction, it would be the rate of greatest descent.

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface z = 3 + sin x sin y, with hills and hollows, above the xy-plane on x-, y-, and z-axes. A dot near the top of a hill is labeled f(a, b). An arrow starts at the dot and points down the slope in the direction of steepest descent.","unit":30,"projection":{"x":[219.5,0.96],"y":[-22.9,1.13],"z":[90,0.98]},"axes":{"x":{"from":0,"to":7.3,"hidden":"omit"},"y":{"from":0,"to":7.3,"hidden":"omit"},"z":{"from":0,"to":7}},"surfaces":[{"x":"u","y":"v","z":"3+sin(u)*sin(v)","u":[-3.5,3.5],"v":[-3.5,3.5],"samples":[32,32],"mesh":[16,16]}],"vectors":[{"from":[-1.4,-1.2,3.9185],"to":[-0.9337,-0.1488,3.4692],"hidden":"show"}],"points":[{"at":[-1.4,-1.2,3.9185]}],"segments":[{"from":[-1.4,-1.2,3.9185],"to":[2.2,-1.2,6.535],"width":"thin","hidden":"show"}],"texts":[{"at":[-1.4,-1.2,3.9185],"text":"f(a, b)","dx":-84,"dy":-7,"anchor":"end","italic":true}]}
{{< /apfigure >}}

*A typical surface in $\mathbb{R}^3.$ Given a point on the surface, the directional derivative can be calculated using the gradient.*

*Source note:* In the paragraph before this figure, the source calls $\|\nabla f(a,b)\|$ the maximum value of the gradient at $(a,b).$ It is the maximum value of the directional derivative, as in the theorem above.

When using a topographical map, the steepest slope is always in the direction where the contour lines are closest together (see the figure below). This is analogous to the contour map of a function, assuming the level curves are obtained for equally spaced values throughout the range of that function.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Contour map of x² − y² for x and y from −3 to 3. Two dashed lines, y = x and y = −x, cross at the origin. Five hyperbolas open left and right from the x-axis, at distances 1, √2, √3, 2, and √5 from the origin, and five open up and down from the same distances on the y-axis. All of them approach the dashed lines.","xMin":-3,"xMax":3,"yMin":-3,"yMax":3,"unit":60,"grid":false,"tickLabels":"x","xBareTicks":[-3,3],"hyperbolas":[{"at":[0,0],"a":1.0,"b":1.0,"arrows":false},{"at":[0,0],"a":1.414214,"b":1.414214,"arrows":false},{"at":[0,0],"a":1.732051,"b":1.732051,"arrows":false},{"at":[0,0],"a":2.0,"b":2.0,"arrows":false},{"at":[0,0],"a":2.236068,"b":2.236068,"arrows":false},{"at":[0,0],"a":1.0,"b":1.0,"arrows":false,"vertical":true},{"at":[0,0],"a":1.414214,"b":1.414214,"arrows":false,"vertical":true},{"at":[0,0],"a":1.732051,"b":1.732051,"arrows":false,"vertical":true},{"at":[0,0],"a":2.0,"b":2.0,"arrows":false,"vertical":true},{"at":[0,0],"a":2.236068,"b":2.236068,"arrows":false,"vertical":true}],"lines":[{"slope":1,"intercept":0,"dashed":true,"arrows":false},{"slope":-1,"intercept":0,"dashed":true,"arrows":false}]}
{{< /apfigure >}}

*Contour map for the function $f(x,y)=x^2-y^2$ using level values between $-5$ and $5.$*

## Gradients and Level Curves

Recall that if a curve is defined parametrically by the function pair $(x(t),y(t)),$ then the vector $x'(t)\mathbf{i}+y'(t)\mathbf{j}$ is tangent to the curve for every value of $t$ in the domain. Now let’s assume $z=f(x,y)$ is a differentiable function of $x$ and $y,$ and $(x_0,y_0)$ is in its domain. Let’s suppose further that $x_0=x(t_0)$ and $y_0=y(t_0)$ for some value of $t,$ and consider the level curve $f(x,y)=k.$ Define $g(t)=f(x(t),y(t))$ and calculate $g'(t)$ on the level curve. By the chain rule,

$$
g'(t)=f_x(x(t),y(t))x'(t)+f_y(x(t),y(t))y'(t).
$$

But $g'(t)=0$ because $g(t)=k$ for all $t.$ Therefore, on the one hand,

$$
f_x(x(t),y(t))x'(t)+f_y(x(t),y(t))y'(t)=0;
$$

on the other hand,

$$
f_x(x(t),y(t))x'(t)+f_y(x(t),y(t))y'(t)=\nabla f(x,y)\cdot\langle x'(t),y'(t)\rangle.
$$

Therefore,

$$
\nabla f(x,y)\cdot\langle x'(t),y'(t)\rangle=0.
$$

Thus, the dot product of these vectors is equal to zero, which implies they are orthogonal. However, the second vector is tangent to the level curve, which implies the gradient must be normal to the level curve, which gives rise to the following theorem.

{{< callout type="info" >}}
**Gradient Is Normal to the Level Curve**

Suppose the function $z=f(x,y)$ has continuous first-order partial derivatives in an open disk centered at a point $(x_0,y_0).$ If $\nabla f(x_0,y_0)\ne\mathbf{0},$ then $\nabla f(x_0,y_0)$ is normal to the level curve of $f$ at $(x_0,y_0).$
{{< /callout >}}

We can use this theorem to find tangent and normal vectors to level curves of a function.

### Example: Finding Tangents to Level Curves

For the function $f(x,y)=2x^2-3xy+8y^2+2x-4y+4,$ find a tangent vector to the level curve at point $(-2,1).$ Graph the level curve corresponding to $f(x,y)=18$ and draw in $\nabla f(-2,1)$ and a tangent vector.

**Solution**

First, we must calculate $\nabla f(x,y).$ We have $f_x(x,y)=4x-3y+2$ and $f_y(x,y)=-3x+16y-4,$ so

$$
\nabla f(x,y)=(4x-3y+2)\mathbf{i}+(-3x+16y-4)\mathbf{j}.
$$

Next, we evaluate $\nabla f(x,y)$ at $(-2,1)\text{:}$

$$
\nabla f(-2,1)=(4(-2)-3(1)+2)\mathbf{i}+(-3(-2)+16(1)-4)\mathbf{j}=-9\mathbf{i}+18\mathbf{j}.
$$

This vector is orthogonal to the curve at point $(-2,1).$ We can obtain a tangent vector by reversing the components and multiplying either one by $-1.$ Thus, for example, $-18\mathbf{i}-9\mathbf{j}$ is a tangent vector (see the following graph).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The level curve f(x, y) = 18, an ellipse tilted up to the right. From the point (−2, 1) on it, one arrow, labeled ∇f(−2, 1), points up and to the left, away from the ellipse, to (−3, 3). A second arrow, labeled tangent vector, points down and to the left along the curve, at a right angle to the first.","xMin":-4.4,"xMax":3.4,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":true,"parametric":[{"x":"-0.363636-2.911278*cos(t)-0.305051*sin(t)","y":"0.181818-0.687259*cos(t)+1.292216*sin(t)","from":0,"to":"2pi"}],"segments":[{"from":[-2,1],"to":[-3,3],"arrows":"end"},{"from":[-2,1],"to":[-3.4,0.3],"arrows":"end"}],"texts":[{"at":[-2.5,2.35],"text":"∇\\mathit{f}(−2, 1)"},{"at":[0.55,1.95],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 18"},{"at":[-4.15,1.35],"text":"tangent"},{"at":[-4.15,0.92],"text":"vector"}]}
{{< /apfigure >}}

*A rotated ellipse with equation $f(x,y)=18.$ At the point $(-2,1)$ on the ellipse, there are drawn two arrows, one tangent vector and one normal vector. The normal vector is marked $\nabla f(-2,1)$ and is perpendicular to the tangent vector. Note that both vectors are drawn much shorter than they actually are to fit in the figure. The directions are correct, however.*

*Source note:* The source says this of the tangent vector only. Its drawing shortens the gradient vector as well.

{{< fillin
  question="For the function $f(x,y)=x^2-2xy+5y^2+3x-2y+4,$ find the tangent to the level curve at point $(1,1).$ First, enter the gradient vector $\nabla f(1,1).$"
  answer="\langle3,6\rangle"
  answerForm="decimal"
  answerDisplay="$\nabla f(1,1)=3\mathbf{i}+6\mathbf{j}$"
  hint="Calculate the gradient at point $(1,1).$"
>}}

{{< fillin
  question="For the function $f(x,y)=x^2-2xy+5y^2+3x-2y+4,$ find the tangent to the level curve at point $(1,1).$ Draw the graph of the level curve corresponding to $f(x,y)=9$ and draw $\nabla f(1,1)$ and a tangent vector. Enter a tangent vector with the same length as $\nabla f(1,1).$"
  answer="\langle6,-3\rangle"
  accept="\langle-6,3\rangle"
  answerForm="decimal"
  answerDisplay="$6\mathbf{i}-3\mathbf{j}$ or $-6\mathbf{i}+3\mathbf{j}$"
  hint="A tangent vector is orthogonal to the gradient. Reverse the components of the gradient, then multiply one of them by $-1.$"
>}}

## Three-Dimensional Gradients and Directional Derivatives

The definition of a gradient can be extended to functions of more than two variables.

{{< callout type="info" >}}
**Definition.** Let $w=f(x,y,z)$ be a function of three variables such that $f_x,$ $f_y,$ and $f_z$ exist. The vector $\nabla f(x,y,z)$ is called the gradient of $f$ and is defined as

$$
\nabla f(x,y,z)=f_x(x,y,z)\mathbf{i}+f_y(x,y,z)\mathbf{j}+f_z(x,y,z)\mathbf{k}.
$$

$\nabla f(x,y,z)$ can also be written as grad $f(x,y,z).$
{{< /callout >}}

Calculating the gradient of a function in three variables is very similar to calculating the gradient of a function in two variables. First, we calculate the partial derivatives $f_x,$ $f_y,$ and $f_z,$ and then we use the definition above.

### Example: Finding Gradients in Three Dimensions

Find the gradient $\nabla f(x,y,z)$ of each of the following functions:

a. $f(x,y,z)=5x^2-2xy+y^2-4yz+z^2+3xz$

b. $f(x,y,z)=e^{-2z}\sin2x\cos2y$

**Solution**

For both parts a. and b., we first calculate the partial derivatives $f_x,$ $f_y,$ and $f_z,$ then use the definition above.

a. We have $f_x(x,y,z)=10x-2y+3z,$ $f_y(x,y,z)=-2x+2y-4z,$ and $f_z(x,y,z)=3x-4y+2z,$ so

$$
\begin{aligned}\nabla f(x,y,z)&=f_x(x,y,z)\mathbf{i}+f_y(x,y,z)\mathbf{j}+f_z(x,y,z)\mathbf{k}\\[4pt]&=(10x-2y+3z)\mathbf{i}+(-2x+2y-4z)\mathbf{j}+(3x-4y+2z)\mathbf{k}.\end{aligned}
$$

b. We have $f_x(x,y,z)=2e^{-2z}\cos2x\cos2y,$ $f_y(x,y,z)=-2e^{-2z}\sin2x\sin2y,$ and $f_z(x,y,z)=-2e^{-2z}\sin2x\cos2y,$ so

$$
\begin{aligned}\nabla f(x,y,z)&=f_x(x,y,z)\mathbf{i}+f_y(x,y,z)\mathbf{j}+f_z(x,y,z)\mathbf{k}\\[4pt]&=(2e^{-2z}\cos2x\cos2y)\mathbf{i}+(-2e^{-2z}\sin2x\sin2y)\mathbf{j}+(-2e^{-2z}\sin2x\cos2y)\mathbf{k}\\[4pt]&=2e^{-2z}(\cos2x\cos2y\,\mathbf{i}-\sin2x\sin2y\,\mathbf{j}-\sin2x\cos2y\,\mathbf{k}).\end{aligned}
$$

{{< fillin
  question="Find the gradient $\nabla f(x,y,z)$ of $f(x,y,z)=\tfrac{x^2-3y^2+z^2}{2x+y-4z}.$"
  answer="\langle\frac{2x^{2}+2xy+6y^{2}-8xz-2z^{2}}{(2x+y-4z)^{2}},-\frac{x^{2}+12xy+3y^{2}-24yz+z^{2}}{(2x+y-4z)^{2}},\frac{4x^{2}-12y^{2}-4z^{2}+4xz+2yz}{(2x+y-4z)^{2}}\rangle"
  answerDisplay="$\nabla f(x,y,z)=\tfrac{2x^2+2xy+6y^2-8xz-2z^2}{(2x+y-4z)^2}\mathbf{i}-\tfrac{x^2+12xy+3y^2-24yz+z^2}{(2x+y-4z)^2}\mathbf{j}+\tfrac{4x^2-12y^2-4z^2+4xz+2yz}{(2x+y-4z)^2}\mathbf{k}$"
  hint="Use the quotient rule for each partial derivative, holding the other two variables constant."
>}}

The directional derivative can also be generalized to functions of three variables. To determine a direction in three dimensions, a vector with three components is needed. This vector is a unit vector, and the components of the unit vector are called *direction cosines*. Given a three-dimensional unit vector $\mathbf{u}$ in standard form (i.e., the initial point is at the origin), this vector forms three different angles with the positive *x*-, *y*-, and *z*-axes. Let’s call these angles $\alpha,$ $\beta,$ and $\gamma.$ Then the direction cosines are given by $\cos\alpha,$ $\cos\beta,$ and $\cos\gamma.$ These are the components of the unit vector $\mathbf{u};$ since $\mathbf{u}$ is a unit vector, it is true that $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1.$

{{< callout type="info" >}}
**Definition.** Suppose $w=f(x,y,z)$ is a function of three variables with a domain of $D.$ Let $(x_0,y_0,z_0)\in D$ and let $\mathbf{u}=\cos\alpha\,\mathbf{i}+\cos\beta\,\mathbf{j}+\cos\gamma\,\mathbf{k}$ be a unit vector. Then, the directional derivative of $f$ in the direction of $\mathbf{u}$ is given by

$$
D_{\mathbf{u}}f(x_0,y_0,z_0)=\lim_{t\to0}\tfrac{f(x_0+t\cos\alpha,y_0+t\cos\beta,z_0+t\cos\gamma)-f(x_0,y_0,z_0)}{t},
$$

provided the limit exists.
{{< /callout >}}

We can calculate the directional derivative of a function of three variables by using the gradient, leading to a formula that is analogous to the one for a function of two variables.

{{< callout type="info" >}}
**Directional Derivative of a Function of Three Variables**

Let $f(x,y,z)$ be a differentiable function of three variables and let $\mathbf{u}=\cos\alpha\,\mathbf{i}+\cos\beta\,\mathbf{j}+\cos\gamma\,\mathbf{k}$ be a unit vector. Then, the directional derivative of $f$ in the direction of $\mathbf{u}$ is given by

$$
\begin{aligned}D_{\mathbf{u}}f(x,y,z)&=\nabla f(x,y,z)\cdot\mathbf{u}\\[4pt]&=f_x(x,y,z)\cos\alpha+f_y(x,y,z)\cos\beta+f_z(x,y,z)\cos\gamma.\end{aligned}
$$
{{< /callout >}}

The three angles $\alpha,$ $\beta,$ and $\gamma$ determine the unit vector $\mathbf{u}.$ In practice, we can use an arbitrary (nonunit) vector, then divide by its magnitude to obtain a unit vector in the desired direction.

### Example: Finding a Directional Derivative in Three Dimensions

Calculate $D_{\mathbf{u}}f(1,-2,3)$ in the direction of $\mathbf{v}=-\mathbf{i}+2\mathbf{j}+2\mathbf{k}$ for the function

$$
f(x,y,z)=5x^2-2xy+y^2-4yz+z^2+3xz.
$$

**Solution**

First, we find the magnitude of $\mathbf{v}\text{:}$

$$
\|\mathbf{v}\|=\sqrt{(-1)^2+(2)^2+(2)^2}=3.
$$

Therefore, $\tfrac{\mathbf{v}}{\|\mathbf{v}\|}=\tfrac{-\mathbf{i}+2\mathbf{j}+2\mathbf{k}}{3}=-\tfrac{1}{3}\mathbf{i}+\tfrac{2}{3}\mathbf{j}+\tfrac{2}{3}\mathbf{k}$ is a unit vector in the direction of $\mathbf{v},$ so $\cos\alpha=-\tfrac{1}{3},$ $\cos\beta=\tfrac{2}{3},$ and $\cos\gamma=\tfrac{2}{3}.$ Next, we calculate the partial derivatives of $f\text{:}$

$$
\begin{aligned}f_x(x,y,z)&=10x-2y+3z\\[4pt]f_y(x,y,z)&=-2x+2y-4z\\[4pt]f_z(x,y,z)&=-4y+2z+3x,\end{aligned}
$$

then substitute them into the equation in the theorem above:

$$
\begin{aligned}D_{\mathbf{u}}f(x,y,z)&=f_x(x,y,z)\cos\alpha+f_y(x,y,z)\cos\beta+f_z(x,y,z)\cos\gamma\\[4pt]&=(10x-2y+3z)\left(-\tfrac{1}{3}\right)+(-2x+2y-4z)\left(\tfrac{2}{3}\right)+(-4y+2z+3x)\left(\tfrac{2}{3}\right)\\[4pt]&=-\tfrac{10x}{3}+\tfrac{2y}{3}-\tfrac{3z}{3}-\tfrac{4x}{3}+\tfrac{4y}{3}-\tfrac{8z}{3}-\tfrac{8y}{3}+\tfrac{4z}{3}+\tfrac{6x}{3}\\[4pt]&=-\tfrac{8x}{3}-\tfrac{2y}{3}-\tfrac{7z}{3}.\end{aligned}
$$

Last, to find $D_{\mathbf{u}}f(1,-2,3),$ we substitute $x=1,$ $y=-2,$ and $z=3\text{:}$

$$
\begin{aligned}D_{\mathbf{u}}f(1,-2,3)&=-\tfrac{8(1)}{3}-\tfrac{2(-2)}{3}-\tfrac{7(3)}{3}\\[4pt]&=-\tfrac{8}{3}+\tfrac{4}{3}-\tfrac{21}{3}\\[4pt]&=-\tfrac{25}{3}.\end{aligned}
$$

{{< fillin
  question="Calculate $D_{\mathbf{u}}f(x,y,z)$ in the direction of $\mathbf{v}=-3\mathbf{i}+12\mathbf{j}-4\mathbf{k}$ for the function $f(x,y,z)=3x^2+xy-2y^2+4yz-z^2+2xz.$"
  answer="-\frac{3}{13}(6x+y+2z)+\frac{12}{13}(x-4y+4z)-\frac{4}{13}(2x+4y-2z)"
  answerDisplay="$D_{\mathbf{u}}f(x,y,z)=-\tfrac{3}{13}(6x+y+2z)+\tfrac{12}{13}(x-4y+4z)-\tfrac{4}{13}(2x+4y-2z)$"
  hint="First, divide $\mathbf{v}$ by its magnitude, calculate the partial derivatives of $f,$ then use the theorem above."
>}}

{{< fillin
  question="Calculate $D_{\mathbf{u}}f(0,-2,5)$ in the direction of $\mathbf{v}=-3\mathbf{i}+12\mathbf{j}-4\mathbf{k}$ for the function $f(x,y,z)=3x^2+xy-2y^2+4yz-z^2+2xz.$ Enter the exact value."
  answer="\frac{384}{13}"
  answerForm="decimal-or-fraction"
  answerDisplay="$D_{\mathbf{u}}f(0,-2,5)=\tfrac{384}{13}$"
  hint="Substitute $x=0,$ $y=-2,$ and $z=5$ into the partial derivatives, then take the dot product with the unit vector."
>}}

## Key concepts

- A directional derivative represents a rate of change of a function in any given direction.
- The gradient can be used in a formula to calculate the directional derivative.
- The gradient indicates the direction of greatest change of a function of more than one variable.

## Key equations

| | |
| :--- | :--- |
| **Directional derivative (two dimensions)** | $D_{\mathbf{u}}f(a,b)=\lim_{h\to0}\tfrac{f(a+h\cos\theta,b+h\sin\theta)-f(a,b)}{h}$ or $D_{\mathbf{u}}f(x,y)=f_x(x,y)\cos\theta+f_y(x,y)\sin\theta$ |
| **Gradient (two dimensions)** | $\nabla f(x,y)=f_x(x,y)\mathbf{i}+f_y(x,y)\mathbf{j}$ |
| **Gradient (three dimensions)** | $\nabla f(x,y,z)=f_x(x,y,z)\mathbf{i}+f_y(x,y,z)\mathbf{j}+f_z(x,y,z)\mathbf{k}$ |
| **Directional derivative (three dimensions)** | $D_{\mathbf{u}}f(x,y,z)=\nabla f(x,y,z)\cdot\mathbf{u}$ $=f_x(x,y,z)\cos\alpha+f_y(x,y,z)\cos\beta+f_z(x,y,z)\cos\gamma$ |

*Source note:* In the last row, the source prints $f_x(x,y,z)\cos\gamma.$ The third term has the partial derivative with respect to $z,$ as in the theorem above.

## Key terms

- **directional derivative** — the derivative of a function in the direction of a given unit vector
- **gradient** — the gradient of the function $f(x,y)$ is defined to be $\nabla f(x,y)=(\partial f/\partial x)\mathbf{i}+(\partial f/\partial y)\mathbf{j},$ which can be generalized to a function of any number of independent variables

## Practice

### Determine the directional derivative in a given direction for a function of two variables

{{< fillin
  question="Find the directional derivative using the limit definition only. $f(x,y)=y^2\cos(2x)$ at point $P(\tfrac{\pi}{3},2)$ in the direction of $\mathbf{u}=(\cos\tfrac{\pi}{4})\mathbf{i}+(\sin\tfrac{\pi}{4})\mathbf{j}.$ Enter the exact value."
  answer="-2\sqrt{6}-\sqrt{2}"
  answerForm="evaluated-trig exact"
  answerDisplay="$-2\sqrt{6}-\sqrt{2}$"
  hint="Move a distance $h$ from $P$ in the direction of $\mathbf{u},$ form the difference quotient, and let $h$ approach zero. The two special limits for sine and cosine help."
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{v}.$ $f(x,y)=xy,$ $P(0,-2),$ $\mathbf{v}=\tfrac{1}{2}\mathbf{i}+\tfrac{\sqrt{3}}{2}\mathbf{j}$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="Check the length of $\mathbf{v}$ first. Then evaluate both partial derivatives at $P$ and take the dot product."
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{u}.$ $f(x,y)=x^2-y^2,$ $\mathbf{u}=\langle\tfrac{\sqrt{3}}{2},\tfrac{1}{2}\rangle,$ $P(1,0).$ Enter the exact value."
  answer="\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$\sqrt{3}$"
  hint="Evaluate the gradient at $P,$ then take its dot product with $\mathbf{u}.$"
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{u}.$ $f(x,y)=e^x\cos y,$ $\mathbf{u}=\langle0,1\rangle,$ $P=(0,\tfrac{\pi}{2})$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$-1$"
  hint="The first component of $\mathbf{u}$ is zero, so only one partial derivative matters."
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{u}.$ $f(x,y)=\ln(x^2+y^2),$ $\mathbf{u}=\langle\tfrac{3}{5},\tfrac{4}{5}\rangle,$ $P(1,2)$"
  answer="\frac{22}{25}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{22}{25}$"
  hint="Differentiate the logarithm with the chain rule in each variable, evaluate at $P,$ and take the dot product with $\mathbf{u}.$"
>}}

{{< fillin
  question="Find the directional derivative of the function in the direction of the unit vector $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}.$ $f(x,y)=\tfrac{y}{x+2y},$ $\theta=-\tfrac{\pi}{4}$"
  answer="\frac{-\sqrt{2}(x+y)}{2(x+2y)^{2}}"
  answerDisplay="$\tfrac{-\sqrt{2}(x+y)}{2(x+2y)^2}$"
  hint="Find both partial derivatives with the quotient rule. The sine of a negative angle is negative."
>}}

{{< fillin
  question="Find the directional derivative of the function in the direction of the unit vector $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}.$ $w(x,y)=ye^x,$ $\theta=\tfrac{\pi}{3}$"
  answer="\frac{e^{x}(y+\sqrt{3})}{2}"
  answerDisplay="$\tfrac{e^x(y+\sqrt{3})}{2}$"
  hint="Multiply $w_x$ by $\cos\theta$ and $w_y$ by $\sin\theta,$ then add."
>}}

{{< fillin
  question="Find the directional derivative of the function in the direction of the unit vector $\mathbf{u}=\cos\theta\,\mathbf{i}+\sin\theta\,\mathbf{j}.$ $f(x,y)=\ln(x+2y),$ $\theta=\tfrac{\pi}{3}$"
  answer="\frac{1+2\sqrt{3}}{2(x+2y)}"
  answerDisplay="$\tfrac{1+2\sqrt{3}}{2(x+2y)}$"
  hint="Both partial derivatives have the denominator $x+2y.$"
>}}

{{< fillin
  question="Find the derivative of the function at $P$ in the direction of $\mathbf{u}.$ $f(x,y)=\ln(5x+4y),$ $P(3,9),$ $\mathbf{u}=6\mathbf{i}+8\mathbf{j}.$ Enter the exact value."
  answer="\frac{31}{255}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{31}{255}$"
  hint="Check the length of $\mathbf{u}$ before you take the dot product."
>}}

### Determine the gradient vector of a given real-valued function

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the gradient vector at the indicated point. $f(x,y)=xe^y-\ln(x),$ $P(3,0).$ Enter exact components."
  answer="\langle\frac{2}{3},3\rangle"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{2}{3}\mathbf{i}+3\mathbf{j}$"
  hint="Both terms depend on $x,$ but only the first depends on $y.$"
>}}

{{< fillin
  question="In two dimensions, the motion of an ideal fluid is governed by a velocity potential $\varphi.$ The velocity components of the fluid, $u$ in the *x*-direction and $v$ in the *y*-direction, are given by $\langle u,v\rangle=\nabla\varphi.$ Find the velocity components associated with the velocity potential $\varphi(x,y)=\sin\pi x\sin2\pi y.$ Enter the vector $\langle u,v\rangle.$"
  answer="\langle\pi\cos(\pi x)\sin(2\pi y),2\pi\sin(\pi x)\cos(2\pi y)\rangle"
  answerDisplay="$\langle u,v\rangle=\langle\pi\cos(\pi x)\sin(2\pi y),2\pi\sin(\pi x)\cos(2\pi y)\rangle$"
  hint="Hold one variable constant at a time, and use the chain rule on the sine that contains the other."
>}}

### Explain the significance of the gradient vector with regard to direction of change along a surface

{{< fillin
  question="Find the derivative of the function. $f(x,y)=e^{xy}$ at point $(6,7)$ in the direction the function increases most rapidly. Enter the value in scientific notation, rounded to two significant figures."
  answer="1.6\times10^{19}"
  answerForm="sig-figs:2 last-digit:0 scientific-notation"
  answerDisplay="$1.6\times10^{19}$"
  hint="In the direction of most rapid increase, the directional derivative equals the magnitude of the gradient."
>}}

{{< fillin
  question="Find the maximum rate of change of $f$ at the given point and the direction in which it occurs. $f(x,y)=xe^{-y},$ $(1,0).$ Enter the exact maximum rate of change."
  answer="\sqrt{2}"
  answerForm="exact"
  answerDisplay="$\sqrt{2}$"
  hint="Evaluate the gradient at the point, then find its magnitude."
>}}

{{< fillin
  question="Find the maximum rate of change of $f$ at the given point and the direction in which it occurs. $f(x,y)=xe^{-y},$ $(1,0).$ Enter the direction as a unit vector."
  answer="\langle\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2}\rangle"
  answerForm="exact"
  answerDisplay="$\langle\tfrac{\sqrt{2}}{2},-\tfrac{\sqrt{2}}{2}\rangle$"
  hint="Divide the gradient at the point by its magnitude."
>}}

{{< fillin
  question="Find the maximum rate of change of $f$ at the given point and the direction in which it occurs. $f(x,y)=\cos(3x+2y),$ $(\tfrac{\pi}{6},-\tfrac{\pi}{8}).$ Enter the exact maximum rate of change."
  answer="\sqrt{\frac{13}{2}}"
  answerForm="exact"
  answerDisplay="$\sqrt{\tfrac{13}{2}}$"
  hint="Find the value of $3x+2y$ at the point first, then the magnitude of the gradient there."
>}}

{{< fillin
  question="Find the maximum rate of change of $f$ at the given point and the direction in which it occurs. $f(x,y)=\cos(3x+2y),$ $(\tfrac{\pi}{6},-\tfrac{\pi}{8}).$ Enter the direction as a unit vector."
  answer="\langle-\frac{3}{\sqrt{13}},-\frac{2}{\sqrt{13}}\rangle"
  answerForm="exact"
  answerDisplay="$\langle-\tfrac{3}{\sqrt{13}},-\tfrac{2}{\sqrt{13}}\rangle$"
  hint="Divide the gradient at the point by its magnitude, and watch the sign of the derivative of cosine."
>}}

*Source note:* For the last two functions, the source gives the direction as a vector that is not a unit vector. It points the same way as the unit vector asked here.

### Use the gradient to find the tangent to a level curve of a given function

{{< fillin
  question="Use technology to sketch the level curve of $f(x,y)=x^2+4y^2$ that passes through $P(-2,0)$ and draw the gradient vector at $P.$ Enter $\nabla f(-2,0)$ as a vector."
  answer="\langle-4,0\rangle"
  answerForm="decimal"
  answerDisplay="$\nabla f(-2,0)=-4\mathbf{i}$"
  hint="Find both partial derivatives and evaluate them at $P.$"
>}}

{{< fillin
  question="Let $f(x,y)=2x^2+y^2.$ Find a tangent vector to the level curve of $f$ that passes through the point $(1,3).$ Enter the tangent vector whose second component is $2.$"
  answer="\langle-3,2\rangle"
  answerForm="decimal"
  answerDisplay="$-3\mathbf{i}+2\mathbf{j}$"
  hint="The gradient at the point is normal to the level curve, so its dot product with a tangent vector is zero."
>}}

{{< fillin
  question="Let $f(x,y)=x^2y-y^2.$ Find the tangent line to the level curve of $f$ that passes through the point $(2,1).$ Enter the equation in the form $y=mx+b.$"
  answer="y=-2x+5"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-2x+5$"
  hint="The gradient at the point is a normal vector to the line, and the line passes through the point."
>}}

### Calculate directional derivatives and gradients in three dimensions

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{v}.$ $h(x,y,z)=xyz,$ $P(2,1,1),$ $\mathbf{v}=2\mathbf{i}+\mathbf{j}-\mathbf{k}.$ Enter the exact value."
  answer="\frac{2}{\sqrt{6}}"
  answerForm="exact"
  answerDisplay="$\tfrac{2}{\sqrt{6}}$"
  hint="Divide $\mathbf{v}$ by its magnitude, then take the dot product with the gradient at $P.$"
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $\mathbf{v}.$ $f(x,y,z)=y^2+xz,$ $P(1,2,2),$ $\mathbf{v}=\langle2,-1,2\rangle.$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{2}{3}$"
  hint="Divide $\mathbf{v}$ by its magnitude, then take the dot product with the gradient at $P.$"
>}}

{{< fillin
  question="Find the gradient of $f(x,y,z)=xy+yz+xz$ at point $P(1,2,3).$"
  answer="\langle5,4,3\rangle"
  answerForm="decimal"
  answerDisplay="$\langle5,4,3\rangle$"
  hint="Each variable appears in two of the three terms, so each partial derivative has two terms."
>}}

{{< fillin
  question="Find the directional derivative of $f(x,y,z)$ at $P$ in the direction of $\mathbf{u}.$ $f(x,y,z)=4x^5y^2z^3,$ $P(2,-1,1),$ $\mathbf{u}=\tfrac{1}{3}\mathbf{i}+\tfrac{2}{3}\mathbf{j}-\tfrac{2}{3}\mathbf{k}$"
  answer="-320"
  answerForm="decimal"
  answerDisplay="$-320$"
  hint="Find the gradient at $P$ first, watching the sign of the partial derivative with respect to $y.$"
>}}

{{< fillin
  question="Find the directional derivative of the function at point $P$ in the direction of $Q.$ $f(x,y,z)=\tfrac{y}{x+z},$ $P(2,1,-1),$ $Q(-1,2,0).$ Enter the exact value."
  answer="\frac{3}{\sqrt{11}}"
  answerForm="exact"
  answerDisplay="$\tfrac{3}{\sqrt{11}}$"
  hint="Subtract the coordinates of $P$ from those of $Q$ to get the direction, then divide by its magnitude."
>}}

{{< fillin
  question="Find the gradient vector at the indicated point. $f(x,y,z)=x\sqrt{y^2+z^2},$ $P(-2,-1,-1).$ Enter exact components."
  answer="\langle\sqrt{2},\sqrt{2},\sqrt{2}\rangle"
  answerForm="exact"
  answerDisplay="$\sqrt{2}\mathbf{i}+\sqrt{2}\mathbf{j}+\sqrt{2}\mathbf{k}$"
  hint="Use the chain rule on the square root for the partial derivatives with respect to $y$ and $z.$"
>}}

{{< fillin
  question="Find the derivative of the function. $f(x,y,z)=\ln(xy+yz+zx)$ at point $(-9,-18,-27)$ in the direction the function increases most rapidly. Enter the exact value."
  answer="\frac{5\sqrt{2}}{99}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{5\sqrt{2}}{99}$"
  hint="The value is the magnitude of the gradient. Factor out what its three components share before you square them."
>}}

{{< fillin
  question="Find equations of the tangent plane and the normal line to the given surface at the given point. $f(x,y,z)=xy+yz+xz=3$ at point $(1,1,1).$ For the tangent plane, enter an equation of the plane."
  answer="x+y+z=3"
  answerDisplay="$x+y+z=3$"
  hint="The gradient of $f$ at the point is normal to the level surface, so it is a normal vector of the plane."
>}}

{{< fillin
  question="Find equations of the tangent plane and the normal line to the given surface at the given point. $f(x,y,z)=xy+yz+xz=3$ at point $(1,1,1).$ For the normal line, enter symmetric equations of the line."
  answer="x-1=y-1=z-1"
  answerDisplay="$x-1=y-1=z-1$"
  hint="The line passes through the point in the direction of the gradient there."
>}}

{{< fillin
  question="Find equations of the tangent plane and the normal line to the given surface at the given point. $f(x,y,z)=xe^y\cos z-z=1$ at point $(1,0,0).$ For the tangent plane, enter an equation of the plane."
  answer="x+y-z=1"
  answerDisplay="$x+y-z=1$"
  hint="Evaluate the three partial derivatives of $f$ at the point. They are the components of a normal vector of the plane."
>}}

{{< fillin
  question="Find equations of the tangent plane and the normal line to the given surface at the given point. $f(x,y,z)=xe^y\cos z-z=1$ at point $(1,0,0).$ For the normal line, enter symmetric equations of the line."
  answer="x-1=y=-z"
  answerDisplay="$x-1=y=-z$"
  hint="Use the gradient at the point as the direction vector, and solve each parametric equation for the parameter."
>}}

{{< fillin
  question="The electrical potential (voltage) in a certain region of space is given by the function $V(x,y,z)=5x^2-3xy+xyz.$ Find the rate of change of the voltage at point $(3,4,5)$ in the direction of the vector $\langle1,1,-1\rangle.$ Enter the exact value."
  answer="\frac{32}{\sqrt{3}}"
  answerForm="exact"
  answerDisplay="$\tfrac{32}{\sqrt{3}}$"
  hint="Divide the vector by its magnitude, then take the dot product with the gradient of $V$ at the point."
>}}

{{< fillin
  question="The electrical potential (voltage) in a certain region of space is given by the function $V(x,y,z)=5x^2-3xy+xyz.$ In which direction does the voltage change most rapidly at point $(3,4,5)?$ Enter the gradient vector, which gives the direction."
  answer="\langle38,6,12\rangle"
  answerForm="decimal"
  answerDisplay="$\langle38,6,12\rangle$"
  hint="Find the three partial derivatives of $V$ and evaluate each one at the point."
>}}

{{< fillin
  question="The electrical potential (voltage) in a certain region of space is given by the function $V(x,y,z)=5x^2-3xy+xyz.$ What is the maximum rate of change of the voltage at point $(3,4,5)?$ Enter the exact value."
  answer="2\sqrt{406}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{406}$"
  hint="Find the magnitude of the gradient of $V$ at the point."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.6: Directional Derivatives and the Gradient](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The surface in the first figure, which the source draws without a formula, is a formula fitted to its drawing. The caption of the first figure says “the arrow” where the source names its color. In the figure for the directional derivative from the definition, the horizontal axes are relettered to agree with the function and the arrows are drawn along $\mathbf{u},$ with a note in place. In the figure for the maximum directional derivative, the tangent plane is a four-sided sheet without grid lines. The caption for the level curve says that both vectors are drawn shorter than they are, where the source says so of the tangent vector only, with a note in place. Cross-references to numbered equations, theorems, examples, and figures are reworded to name what they point to. The limit in the first example is written at $(x,y)$ where the source has $(a,b),$ with a note in place, and parentheses are added around its last sum. In the proof, the reason given for using the chain rule and the point in the last line are corrected; in the example with $\langle-5,12\rangle,$ a partial derivative and the result are corrected; the maximum value the source gives to the gradient is given to the directional derivative; and the last row of the key equations has the partial derivative with respect to $z,$ each with a note in place. Some partial derivatives that the source sets inside a display are given in the sentence before it, a comma after the partial derivatives in the example on the alternative method is a period, “chain Rule” is written “chain rule,” “directional cosines” is “direction cosines,” the name in the section on the dot product, and a comma is added in the exercise on an ideal fluid. Each checkpoint is an interactive component, and those with two answers are asked in two parts. The first question of the checkpoint on a maximum directional derivative is reworded. The checkpoint on level curves asks for the gradient and a tangent vector, and the drawing is not checked. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with two or three answers are asked in as many parts. The exercise that asks for the limit definition only does not check the method. The directions of the maximum rates of change are asked as unit vectors, with a note in place. The exercise on $f(x,y,z)=4x^5y^2z^3$ asks for the directional derivative, which is what the source answers, and not for the gradient. The exercise on $f(x,y)=x^2+4y^2$ asks for the gradient vector, its drawing is not checked, and its technology label is dropped. Two practice questions are written for this page. The line on how to enter a vector, instructions on the form of an answer, and hints for the practice exercises, for the second parts of the checkpoints, and for the checkpoint on the gradient in three variables are added.</small>
