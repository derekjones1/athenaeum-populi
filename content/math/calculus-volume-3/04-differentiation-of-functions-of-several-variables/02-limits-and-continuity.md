---
title: Limits and Continuity
description: >-
  The limit of a function of two variables, limits that depend on the path
  of approach, interior and boundary points, and continuity for functions of
  two, three, and more variables — adapted from OpenStax Calculus Volume 3,
  Section 4.2.
source_section: "4.2"
weight: 2
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Calculate the limit of a function of two variables.
- Learn how a function of two variables can approach different values at a boundary point, depending on the path of approach.
- State the conditions for continuity of a function of two variables.
- Verify the continuity of a function of two variables at a point.
- Calculate the limit of a function of three or more variables and verify the continuity of the function at a point.
{{< /callout >}}

We have now examined functions of more than one variable and seen how to graph them. In this section, we see how to take the limit of a function of more than one variable, and what it means for a function of more than one variable to be continuous at a point in its domain. It turns out these concepts have aspects that just don’t occur with functions of one variable.

## Limit of a Function of Two Variables

Recall from [The Limit of a Function](/math/calculus-volume-1/02-limits/02-the-limit-of-a-function/) the definition of a limit of a function of one variable:

Let $f(x)$ be defined for all $x\ne a$ in an open interval containing $a.$ Let $L$ be a real number. Then

$$\lim_{x\to a}f(x)=L$$

if for every $\varepsilon>0,$ there exists a $\delta>0,$ such that if $0<|x-a|<\delta$ for all $x$ in the domain of $f,$ then

$$|f(x)-L|<\varepsilon.$$

Before we can adapt this definition to define a limit of a function of two variables, we first need to see how to extend the idea of an open interval in one variable to an open interval in two variables.

{{< callout type="info" >}}
**Definition.** Consider a point $(a,b)\in\mathbb{R}^2.$ A **$\delta$ disk** centered at point $(a,b)$ is defined to be an open disk of radius $\delta$ centered at point $(a,b)$—that is,

$$\{(x,y)\in\mathbb{R}^2\mid(x-a)^2+(y-b)^2<\delta^2\}$$

as shown in the following graph.
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A coordinate plane with a small shaded disk centered at the point (2, 1). A segment labeled δ runs from the center to the edge of the disk.","xMin":-1.8,"xMax":3.7,"yMin":-1.5,"yMax":3.5,"unit":62,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"circles":[{"at":[2,1],"r":0.4}],"areas":[{"parametric":{"x":"2+0.4cos(t)","y":"1+0.4sin(t)","from":0,"to":"2pi"}}],"points":[{"at":[2,1]}],"segments":[{"from":[2,1],"to":[2.4,1]},{"from":[1.46,1.72],"to":[1.95,1.07]},{"from":[2.62,1.72],"to":[2.22,1.03]}],"texts":[{"at":[0.95,1.8],"text":"(2, 1)"},{"at":[2.6,1.8],"text":"δ","italic":true}]}
{{< /apfigure >}}

*A $\delta$ disk centered around the point $(2,1).$*

The idea of a $\delta$ disk appears in the definition of the limit of a function of two variables. If $\delta$ is small, then all the points $(x,y)$ in the $\delta$ disk are close to $(a,b).$ This is completely analogous to $x$ being close to $a$ in the definition of a limit of a function of one variable. In one dimension, we express this restriction as

$$a-\delta<x<a+\delta.$$

In more than one dimension, we use a $\delta$ disk.

{{< callout type="info" >}}
**Definition.** Let $f$ be a function of two variables, $x$ and $y.$ The limit of $f(x,y)$ as $(x,y)$ approaches $(a,b)$ is $L,$ written

$$\lim_{(x,y)\to(a,b)}f(x,y)=L$$

if for each $\varepsilon>0$ there exists a small enough $\delta>0$ such that for all points $(x,y)$ in a $\delta$ disk around $(a,b),$ except possibly for $(a,b)$ itself, the value of $f(x,y)$ is no more than $\varepsilon$ away from $L$ (see the figure below). Using symbols, we write the following: For any $\varepsilon>0,$ there exists a number $\delta>0$ such that

$$|f(x,y)-L|<\varepsilon\quad\text{whenever}\quad0<\sqrt{(x-a)^2+(y-b)^2}<\delta.$$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A dome-shaped surface over the xy-plane, on axes x, y, and z. In the xy-plane a small circle, labeled δ disk, surrounds the point (a, b). Dashed vertical lines rise from the circle to a closed curve on the surface, labeled image of δ disk. Two dashed lines run from that curve back to the z-axis, where the point L is marked between L minus ε and L plus ε, and the circle around L is labeled ε-neighborhood of L.","unit":30,"projection":{"x":[231.7,0.8],"y":[-14.9,1],"z":[90,1]},"axes":{"x":[0,7.6],"y":[0,10],"z":{"from":0,"to":9,"hidden":"show","dashed":[[0,7]]}},"surfaces":[{"x":"u","y":"v","z":"7-0.12(u^2+v^2)","u":[-4.2,4.2],"v":[-4.2,4.2],"mesh":[24,24],"fill":0.08}],"circles":[{"at":[1.6,2.7,0],"r":0.55,"plane":"xy","hidden":"show"},{"at":[0,0,5.818],"r":0.55,"plane":"yz","hidden":"show"}],"curves":[{"x":"1.6+0.55cos(t)","y":"2.7+0.55sin(t)","z":"7-0.12((1.6+0.55cos(t))^2+(2.7+0.55sin(t))^2)","from":0,"to":"2pi","hidden":"show"}],"points":[{"at":[1.6,2.7,0]},{"at":[0,0,5.818]}],"segments":[{"from":[1.3486,3.1892,0],"to":[1.3486,3.1892,5.5612],"dashed":true,"hidden":"show"},{"from":[1.8514,2.2108,0],"to":[1.8514,2.2108,6.0022],"dashed":true,"hidden":"show"},{"from":[0,0,6.368],"to":[1.0515,2.6588,6.019],"dashed":true,"hidden":"show"},{"from":[0,0,5.268],"to":[2.146,2.6339,5.6148],"dashed":true,"hidden":"show"},{"from":[0,4.259,-1.804],"to":[0,2.003,-1.264],"arrows":"end","width":"thin","hidden":"show"},{"from":[0,0.223,-3.841],"to":[0,1.413,-1.685],"arrows":"end","width":"thin","hidden":"show"},{"from":[0,6.432,7.473],"to":[0,2.521,4.817],"arrows":"end","width":"thin","hidden":"show"},{"from":[0,-5.795,6.028],"to":[0,-0.621,5.858],"arrows":"end","width":"thin","hidden":"show"}],"texts":[{"at":[0,4.259,-1.804],"text":"(a, b)","anchor":"start","dx":4,"dy":8,"italic":true},{"at":[0,0.223,-3.841],"text":"\\mathit{δ} disk","anchor":"middle","dx":0,"dy":16},{"at":[0,6.432,7.473],"text":"image of","anchor":"start","dx":4,"dy":0},{"at":[0,6.432,7.473],"text":"\\mathit{δ} disk","anchor":"start","dx":4,"dy":16},{"at":[0,-5.795,6.028],"text":"\\mathit{ε}‐neighborhood","anchor":"middle","dx":-14,"dy":-22},{"at":[0,-5.795,6.028],"text":"of \\mathit{L}","anchor":"middle","dx":-14,"dy":-6},{"at":[0,0,5.818],"text":"L","italic":true,"dx":-3.5,"dy":5,"anchor":"end"},{"at":[0,0,6.368],"text":"L + ε","italic":true,"dx":-6,"dy":-7,"anchor":"end"},{"at":[0,0,5.268],"text":"L − ε","italic":true,"dx":-8,"dy":14,"anchor":"end"}]}
{{< /apfigure >}}

*The limit of a function involving two variables requires that $f(x,y)$ be within $\varepsilon$ of $L$ whenever $(x,y)$ is within $\delta$ of $(a,b).$ The smaller the value of $\varepsilon,$ the smaller the value of $\delta.$*

Proving that a limit exists using the definition of a limit of a function of two variables can be challenging. Instead, we use the following theorem, which gives us shortcuts to finding limits. The formulas in this theorem are an extension of the formulas in the limit laws theorem in [The Limit Laws](/math/calculus-volume-1/02-limits/03-the-limit-laws/).

{{< callout type="info" >}}
**Limit Laws for Functions of Two Variables**

Let $f(x,y)$ and $g(x,y)$ be defined for all $(x,y)\ne(a,b)$ in a neighborhood around $(a,b),$ and assume the neighborhood is contained completely inside the domain of $f.$ Assume that $L$ and $M$ are real numbers such that $\lim\limits_{(x,y)\to(a,b)}f(x,y)=L$ and $\lim\limits_{(x,y)\to(a,b)}g(x,y)=M,$ and let $c$ be a constant. Then each of the following statements holds:

**Constant Law:**

$$\lim_{(x,y)\to(a,b)}c=c$$

**Identity Laws:**

$$\lim_{(x,y)\to(a,b)}x=a$$

$$\lim_{(x,y)\to(a,b)}y=b$$

**Sum Law:**

$$\lim_{(x,y)\to(a,b)}(f(x,y)+g(x,y))=L+M$$

**Difference Law:**

$$\lim_{(x,y)\to(a,b)}(f(x,y)-g(x,y))=L-M$$

**Constant Multiple Law:**

$$\lim_{(x,y)\to(a,b)}(cf(x,y))=cL$$

**Product Law:**

$$\lim_{(x,y)\to(a,b)}(f(x,y)g(x,y))=LM$$

**Quotient Law:**

$$\lim_{(x,y)\to(a,b)}\tfrac{f(x,y)}{g(x,y)}=\tfrac{L}{M}\ \text{for}\ M\ne0$$

**Power Law:**

$$\lim_{(x,y)\to(a,b)}(f(x,y))^n=L^n$$

for any positive integer $n.$

**Root Law:**

$$\lim_{(x,y)\to(a,b)}\sqrt[n]{f(x,y)}=\sqrt[n]{L}$$

for all $L$ if $n$ is odd and positive, and for $L\ge0$ if $n$ is even and positive provided that $f(x,y)\ge0$ for all $(x,y)\ne(a,b)$ in a neighborhood of $(a,b).$
{{< /callout >}}

The proofs of these properties are similar to those for the limits of functions of one variable. We can apply these laws to finding limits of various functions.

### Example: Finding the Limit of a Function of Two Variables

Find each of the following limits:

a. $\lim\limits_{(x,y)\to(2,-1)}(x^2-2xy+3y^2-4x+3y-6)$

b. $\lim\limits_{(x,y)\to(2,-1)}\tfrac{2x+3y}{4x-3y}$

**Solution**

a. First use the sum and difference laws to separate the terms:

$$
\begin{array}{l}\lim\limits_{(x,y)\to(2,-1)}(x^2-2xy+3y^2-4x+3y-6)\\[8pt]\quad=\left(\lim\limits_{(x,y)\to(2,-1)}x^2\right)-\left(\lim\limits_{(x,y)\to(2,-1)}2xy\right)+\left(\lim\limits_{(x,y)\to(2,-1)}3y^2\right)\\[8pt]\qquad-\left(\lim\limits_{(x,y)\to(2,-1)}4x\right)+\left(\lim\limits_{(x,y)\to(2,-1)}3y\right)-\left(\lim\limits_{(x,y)\to(2,-1)}6\right).\end{array}
$$

Next, use the constant multiple law on the second, third, fourth, and fifth limits:

$$
\begin{array}{l}=\left(\lim\limits_{(x,y)\to(2,-1)}x^2\right)-2\left(\lim\limits_{(x,y)\to(2,-1)}xy\right)+3\left(\lim\limits_{(x,y)\to(2,-1)}y^2\right)\\[8pt]\qquad-4\left(\lim\limits_{(x,y)\to(2,-1)}x\right)+3\left(\lim\limits_{(x,y)\to(2,-1)}y\right)-\lim\limits_{(x,y)\to(2,-1)}6.\end{array}
$$

Now, use the power law on the first and third limits, and the product law on the second limit:

$$
\begin{array}{l}=\left(\lim\limits_{(x,y)\to(2,-1)}x\right)^2-2\left(\lim\limits_{(x,y)\to(2,-1)}x\right)\left(\lim\limits_{(x,y)\to(2,-1)}y\right)+3\left(\lim\limits_{(x,y)\to(2,-1)}y\right)^2\\[8pt]\qquad-4\left(\lim\limits_{(x,y)\to(2,-1)}x\right)+3\left(\lim\limits_{(x,y)\to(2,-1)}y\right)-\lim\limits_{(x,y)\to(2,-1)}6.\end{array}
$$

Last, use the identity laws on the first six limits and the constant law on the last limit:

$$
\begin{array}{l}\lim\limits_{(x,y)\to(2,-1)}(x^2-2xy+3y^2-4x+3y-6)\\[8pt]\quad=(2)^2-2(2)(-1)+3(-1)^2-4(2)+3(-1)-6\\[4pt]\quad=-6.\end{array}
$$

b. Before applying the quotient law, we need to verify that the limit of the denominator is nonzero. Using the difference law, constant multiple law, and identity law,

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(2,-1)}(4x-3y)&=&\lim\limits_{(x,y)\to(2,-1)}4x-\lim\limits_{(x,y)\to(2,-1)}3y\\[8pt]&=&4\left(\lim\limits_{(x,y)\to(2,-1)}x\right)-3\left(\lim\limits_{(x,y)\to(2,-1)}y\right)\\[8pt]&=&4(2)-3(-1)=11.\end{array}
$$

Since the limit of the denominator is nonzero, the quotient law applies. We now calculate the limit of the numerator using the sum law, constant multiple law, and identity law:

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(2,-1)}(2x+3y)&=&\lim\limits_{(x,y)\to(2,-1)}2x+\lim\limits_{(x,y)\to(2,-1)}3y\\[8pt]&=&2\left(\lim\limits_{(x,y)\to(2,-1)}x\right)+3\left(\lim\limits_{(x,y)\to(2,-1)}y\right)\\[8pt]&=&2(2)+3(-1)\\[4pt]&=&1.\end{array}
$$

*Source note:* the source names the difference law for the numerator; the numerator is a sum, so the law used is the sum law.

Therefore, according to the quotient law we have

$$\lim_{(x,y)\to(2,-1)}\frac{2x+3y}{4x-3y}=\frac{\lim\limits_{(x,y)\to(2,-1)}(2x+3y)}{\lim\limits_{(x,y)\to(2,-1)}(4x-3y)}=\frac{1}{11}.$$

{{< fillin
  question="Evaluate the following limit: $\lim_{(x,y)\to(5,-2)}\sqrt[3]{\tfrac{x^2-y}{y^2+x-1}}.$"
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{2}$"
  hint="Use the limit laws."
>}}

Since we are taking the limit of a function of two variables, the point $(a,b)$ is in $\mathbb{R}^2,$ and it is possible to approach this point from an infinite number of directions. Sometimes when calculating a limit, the answer varies depending on the path taken toward $(a,b).$ If this is the case, then the limit fails to exist. In other words, the limit must be unique, regardless of path taken.

### Example: Limits That Fail to Exist

Show that neither of the following limits exist:

a. $\lim\limits_{(x,y)\to(0,0)}\tfrac{2xy}{3x^2+y^2}$

b. $\lim\limits_{(x,y)\to(0,0)}\tfrac{4xy^2}{x^2+3y^4}$

**Solution**

a. The domain of the function $f(x,y)=\tfrac{2xy}{3x^2+y^2}$ consists of all points in the $xy$-plane except for the point $(0,0)$ (see the figure below). To show that the limit does not exist as $(x,y)$ approaches $(0,0),$ we note that it is impossible to satisfy the definition of a limit of a function of two variables because of the fact that the function takes different values along different lines passing through point $(0,0).$ First, consider the line $y=0$ in the $xy$-plane. Substituting $y=0$ into $f(x,y)$ gives

$$f(x,0)=\frac{2x(0)}{3x^2+0^2}=0$$

for any value of $x.$ Therefore the value of $f$ remains constant for any point on the $x$-axis, and as $x$ approaches zero, the function remains fixed at zero.

*Source note:* the source writes “as $y$ approaches zero”; on the $x$-axis $y$ is already zero, and it is $x$ that approaches zero.

Next, consider the line $y=x.$ Substituting $y=x$ into $f(x,y)$ gives

$$f(x,x)=\frac{2x(x)}{3x^2+x^2}=\frac{2x^2}{4x^2}=\frac{1}{2}.$$

This is true for any point on the line $y=x.$ If we let $x$ approach zero while staying on this line, the value of the function remains fixed at $\tfrac{1}{2},$ regardless of how small $x$ is.

Choose a value for $\varepsilon$ that is less than $1/2$—say, $1/4.$ Then, no matter how small a $\delta$ disk we draw around $(0,0),$ the values of $f(x,y)$ for points inside that $\delta$ disk will include both $0$ and $\tfrac{1}{2}.$ Therefore, the definition of limit at a point is never satisfied and the limit fails to exist.

{{< apfigure kind="space" >}}
{"ariaLabel":"A twisted surface over a square around the origin, on axes x, y, and z. It lies at height 0 along the x-axis and the y-axis, rises to a ridge between the positive x- and y-axes and in the quadrant opposite, and falls to a valley in the other two quadrants. Its ridges and valleys keep their height all the way in to the z-axis.","unit":64,"projection":{"x":[212,0.8],"y":[-17,1],"z":[90,0.55]},"axes":{"x":{"from":0,"to":3.1,"dashed":[[0,2]]},"y":{"from":0,"to":3.1,"dashed":[[0,2]]},"z":[0,3.2]},"surfaces":[{"x":"u","y":"v","z":"2u*v/(3u^2+v^2)","u":[-2,2],"v":[-2,2],"samples":[95,95],"mesh":[25,25],"fill":0.06}],"texts":[{"at":[0,1,2.7],"text":"f(x, y) = \\frac{2xy}{3x^{2} + y^{2}}","italic":true}]}
{{< /apfigure >}}

*Graph of the function $f(x,y)=(2xy)/(3x^2+y^2).$ Along the line $y=0,$ the function is equal to zero; along the line $y=x,$ the function is equal to $\tfrac{1}{2}.$*

b. In a similar fashion to a., we can approach the origin along any straight line passing through the origin. If we try the $x$-axis (i.e., $y=0$), then the function remains fixed at zero. The same is true for the $y$-axis. Suppose we approach the origin along a straight line of slope $k.$ The equation of this line is $y=kx.$ Then the limit becomes

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(0,0)}\tfrac{4xy^2}{x^2+3y^4}&=&\lim\limits_{(x,y)\to(0,0)}\tfrac{4x(kx)^2}{x^2+3(kx)^4}\\[10pt]&=&\lim\limits_{(x,y)\to(0,0)}\tfrac{4k^2x^3}{x^2+3k^4x^4}\\[10pt]&=&\lim\limits_{(x,y)\to(0,0)}\tfrac{4k^2x}{1+3k^4x^2}\\[10pt]&=&\cfrac{\lim\limits_{(x,y)\to(0,0)}(4k^2x)}{\lim\limits_{(x,y)\to(0,0)}(1+3k^4x^2)}\\[10pt]&=&0\end{array}
$$

regardless of the value of $k.$ It would seem that the limit is equal to zero. What if we chose a curve passing through the origin instead? For example, we can consider the parabola given by the equation $x=y^2.$ Substituting $y^2$ in place of $x$ in $f(x,y)$ gives

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(0,0)}\tfrac{4xy^2}{x^2+3y^4}&=&\lim\limits_{(x,y)\to(0,0)}\tfrac{4(y^2)y^2}{(y^2)^2+3y^4}\\[10pt]&=&\lim\limits_{(x,y)\to(0,0)}\tfrac{4y^4}{y^4+3y^4}\\[10pt]&=&\lim\limits_{(x,y)\to(0,0)}1\\[8pt]&=&1.\end{array}
$$

By the same logic in a., it is impossible to find a $\delta$ disk around the origin that satisfies the definition of the limit for any value of $\varepsilon<1.$ Therefore, $\lim\limits_{(x,y)\to(0,0)}\tfrac{4xy^2}{x^2+3y^4}$ does not exist.

{{< fillin
  question="Show that $\lim_{(x,y)\to(2,1)}\tfrac{(x-2)(y-1)}{(x-2)^2+(y-1)^2}$ does not exist. Find the limit along the line $y=k(x-2)+1.$ Enter it in terms of $k.$"
  answer="\frac{k}{1+k^{2}}"
  answerDisplay="$\tfrac{k}{1+k^2}.$ Since the answer depends on $k,$ the limit fails to exist."
  hint="Pick a line with slope $k$ passing through point $(2,1).$"
>}}

## Interior Points and Boundary Points

To study continuity and differentiability of a function of two or more variables, we first need to learn some new terminology.

{{< callout type="info" >}}
**Definition.** Let $S$ be a subset of $\mathbb{R}^2$ (see the figure below).

1. A point $P_0$ is called an **interior point** of $S$ if there is a $\delta$ disk centered around $P_0$ contained completely in $S.$
2. A point $P_0$ is called a **boundary point** of $S$ if every $\delta$ disk centered around $P_0$ contains points both inside and outside $S.$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A closed curve around the origin bounds a set labeled S. The point (−1, 1) lies inside the curve, with a small circle around it that stays inside. The point (2, 3) lies on the curve, with a small circle around it that is partly inside and partly outside.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":34,"grid":false,"tickLabels":true,"parametric":[{"x":"(4.092+0.246cos(2t)-0.127sin(2t)+0.145cos(4t)+0.276sin(4t)-0.022cos(6t)-0.118sin(6t))*cos(t)","y":"(4.092+0.246cos(2t)-0.127sin(2t)+0.145cos(4t)+0.276sin(4t)-0.022cos(6t)-0.118sin(6t))*sin(t)","from":0,"to":"2pi"}],"circles":[{"at":[-1,1],"r":0.5},{"at":[2,3],"r":0.5}],"points":[{"at":[-1,1]},{"at":[2,3]}],"texts":[{"at":[-3.15,1.4],"text":"(−1, 1)"},{"at":[2.5,3.55],"text":"(2, 3)"},{"at":[1.3,1.4],"text":"S","italic":true}]}
{{< /apfigure >}}

*In the set $S$ shown, $(-1,1)$ is an interior point and $(2,3)$ is a boundary point.*

{{< callout type="info" >}}
**Definition.** Let $S$ be a subset of $\mathbb{R}^2$ (see the figure above).

1. $S$ is called an **open set** if every point of $S$ is an interior point.
2. $S$ is called a **closed set** if it contains all its boundary points.
{{< /callout >}}

An example of an open set is a $\delta$ disk. If we include the boundary of the disk, then it becomes a closed set. A set that contains some, but not all, of its boundary points is neither open nor closed. For example, if we include half the boundary of a $\delta$ disk but not the other half, then the set is neither open nor closed.

{{< callout type="info" >}}
**Definition.** Let $S$ be a subset of $\mathbb{R}^2$ (see the figure above).

1. An open set $S$ is a **connected set** if it cannot be represented as the union of two or more disjoint, nonempty open subsets.
2. A set $S$ is a **region** if it is open, connected, and nonempty.
{{< /callout >}}

The definition of a limit of a function of two variables requires the $\delta$ disk to be contained inside the domain of the function. However, if we wish to find the limit of a function at a boundary point of the domain, the $\delta$ disk is not contained inside the domain. By definition, some of the points of the $\delta$ disk are inside the domain and some are outside. Therefore, we need only consider points that are inside both the $\delta$ disk and the domain of the function. This leads to the definition of the limit of a function at a boundary point.

{{< callout type="info" >}}
**Definition.** Let $f$ be a function of two variables, $x$ and $y,$ and suppose $(a,b)$ is on the boundary of the domain of $f.$ Then, the limit of $f(x,y)$ as $(x,y)$ approaches $(a,b)$ is $L,$ written

$$\lim_{(x,y)\to(a,b)}f(x,y)=L,$$

if for any $\varepsilon>0,$ there exists a number $\delta>0$ such that for any point $(x,y)$ inside the domain of $f$ and within a suitably small positive distance $\delta$ of $(a,b),$ the value of $f(x,y)$ is no more than $\varepsilon$ away from $L$ (see the figure of the $\varepsilon$-neighborhood above). Using symbols, we can write: For any $\varepsilon>0,$ there exists a number $\delta>0$ such that

$$|f(x,y)-L|<\varepsilon\quad\text{whenever}\quad0<\sqrt{(x-a)^2+(y-b)^2}<\delta.$$
{{< /callout >}}

### Example: Limit of a Function at a Boundary Point

Prove $\lim\limits_{(x,y)\to(4,3)}\sqrt{25-x^2-y^2}=0.$

**Solution**

The domain of the function $f(x,y)=\sqrt{25-x^2-y^2}$ is $\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\le25\},$ which is a circle of radius $5$ centered at the origin, along with its interior as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle of radius 5 centered at the origin, drawn solid, with its interior shaded.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":34,"grid":false,"tickLabels":true,"circles":[{"at":[0,0],"r":5}],"areas":[{"parametric":{"x":"5cos(t)","y":"5sin(t)","from":0,"to":"2pi"}}]}
{{< /apfigure >}}

*Domain of the function $f(x,y)=\sqrt{25-x^2-y^2}.$*

We can use the limit laws, which apply to limits at the boundary of domains as well as interior points:

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(4,3)}\sqrt{25-x^2-y^2}&=&\sqrt{\lim\limits_{(x,y)\to(4,3)}(25-x^2-y^2)}\\[10pt]&=&\sqrt{\lim\limits_{(x,y)\to(4,3)}25-\lim\limits_{(x,y)\to(4,3)}x^2-\lim\limits_{(x,y)\to(4,3)}y^2}\\[10pt]&=&\sqrt{25-4^2-3^2}\\[4pt]&=&0.\end{array}
$$

See the following graph.

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of a sphere of radius 5 centered at the origin, on axes x, y, and z. Its circular rim lies in the xy-plane and its top is on the z-axis.","unit":24,"projection":{"azimuth":24,"elevation":38},"axes":{"x":[0,11],"y":[0,11.5],"z":[0,11.5]},"quadrics":[{"kind":"sphere","r":5,"from":0,"to":5,"mesh":[36,12]}],"texts":[{"at":[0,1.7,7.6],"text":"f(x, y) = √(25 − x² − y²)","italic":true}]}
{{< /apfigure >}}

*Graph of the function $f(x,y)=\sqrt{25-x^2-y^2}.$*

{{< fillin
  question="Evaluate the following limit: $\lim_{(x,y)\to(5,-2)}\sqrt{29-x^2-y^2}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Determine the domain of $f(x,y)=\sqrt{29-x^2-y^2}.$"
>}}

## Continuity of Functions of Two Variables

In [Continuity](/math/calculus-volume-1/02-limits/04-continuity/), we defined the continuity of a function of one variable and saw how it relied on the limit of a function of one variable. In particular, three conditions are necessary for $f(x)$ to be continuous at point $x=a$:

1. $f(a)$ exists.
2. $\lim\limits_{x\to a}f(x)$ exists.
3. $\lim\limits_{x\to a}f(x)=f(a).$

These three conditions are necessary for continuity of a function of two variables as well.

{{< callout type="info" >}}
**Definition.** A function $f(x,y)$ is continuous at a point $(a,b)$ in its domain if the following conditions are satisfied:

1. $f(a,b)$ exists.
2. $\lim\limits_{(x,y)\to(a,b)}f(x,y)$ exists.
3. $\lim\limits_{(x,y)\to(a,b)}f(x,y)=f(a,b).$
{{< /callout >}}

### Example: Demonstrating Continuity for a Function of Two Variables

Show that the function $f(x,y)=\tfrac{3x+2y}{x+y+1}$ is continuous at point $(5,-3).$

**Solution**

There are three conditions to be satisfied, per the definition of continuity. In this example, $a=5$ and $b=-3.$

1\. $f(a,b)$ exists. This is true because the domain of the function $f$ consists of those ordered pairs for which the denominator is nonzero (i.e., $x+y+1\ne0$). Point $(5,-3)$ satisfies this condition. Furthermore,

$$f(a,b)=f(5,-3)=\frac{3(5)+2(-3)}{5+(-3)+1}=\frac{15-6}{2+1}=3.$$

2\. $\lim\limits_{(x,y)\to(a,b)}f(x,y)$ exists. This is also true:

$$
\begin{array}{rcl}\lim\limits_{(x,y)\to(a,b)}f(x,y)&=&\lim\limits_{(x,y)\to(5,-3)}\tfrac{3x+2y}{x+y+1}\\[10pt]&=&\cfrac{\lim\limits_{(x,y)\to(5,-3)}(3x+2y)}{\lim\limits_{(x,y)\to(5,-3)}(x+y+1)}\\[10pt]&=&\tfrac{15-6}{5-3+1}\\[4pt]&=&3.\end{array}
$$

3\. $\lim\limits_{(x,y)\to(a,b)}f(x,y)=f(a,b).$ This is true because we have just shown that both sides of this equation equal three.

{{< fillin
  question="Show that the function $f(x,y)=\sqrt{26-2x^2-y^2}$ is continuous at point $(2,-3).$ Enter $f(2,-3).$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$f(2,-3)=\sqrt{26-2(2)^2-(-3)^2}=3.$ The limit of $f(x,y)$ as $(x,y)$ approaches $(2,-3)$ is $3$ as well, so all three conditions are satisfied."
  hint="Use the three-part definition of continuity."
>}}

*Source note:* the source’s solution puts a different constant under the radical from the one in the function. The function’s own constant is used here.

Continuity of a function of any number of variables can also be defined in terms of delta and epsilon. A function of two variables is continuous at a point $(x_0,y_0)$ in its domain if for every $\varepsilon>0$ there exists a $\delta>0$ such that, whenever $\sqrt{(x-x_0)^2+(y-y_0)^2}<\delta,$ it is true that $|f(x,y)-f(x_0,y_0)|<\varepsilon.$ This definition can be combined with the formal definition (that is, the *epsilon–delta definition*) of continuity of a function of one variable to prove the following theorems:

*Source note:* the source writes $f(a,b)$ in the last inequality; the point in this definition is $(x_0,y_0),$ so the value is $f(x_0,y_0).$

{{< callout type="info" >}}
**The Sum of Continuous Functions Is Continuous**

If $f(x,y)$ is continuous at $(x_0,y_0),$ and $g(x,y)$ is continuous at $(x_0,y_0),$ then $f(x,y)+g(x,y)$ is continuous at $(x_0,y_0).$
{{< /callout >}}

{{< callout type="info" >}}
**The Product of Continuous Functions Is Continuous**

If $g(x)$ is continuous at $x_0$ and $h(y)$ is continuous at $y_0,$ then $f(x,y)=g(x)h(y)$ is continuous at $(x_0,y_0).$
{{< /callout >}}

{{< callout type="info" >}}
**The Composition of Continuous Functions Is Continuous**

Let $g$ be a function of two variables from a domain $D\subseteq\mathbb{R}^2$ to a range $R\subseteq\mathbb{R}.$ Suppose $g$ is continuous at some point $(x_0,y_0)\in D$ and define $z_0=g(x_0,y_0).$ Let $f$ be a function that maps $\mathbb{R}$ to $\mathbb{R}$ such that $z_0$ is in the domain of $f.$ Last, assume $f$ is continuous at $z_0.$ Then $f\circ g$ is continuous at $(x_0,y_0)$ as shown in the following figure.
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three pictures in a row. On the left, a closed curve labeled domain of g with the point (x, y) inside it. An arrow labeled g leads from that point to a point z on a line labeled range of g and domain of f. A second arrow, labeled f, leads from there to a point on a line labeled range of f.","xMin":0.6,"xMax":30,"yMin":0.4,"yMax":9,"unit":19,"grid":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"4.5+(3.156+0.576cos(t)-0.217sin(t)+0.611cos(2t)-0.196sin(2t)-0.264cos(3t)+0.162sin(3t)-0.116cos(4t)+0.092sin(4t)-0.146cos(5t)+0.064sin(5t))*cos(t)","y":"5.27+(3.156+0.576cos(t)-0.217sin(t)+0.611cos(2t)-0.196sin(2t)-0.264cos(3t)+0.162sin(3t)-0.116cos(4t)+0.092sin(4t)-0.146cos(5t)+0.064sin(5t))*sin(t)","from":0,"to":"2pi"},{"x":"5.1+9.27t","y":"6.7+4.03t-4.6t^2","from":0,"to":1,"arrows":"end"},{"x":"15.5+10t","y":"6.1+6.5t-6.5t^2","from":0,"to":1,"arrows":"end"}],"segments":[{"from":[11.5,5.05],"to":[18.55,5.05]},{"from":[22.4,5.05],"to":[29.5,5.05]}],"points":[{"at":[4.5,6.2]},{"at":[15,5.05]},{"at":[26,5.05]}],"texts":[{"at":[4.5,5.2],"text":"(x, y)","italic":true,"anchor":"middle"},{"at":[15,4.1],"text":"z","italic":true,"anchor":"middle"},{"at":[9.7,8.1],"text":"g","italic":true,"anchor":"middle"},{"at":[20.5,8.2],"text":"f","italic":true,"anchor":"middle"},{"at":[4.5,0.5],"text":"domain of \\mathit{g}","anchor":"middle"},{"at":[15,1.6],"text":"range of \\mathit{g}","anchor":"middle"},{"at":[15,0.5],"text":"domain of \\mathit{f}","anchor":"middle"},{"at":[26,0.5],"text":"range of \\mathit{f}","anchor":"middle"}]}
{{< /apfigure >}}

*The composition of two continuous functions is continuous.*

Let’s now use the previous theorems to show continuity of functions in the following examples.

### Example: More Examples of Continuity of a Function of Two Variables

Show that the functions $f(x,y)=4x^3y^2$ and $g(x,y)=\cos(4x^3y^2)$ are continuous everywhere.

**Solution**

The polynomials $g(x)=4x^3$ and $h(y)=y^2$ are continuous at every real number, and therefore by the product of continuous functions theorem, $f(x,y)=4x^3y^2$ is continuous at every point $(x,y)$ in the $xy$-plane. Since $f(x,y)=4x^3y^2$ is continuous at every point $(x,y)$ in the $xy$-plane and $g(x)=\cos x$ is continuous at every real number $x,$ the continuity of the composition of functions tells us that $g(x,y)=\cos(4x^3y^2)$ is continuous at every point $(x,y)$ in the $xy$-plane.

{{< selfcheck question="Show that the functions $f(x,y)=2x^2y^3+3$ and $g(x,y)=(2x^2y^3+3)^4$ are continuous everywhere." hint="Use the continuity of the sum, product, and composition of two functions." >}}
The polynomials $g(x)=2x^2$ and $h(y)=y^3$ are continuous at every real number; therefore, by the product of continuous functions theorem, $f(x,y)=2x^2y^3$ is continuous at every point $(x,y)$ in the $xy$-plane. Furthermore, any constant function is continuous everywhere, so $g(x,y)=3$ is continuous at every point $(x,y)$ in the $xy$-plane. Therefore, $f(x,y)=2x^2y^3+3$ is continuous at every point $(x,y)$ in the $xy$-plane. Last, $h(x)=x^4$ is continuous at every real number $x,$ so by the continuity of composite functions theorem $g(x,y)=(2x^2y^3+3)^4$ is continuous at every point $(x,y)$ in the $xy$-plane.
===CHECKS===
the two polynomials are continuous at every real number
the product of continuous functions theorem
any constant function is continuous everywhere
the continuity of composite functions theorem
{{< /selfcheck >}}

## Functions of Three or More Variables

The limit of a function of three or more variables occurs readily in applications. For example, suppose we have a function $f(x,y,z)$ that gives the temperature at a physical location $(x,y,z)$ in three dimensions. Or perhaps a function $g(x,y,z,t)$ can indicate air pressure at a location $(x,y,z)$ at time $t.$ How can we take a limit at a point in $\mathbb{R}^3?$ What does it mean to be continuous at a point in four dimensions?

The answers to these questions rely on extending the concept of a $\delta$ disk into more than two dimensions. Then, the ideas of the limit of a function of three or more variables and the continuity of a function of three or more variables are very similar to the definitions given earlier for a function of two variables.

{{< callout type="info" >}}
**Definition.** Let $(x_0,y_0,z_0)$ be a point in $\mathbb{R}^3.$ Then, a **$\delta$ ball** in three dimensions consists of all points in $\mathbb{R}^3$ lying at a distance of less than $\delta$ from $(x_0,y_0,z_0)$—that is,

$$\left\{(x,y,z)\in\mathbb{R}^3\;\middle|\;\sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}<\delta\right\}.$$

To define a $\delta$ ball in higher dimensions, add additional terms under the radical to correspond to each additional dimension. For example, given a point $P=(w_0,x_0,y_0,z_0)$ in $\mathbb{R}^4,$ a $\delta$ ball around $P$ can be described by

$$\left\{(w,x,y,z)\in\mathbb{R}^4\;\middle|\;\sqrt{(w-w_0)^2+(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}<\delta\right\}.$$
{{< /callout >}}

To show that a limit of a function of three variables exists at a point $(x_0,y_0,z_0),$ it suffices to show that for any point in a $\delta$ ball centered at $(x_0,y_0,z_0),$ the value of the function at that point is arbitrarily close to a fixed value (the limit value). All the limit laws for functions of two variables hold for functions of more than two variables as well.

### Example: Finding the Limit of a Function of Three Variables

Find $\lim\limits_{(x,y,z)\to(4,1,-3)}\tfrac{x^2y-3z}{2x+5y-z}.$

**Solution**

Before we can apply the quotient law, we need to verify that the limit of the denominator is nonzero. Using the difference law, the identity law, and the constant multiple law,

$$
\begin{array}{l}\lim\limits_{(x,y,z)\to(4,1,-3)}(2x+5y-z)\\[8pt]\quad=2\left(\lim\limits_{(x,y,z)\to(4,1,-3)}x\right)+5\left(\lim\limits_{(x,y,z)\to(4,1,-3)}y\right)-\left(\lim\limits_{(x,y,z)\to(4,1,-3)}z\right)\\[8pt]\quad=2(4)+5(1)-(-3)\\[4pt]\quad=16.\end{array}
$$

*Source note:* the source names the constant law here; the step takes the factors $2$ and $5$ outside their limits, which is the constant multiple law.

Since this is nonzero, we next find the limit of the numerator. Using the product law, difference law, constant multiple law, and identity law,

$$
\begin{array}{l}\lim\limits_{(x,y,z)\to(4,1,-3)}(x^2y-3z)\\[8pt]\quad=\left(\lim\limits_{(x,y,z)\to(4,1,-3)}x\right)^2\left(\lim\limits_{(x,y,z)\to(4,1,-3)}y\right)-3\lim\limits_{(x,y,z)\to(4,1,-3)}z\\[8pt]\quad=(4^2)(1)-3(-3)\\[4pt]\quad=16+9\\[4pt]\quad=25.\end{array}
$$

Last, applying the quotient law:

$$
\begin{array}{rcl}\lim\limits_{(x,y,z)\to(4,1,-3)}\tfrac{x^2y-3z}{2x+5y-z}&=&\cfrac{\lim\limits_{(x,y,z)\to(4,1,-3)}(x^2y-3z)}{\lim\limits_{(x,y,z)\to(4,1,-3)}(2x+5y-z)}\\[10pt]&=&\tfrac{25}{16}.\end{array}
$$

{{< fillin
  question="Find $\lim_{(x,y,z)\to(4,-1,3)}\sqrt{13-x^2-2y^2+z^2}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Use the limit laws and the continuity of the composition of functions."
>}}

## Key concepts

- To study limits and continuity for functions of two variables, we use a $\delta$ disk centered around a given point.
- A function of several variables has a limit if for any point in a $\delta$ ball centered at a point $P,$ the value of the function at that point is arbitrarily close to a fixed value (the limit value).
- The limit laws established for a function of one variable have natural extensions to functions of more than one variable.
- A function of two variables is continuous at a point if the limit exists at that point, the function exists at that point, and the limit and function are equal at that point.

## Key terms

- **boundary point** — a point $P_0$ of $R$ is a boundary point if every $\delta$ disk centered around $P_0$ contains points both inside and outside $R$
- **closed set** — a set $S$ that contains all its boundary points
- **connected set** — an open set $S$ that cannot be represented as the union of two or more disjoint, nonempty open subsets
- **$\delta$ disk** — an open disk of radius $\delta$ centered at point $(a,b)$
- **$\delta$ ball** — all points in $\mathbb{R}^3$ lying at a distance of less than $\delta$ from $(x_0,y_0,z_0)$
- **interior point** — a point $P_0$ of $R$ is an interior point if there is a $\delta$ disk centered around $P_0$ contained completely in $R$
- **open set** — a set $S$ that contains none of its boundary points
- **region** — an open, connected, nonempty subset of $\mathbb{R}^2$

*Source note:* in the entry for an interior point, the source’s glossary prints “is a boundary point”; the condition it goes on to state is the one for an interior point.

## Practice

### Calculate the limit of a function of two variables

{{< fillin
  question="Find the limit of the function: $\lim_{(x,y)\to(1,2)}\tfrac{5x^2y}{x^2+y^2}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Find the limit of the denominator first. If it is not zero, the quotient law applies."
>}}

{{< multiplechoice
  question="Evaluate the limit at the indicated values of $x$ and $y.$ If the limit does not exist, state this: $\lim_{(x,y)\to(0,0)}\tfrac{4x^2+10y^2+4}{4x^2-10y^2+6}.$ Does the limit exist?"
  answer="the limit exists"
  hint="See first whether the limit laws apply at the point. If they do not, look for a way to rewrite the function, and at what its values do close to the point."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The limit $\lim_{(x,y)\to(0,0)}\tfrac{4x^2+10y^2+4}{4x^2-10y^2+6}$ exists. Enter its exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{2}{3}$"
  hint="Take the limits of the numerator and the denominator apart, then simplify the quotient."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Evaluate the limit at the indicated values of $x$ and $y.$ If the limit does not exist, state this: $\lim_{(x,y)\to(0,0)}\ln(x^2+y^2).$ Does the limit exist?"
  answer="the limit does not exist"
  hint="See first whether the limit laws apply at the point. If they do not, look for a way to rewrite the function, and at what its values do close to the point."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="Evaluate the limit at the indicated values of $x$ and $y.$ If the limit does not exist, state this: $\lim_{(x,y)\to(0,1)}\tfrac{y^2\sin x}{x}.$ Does the limit exist?"
  answer="the limit exists"
  hint="See first whether the limit laws apply at the point. If they do not, look for a way to rewrite the function, and at what its values do close to the point."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The limit $\lim_{(x,y)\to(0,1)}\tfrac{y^2\sin x}{x}$ exists. Enter its value."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Write the function as a product of a function of $y$ and a function of $x,$ and use the product law."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Evaluate the limit at the indicated values of $x$ and $y.$ If the limit does not exist, state this: $\lim_{(x,y)\to(\pi/4,1)}\tfrac{y\tan x}{y+1}.$ Does the limit exist?"
  answer="the limit exists"
  hint="See first whether the limit laws apply at the point. If they do not, look for a way to rewrite the function, and at what its values do close to the point."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The limit $\lim_{(x,y)\to(\pi/4,1)}\tfrac{y\tan x}{y+1}$ exists. Enter its exact value."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="The tangent function is continuous at $x=\tfrac{\pi}{4},$ so its limit there is its value there."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Evaluate the limit at the indicated values of $x$ and $y.$ If the limit does not exist, state this: $\lim_{(x,y)\to(4,4)}e^{-x^2-y^2}.$ Does the limit exist?"
  answer="the limit exists"
  hint="See first whether the limit laws apply at the point. If they do not, look for a way to rewrite the function, and at what its values do close to the point."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="The limit $\lim_{(x,y)\to(4,4)}e^{-x^2-y^2}$ exists. Enter its exact value as a power of $e.$"
  answer="e^{-32}"
  answerForm="single-power"
  answerDisplay="$e^{-32}$"
  hint="Find the limit of the exponent first, and watch the signs."
>}}
{{< /followup >}}

{{< fillin
  question="Use algebraic techniques to evaluate the limit: $\lim_{(x,y)\to(0,0)}\tfrac{x^4-4y^4}{x^2+2y^2}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Factor the numerator as a difference of squares."
>}}

{{< fillin
  question="Use algebraic techniques to evaluate the limit: $\lim_{(x,y)\to(0,0)}\tfrac{x^2-xy}{\sqrt{x}-\sqrt{y}}.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Take the common factor out of the numerator, then multiply the numerator and the denominator by the conjugate of the denominator."
>}}

{{< fillin
  question="Use polar coordinates to find $\lim_{(x,y)\to(0,0)}\tfrac{\sin\sqrt{x^2+y^2}}{\sqrt{x^2+y^2}}.$ You can also find the limit using L’Hôpital’s rule."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$"
  hint="Replace $x^2+y^2$ with $r^2$ and let $r$ approach $0$ from the right."
>}}

{{< fillin
  question="Given $f(x,y)=x^2-4y,$ find $\lim_{h\to0}\tfrac{f(1+h,y)-f(1,y)}{h}.$"
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Write out $f(1+h,y)$ and $f(1,y),$ and simplify the quotient before letting $h$ approach $0.$"
>}}

### Learn how a function of two variables can approach different values at a boundary point, depending on the path of approach

{{< multiplechoice
  question="Complete the statement: A point $(x_0,y_0)$ in a plane region $R$ is called a boundary point of $R$ if every open disk centered at $(x_0,y_0)$ contains …"
  answer="points inside $R$ and points outside $R$"
  hint="Compare the two small circles in the figure of the set $S.$"
>}}
only points of $R$
no points of $R$
points inside $R$ and points outside $R$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate $\lim_{(x,y)\to(0,0)}\tfrac{xy+y^3}{x^2+y^2}$ by determining the value the function approaches along the indicated paths. Find the value the function approaches along the path $y=2x.$"
  answer="\frac{2}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{2}{5}$"
  hint="Substitute $2x$ for $y,$ divide out the common power of $x,$ and then let $x$ approach $0.$"
>}}

{{< multiplechoice
  question="Evaluate $\lim_{(x,y)\to(0,0)}\tfrac{xy+y^3}{x^2+y^2}$ by determining the value the function approaches along the $x$-axis $(y=0)$ and along the path $y=2x.$ Does the limit exist?"
  answer="the limit does not exist"
  hint="Compare the values the function approaches along the two paths, and recall what the section says about a limit and the path taken."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

*Source note:* the source asks for the values along the paths in one exercise and for the limit in the next. Here the two are joined, and the value along the path is worked out for this page.

{{< fillin
  question="Evaluate $\lim_{(x,y)\to(0,0)}\tfrac{x^2y}{x^4+y^2}$ by determining the value the function approaches along the indicated paths. Find the value the function approaches along the path $y=x^2.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{2}$"
  hint="Substitute $x^2$ for $y,$ and simplify the quotient before letting $x$ approach $0.$"
>}}

{{< multiplechoice
  question="Evaluate $\lim_{(x,y)\to(0,0)}\tfrac{x^2y}{x^4+y^2}$ by determining the value the function approaches along the $x$-axis $(y=0)$ and along the path $y=x^2.$ Does the limit exist?"
  answer="the limit does not exist"
  hint="Compare the values the function approaches along the two paths, and recall what the section says about a limit and the path taken."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

*Source note:* these two items join two exercises of the source in the same way, and the value along the path is worked out for this page.

{{< apfigure kind="space" >}}
{"ariaLabel":"A surface over the square from −1 to 1 in x and in y, inside a box whose height runs from 0 to 10. The surface is low at the edges of the square and climbs steeply toward the middle, where it is cut off by the top of the box in a circle around the z-direction.","unit":100,"projection":{"x":[-22.4,1.35],"y":[30,1.05],"z":[90,0.12]},"boxes":[{"from":[-1,-1,0],"to":[1,1,10],"hidden":"dashed","ticks":[{"edge":"*00","step":0.5,"along":"-y","offset":[-6,17],"label":"x"},{"edge":"1*0","step":0.5,"along":"x","label":"y"},{"edge":"00*","step":5,"along":"-x","offset":[-13,1],"label":"z"},{"edge":"*00","step":0.1,"along":"-y","length":2.5,"labels":false},{"edge":"1*0","step":0.1,"along":"x","length":2.5,"labels":false},{"edge":"00*","step":1,"along":"-x","length":2.5,"labels":false}]}],"surfaces":[{"x":"(0.316228(1-u)+u/((abs(cos(v))+abs(sin(v))+abs(abs(cos(v))-abs(sin(v))))/2))*cos(v)","y":"(0.316228(1-u)+u/((abs(cos(v))+abs(sin(v))+abs(abs(cos(v))-abs(sin(v))))/2))*sin(v)","z":"1/(0.316228(1-u)+u/((abs(cos(v))+abs(sin(v))+abs(abs(cos(v))-abs(sin(v))))/2))^2","u":[0,1],"v":[0,"2pi"],"samples":[48,136],"mesh":[10,32]}],"circles":[{"at":[0,0,10],"r":0.316228,"plane":"xy","fill":0.25}]}
{{< /apfigure >}}

*Graph of the function $f(x,y)=\tfrac{1}{x^2+y^2},$ cut off at the top of the box.*

{{< multiplechoice
  question="Show that $\lim_{(x,y)\to(0,0)}\tfrac{1}{x^2+y^2}$ does not exist at $(0,0)$ by plotting the graph of the function. The graph is given above. Why does the limit fail to exist?"
  answer="the values grow without bound"
  hint="Follow the surface in from several sides toward the middle of the square, above $(0,0),$ and use the formula to see what happens above the top of the box."
>}}
the values approach different numbers along different paths
the values grow without bound
the values keep oscillating between two numbers near $(0,0)$
{{< /multiplechoice >}}

### State the conditions for continuity of a function of two variables

{{< multiplechoice
  question="Determine whether $g(x,y)=\tfrac{x^2-y^2}{x^2+y^2}$ is continuous at $(0,0).$ It is discontinuous there. What happens to the values of $g$ as $(x,y)$ approaches $(0,0)?$"
  answer="the values approach different numbers along different paths"
  hint="Find the values of $g$ along the $x$-axis and along the $y$-axis."
>}}
the values approach different numbers along different paths
the values grow without bound
the limit exists but differs from the function’s value
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the region in which the function $f(x,y)=\tfrac{\sin(x^2+y^2)}{x^2+y^2}$ is continuous."
  answer="every point of the plane except $(0,0)$"
  hint="Check the three conditions of the definition in order, beginning with the first."
>}}
every point of the plane
every point of the plane except $(0,0)$
every point of the plane where $\sin(x^2+y^2)\ne0$
every point of the plane that is not on the $x$-axis or the $y$-axis
{{< /multiplechoice >}}

### Verify the continuity of a function of two variables at a point

{{< fillin
  question="Discuss the continuity of the function $f(x,y)=\ln(x+y).$ Find the largest region in the $xy$-plane in which it is continuous. Enter the inequality that describes the region."
  answer="y>-x"
  answerDisplay="$y>-x$"
  hint="The natural logarithm is continuous wherever it is defined. Ask what its argument has to satisfy."
>}}

{{< multiplechoice
  question="Discuss the continuity of the function $f(x,y)=\tfrac{1}{xy}.$ Find the largest set in the $xy$-plane on which it is continuous."
  answer="every point of the plane that is not on the $x$-axis or the $y$-axis"
  hint="Find every point where the denominator is zero."
>}}
every point of the plane
every point of the plane except $(0,0)$
every point of the plane that is not on the $x$-axis or the $y$-axis
every point of the plane where $xy>0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine the region of the $xy$-plane in which the function $g(x,y)=\arctan\left(\tfrac{xy^2}{x+y}\right)$ is continuous."
  answer="every point of the plane that is not on the line $y=-x$"
  hint="Treat $g$ as a composition. Ask where the outer function is continuous, and then where the inner one is."
>}}
every point of the plane
every point of the plane except $(0,0)$
every point of the plane where $y>-x$
every point of the plane that is not on the line $y=-x$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Discuss the continuity of $f(g(x,y))$ where $f(t)=1/t$ and $g(x,y)=2x-5y.$ At which points is it continuous?"
  answer="every point of the plane that is not on the line $2x-5y=0$"
  hint="Write out the composition, and use the theorem on the composition of continuous functions."
>}}
every point of the plane that is not on the line $2x-5y=0$
every point of the plane that is not on the line $5x-2y=0$
every point of the plane where $2x-5y>0$
every point of the plane except $(0,0)$
{{< /multiplechoice >}}

### Calculate the limit of a function of three or more variables and verify the continuity of the function at a point

{{< multiplechoice
  question="Evaluate the limit of the function of three variables: $\lim_{(x,y,z)\to(0,0,0)}\tfrac{x^2-y^2-z^2}{x^2+y^2-z^2}.$ Does the limit exist?"
  answer="the limit does not exist"
  hint="Try several paths to the origin, such as the three coordinate axes, and compare the values along them."
>}}
the limit exists
the limit does not exist
{{< /multiplechoice >}}

{{< multiplechoice
  question="At what points in space is $g(x,y,z)=x^2+y^2-2z^2$ continuous?"
  answer="every point in space"
  hint="Think of $g$ as a sum of products, and use the theorems on sums and products of continuous functions."
>}}
every point in space except $(0,0,0)$
every point in space
every point in space where $x^2+y^2\ge2z^2$
every point in space that is not on the $z$-axis
{{< /multiplechoice >}}

{{< multiplechoice
  question="What is the name of the geometric shape of the level curves of $z=\sqrt{9-x^2-y^2}?$"
  answer="circle"
  hint="Set $z$ equal to a constant $c$ and square both sides."
>}}
line
circle
ellipse
parabola
hyperbola
{{< /multiplechoice >}}

{{< fillin
  question="Give the general equation of the level curves of $z=\sqrt{9-x^2-y^2},$ where $z=c.$ Enter an equation in $x,$ $y,$ and $c$ without a radical."
  answer="x^{2}+y^{2}=9-c^{2}"
  answerDisplay="$x^2+y^2=9-c^2$"
  hint="Set $z$ equal to $c,$ square both sides, and collect the terms in $x$ and $y$ on one side."
>}}

*Source note:* the radius and the equation in the source’s answer do not follow from the function. The equation is corrected here.

{{< fillin
  question="What is the maximum value of $z$ for $z=\sqrt{9-x^2-y^2}?$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$z=3$"
  hint="Ask which point $(x,y)$ makes the expression under the radical as large as possible."
>}}

{{< fillin
  question="What is the domain of the function $z=\sqrt{9-x^2-y^2}?$ Enter the inequality that describes the domain."
  answer="x^{2}+y^{2}\le9"
  accept="\sqrt{x^{2}+y^{2}}\le3"
  answerForm="decimal"
  answerDisplay="$\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\le9\}$"
  hint="The expression under a square root cannot be negative."
>}}

{{< fillin
  question="What is the range of the function $z=\sqrt{9-x^2-y^2}?$ Enter the range in interval notation."
  answer="[0,3]"
  answerForm="decimal"
  answerDisplay="$\{z\mid0\le z\le3\}$"
  hint="Find the smallest and the largest values that $z$ takes over the domain."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.2: Limits and Continuity](https://openstax.org/books/calculus-volume-3/pages/4-2-limits-and-continuity) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source’s figures are redrawn in one color as apfigure specs. The $\delta$ disk around $(2,1)$ is drawn on equal scales so that it is round, and the figure of the $\varepsilon$-neighborhood is drawn from a dome-shaped surface chosen for this page, with $L$ at the height of the surface above $(a,b).$ Cross-references to numbered figures are reworded to point to them in place, and references to sections of Volume 1 are links. Five statements are corrected, each with a source note: the law used for the numerator in the first example, the variable that approaches zero along the $x$-axis, the point in the epsilon–delta definition of continuity, the law used for the denominator in the example with three variables, and the glossary entry for an interior point. The words “small distance positive” are put in order, a missing article is added in the root law, a comma is added after “For example,” and “it is true” is followed by “that” in the epsilon–delta definition of continuity. The checkpoints are interactive: the one on a limit that does not exist asks for the limit along a line, the one on continuity at a point asks for the value of the function there, with the constant under the radical in the source’s solution corrected in a source note, and the one on continuity everywhere is a self-check. Selected end-of-section exercises are adapted into interactive practice, with instructions added on how to enter an equation, an inequality, an interval, a power, and exact values. In the set of exercises where a limit may not exist, and in the limit of three variables, each item asks first whether the limit exists; the explanations are not asked. The two exercises that use the results of the exercise before them are joined with it, and ask for the value along one of its paths before asking about the limit. The boundary point statement is completed by a choice among three endings. The exercises on where a function is continuous are asked as multiple choice, except one that asks for an inequality, and the use of technology to support the answer is not asked; for $\tfrac{1}{xy}$ the word “region” is changed to “set.” For $\tfrac{x^2-y^2}{x^2+y^2}$ and $\tfrac{1}{x^2+y^2}$ the reason is asked and not the verdict; the graph of the second, which the source gives with its answer, is given with the exercise, with the $y$-scale on the lower right edge of the box and not on the upper left. In the exercise on $z=\sqrt{9-x^2-y^2},$ which stands in the last group, the contour map is not asked, the equation of the level curves is corrected with a source note, and the technology marker is dropped.</small>
