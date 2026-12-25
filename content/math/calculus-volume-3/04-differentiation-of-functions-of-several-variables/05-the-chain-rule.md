---
title: The Chain Rule
description: >-
  Chain rules for one or more independent variables, tree diagrams, and implicit differentiation — adapted from OpenStax Calculus Volume 3, Section 4.5.
source_section: "4.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- State the chain rules for one or two independent variables.
- Use tree diagrams as an aid to understanding the chain rule for several independent and intermediate variables.
- Perform implicit differentiation of a function of two or more variables.
{{< /callout >}}

In single-variable calculus, we found that one of the most useful differentiation rules is the chain rule, which allows us to find the derivative of the composition of two functions. The same thing is true for multivariable calculus, but this time we have to deal with more than one form of the chain rule. In this section, we study extensions of the chain rule and learn how to take derivatives of compositions of functions of more than one variable.

## Chain Rules for One or Two Independent Variables

Recall that the chain rule for the derivative of a composite of two functions can be written in the form

$$\tfrac{d}{dx}(f(g(x)))=f'(g(x))g'(x).$$

In this equation, both $f(x)$ and $g(x)$ are functions of one variable. Now suppose that $f$ is a function of two variables and $g$ is a function of one variable. Or perhaps they are both functions of two variables, or even more. How would we calculate the derivative in these cases? The following theorem gives us the answer for the case of one independent variable.

{{< callout type="info" >}}
**Chain Rule for One Independent Variable.** Suppose that $x=g(t)$ and $y=h(t)$ are differentiable functions of $t$ and $z=f(x,y)$ is a differentiable function of $x$ and $y.$ Then $z=f(x(t),y(t))$ is a differentiable function of $t$ and

$$\tfrac{dz}{dt}=\tfrac{\partial z}{\partial x}\cdot\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\cdot\tfrac{dy}{dt},$$

where the ordinary derivatives are evaluated at $t$ and the partial derivatives are evaluated at $(x,y).$
{{< /callout >}}

**Proof**

The proof of this theorem uses the definition of differentiability of a function of two variables. Suppose that $f$ is differentiable at the point $P(x_0,y_0),$ where $x_0=g(t_0)$ and $y_0=h(t_0)$ for a fixed value of $t_0.$ We wish to prove that $z=f(x(t),y(t))$ is differentiable at $t=t_0$ and that the formula for $dz/dt$ in the theorem holds at that point as well.

Since $f$ is differentiable at $P,$ we know that

$$z(t)=f(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)+E(x,y),$$

where $\lim\limits_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}=0.$ We then subtract $z_0=f(x_0,y_0)$ from both sides of this equation:

$$
\begin{aligned}z(t)-z(t_0)&=f(x(t),y(t))-f(x(t_0),y(t_0))\\[4pt]&=f_x(x_0,y_0)(x(t)-x(t_0))+f_y(x_0,y_0)(y(t)-y(t_0))+E(x(t),y(t)).\end{aligned}
$$

Next, we divide both sides by $t-t_0\text{:}$

$$\tfrac{z(t)-z(t_0)}{t-t_0}=f_x(x_0,y_0)\left(\tfrac{x(t)-x(t_0)}{t-t_0}\right)+f_y(x_0,y_0)\left(\tfrac{y(t)-y(t_0)}{t-t_0}\right)+\tfrac{E(x(t),y(t))}{t-t_0}.$$

Then we take the limit as $t$ approaches $t_0\text{:}$

$$
\begin{aligned}\lim\limits_{t\to t_0}\tfrac{z(t)-z(t_0)}{t-t_0}&=f_x(x_0,y_0)\lim\limits_{t\to t_0}\left(\tfrac{x(t)-x(t_0)}{t-t_0}\right)+f_y(x_0,y_0)\lim\limits_{t\to t_0}\left(\tfrac{y(t)-y(t_0)}{t-t_0}\right)\\[10pt]&\quad+\lim\limits_{t\to t_0}\tfrac{E(x(t),y(t))}{t-t_0}.\end{aligned}
$$

The left-hand side of this equation is equal to $dz/dt,$ which leads to

$$\tfrac{dz}{dt}=f_x(x_0,y_0)\tfrac{dx}{dt}+f_y(x_0,y_0)\tfrac{dy}{dt}+\lim\limits_{t\to t_0}\tfrac{E(x(t),y(t))}{t-t_0}.$$

The last term can be rewritten as

$$
\begin{aligned}\lim\limits_{t\to t_0}\tfrac{E(x(t),y(t))}{t-t_0}&=\lim\limits_{t\to t_0}\left(\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}\,\tfrac{\sqrt{(x-x_0)^2+(y-y_0)^2}}{t-t_0}\right)\\[10pt]&=\lim\limits_{t\to t_0}\left(\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}\right)\lim\limits_{t\to t_0}\left(\tfrac{\sqrt{(x-x_0)^2+(y-y_0)^2}}{t-t_0}\right).\end{aligned}
$$

As $t$ approaches $t_0,$ $(x(t),y(t))$ approaches $(x(t_0),y(t_0)),$ so we can rewrite the last product as

$$\lim\limits_{(x,y)\to(x_0,y_0)}\left(\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}\right)\lim\limits_{(x,y)\to(x_0,y_0)}\left(\tfrac{\sqrt{(x-x_0)^2+(y-y_0)^2}}{t-t_0}\right).$$

Since the first limit is equal to zero, we need only show that the second limit is finite:

$$
\begin{aligned}\lim\limits_{(x,y)\to(x_0,y_0)}\left(\tfrac{\sqrt{(x-x_0)^2+(y-y_0)^2}}{t-t_0}\right)&=\lim\limits_{(x,y)\to(x_0,y_0)}\left(\sqrt{\tfrac{(x-x_0)^2+(y-y_0)^2}{(t-t_0)^2}}\right)\\[10pt]&=\lim\limits_{(x,y)\to(x_0,y_0)}\left(\sqrt{\left(\tfrac{x-x_0}{t-t_0}\right)^2+\left(\tfrac{y-y_0}{t-t_0}\right)^2}\right)\\[10pt]&=\sqrt{\left(\lim\limits_{(x,y)\to(x_0,y_0)}\left(\tfrac{x-x_0}{t-t_0}\right)\right)^2+\left(\lim\limits_{(x,y)\to(x_0,y_0)}\left(\tfrac{y-y_0}{t-t_0}\right)\right)^2}.\end{aligned}
$$

*Source note:* The first step above holds only for $t>t_0;$ for $t<t_0,$ the quotient on the left is the negative of the radical, so the two sides differ and the limit on the left may not exist. The theorem still holds, because the quotient is bounded near $t_0,$ and a bounded factor times a factor that tends to zero tends to zero.

Since $x(t)$ and $y(t)$ are both differentiable functions of $t,$ both limits inside the last radical exist. Therefore, this value is finite. This proves the chain rule at $t=t_0;$ the rest of the theorem follows from the assumption that all functions are differentiable over their entire domains.

□

Closer examination of the formula for $dz/dt$ reveals an interesting pattern. The first term in the equation is $\tfrac{\partial f}{\partial x}\cdot\tfrac{dx}{dt}$ and the second term is $\tfrac{\partial f}{\partial y}\cdot\tfrac{dy}{dt}.$ Recall that when multiplying fractions, cancelation can be used. If we treat these derivatives as fractions, then each product “simplifies” to something resembling $\partial f/dt.$ The variables $x$ and $y$ that disappear in this simplification are often called **intermediate variables**: they are independent variables for the function $f,$ but are dependent variables for the variable $t.$ Two terms appear on the right-hand side of the formula, and $f$ is a function of two variables. This pattern works with functions of more than two variables as well, as we see later in this section.

### Example: Using the Chain Rule

Calculate $dz/dt$ for each of the following functions:

a. $z=f(x,y)=4x^2+3y^2,\ x=x(t)=\sin t,\ y=y(t)=\cos t$

b. $z=f(x,y)=\sqrt{x^2-y^2},\ x=x(t)=e^{2t},\ y=y(t)=e^{-t}$

**Solution**

a. To use the chain rule, we need four quantities—$\partial z/\partial x,$ $\partial z/\partial y,$ $dx/dt,$ and $dy/dt\text{:}$

$$
\begin{aligned}\tfrac{\partial z}{\partial x}&=8x&\quad\tfrac{\partial z}{\partial y}&=6y\\[4pt]\tfrac{dx}{dt}&=\cos t&\quad\tfrac{dy}{dt}&=-\sin t\end{aligned}
$$

Now, we substitute each of these into the formula for $dz/dt\text{:}$

$$
\begin{aligned}\tfrac{dz}{dt}&=\tfrac{\partial z}{\partial x}\cdot\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\cdot\tfrac{dy}{dt}\\[4pt]&=(8x)(\cos t)+(6y)(-\sin t)\\[4pt]&=8x\cos t-6y\sin t.\end{aligned}
$$

This answer has three variables in it. To reduce it to one variable, use the fact that $x(t)=\sin t$ and $y(t)=\cos t.$ We obtain

$$
\begin{aligned}\tfrac{dz}{dt}&=8x\cos t-6y\sin t\\[4pt]&=8(\sin t)\cos t-6(\cos t)\sin t\\[4pt]&=2\sin t\cos t.\end{aligned}
$$

This derivative can also be calculated by first substituting $x(t)$ and $y(t)$ into $f(x,y),$ then differentiating with respect to $t\text{:}$

$$
\begin{aligned}z&=f(x,y)\\[4pt]&=f(x(t),y(t))\\[4pt]&=4(x(t))^2+3(y(t))^2\\[4pt]&=4\sin^2t+3\cos^2t.\end{aligned}
$$

Then

$$
\begin{aligned}\tfrac{dz}{dt}&=2(4\sin t)(\cos t)+2(3\cos t)(-\sin t)\\[4pt]&=8\sin t\cos t-6\sin t\cos t\\[4pt]&=2\sin t\cos t,\end{aligned}
$$

which is the same solution. However, it may not always be this easy to differentiate in this form.

b. To use the chain rule, we again need four quantities—$\partial z/\partial x,$ $\partial z/\partial y,$ $dx/dt,$ and $dy/dt\text{:}$

$$
\begin{aligned}\tfrac{\partial z}{\partial x}&=\tfrac{x}{\sqrt{x^2-y^2}}&\quad\tfrac{\partial z}{\partial y}&=\tfrac{-y}{\sqrt{x^2-y^2}}\\[4pt]\tfrac{dx}{dt}&=2e^{2t}&\quad\tfrac{dy}{dt}&=-e^{-t}.\end{aligned}
$$

We substitute each of these into the formula for $dz/dt\text{:}$

$$
\begin{aligned}\tfrac{dz}{dt}&=\tfrac{\partial z}{\partial x}\cdot\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\cdot\tfrac{dy}{dt}\\[4pt]&=\left(\tfrac{x}{\sqrt{x^2-y^2}}\right)(2e^{2t})+\left(\tfrac{-y}{\sqrt{x^2-y^2}}\right)(-e^{-t})\\[4pt]&=\tfrac{2xe^{2t}+ye^{-t}}{\sqrt{x^2-y^2}}.\end{aligned}
$$

To reduce this to one variable, we use the fact that $x(t)=e^{2t}$ and $y(t)=e^{-t}.$ Therefore,

$$
\begin{aligned}\tfrac{dz}{dt}&=\tfrac{2xe^{2t}+ye^{-t}}{\sqrt{x^2-y^2}}\\[4pt]&=\tfrac{2(e^{2t})e^{2t}+(e^{-t})e^{-t}}{\sqrt{e^{4t}-e^{-2t}}}\\[4pt]&=\tfrac{2e^{4t}+e^{-2t}}{\sqrt{e^{4t}-e^{-2t}}}.\end{aligned}
$$

To eliminate negative exponents, we multiply the top by $e^{2t}$ and the bottom by $\sqrt{e^{4t}}\text{:}$

$$
\begin{aligned}\tfrac{dz}{dt}&=\tfrac{2e^{4t}+e^{-2t}}{\sqrt{e^{4t}-e^{-2t}}}\cdot\tfrac{e^{2t}}{\sqrt{e^{4t}}}\\[4pt]&=\tfrac{2e^{6t}+1}{\sqrt{e^{8t}-e^{2t}}}\\[4pt]&=\tfrac{2e^{6t}+1}{\sqrt{e^{2t}(e^{6t}-1)}}\\[4pt]&=\tfrac{2e^{6t}+1}{e^t\sqrt{e^{6t}-1}}.\end{aligned}
$$

Again, this derivative can also be calculated by first substituting $x(t)$ and $y(t)$ into $f(x,y),$ then differentiating with respect to $t\text{:}$

$$
\begin{aligned}z&=f(x,y)\\[4pt]&=f(x(t),y(t))\\[4pt]&=\sqrt{(x(t))^2-(y(t))^2}\\[4pt]&=\sqrt{e^{4t}-e^{-2t}}\\[4pt]&=(e^{4t}-e^{-2t})^{1/2}.\end{aligned}
$$

Then

$$
\begin{aligned}\tfrac{dz}{dt}&=\tfrac12(e^{4t}-e^{-2t})^{-1/2}(4e^{4t}+2e^{-2t})\\[4pt]&=\tfrac{2e^{4t}+e^{-2t}}{\sqrt{e^{4t}-e^{-2t}}}.\end{aligned}
$$

This is the same solution.

{{< fillin
  question="Calculate $dz/dt$ given the following functions: $z=f(x,y)=x^2-3xy+2y^2,$ $x=x(t)=3\sin(2t),$ $y=y(t)=4\cos(2t).$ Express the final answer in terms of $t.$"
  answer="-46\sin(4t)-72\cos(4t)"
  answerDisplay="$\tfrac{dz}{dt}=-46\sin(4t)-72\cos(4t)$"
  hint="Calculate $\partial z/\partial x,$ $\partial z/\partial y,$ $dx/dt,$ and $dy/dt,$ then use the formula for $dz/dt$ in the chain rule for one independent variable."
>}}

It is often useful to create a visual representation of the formula for $dz/dt$ for the chain rule. This is called a **tree diagram** for the chain rule for functions of one variable and it provides a way to remember the formula (see the following figure). This diagram can be expanded for functions of more than one variable, as we shall see very shortly.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A tree diagram read from left to right. It starts at z = f(x, y) and splits into two branches. The upper branch, labeled ∂z/∂x, leads to x = x(t); from there a branch labeled dx/dt leads to t, and the end is labeled with the product ∂z/∂x dx/dt. The lower branch, labeled ∂z/∂y, leads to y = y(t); from there a branch labeled dy/dt leads to t, and the end is labeled with the product ∂z/∂y dy/dt.","unit":0.68,"segments":[{"from":[94,148],"to":[205,245]},{"from":[205,245],"to":[372,245]},{"from":[94,148],"to":[205,51]},{"from":[205,51],"to":[372,51]}],"texts":[{"at":[0,143],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y})"},{"at":[173,258],"text":"\\mathit{x} = \\mathit{x}(\\mathit{t})"},{"at":[173,28],"text":"\\mathit{y} = \\mathit{y}(\\mathit{t})"},{"at":[122,213],"text":"\\frac{∂z}{∂x}","italic":true},{"at":[122,68],"text":"\\frac{∂z}{∂y}","italic":true},{"at":[277,264],"text":"\\frac{dx}{dt}","italic":true},{"at":[277,17],"text":"\\frac{dy}{dt}","italic":true},{"at":[379,239],"text":"t","italic":true},{"at":[379,45],"text":"t","italic":true},{"at":[400,239],"text":"\\frac{∂z}{∂x}\\frac{dx}{dt}","italic":true},{"at":[400,45],"text":"\\frac{∂z}{∂y}\\frac{dy}{dt}","italic":true}]}
{{< /apfigure >}}

*Tree diagram for the case $\tfrac{dz}{dt}=\tfrac{\partial z}{\partial x}\cdot\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\cdot\tfrac{dy}{dt}.$*

In this diagram, the leftmost corner corresponds to $z=f(x,y).$ Since $f$ has two **independent variables**, there are two lines coming from this corner. The upper branch corresponds to the variable $x$ and the lower branch corresponds to the variable $y.$ Since each of these variables is then dependent on one variable $t,$ one branch then comes from $x$ and one branch comes from $y.$ Last, each of the branches on the far right has a label that represents the path traveled to reach that branch. The top branch is reached by following the $x$ branch, then the $t$ branch; therefore, it is labeled $(\partial z/\partial x)\times(dx/dt).$ The bottom branch is similar: first the $y$ branch, then the $t$ branch. This branch is labeled $(\partial z/\partial y)\times(dy/dt).$ To get the formula for $dz/dt,$ add all the terms that appear on the rightmost side of the diagram. This gives us the formula in the chain rule for one independent variable.

In the next theorem, $z=f(x,y)$ is a function of $x$ and $y,$ and both $x=g(u,v)$ and $y=h(u,v)$ are functions of the independent variables $u$ and $v.$

{{< callout type="info" >}}
**Chain Rule for Two Independent Variables.** Suppose $x=g(u,v)$ and $y=h(u,v)$ are differentiable functions of $u$ and $v,$ and $z=f(x,y)$ is a differentiable function of $x$ and $y.$ Then, $z=f(g(u,v),h(u,v))$ is a differentiable function of $u$ and $v,$ and

$$\tfrac{\partial z}{\partial u}=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial u}$$

and

$$\tfrac{\partial z}{\partial v}=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial v}.$$
{{< /callout >}}

We can draw a tree diagram for each of these formulas as well as follows.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A tree diagram read from left to right. It starts at z = f(x, y) and splits into two branches. The upper branch, labeled ∂z/∂x, leads to x = g(u, v), which splits again: a branch labeled ∂x/∂u leads to u, with the product ∂z/∂x ∂x/∂u at its end, and a branch labeled ∂x/∂v leads to v, with the product ∂z/∂x ∂x/∂v at its end. The lower branch, labeled ∂z/∂y, leads to y = h(u, v), which splits again: a branch labeled ∂y/∂u leads to u, with the product ∂z/∂y ∂y/∂u at its end, and a branch labeled ∂y/∂v leads to v, with the product ∂z/∂y ∂y/∂v at its end.","unit":0.68,"segments":[{"from":[94,169],"to":[195,264]},{"from":[195,264],"to":[345,311]},{"from":[195,264],"to":[345,228]},{"from":[94,169],"to":[195,73]},{"from":[195,73],"to":[345,109]},{"from":[195,73],"to":[345,25]}],"texts":[{"at":[0,164],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y})"},{"at":[119,278],"text":"\\mathit{x} = \\mathit{g}(\\mathit{u}, \\mathit{v})"},{"at":[119,47],"text":"\\mathit{y} = \\mathit{h}(\\mathit{u}, \\mathit{v})"},{"at":[112,232],"text":"\\frac{∂z}{∂x}","italic":true},{"at":[112,90],"text":"\\frac{∂z}{∂y}","italic":true},{"at":[251,309],"text":"\\frac{∂x}{∂u}","italic":true},{"at":[251,216],"text":"\\frac{∂x}{∂v}","italic":true},{"at":[251,113],"text":"\\frac{∂y}{∂u}","italic":true},{"at":[251,16],"text":"\\frac{∂y}{∂v}","italic":true},{"at":[352,306],"text":"u","italic":true},{"at":[352,223],"text":"v","italic":true},{"at":[352,104],"text":"u","italic":true},{"at":[352,20],"text":"v","italic":true},{"at":[373,305],"text":"\\frac{∂z}{∂x}\\frac{∂x}{∂u}","italic":true},{"at":[373,222],"text":"\\frac{∂z}{∂x}\\frac{∂x}{∂v}","italic":true},{"at":[373,103],"text":"\\frac{∂z}{∂y}\\frac{∂y}{∂u}","italic":true},{"at":[373,19],"text":"\\frac{∂z}{∂y}\\frac{∂y}{∂v}","italic":true}]}
{{< /apfigure >}}

*Tree diagram for $\tfrac{\partial z}{\partial u}=\tfrac{\partial z}{\partial x}\cdot\tfrac{\partial x}{\partial u}+\tfrac{\partial z}{\partial y}\cdot\tfrac{\partial y}{\partial u}$ and $\tfrac{\partial z}{\partial v}=\tfrac{\partial z}{\partial x}\cdot\tfrac{\partial x}{\partial v}+\tfrac{\partial z}{\partial y}\cdot\tfrac{\partial y}{\partial v}.$*

To derive the formula for $\partial z/\partial u,$ start from the left side of the diagram, then follow only the branches that end with $u$ and add the terms that appear at the end of those branches. For the formula for $\partial z/\partial v,$ follow only the branches that end with $v$ and add the terms that appear at the end of those branches.

There is an important difference between these two chain rule theorems. In the chain rule for one independent variable, the left-hand side of the formula for the derivative is not a partial derivative, but in the chain rule for two independent variables it is. The reason is that, in the chain rule for one independent variable, $z$ is ultimately a function of $t$ alone, whereas in the chain rule for two independent variables, $z$ is a function of both $u$ and $v.$

### Example: Using the Chain Rule for Two Variables

Calculate $\partial z/\partial u$ and $\partial z/\partial v$ using the following functions:

$$z=f(x,y)=3x^2-2xy+y^2,\quad x=x(u,v)=3u+2v,\quad y=y(u,v)=4u-v.$$

**Solution**

To implement the chain rule for two variables, we need six partial derivatives—$\partial z/\partial x,$ $\partial z/\partial y,$ $\partial x/\partial u,$ $\partial x/\partial v,$ $\partial y/\partial u,$ and $\partial y/\partial v\text{:}$

$$
\begin{aligned}\tfrac{\partial z}{\partial x}&=6x-2y&\quad\tfrac{\partial z}{\partial y}&=-2x+2y\\[4pt]\tfrac{\partial x}{\partial u}&=3&\quad\tfrac{\partial x}{\partial v}&=2\\[4pt]\tfrac{\partial y}{\partial u}&=4&\quad\tfrac{\partial y}{\partial v}&=-1.\end{aligned}
$$

To find $\partial z/\partial u,$ we use the first formula in the chain rule for two independent variables:

$$
\begin{aligned}\tfrac{\partial z}{\partial u}&=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial u}\\[4pt]&=3(6x-2y)+4(-2x+2y)\\[4pt]&=10x+2y.\end{aligned}
$$

Next, we substitute $x(u,v)=3u+2v$ and $y(u,v)=4u-v\text{:}$

$$
\begin{aligned}\tfrac{\partial z}{\partial u}&=10x+2y\\[4pt]&=10(3u+2v)+2(4u-v)\\[4pt]&=38u+18v.\end{aligned}
$$

To find $\partial z/\partial v,$ we use the second formula:

$$
\begin{aligned}\tfrac{\partial z}{\partial v}&=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial v}\\[4pt]&=2(6x-2y)+(-1)(-2x+2y)\\[4pt]&=14x-6y.\end{aligned}
$$

Then we substitute $x(u,v)=3u+2v$ and $y(u,v)=4u-v\text{:}$

$$
\begin{aligned}\tfrac{\partial z}{\partial v}&=14x-6y\\[4pt]&=14(3u+2v)-6(4u-v)\\[4pt]&=18u+34v.\end{aligned}
$$

{{< fillin
  question="Calculate $\partial z/\partial u$ and $\partial z/\partial v$ given the following functions: $z=f(x,y)=\tfrac{2x-y}{x+3y},$ $x(u,v)=e^{2u}\cos(3v),$ $y(u,v)=e^{2u}\sin(3v).$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial z}{\partial u}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial z}{\partial u}=0$"
  hint="Calculate $\partial z/\partial x,$ $\partial z/\partial y,$ $\partial x/\partial u,$ $\partial x/\partial v,$ $\partial y/\partial u,$ and $\partial y/\partial v,$ then use the two formulas in the chain rule for two independent variables."
>}}

{{< fillin
  question="Calculate $\partial z/\partial u$ and $\partial z/\partial v$ given the following functions: $z=f(x,y)=\tfrac{2x-y}{x+3y},$ $x(u,v)=e^{2u}\cos(3v),$ $y(u,v)=e^{2u}\sin(3v).$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial z}{\partial v}.$"
  answer="\frac{-21}{(3\sin(3v)+\cos(3v))^{2}}"
  answerDisplay="$\tfrac{\partial z}{\partial v}=\tfrac{-21}{(3\sin(3v)+\cos(3v))^2}$"
  hint="Calculate $\partial z/\partial x,$ $\partial z/\partial y,$ $\partial x/\partial u,$ $\partial x/\partial v,$ $\partial y/\partial u,$ and $\partial y/\partial v,$ then use the two formulas in the chain rule for two independent variables."
>}}

## The Generalized Chain Rule

Now that we’ve seen how to extend the original chain rule to functions of two variables, it is natural to ask: Can we extend the rule to more than two variables? The answer is yes, as the **generalized chain rule** states.

{{< callout type="info" >}}
**Generalized Chain Rule.** Let $w=f(x_1,x_2,\ldots,x_m)$ be a differentiable function of $m$ independent variables, and for each $i\in\{1,\ldots,m\},$ let $x_i=x_i(t_1,t_2,\ldots,t_n)$ be a differentiable function of $n$ independent variables. Then

$$\tfrac{\partial w}{\partial t_j}=\tfrac{\partial w}{\partial x_1}\,\tfrac{\partial x_1}{\partial t_j}+\tfrac{\partial w}{\partial x_2}\,\tfrac{\partial x_2}{\partial t_j}+\cdots+\tfrac{\partial w}{\partial x_m}\,\tfrac{\partial x_m}{\partial t_j}$$

for any $j\in\{1,2,\ldots,n\}.$
{{< /callout >}}

In the next example we calculate the derivative of a function of three independent variables in which each of the three variables is dependent on two other variables.

### Example: Using the Generalized Chain Rule

Calculate $\partial w/\partial u$ and $\partial w/\partial v$ using the following functions:

$$
\begin{aligned}w&=f(x,y,z)=3x^2-2xy+4z^2\\[4pt]x&=x(u,v)=e^u\sin v\\[4pt]y&=y(u,v)=e^u\cos v\\[4pt]z&=z(u,v)=e^u.\end{aligned}
$$

**Solution**

The formulas for $\partial w/\partial u$ and $\partial w/\partial v$ are

$$
\begin{aligned}\tfrac{\partial w}{\partial u}&=\tfrac{\partial w}{\partial x}\cdot\tfrac{\partial x}{\partial u}+\tfrac{\partial w}{\partial y}\cdot\tfrac{\partial y}{\partial u}+\tfrac{\partial w}{\partial z}\cdot\tfrac{\partial z}{\partial u}\\[4pt]\tfrac{\partial w}{\partial v}&=\tfrac{\partial w}{\partial x}\cdot\tfrac{\partial x}{\partial v}+\tfrac{\partial w}{\partial y}\cdot\tfrac{\partial y}{\partial v}+\tfrac{\partial w}{\partial z}\cdot\tfrac{\partial z}{\partial v}.\end{aligned}
$$

Therefore, there are nine different partial derivatives that need to be calculated and substituted. We need to calculate each of them:

$$
\begin{aligned}\tfrac{\partial w}{\partial x}&=6x-2y&\quad\tfrac{\partial w}{\partial y}&=-2x&\quad\tfrac{\partial w}{\partial z}&=8z\\[4pt]\tfrac{\partial x}{\partial u}&=e^u\sin v&\quad\tfrac{\partial y}{\partial u}&=e^u\cos v&\quad\tfrac{\partial z}{\partial u}&=e^u\\[4pt]\tfrac{\partial x}{\partial v}&=e^u\cos v&\quad\tfrac{\partial y}{\partial v}&=-e^u\sin v&\quad\tfrac{\partial z}{\partial v}&=0.\end{aligned}
$$

Now, we substitute each of them into the first formula to calculate $\partial w/\partial u\text{:}$

$$
\begin{aligned}\tfrac{\partial w}{\partial u}&=\tfrac{\partial w}{\partial x}\cdot\tfrac{\partial x}{\partial u}+\tfrac{\partial w}{\partial y}\cdot\tfrac{\partial y}{\partial u}+\tfrac{\partial w}{\partial z}\cdot\tfrac{\partial z}{\partial u}\\[4pt]&=(6x-2y)e^u\sin v-2xe^u\cos v+8ze^u,\end{aligned}
$$

then substitute $x(u,v)=e^u\sin v,$ $y(u,v)=e^u\cos v,$ and $z(u,v)=e^u$ into this equation:

$$
\begin{aligned}\tfrac{\partial w}{\partial u}&=(6x-2y)e^u\sin v-2xe^u\cos v+8ze^u\\[4pt]&=(6e^u\sin v-2e^u\cos v)e^u\sin v-2(e^u\sin v)e^u\cos v+8e^{2u}\\[4pt]&=6e^{2u}\sin^2v-4e^{2u}\sin v\cos v+8e^{2u}\\[4pt]&=2e^{2u}(3\sin^2v-2\sin v\cos v+4).\end{aligned}
$$

Next, we calculate $\partial w/\partial v\text{:}$

$$
\begin{aligned}\tfrac{\partial w}{\partial v}&=\tfrac{\partial w}{\partial x}\cdot\tfrac{\partial x}{\partial v}+\tfrac{\partial w}{\partial y}\cdot\tfrac{\partial y}{\partial v}+\tfrac{\partial w}{\partial z}\cdot\tfrac{\partial z}{\partial v}\\[4pt]&=(6x-2y)e^u\cos v-2x(-e^u\sin v)+8z(0),\end{aligned}
$$

then we substitute $x(u,v)=e^u\sin v,$ $y(u,v)=e^u\cos v,$ and $z(u,v)=e^u$ into this equation:

$$
\begin{aligned}\tfrac{\partial w}{\partial v}&=(6x-2y)e^u\cos v-2x(-e^u\sin v)\\[4pt]&=(6e^u\sin v-2e^u\cos v)e^u\cos v+2(e^u\sin v)(e^u\sin v)\\[4pt]&=2e^{2u}\sin^2v+6e^{2u}\sin v\cos v-2e^{2u}\cos^2v\\[4pt]&=2e^{2u}(\sin^2v+3\sin v\cos v-\cos^2v).\end{aligned}
$$

*Source note:* The source prints the last line as $2e^{2u}(v+3\sin\sin v\cos\cos v-v).$ The squares are missing there and two function names are doubled. The line here is the line above it with $2e^{2u}$ factored out.

{{< fillin
  question="Calculate $\partial w/\partial u$ and $\partial w/\partial v$ given the following functions: $w=f(x,y,z)=\tfrac{x+2y-4z}{2x-y+3z},$ $x=x(u,v)=e^{2u}\cos(3v),$ $y=y(u,v)=e^{2u}\sin(3v),$ $z=z(u,v)=e^{2u}.$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial w}{\partial u}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$\tfrac{\partial w}{\partial u}=0$"
  hint="Calculate nine partial derivatives, then use the same formulas from the example on using the generalized chain rule."
>}}

{{< fillin
  question="Calculate $\partial w/\partial u$ and $\partial w/\partial v$ given the following functions: $w=f(x,y,z)=\tfrac{x+2y-4z}{2x-y+3z},$ $x=x(u,v)=e^{2u}\cos(3v),$ $y=y(u,v)=e^{2u}\sin(3v),$ $z=z(u,v)=e^{2u}.$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial w}{\partial v}.$"
  answer="\frac{15-33\sin(3v)+6\cos(3v)}{(3+2\cos(3v)-\sin(3v))^{2}}"
  answerDisplay="$\tfrac{\partial w}{\partial v}=\tfrac{15-33\sin(3v)+6\cos(3v)}{(3+2\cos(3v)-\sin(3v))^2}$"
  hint="Calculate nine partial derivatives, then use the same formulas from the example on using the generalized chain rule."
>}}

### Example: Drawing a Tree Diagram

Create a tree diagram for the case when

$$w=f(x,y,z),\quad x=x(t,u,v),\quad y=y(t,u,v),\quad z=z(t,u,v)$$

and write out the formulas for the three partial derivatives of $w.$

**Solution**

Starting from the left, the function $f$ has three independent variables: $x,$ $y,$ and $z.$ Therefore, three branches must be emanating from the first node. Each of these three branches also has three branches, for each of the variables $t,$ $u,$ and $v.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A tree diagram read from left to right. It starts at w = f(x, y, z) and splits into three branches. The upper branch, labeled ∂w/∂x, leads to x = x(t, u, v), which splits into three branches that end at t, u, and v, with the products ∂w/∂x ∂x/∂t, ∂w/∂x ∂x/∂u, and ∂w/∂x ∂x/∂v. The middle branch, labeled ∂w/∂y, leads to y = y(t, u, v), which splits into three branches that end at t, u, and v, with the products ∂w/∂y ∂y/∂t, ∂w/∂y ∂y/∂u, and ∂w/∂y ∂y/∂v. The lower branch, labeled ∂w/∂z, leads to z = z(t, u, v), which splits into three branches that end at t, u, and v, with the products ∂w/∂z ∂z/∂t, ∂w/∂z ∂z/∂u, and ∂w/∂z ∂z/∂v.","unit":0.66,"segments":[{"from":[116,276],"to":[269,466]},{"from":[116,276],"to":[269,276]},{"from":[116,276],"to":[269,86]},{"from":[269,466],"to":[495,530]},{"from":[269,466],"to":[495,466]},{"from":[269,466],"to":[495,403]},{"from":[269,276],"to":[495,339]},{"from":[269,276],"to":[495,276]},{"from":[269,276],"to":[495,213]},{"from":[269,86],"to":[495,148]},{"from":[269,86],"to":[495,86]},{"from":[269,86],"to":[495,22]}],"texts":[{"at":[-24,271],"text":"\\mathit{w} = \\mathit{f}(\\mathit{x}, \\mathit{y}, \\mathit{z})"},{"at":[130,475],"text":"\\mathit{x} = \\mathit{x}(\\mathit{t}, \\mathit{u}, \\mathit{v})"},{"at":[182,239],"text":"\\mathit{y} = \\mathit{y}(\\mathit{t}, \\mathit{u}, \\mathit{v})"},{"at":[130,63],"text":"\\mathit{z} = \\mathit{z}(\\mathit{t}, \\mathit{u}, \\mathit{v})"},{"at":[137,365],"text":"\\frac{∂w}{∂x}","italic":true},{"at":[186,297],"text":"\\frac{∂w}{∂y}","italic":true},{"at":[137,171],"text":"\\frac{∂w}{∂z}","italic":true},{"at":[503,525],"text":"t","italic":true},{"at":[524,524],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂t}","italic":true},{"at":[503,461],"text":"u","italic":true},{"at":[524,460],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂u}","italic":true},{"at":[503,398],"text":"v","italic":true},{"at":[524,397],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂v}","italic":true},{"at":[503,334],"text":"t","italic":true},{"at":[524,333],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂t}","italic":true},{"at":[503,271],"text":"u","italic":true},{"at":[524,270],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂u}","italic":true},{"at":[503,208],"text":"v","italic":true},{"at":[524,207],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂v}","italic":true},{"at":[503,143],"text":"t","italic":true},{"at":[524,142],"text":"\\frac{∂w}{∂z}\\frac{∂z}{∂t}","italic":true},{"at":[503,81],"text":"u","italic":true},{"at":[524,80],"text":"\\frac{∂w}{∂z}\\frac{∂z}{∂u}","italic":true},{"at":[503,17],"text":"v","italic":true},{"at":[524,16],"text":"\\frac{∂w}{∂z}\\frac{∂z}{∂v}","italic":true}]}
{{< /apfigure >}}

*Tree diagram for a function of three variables, each of which is a function of three independent variables.*

The three formulas are

$$
\begin{aligned}\tfrac{\partial w}{\partial t}&=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial t}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial t}+\tfrac{\partial w}{\partial z}\,\tfrac{\partial z}{\partial t}\\[4pt]\tfrac{\partial w}{\partial u}&=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial u}+\tfrac{\partial w}{\partial z}\,\tfrac{\partial z}{\partial u}\\[4pt]\tfrac{\partial w}{\partial v}&=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial v}+\tfrac{\partial w}{\partial z}\,\tfrac{\partial z}{\partial v}.\end{aligned}
$$

{{< multiplechoice
  question="Create a tree diagram for the case when $w=f(x,y),$ $x=x(t,u,v),$ $y=y(t,u,v)$ and write out the formulas for the three partial derivatives of $w.$ Which choice gives the three formulas?"
  answer="$\tfrac{\partial w}{\partial t}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial t}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial t},$ $\tfrac{\partial w}{\partial u}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial u},$ $\tfrac{\partial w}{\partial v}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial v}$"
  hint="Determine the number of branches that emanate from each node in the tree."
>}}
$\tfrac{\partial w}{\partial t}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial y}{\partial t}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial x}{\partial t},$ $\tfrac{\partial w}{\partial u}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial y}{\partial u}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial x}{\partial u},$ $\tfrac{\partial w}{\partial v}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial y}{\partial v}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial x}{\partial v}$
$\tfrac{\partial w}{\partial t}=\tfrac{\partial x}{\partial t}+\tfrac{\partial y}{\partial t},$ $\tfrac{\partial w}{\partial u}=\tfrac{\partial x}{\partial u}+\tfrac{\partial y}{\partial u},$ $\tfrac{\partial w}{\partial v}=\tfrac{\partial x}{\partial v}+\tfrac{\partial y}{\partial v}$
$\tfrac{\partial w}{\partial t}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial t}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial t},$ $\tfrac{\partial w}{\partial u}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial u},$ $\tfrac{\partial w}{\partial v}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial v}$
$\tfrac{\partial w}{\partial t}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial t}\cdot\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial t},$ $\tfrac{\partial w}{\partial u}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial u}\cdot\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial u},$ $\tfrac{\partial w}{\partial v}=\tfrac{\partial w}{\partial x}\,\tfrac{\partial x}{\partial v}\cdot\tfrac{\partial w}{\partial y}\,\tfrac{\partial y}{\partial v}$
{{< /multiplechoice >}}

After you answer, compare your tree diagram with this one.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A tree diagram read from left to right. It starts at w = f(x, y) and splits into two branches. The upper branch, labeled ∂w/∂x, leads to x = x(t, u, v), which splits into three branches that end at t, u, and v, with the products ∂w/∂x ∂x/∂t, ∂w/∂x ∂x/∂u, and ∂w/∂x ∂x/∂v. The lower branch, labeled ∂w/∂y, leads to y = y(t, u, v), which splits into three branches that end at t, u, and v, with the products ∂w/∂y ∂y/∂t, ∂w/∂y ∂y/∂u, and ∂w/∂y ∂y/∂v.","unit":0.68,"segments":[{"from":[98,165],"to":[200,259]},{"from":[98,165],"to":[200,69]},{"from":[200,259],"to":[348,305]},{"from":[200,259],"to":[348,259]},{"from":[200,259],"to":[348,214]},{"from":[200,69],"to":[348,115]},{"from":[200,69],"to":[348,69]},{"from":[200,69],"to":[348,22]}],"texts":[{"at":[0,160],"text":"\\mathit{w} = \\mathit{f}(\\mathit{x}, \\mathit{y})"},{"at":[113,277],"text":"\\mathit{x} = \\mathit{x}(\\mathit{t}, \\mathit{u}, \\mathit{v})"},{"at":[113,42],"text":"\\mathit{y} = \\mathit{y}(\\mathit{t}, \\mathit{u}, \\mathit{v})"},{"at":[110,225],"text":"\\frac{∂w}{∂x}","italic":true},{"at":[110,86],"text":"\\frac{∂w}{∂y}","italic":true},{"at":[356,300],"text":"t","italic":true},{"at":[374,299],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂t}","italic":true},{"at":[356,254],"text":"u","italic":true},{"at":[374,253],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂u}","italic":true},{"at":[356,209],"text":"v","italic":true},{"at":[374,208],"text":"\\frac{∂w}{∂x}\\frac{∂x}{∂v}","italic":true},{"at":[356,110],"text":"t","italic":true},{"at":[374,109],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂t}","italic":true},{"at":[356,64],"text":"u","italic":true},{"at":[374,63],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂u}","italic":true},{"at":[356,17],"text":"v","italic":true},{"at":[374,16],"text":"\\frac{∂w}{∂y}\\frac{∂y}{∂v}","italic":true}]}
{{< /apfigure >}}

*Tree diagram for a function of two variables, each of which is a function of three independent variables.*

## Implicit Differentiation

Recall from [Implicit Differentiation](/math/calculus-volume-1/03-derivatives/08-implicit-differentiation/) that **implicit differentiation** provides a method for finding $dy/dx$ when $y$ is defined implicitly as a function of $x.$ The method involves differentiating both sides of the equation defining the function with respect to $x,$ then solving for $dy/dx.$ Partial derivatives provide an alternative to this method.

Consider the ellipse defined by the equation $x^2+3y^2+4y-4=0$ as follows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The ellipse x² + 3y² + 4y − 4 = 0, centered on the y-axis a little below the origin and wider than it is tall. It crosses the x-axis at −2 and 2 and the y-axis at −2 and at about 0.67.","xMin":-3.6,"xMax":3.6,"yMin":-3.6,"yMax":3.6,"unit":40,"grid":false,"tickLabels":true,"circles":[{"at":[0,-0.6666666666666666],"r":2.309401076758503,"ry":1.3333333333333333}],"texts":[{"at":[0.18,1.2],"text":"\\mathit{x}^{2} + 3\\mathit{y}^{2} + 4\\mathit{y} − 4 = 0"}]}
{{< /apfigure >}}

*Graph of the ellipse defined by $x^2+3y^2+4y-4=0.$*

This equation implicitly defines $y$ as a function of $x.$ As such, we can find the derivative $dy/dx$ using the method of implicit differentiation:

$$
\begin{aligned}\tfrac{d}{dx}(x^2+3y^2+4y-4)&=\tfrac{d}{dx}(0)\\[4pt]2x+6y\tfrac{dy}{dx}+4\tfrac{dy}{dx}&=0\\[4pt](6y+4)\tfrac{dy}{dx}&=-2x\\[4pt]\tfrac{dy}{dx}&=-\tfrac{x}{3y+2}.\end{aligned}
$$

We can also define a function $z=f(x,y)$ by using the left-hand side of the equation defining the ellipse. Then $f(x,y)=x^2+3y^2+4y-4.$ The ellipse $x^2+3y^2+4y-4=0$ can then be described by the equation $f(x,y)=0.$ Using this function and the following theorem gives us an alternative approach to calculating $dy/dx.$

{{< callout type="info" >}}
**Implicit Differentiation of a Function of Two or More Variables.** Suppose the function $z=f(x,y)$ defines $y$ implicitly as a function $y=g(x)$ of $x$ via the equation $f(x,y)=0.$ Then

$$\tfrac{dy}{dx}=-\tfrac{\partial f/\partial x}{\partial f/\partial y}$$

provided $f_y(x,y)\ne0.$

If the equation $f(x,y,z)=0$ defines $z$ implicitly as a differentiable function of $x$ and $y,$ then

$$\tfrac{\partial z}{\partial x}=-\tfrac{\partial f/\partial x}{\partial f/\partial z}\quad\text{and}\quad\tfrac{\partial z}{\partial y}=-\tfrac{\partial f/\partial y}{\partial f/\partial z}$$

as long as $f_z(x,y,z)\ne0.$
{{< /callout >}}

The formula for $dy/dx$ in this theorem is a direct consequence of the chain rule. In particular, if we assume that $y$ is defined implicitly as a function of $x$ via the equation $f(x,y)=0,$ we can apply the chain rule to find $dy/dx\text{:}$

$$
\begin{aligned}\tfrac{d}{dx}f(x,y)&=\tfrac{d}{dx}(0)\\[4pt]\tfrac{\partial f}{\partial x}\cdot\tfrac{dx}{dx}+\tfrac{\partial f}{\partial y}\cdot\tfrac{dy}{dx}&=0\\[4pt]\tfrac{\partial f}{\partial x}+\tfrac{\partial f}{\partial y}\cdot\tfrac{dy}{dx}&=0.\end{aligned}
$$

Solving this equation for $dy/dx$ gives the formula for $dy/dx$ in the theorem. The formulas for $\partial z/\partial x$ and $\partial z/\partial y$ can be derived in a similar fashion.

Let’s now return to the problem that we started before the previous theorem. Using the theorem and the function $f(x,y)=x^2+3y^2+4y-4,$ we obtain

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=2x\\[4pt]\tfrac{\partial f}{\partial y}&=6y+4.\end{aligned}
$$

Then the formula for $dy/dx$ gives

$$\tfrac{dy}{dx}=-\tfrac{\partial f/\partial x}{\partial f/\partial y}=-\tfrac{2x}{6y+4}=-\tfrac{x}{3y+2},$$

which is the same result obtained by the earlier use of implicit differentiation.

### Example: Implicit Differentiation by Partial Derivatives

a. Calculate $dy/dx$ if $y$ is defined implicitly as a function of $x$ via the equation $3x^2-2xy+y^2+4x-6y-11=0.$ What is the equation of the tangent line to the graph of this curve at point $(2,1)?$

b. Calculate $\partial z/\partial x$ and $\partial z/\partial y,$ given $x^2e^y-yze^x=0.$

**Solution**

a. Set $f(x,y)=3x^2-2xy+y^2+4x-6y-11=0,$ then calculate $f_x$ and $f_y\text{:}$

$$
\begin{aligned}f_x&=6x-2y+4\\[4pt]f_y&=-2x+2y-6.\end{aligned}
$$

The derivative is given by

$$\tfrac{dy}{dx}=-\tfrac{\partial f/\partial x}{\partial f/\partial y}=-\tfrac{6x-2y+4}{-2x+2y-6}=\tfrac{3x-y+2}{x-y+3}.$$

The slope of the tangent line at point $(2,1)$ is given by

$$\left.\tfrac{dy}{dx}\right|_{(x,y)=(2,1)}=\tfrac{3(2)-1+2}{2-1+3}=\tfrac74.$$

To find an equation of the tangent line, we use the point-slope form (see the following figure):

$$
\begin{aligned}y-y_0&=m(x-x_0)\\[4pt]y-1&=\tfrac74(x-2)\\[4pt]y&=\tfrac74x-\tfrac72+1\\[4pt]y&=\tfrac74x-\tfrac52.\end{aligned}
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The ellipse 3x² − 2xy + y² + 4x − 6y − 11 = 0, tilted so that it rises steeply from lower left to upper right, between x = −2.7 and x = 3.7. The line y = 7/4 x − 5/2 touches it from the right at the point (2, 1).","xMin":-5.5,"xMax":7.5,"yMin":-2.6,"yMax":10.6,"unit":30,"grid":false,"tickLabels":true,"parametric":[{"x":"0.5+sqrt(10.25)*cos(t)","y":"3.5+sqrt(10.25)*cos(t)+sqrt(20.5)*sin(t)","from":0,"to":"2pi"}],"functions":[{"f":"7x/4-5/2","from":0.3,"to":7,"arrows":false}],"texts":[{"at":[-5.4,9.45],"text":"3\\mathit{x}^{2} − 2\\mathit{xy} + \\mathit{y}^{2}"},{"at":[-5.4,8.75],"text":"+ 4\\mathit{x} − 6\\mathit{y} − 11 = 0"},{"at":[3.75,3.3],"text":"\\mathit{y} = \\frac{7}{4}\\mathit{x} − \\frac{5}{2}"}]}
{{< /apfigure >}}

*Graph of the rotated ellipse defined by $3x^2-2xy+y^2+4x-6y-11=0.$*

b. We have $f(x,y,z)=x^2e^y-yze^x.$ Therefore,

$$
\begin{aligned}\tfrac{\partial f}{\partial x}&=2xe^y-yze^x\\[4pt]\tfrac{\partial f}{\partial y}&=x^2e^y-ze^x\\[4pt]\tfrac{\partial f}{\partial z}&=-ye^x.\end{aligned}
$$

Using the formulas for $\partial z/\partial x$ and $\partial z/\partial y$ in the theorem,

$$
\begin{aligned}\tfrac{\partial z}{\partial x}&=-\tfrac{\partial f/\partial x}{\partial f/\partial z}\\[4pt]&=-\tfrac{2xe^y-yze^x}{-ye^x}\\[4pt]&=\tfrac{2xe^y-yze^x}{ye^x}\end{aligned}
$$

and

$$
\begin{aligned}\tfrac{\partial z}{\partial y}&=-\tfrac{\partial f/\partial y}{\partial f/\partial z}\\[4pt]&=-\tfrac{x^2e^y-ze^x}{-ye^x}\\[4pt]&=\tfrac{x^2e^y-ze^x}{ye^x}.\end{aligned}
$$

{{< fillin
  question="Find $dy/dx$ if $y$ is defined implicitly as a function of $x$ by the equation $x^2+xy-y^2+7x-3y-26=0.$ Enter $\tfrac{dy}{dx}$ in terms of $x$ and $y.$"
  answer="\frac{2x+y+7}{2y-x+3}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{2x+y+7}{2y-x+3}$"
  hint="Calculate $\partial f/\partial x$ and $\partial f/\partial y,$ then use the formula for $dy/dx$ in the theorem on implicit differentiation."
>}}

{{< fillin
  question="The equation $x^2+xy-y^2+7x-3y-26=0$ defines $y$ implicitly as a function of $x.$ What is the equation of the tangent line to the graph of this curve at point $(3,-2)?$ Enter the equation in the form $y=mx+b.$"
  answer="y=-\frac{11}{4}x+\frac{25}{4}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-\tfrac{11}{4}x+\tfrac{25}{4}$"
  hint="Evaluate $dy/dx$ at the point to find the slope, then use the point-slope form."
>}}

## Key concepts

- The chain rule for functions of more than one variable involves the partial derivatives with respect to all the independent variables.
- Tree diagrams are useful for deriving formulas for the chain rule for functions of more than one variable, where each independent variable also depends on other variables.

## Key equations

| | |
| :--- | :--- |
| **Chain rule, one independent variable** | $\tfrac{dz}{dt}=\tfrac{\partial z}{\partial x}\cdot\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\cdot\tfrac{dy}{dt}$ |
| **Chain rule, two independent variables** | $\begin{aligned}\tfrac{\partial z}{\partial u}&=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial u}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial u}\\[4pt]\tfrac{\partial z}{\partial v}&=\tfrac{\partial z}{\partial x}\,\tfrac{\partial x}{\partial v}+\tfrac{\partial z}{\partial y}\,\tfrac{\partial y}{\partial v}\end{aligned}$ |
| **Generalized chain rule** | $\tfrac{\partial w}{\partial t_j}=\tfrac{\partial w}{\partial x_1}\,\tfrac{\partial x_1}{\partial t_j}+\tfrac{\partial w}{\partial x_2}\,\tfrac{\partial x_2}{\partial t_j}+\cdots+\tfrac{\partial w}{\partial x_m}\,\tfrac{\partial x_m}{\partial t_j}$ |

*Source note:* In the second row, the source prints $\tfrac{dz}{du}$ and $\tfrac{dz}{dv}.$ These are partial derivatives, as in the theorem above. In the last row, the source prints $\tfrac{\partial x_1}{\partial t_j}$ in the second term, where the theorem has $\tfrac{\partial x_2}{\partial t_j}.$

## Key terms

- **generalized chain rule** — the chain rule extended to functions of more than one independent variable, in which each independent variable may depend on one or more other variables
- **intermediate variable** — given a composition of functions (e.g., $f(x(t),y(t))$), the intermediate variables are the variables that are independent in the outer function but dependent on other variables as well; in the function $f(x(t),y(t)),$ the variables $x$ and $y$ are examples of intermediate variables
- **tree diagram** — illustrates and derives formulas for the generalized chain rule, in which each independent variable is accounted for

## Practice

### State the chain rules for one or two independent variables

{{< fillin
  question="Use the information provided to solve the problem. If $w=5x^2+2y^2,$ $x=-3s+t,$ and $y=s-4t,$ find $\tfrac{\partial w}{\partial s}$ and $\tfrac{\partial w}{\partial t}.$ Express the answers in terms of $s$ and $t.$ Enter $\tfrac{\partial w}{\partial s}.$"
  answer="94s-46t"
  answerDisplay="$\tfrac{\partial w}{\partial s}=94s-46t$"
  hint="Multiply each partial derivative of $w$ by the partial derivative of that variable with respect to $s,$ and add. Then substitute for $x$ and $y.$"
>}}

{{< fillin
  question="Use the information provided to solve the problem. If $w=5x^2+2y^2,$ $x=-3s+t,$ and $y=s-4t,$ find $\tfrac{\partial w}{\partial s}$ and $\tfrac{\partial w}{\partial t}.$ Express the answers in terms of $s$ and $t.$ Enter $\tfrac{\partial w}{\partial t}.$"
  answer="-46s+74t"
  answerDisplay="$\tfrac{\partial w}{\partial t}=-46s+74t$"
  hint="Follow the branches of the tree diagram that end with $t.$ Then substitute for $x$ and $y.$"
>}}

{{< fillin
  question="Use the information provided to solve the problem. If $f(x,y)=xy,$ $x=r\cos\theta,$ and $y=r\sin\theta,$ find $\tfrac{\partial f}{\partial r}$ and express the answer in terms of $r$ and $\theta.$"
  answer="r\sin(2\theta)"
  answerDisplay="$\tfrac{\partial f}{\partial r}=r\sin(2\theta)$"
  hint="Hold $\theta$ constant when you find $\partial x/\partial r$ and $\partial y/\partial r.$"
>}}

{{< fillin
  question="Find $\tfrac{df}{dt}$ using the chain rule and direct substitution: $f(x,y)=x^2+y^2,$ $x=t,$ $y=t^2.$ Express the answer in terms of $t.$"
  answer="2t+4t^{3}"
  answerDisplay="$\tfrac{df}{dt}=2t+4t^3$"
  hint="Find $\partial f/\partial x,$ $\partial f/\partial y,$ $dx/dt,$ and $dy/dt,$ and use the chain rule for one independent variable. Then write $f$ in terms of $t,$ differentiate, and compare."
>}}

{{< fillin
  question="Find $\tfrac{df}{dt}$ using the chain rule and direct substitution: $f(x,y)=xy,$ $x=1-\sqrt{t},$ $y=1+\sqrt{t}.$ Express the answer in terms of $t$ and simplify."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\tfrac{df}{dt}=-1$"
  hint="For direct substitution, multiply the two expressions as a sum and a difference before you differentiate."
>}}

{{< fillin
  question="Find $\tfrac{df}{dt}$ using the chain rule and direct substitution: $f(x,y)=\ln(x+y),$ $x=e^t,$ $y=e^t.$ Express the answer in terms of $t$ and simplify."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\tfrac{df}{dt}=1$"
  hint="Both partial derivatives of $f$ have the same denominator. Write it in terms of $t$ before you simplify."
>}}

{{< fillin
  question="Let $u=e^x\sin y,$ where $x=-\ln(2t)$ and $y=\pi t.$ Find $\tfrac{du}{dt}$ when $x=\ln2$ and $y=\tfrac{\pi}{4}.$ Enter the exact value."
  answer="\sqrt{2}(\pi-4)"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{du}{dt}=\sqrt2(\pi-4)$"
  hint="First find the value of $t$ that gives these values of $x$ and $y.$ You need it for $dx/dt.$"
>}}

{{< fillin
  question="Find $\tfrac{dz}{dt}$ using the chain rule where $z=3x^2y^3,$ $x=t^4,$ and $y=t^2.$ Express the answer in terms of $t.$"
  answer="42t^{13}"
  answerDisplay="$\tfrac{dz}{dt}=42t^{13}$"
  hint="Find the four derivatives that the chain rule needs, substitute for $x$ and $y,$ and add exponents in each product."
>}}

{{< fillin
  question="Let $z=e^{1-xy},$ $x=t^{1/3},$ and $y=t^3.$ Find $\tfrac{dz}{dt}.$ Express the answer in terms of $t.$"
  answer="-\frac{10}{3}t^{\frac{7}{3}}e^{1-t^{\frac{10}{3}}}"
  answerDisplay="$\tfrac{dz}{dt}=-\tfrac{10}{3}t^{7/3}e^{1-t^{10/3}}$"
  hint="Both partial derivatives of $z$ contain the factor $e^{1-xy}.$ Factor it out, then substitute for $x$ and $y$ and combine the powers of $t.$"
>}}

{{< fillin
  question="Let $z=\tfrac{x}{y},$ $x=2\cos u,$ and $y=3\sin v.$ Find $\tfrac{\partial z}{\partial u}$ and $\tfrac{\partial z}{\partial v}.$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial z}{\partial u}.$"
  answer="\frac{-2\sin u}{3\sin v}"
  answerDisplay="$\tfrac{\partial z}{\partial u}=\tfrac{-2\sin u}{3\sin v}$"
  hint="Only one of $x$ and $y$ depends on $u,$ so one term of the chain rule drops out."
>}}

{{< fillin
  question="Let $z=\tfrac{x}{y},$ $x=2\cos u,$ and $y=3\sin v.$ Find $\tfrac{\partial z}{\partial u}$ and $\tfrac{\partial z}{\partial v}.$ Express the answers in terms of $u$ and $v.$ Enter $\tfrac{\partial z}{\partial v}.$"
  answer="\frac{-2\cos u\cos v}{3\sin^{2}v}"
  answerDisplay="$\tfrac{\partial z}{\partial v}=\tfrac{-2\cos u\cos v}{3\sin^2v}$"
  hint="Only one of $x$ and $y$ depends on $v.$ Write $\tfrac{x}{y}$ as $xy^{-1}$ to find the partial derivative you need."
>}}

{{< fillin
  question="If $z=xye^{x/y},$ $x=r\cos\theta,$ and $y=r\sin\theta,$ find $\tfrac{\partial z}{\partial r}$ and $\tfrac{\partial z}{\partial \theta}$ when $r=2$ and $\theta=\tfrac{\pi}{6}.$ Enter the exact value of $\tfrac{\partial z}{\partial r}.$"
  answer="\sqrt{3}e^{\sqrt{3}}"
  answerForm="evaluated-trig exact"
  answerDisplay="$\tfrac{\partial z}{\partial r}=\sqrt3e^{\sqrt3}$"
  hint="Use the product rule to find $\partial z/\partial x$ and $\partial z/\partial y.$ Find the values of $x$ and $y$ at the given $r$ and $\theta$ before you substitute."
>}}

{{< fillin
  question="If $z=xye^{x/y},$ $x=r\cos\theta,$ and $y=r\sin\theta,$ find $\tfrac{\partial z}{\partial r}$ and $\tfrac{\partial z}{\partial \theta}$ when $r=2$ and $\theta=\tfrac{\pi}{6}.$ Enter the exact value of $\tfrac{\partial z}{\partial \theta}.$"
  answer="(2-4\sqrt{3})e^{\sqrt{3}}"
  answerForm="evaluated-trig exact"
  answerDisplay="$\tfrac{\partial z}{\partial \theta}=(2-4\sqrt3)e^{\sqrt3}$"
  hint="Use the same partial derivatives $\partial z/\partial x$ and $\partial z/\partial y$ as for $\partial z/\partial r,$ and find $\partial x/\partial \theta$ and $\partial y/\partial \theta.$"
>}}

{{< fillin
  question="A function $f(x,y)$ is said to be homogeneous of degree $n$ if $f(tx,ty)=t^nf(x,y).$ For all homogeneous functions of degree $n,$ the following equation is true: $x\tfrac{\partial f}{\partial x}+y\tfrac{\partial f}{\partial y}=nf(x,y).$ Show that the given function is homogeneous and verify that $x\tfrac{\partial f}{\partial x}+y\tfrac{\partial f}{\partial y}=nf(x,y)\text{:}$ $f(x,y)=\sqrt{x^2+y^2}.$ Take $t>0.$ Enter the degree $n.$"
  answer="1"
  answerForm="decimal"
  answerDisplay="$n=1$"
  hint="Replace $x$ by $tx$ and $y$ by $ty,$ then factor the power of $t$ out of the radical."
>}}

{{< fillin
  question="The volume of a right circular cylinder is given by $V(x,y)=\pi x^2y,$ where $x$ is the radius of the cylinder and $y$ is the cylinder height. Suppose $x$ and $y$ are functions of $t$ given by $x=\tfrac12t$ and $y=\tfrac13t$ so that $x$ and $y$ are both increasing with time. How fast is the volume increasing when $x=2$ and $y=\tfrac43?$ Enter the exact rate."
  answer="4\pi"
  answerForm="single-term"
  answerDisplay="$4\pi$"
  hint="Use the chain rule for one independent variable to find $dV/dt,$ then substitute the values of $x$ and $y.$"
>}}

{{< fillin
  question="The radius of a right circular cone is increasing at $3$ cm/min whereas the height of the cone is decreasing at $2$ cm/min. Find the rate of change of the volume of the cone when the radius is $13$ cm and the height is $18$ cm. Enter the exact rate of change in cubic centimeters per minute, negative if the quantity is decreasing."
  answer="\frac{1066\pi}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{1{,}066\pi}{3}$ cubic centimeters per minute"
  hint="Write the volume of a cone as a function of its radius and its height. The rate of a decreasing quantity is negative."
>}}

{{< fillin
  question="The temperature $T$ at a point $(x,y)$ is $T(x,y)$ and is measured using the Celsius scale. A fly crawls so that its position after $t$ seconds is given by $x=\sqrt{1+t}$ and $y=2+\tfrac13t,$ where $x$ and $y$ are measured in centimeters. The temperature function satisfies $T_x(2,3)=4$ and $T_y(2,3)=3.$ How fast is the temperature increasing on the fly’s path after $3$ sec? Enter the rate in degrees Celsius per second."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$ degrees Celsius per second"
  hint="Check where the fly is after 3 seconds, and find $dx/dt$ and $dy/dt$ at that time."
>}}

### Use tree diagrams as an aid to understanding the chain rule for several independent and intermediate variables

{{< fillin
  question="Use the information provided to solve the problem. Let $w(x,y,z)=xy\cos z,$ where $x=t,$ $y=t^2,$ and $z=\arcsin t.$ Find $\tfrac{dw}{dt}.$ Express the answer in terms of $t.$"
  answer="\frac{3t^{2}-4t^{4}}{\sqrt{1-t^{2}}}"
  answerDisplay="$\tfrac{dw}{dt}=\tfrac{3t^2-4t^4}{\sqrt{1-t^2}}$"
  hint="The tree diagram has three branches, one for each of $x,$ $y,$ and $z.$ After you substitute, $\cos(\arcsin t)$ can be written as a radical."
>}}

{{< fillin
  question="Let $w(x,y,z)=x^2+y^2+z^2,$ $x=\cos t,$ $y=\sin t,$ and $z=e^t.$ Express $w$ as a function of $t$ and find $\tfrac{dw}{dt}$ directly. Then, find $\tfrac{dw}{dt}$ using the chain rule. Express the answer in terms of $t.$"
  answer="2e^{2t}"
  answerDisplay="$\tfrac{dw}{dt}=2e^{2t}$"
  hint="Use a Pythagorean identity to simplify $w$ before you differentiate directly. For the chain rule, add one term for each of the three intermediate variables."
>}}

{{< fillin
  question="If $w=\sin(xyz),$ $x=1-3t,$ $y=e^{1-t},$ and $z=4t,$ find $\tfrac{dw}{dt}.$ Express the answer in terms of $t.$"
  answer="(12t^{2}-28t+4)e^{1-t}\cos(4t(1-3t)e^{1-t})"
  answerDisplay="$\tfrac{dw}{dt}=(12t^2-28t+4)e^{1-t}\cos(4t(1-3t)e^{1-t})$"
  hint="Each partial derivative of $w$ is $\cos(xyz)$ times the product of the other two variables. Add the three terms, then substitute for $x,$ $y,$ and $z.$"
>}}

*Source note:* The source asks for $\tfrac{\partial w}{\partial t}.$ Here $w$ depends on $t$ alone, so the derivative is an ordinary one. Two of the signs in the source’s printed answer are wrong, and the answer is corrected here.

{{< fillin
  question="A closed box is in the shape of a rectangular solid with dimensions $x,$ $y,$ and $z.$ (Dimensions are in inches.) Suppose each dimension is increasing at the rate of $0.5$ in./min. Find the rate of change of the total surface area of the box when $x=2$ in., $y=3$ in., and $z=1$ in. Enter the rate of change in square inches per minute, negative if the quantity is decreasing."
  answer="12"
  answerForm="decimal"
  answerDisplay="$12$ square inches per minute"
  hint="Write the surface area of all six faces as a function of $x,$ $y,$ and $z.$ Its tree diagram has one term for each dimension."
>}}

*Source note:* The source says that each dimension is changing at this rate. Its answer takes all three to be increasing, as stated here.

{{< multiplechoice
  question="Let $u=u(x,y,z),$ where $x=x(w,t),$ $y=y(w,t),$ $z=z(w,t),$ $w=w(r,s),$ and $t=t(r,s).$ Use a tree diagram and the chain rule to find an expression for $\tfrac{\partial u}{\partial r}.$"
  answer="$\tfrac{\partial u}{\partial x}\left(\tfrac{\partial x}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial x}{\partial t}\,\tfrac{\partial t}{\partial r}\right)+\tfrac{\partial u}{\partial y}\left(\tfrac{\partial y}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial y}{\partial t}\,\tfrac{\partial t}{\partial r}\right)+\tfrac{\partial u}{\partial z}\left(\tfrac{\partial z}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial z}{\partial t}\,\tfrac{\partial t}{\partial r}\right)$"
  hint="Follow every path through the tree diagram that ends with $r.$ Multiply the derivatives along each path, then add the paths."
>}}
$\tfrac{\partial u}{\partial x}\left(\tfrac{\partial x}{\partial w}\,\tfrac{\partial t}{\partial r}+\tfrac{\partial x}{\partial t}\,\tfrac{\partial w}{\partial r}\right)+\tfrac{\partial u}{\partial y}\left(\tfrac{\partial y}{\partial w}\,\tfrac{\partial t}{\partial r}+\tfrac{\partial y}{\partial t}\,\tfrac{\partial w}{\partial r}\right)+\tfrac{\partial u}{\partial z}\left(\tfrac{\partial z}{\partial w}\,\tfrac{\partial t}{\partial r}+\tfrac{\partial z}{\partial t}\,\tfrac{\partial w}{\partial r}\right)$
$\tfrac{\partial u}{\partial x}\left(\tfrac{\partial x}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial x}{\partial t}\,\tfrac{\partial t}{\partial r}\right)+\tfrac{\partial u}{\partial y}\left(\tfrac{\partial y}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial y}{\partial t}\,\tfrac{\partial t}{\partial r}\right)+\tfrac{\partial u}{\partial z}\left(\tfrac{\partial z}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial z}{\partial t}\,\tfrac{\partial t}{\partial r}\right)$
$\tfrac{\partial u}{\partial x}\left(\tfrac{\partial x}{\partial w}+\tfrac{\partial x}{\partial t}\right)+\tfrac{\partial u}{\partial y}\left(\tfrac{\partial y}{\partial w}+\tfrac{\partial y}{\partial t}\right)+\tfrac{\partial u}{\partial z}\left(\tfrac{\partial z}{\partial w}+\tfrac{\partial z}{\partial t}\right)$
$\tfrac{\partial u}{\partial x}\,\tfrac{\partial x}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial u}{\partial y}\,\tfrac{\partial y}{\partial w}\,\tfrac{\partial w}{\partial r}+\tfrac{\partial u}{\partial z}\,\tfrac{\partial z}{\partial w}\,\tfrac{\partial w}{\partial r}$
{{< /multiplechoice >}}

### Perform implicit differentiation of a function of two or more variables

{{< fillin
  question="Find $\tfrac{dy}{dx}$ using partial derivatives: $x^3+y^2x-3=0.$ Take the partial derivatives of the left side as written."
  answer="-\frac{3x^{2}+y^{2}}{2xy}"
  answerDisplay="$\tfrac{dy}{dx}=-\tfrac{3x^2+y^2}{2xy}$"
  hint="Let $f(x,y)$ be the left side. In $y^2x,$ treat $y$ as a constant for $\partial f/\partial x$ and $x$ as a constant for $\partial f/\partial y.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ using partial derivatives: $x^2-2xy+y^4=4.$"
  answer="\frac{y-x}{-x+2y^{3}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{y-x}{-x+2y^3}$"
  hint="Move every term to one side to get $f(x,y)=0.$ Do not forget the minus sign in the formula for $dy/dx.$"
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ using partial derivatives: $x^{2/3}+y^{2/3}=a^{2/3}.$"
  answer="-\sqrt[3]{\frac{y}{x}}"
  answerDisplay="$\tfrac{dy}{dx}=-\sqrt[3]{\tfrac{y}{x}}$"
  hint="Here $a$ is a constant. Use the power rule for each partial derivative, then simplify the quotient of the two powers."
>}}

{{< fillin
  question="Find $\tfrac{dy}{dx}$ using partial derivatives: $e^{xy}+ye^y=1.$"
  answer="-\frac{ye^{xy}}{xe^{xy}+e^{y}(1+y)}"
  answerDisplay="$\tfrac{dy}{dx}=-\tfrac{ye^{xy}}{xe^{xy}+e^y(1+y)}$"
  hint="The partial derivative with respect to $y$ needs the product rule for the second term."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.5: The Chain Rule](https://openstax.org/books/calculus-volume-3/pages/4-5-the-chain-rule) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and the equation beside the rotated ellipse is set on two lines. Cross-references to numbered equations, theorems, examples, and figures are reworded to name what they point to; the formula for $dy/dx$ is called a consequence of the chain rule, without naming one of its formulas. The proof is as printed, with a note in place on one step that fails for $t<t_0.$ The mixed symbols $\partial z/dy,$ $\partial f/dx,$ and $\partial f/dy$ are written as partial derivatives, and “we’ve see” is corrected to “we’ve seen.” The last line of the example on the generalized chain rule is corrected, and so are the left sides and one factor in the key equations, each with a note in place. Arguments such as $2t$ in $\sin2t$ are put in parentheses in the questions. Each checkpoint is an interactive component: those with two answers are asked in two parts, the one on implicit differentiation asks for the derivative and the tangent line and not for the slope alone, and the one on a tree diagram asks for the formulas as multiple choice, with the source’s diagram and an added caption and sentence after it. Selected end-of-section exercises are adapted into interactive practice, arranged by objective, each with its set’s instruction in its own question; those with two answers are asked in two parts. The exercises on two methods ask for the one answer that both give. The exercise on a homogeneous function takes $t>0$ and asks for the degree, not for the proof or the check of the equation. The exercise on $w=\sin(xyz)$ asks for an ordinary derivative and its answer is corrected, and the one on the closed box says that the dimensions are increasing, each with a note in place. The last exercise on a tree diagram is asked as multiple choice. The instructions on the variables, form, and unit of an answer, the hint on the tangent line, and the hints for the practice exercises are added.</small>
