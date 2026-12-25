---
title: Conservative Vector Fields
description: >-
  Simple and closed curves, connected and simply connected regions, the Fundamental Theorem for Line Integrals, independence of path, potential functions, and the cross-partial test for a conservative field — adapted from OpenStax Calculus Volume 3, Section 6.3.
source_section: "6.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe simple and closed curves; define connected and simply connected regions.
- Explain how to find a potential function for a conservative vector field.
- Use the Fundamental Theorem for Line Integrals to evaluate a line integral in a vector field.
- Explain how to test a vector field to determine whether it is conservative.
{{< /callout >}}

In this section, we continue the study of conservative vector fields. We examine the Fundamental Theorem for Line Integrals, which is a useful generalization of the Fundamental Theorem of Calculus to line integrals of conservative vector fields. We also show how to test whether a given vector field is conservative, and determine how to build a potential function for a vector field known to be conservative.

## Curves and Regions

Before continuing our study of conservative vector fields, we need some geometric definitions. The theorems in the subsequent sections all rely on integrating over certain kinds of curves and regions, so we develop the definitions of those curves and regions here.

We first define two special kinds of curves: closed curves and simple curves. As we have learned, a closed curve is one that begins and ends at the same point. A simple curve is one that does not cross itself. A curve that is both closed and simple is a simple closed curve, as shown in the following figure.

{{< callout type="info" >}}
**Definition.** Curve $C$ is a **closed curve** if there is a parameterization $\mathbf{r}(t),a\le t\le b$ of $C$ such that the parameterization traverses the curve exactly once and $\mathbf{r}(a)=\mathbf{r}(b).$ Curve $C$ is a **simple curve** if $C$ does not cross itself. That is, $C$ is simple if there exists a parameterization $\mathbf{r}(t),a\le t\le b$ of $C$ such that $\mathbf{r}$ is one-to-one over $(a,b).$ It is possible for $\mathbf{r}(a)=\mathbf{r}(b),$ meaning that the simple curve is also closed.
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Four curves in a row. Curve (a) is an open arch with two separate ends that never crosses itself. Curve (b) is a closed outline with a narrow waist that never crosses itself. Curve (c) is a closed figure eight that crosses itself once. Curve (d) has two separate ends and crosses itself once, forming a loop.","axes":false,"xMin":0,"xMax":17.4,"yMin":-4.3,"yMax":3.4,"unit":34,"parametric":[{"x":"2+1.5cos(t)","y":"0.4+2.7sin(t)","from":-0.75,"to":3.4},{"x":"6.4+(2.1-0.78cos(2t))*cos(t)","y":"(2.1-0.78cos(2t))*sin(t)","from":0,"to":"2pi"},{"x":"10.8+1.4sin(2t)","y":"2.9cos(t)","from":0,"to":"2pi"},{"x":"14.9+1.8(1-t^2)","y":"2.4t*(t^2-1)","from":-1.36,"to":1.36}],"texts":[{"at":[2,-4],"text":"(a)","anchor":"middle"},{"at":[6.4,-4],"text":"(b)","anchor":"middle"},{"at":[10.8,-4],"text":"(c)","anchor":"middle"},{"at":[15.2,-4],"text":"(d)","anchor":"middle"}]}
{{< /apfigure >}}

*Types of curves that are simple or not simple and closed or not closed: (a) simple, not closed; (b) simple, closed; (c) not simple, closed; (d) not simple, not closed.*

### Example: Determining Whether a Curve Is Simple and Closed

Is the curve with parameterization $\mathbf{r}(t)=\left\langle\cos t,\tfrac{\sin(2t)}{2}\right\rangle,0\le t\le2\pi$ a simple closed curve?

**Solution**

Note that $\mathbf{r}(0)=\langle1,0\rangle=\mathbf{r}(2\pi);$ therefore, the curve is closed. The curve is not simple, however. To see this, note that $\mathbf{r}\left(\tfrac{\pi}{2}\right)=\langle0,0\rangle=\mathbf{r}\left(\tfrac{3\pi}{2}\right),$ and therefore the curve crosses itself at the origin, as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A horizontal figure eight on the coordinate plane, labeled r(t) = the vector with components cos t and sin(2t)/2. It runs from x equals negative 1 to x equals 1 and from y equals negative 0.5 to y equals 0.5, and it crosses itself at the origin.","xMin":-1.125,"xMax":1.125,"yMin":-0.7,"yMax":0.7,"unit":230,"gridStep":0.125,"tickLabels":true,"tickStep":0.125,"xBareTicks":[-1.125,-1,-0.875,-0.625,-0.375,-0.125,0.125,0.375,0.625,0.875,1,1.125],"yBareTicks":[-0.625,-0.375,-0.125,0.125,0.375,0.625],"parametric":[{"x":"cos(t)","y":"sin(2t)/2","from":0,"to":"2pi"}],"texts":[{"at":[1,0],"text":"1","dx":6,"dy":16,"anchor":"start"},{"at":[-1,0],"text":"−1","dx":-6,"dy":16,"anchor":"end"},{"at":[0.12,0.6],"text":"\\mathbf{r}(\\mathit{t}) = ⟨cos \\mathit{t}, \\frac{sin(2\\mathit{t})}{2}⟩"}]}
{{< /apfigure >}}

*A curve that is closed but not simple.*

{{< multiplechoice
  question="Is the curve given by parameterization $\mathbf{r}(t)=\langle2\cos t,3\sin t\rangle,0\le t\le6\pi,$ a simple closed curve?"
  answer="yes"
  hint="Sketch the curve. The definitions ask only that some parameterization traces the curve once, not that this one does."
>}}
yes
no
{{< /multiplechoice >}}

Many of the theorems in this chapter relate an integral over a region to an integral over the boundary of the region, where the region’s boundary is a simple closed curve or a union of simple closed curves. To develop these theorems, we need two geometric definitions for regions: that of a connected region and that of a simply connected region. A connected region is one in which there is a path in the region that connects any two points that lie within that region. A simply connected region is a connected region that does not have any holes in it. These two notions, along with the notion of a simple closed curve, allow us to state several generalizations of the Fundamental Theorem of Calculus later in the chapter. These two definitions are valid for regions in any number of dimensions, but we are only concerned with regions in two or three dimensions.

{{< callout type="info" >}}
**Definition.** A region $D$ is a **connected region** if, for any two points $P_1$ and $P_2,$ there is a path from $P_1$ to $P_2$ with a trace contained entirely inside $D.$ A region $D$ is a **simply connected region** if $D$ is connected and, for any simple closed curve $C$ that lies inside $D,$ curve $C$ can be shrunk continuously to a point while staying entirely inside $D.$ In two dimensions, a region is simply connected if it is connected and has no holes.
{{< /callout >}}

All simply connected regions are connected, but not all connected regions are simply connected, as the following three figures show.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Three shaded regions, each in one piece and with no holes: a trapezoid, a rounded region with a wavy edge, and a hexagon.","axes":false,"xMin":0,"xMax":12.9,"yMin":-1.7,"yMax":1.7,"unit":44,"polylines":[{"through":[[0.2,-1.4],[5,-1.4],[3.75,1.4],[1.45,1.4],[0.2,-1.4]]},{"through":[[12.7,0],[11.9,1.4],[10.3,1.4],[9.5,0],[10.3,-1.4],[11.9,-1.4],[12.7,0]]}],"parametric":[{"x":"7.2+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"0+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi"}],"areas":[{"parametric":[{"x":"0.2+(4.8)*t","y":"-1.4+(0.0)*t","from":0,"to":1,"light":true},{"x":"3.75+(-2.3)*t","y":"1.4+(0.0)*t","from":0,"to":1}]},{"parametric":{"x":"7.2+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"0+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi","light":true}},{"parametric":[{"x":"12.7+(-0.8)*t","y":"0+(1.4)*t","from":0,"to":1,"light":true},{"x":"10.3+(-0.8)*t","y":"1.4+(-1.4)*t","from":0,"to":1},{"x":"10.3+(1.6)*t","y":"-1.4+(0.0)*t","from":0,"to":1}]}]}
{{< /apfigure >}}

*Not all connected regions are simply connected. Simply connected regions have no holes.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same three regions with holes: the trapezoid has one round hole, the rounded region has one round hole in its center, and the hexagon has an oval hole and a bean-shaped hole.","axes":false,"xMin":0,"xMax":12.9,"yMin":-1.7,"yMax":1.7,"unit":44,"polylines":[{"through":[[0.2,-1.4],[5,-1.4],[3.75,1.4],[1.45,1.4],[0.2,-1.4]]},{"through":[[12.7,0],[11.9,1.4],[10.3,1.4],[9.5,0],[10.3,-1.4],[11.9,-1.4],[12.7,0]]}],"parametric":[{"x":"7.2+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"0+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi"},{"x":"1.9+0.45cos(t)","y":"-0.35+0.45sin(t)","from":0,"to":"2pi"},{"x":"7.2+0.45cos(t)","y":"0.45sin(t)","from":0,"to":"2pi"},{"x":"10.7+0.42cos(t)","y":"0.4+0.36sin(t)","from":0,"to":"2pi"},{"x":"11.35+0.67cos(t)","y":"-1.05+0.67sin(t)","from":"pi/3","to":"7pi/9"},{"x":"11.35+0.5cos(7pi/9)+0.17cos(t)","y":"-1.05+0.5sin(7pi/9)+0.17sin(t)","from":"7pi/9","to":"16pi/9"},{"x":"11.35+0.33cos(7pi/9-t)","y":"-1.05+0.33sin(7pi/9-t)","from":0,"to":"4pi/9"},{"x":"11.35+0.5cos(pi/3)+0.17cos(t)","y":"-1.05+0.5sin(pi/3)+0.17sin(t)","from":"-2pi/3","to":"pi/3"}],"areas":[{"parametric":[{"x":"0.2+(4.8)*t","y":"-1.4+(0.0)*t","from":0,"to":1,"light":true},{"x":"3.75+(-2.3)*t","y":"1.4+(0.0)*t","from":0,"to":1}],"holes":[{"x":"1.9+0.45cos(t)","y":"-0.35+0.45sin(t)","from":0,"to":"2pi"}]},{"parametric":{"x":"7.2+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"0+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi","light":true},"holes":[{"x":"7.2+0.45cos(t)","y":"0.45sin(t)","from":0,"to":"2pi"}]},{"parametric":[{"x":"12.7+(-0.8)*t","y":"0+(1.4)*t","from":0,"to":1,"light":true},{"x":"10.3+(-0.8)*t","y":"1.4+(-1.4)*t","from":0,"to":1},{"x":"10.3+(1.6)*t","y":"-1.4+(0.0)*t","from":0,"to":1}],"holes":[{"x":"10.7+0.42cos(t)","y":"0.4+0.36sin(t)","from":0,"to":"2pi"},[{"x":"11.35+0.67cos(t)","y":"-1.05+0.67sin(t)","from":"pi/3","to":"7pi/9"},{"x":"11.35+0.5cos(7pi/9)+0.17cos(t)","y":"-1.05+0.5sin(7pi/9)+0.17sin(t)","from":"7pi/9","to":"16pi/9"},{"x":"11.35+0.33cos(7pi/9-t)","y":"-1.05+0.33sin(7pi/9-t)","from":0,"to":"4pi/9"},{"x":"11.35+0.5cos(pi/3)+0.17cos(t)","y":"-1.05+0.5sin(pi/3)+0.17sin(t)","from":"-2pi/3","to":"pi/3"}]]}]}
{{< /apfigure >}}

*Connected regions that are not simply connected may have holes, but you can still find a path in the region between any two points.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two shaded rounded pieces with blank space between them. Both are labeled D sub 1, since together they make up one region.","axes":false,"xMin":0,"xMax":7.7,"yMin":0,"yMax":4.6,"unit":44,"parametric":[{"x":"1.8+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"1.7+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi"},{"x":"5.9+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"2.9+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi"}],"areas":[{"parametric":{"x":"1.8+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"1.7+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi","light":true}},{"parametric":{"x":"5.9+(1.45+0.05sin(9t)+0.03cos(14t))*cos(t)","y":"2.9+(1.45+0.05sin(9t)+0.03cos(14t))*sin(t)","from":0,"to":"2pi","light":true}}],"texts":[{"at":[1.8,1.6],"text":"D_{1}","italic":true,"anchor":"middle"},{"at":[5.9,2.8],"text":"D_{1}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*A region that is not connected has some points that cannot be connected by a path in the region.*

The next two questions are about the shaded region in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded disk with a smaller unshaded disk removed from its interior. The removed disk lies near the right edge, and a thin strip of shading remains between it and the outer circle.","axes":false,"xMin":-3.1,"xMax":3.1,"yMin":-3.1,"yMax":3.1,"unit":36,"circles":[{"at":[0,0],"r":3},{"at":[1.3,0],"r":1.5}],"areas":[{"parametric":{"x":"3cos(t)","y":"3sin(t)","from":0,"to":"2pi","light":true},"holes":[{"x":"1.3+1.5cos(t)","y":"1.5sin(t)","from":0,"to":"2pi"}]}]}
{{< /apfigure >}}

*A shaded region between two circles.*

{{< multiplechoice
  question="Is the shaded region in the figure above connected?"
  answer="yes"
  hint="Consider the definitions."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Is the shaded region in the figure above simply connected?"
  answer="no"
  hint="Consider the definitions."
>}}
yes
no
{{< /multiplechoice >}}

## Fundamental Theorem for Line Integrals

Now that we understand some basic curves and regions, let’s generalize the Fundamental Theorem of Calculus to line integrals. Recall that the Fundamental Theorem of Calculus says that if a function $f$ has an antiderivative $F,$ then the integral of $f$ from $a$ to $b$ depends only on the values of $F$ at $a$ and at $b$—that is,

$$
\int_a^bf(x)\,dx=F(b)-F(a).
$$

If we think of the gradient as a derivative, then the same theorem holds for vector line integrals. We show how this works using a motivational example.

### Example: Evaluating a Line Integral and the Antiderivatives of the Endpoints

Let $\mathbf{F}(x,y)=\langle2x,4y\rangle.$ Calculate $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $C$ is the line segment from $(0,0)$ to $(2,2),$ as shown in the following figure.

**Solution**

We use the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/) to calculate $\int_C\mathbf{F}\cdot d\mathbf{r}.$ Curve $C$ can be parameterized by $\mathbf{r}(t)=\langle2t,2t\rangle,0\le t\le1.$ Then, $\mathbf{F}(\mathbf{r}(t))=\langle4t,8t\rangle$ and $\mathbf{r}'(t)=\langle2,2\rangle,$ which implies that

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\langle4t,8t\rangle\cdot\langle2,2\rangle\,dt\\[4pt]
&=\int_0^1(8t+16t)\,dt=\int_0^124t\,dt\\[4pt]
&=\left[12t^2\right]_0^1=12.
\end{aligned}
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A vector field whose arrows point away from the x-axis and the y-axis and grow longer farther from the origin. A line segment runs from P sub 0 at the origin to P sub 1 at (2, 2).","xMin":-2.2,"xMax":3.6,"yMin":-2.5,"yMax":2.8,"unit":82,"grid":false,"tickLabels":true,"tickStep":0.5,"xBareTicks":[-1.5,-0.5,0.5,1.5,2.5,3.5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"vectorField":{"P":"2x","Q":"4y","xStep":0.4,"yStep":0.4,"xFrom":-1.8,"xTo":3,"yFrom":-2.2,"yTo":2.2},"segments":[{"from":[0,0],"to":[2,2]}],"points":[{"at":[0,0]},{"at":[2,2]}],"texts":[{"at":[0,0],"text":"\\mathit{P}_{0}(0, 0)","dx":-8,"dy":-10,"anchor":"end"},{"at":[2,2],"text":"\\mathit{P}_{1}(2, 2)","dx":8,"dy":-8}]}
{{< /apfigure >}}

*The value of line integral $\int_C\mathbf{F}\cdot d\mathbf{r}$ depends only on the value of the potential function of $\mathbf{F}$ at the endpoints of the curve.*

Notice that $\mathbf{F}=\nabla f,$ where $f(x,y)=x^2+2y^2.$ If we think of the gradient as a derivative, then $f$ is an “antiderivative” of $\mathbf{F}.$ In the case of single-variable integrals, the integral of derivative $g'(x)$ is $g(b)-g(a),$ where $a$ is the start point of the interval of integration and $b$ is the endpoint. If vector line integrals work like single-variable integrals, then we would expect the integral of $\mathbf{F}$ to be $f(P_1)-f(P_0),$ where $P_1$ is the endpoint of the curve of integration and $P_0$ is the start point. Notice that this is the case for this example:

$$
\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C\nabla f\cdot d\mathbf{r}=12
$$

and

$$
f(2,2)-f(0,0)=4+8-0=12.
$$

In other words, the integral of a “derivative” can be calculated by evaluating an “antiderivative” at the endpoints of the curve and subtracting, just as for single-variable integrals.

The following theorem says that, under certain conditions, what happened in the previous example holds for any gradient field. The same theorem holds for vector line integrals, which we call the **Fundamental Theorem for Line Integrals.**

{{< callout type="info" >}}
**The Fundamental Theorem for Line Integrals**

Let $C$ be a piecewise smooth curve with parameterization $\mathbf{r}(t),a\le t\le b.$ Let $f$ be a function of two or three variables with first-order partial derivatives that exist and are continuous on $C.$ Then,

$$
\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a)).
$$
{{< /callout >}}

**Proof**

By the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/),

$$
\int_C\nabla f\cdot d\mathbf{r}=\int_a^b\nabla f(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt.
$$

By the chain rule,

$$
\tfrac{d}{dt}(f(\mathbf{r}(t)))=\nabla f(\mathbf{r}(t))\cdot\mathbf{r}'(t).
$$

Therefore, by the Fundamental Theorem of Calculus,

$$
\begin{aligned}
\int_C\nabla f\cdot d\mathbf{r}&=\int_a^b\nabla f(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]
&=\int_a^b\tfrac{d}{dt}(f(\mathbf{r}(t)))\,dt\\[4pt]
&=\left[f(\mathbf{r}(t))\right]_{t=a}^{t=b}\\[4pt]
&=f(\mathbf{r}(b))-f(\mathbf{r}(a)).
\end{aligned}
$$

□

We know that if $\mathbf{F}$ is a conservative vector field, there are potential functions $f$ such that $\nabla f=\mathbf{F}.$ Therefore $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a)).$ In other words, just as with the Fundamental Theorem of Calculus, computing the line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}$ is conservative, is a two-step process: (1) find a potential function (“antiderivative”) $f$ for $\mathbf{F}$ and (2) compute the value of $f$ at the endpoints of $C$ and calculate their difference $f(\mathbf{r}(b))-f(\mathbf{r}(a)).$ Keep in mind, however, there is one major difference between the Fundamental Theorem of Calculus and the Fundamental Theorem for Line Integrals. *A function of one variable that is continuous must have an antiderivative. However, a vector field, even if it is continuous, does not need to have a potential function.*

### Example: Applying the Fundamental Theorem

Calculate integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y,z)=\left\langle2x\ln y,\tfrac{x^2}{y}+z^2,2yz\right\rangle$ and $C$ is a curve with parameterization $\mathbf{r}(t)=\langle t^2,t,t\rangle,1\le t\le e$

a. without using the Fundamental Theorem for Line Integrals and

b. using the Fundamental Theorem for Line Integrals.

**Solution**

a. First, let’s calculate the integral without the Fundamental Theorem for Line Integrals and instead use the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/):

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_1^e\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]
&=\int_1^e\left\langle2t^2\ln t,\tfrac{t^4}{t}+t^2,2t^2\right\rangle\cdot\langle2t,1,1\rangle\,dt\\[4pt]
&=\int_1^e\left(4t^3\ln t+t^3+3t^2\right)dt\\[4pt]
&=\int_1^e4t^3\ln t\,dt+\int_1^e\left(t^3+3t^2\right)dt\\[4pt]
&=\int_1^e4t^3\ln t\,dt+\left[\tfrac{t^4}{4}+t^3\right]_1^e\\[4pt]
&=4\int_1^et^3\ln t\,dt+\tfrac{e^4}{4}+e^3-\tfrac54.
\end{aligned}
$$

*Source note:* The source writes the coefficient of the integral in the last line as $2.$ It is $4,$ as in the line above it and in the rest of the solution.

Integral $\int_1^et^3\ln t\,dt$ requires integration by parts. Let $u=\ln t$ and $dv=t^3\,dt.$ Then

$$
du=\tfrac1t\,dt,\quad v=\tfrac{t^4}{4}.
$$

*Source note:* The source writes $dv$ without its $dt,$ which is supplied here.

Therefore,

$$
\begin{aligned}
\int_1^et^3\ln t\,dt&=\left[\tfrac{t^4}{4}\ln t\right]_1^e-\tfrac14\int_1^et^3\,dt\\[4pt]
&=\tfrac{e^4}{4}-\tfrac14\left(\tfrac{e^4}{4}-\tfrac14\right).
\end{aligned}
$$

Thus,

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=4\int_1^et^3\ln t\,dt+\tfrac{e^4}{4}+e^3-\tfrac54\\[4pt]
&=4\left(\tfrac{e^4}{4}-\tfrac14\left(\tfrac{e^4}{4}-\tfrac14\right)\right)+\tfrac{e^4}{4}+e^3-\tfrac54\\[4pt]
&=e^4-\tfrac{e^4}{4}+\tfrac14+\tfrac{e^4}{4}+e^3-\tfrac54\\[4pt]
&=e^4+e^3-1.
\end{aligned}
$$

b. Given that $f(x,y,z)=x^2\ln y+yz^2$ is a potential function for $\mathbf{F},$ let’s use the Fundamental Theorem for Line Integrals to calculate the integral. Note that

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_C\nabla f\cdot d\mathbf{r}\\[4pt]
&=f(\mathbf{r}(e))-f(\mathbf{r}(1))\\[4pt]
&=f(e^2,e,e)-f(1,1,1)\\[4pt]
&=e^4+e^3-1.
\end{aligned}
$$

This calculation is much more straightforward than the calculation we did in part a. As long as we have a potential function, calculating a line integral using the Fundamental Theorem for Line Integrals is much easier than calculating without the theorem.

The previous example illustrates a nice feature of the Fundamental Theorem for Line Integrals: it allows us to calculate more easily many vector line integrals. As long as we have a potential function, calculating the line integral is only a matter of evaluating the potential function at the endpoints and subtracting.

{{< fillin
  question="Given that $f(x,y)=(x-1)^2y+(y+1)^2x$ is a potential function for $\mathbf{F}=\langle2xy-2y+(y+1)^2,(x-1)^2+2yx+2x\rangle,$ calculate integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $C$ is the lower half of the unit circle oriented counterclockwise."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="The Fundamental Theorem for Line Integrals says this integral depends only on the value of $f$ at the endpoints of $C.$"
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A vector field with the lower half of the unit circle drawn on it. The half circle joins (-1, 0) and (1, 0) through (0, -1), and arrowheads on it point from (-1, 0) toward (1, 0). Near the curve the arrows of the field point up and to the right.","xMin":-2.1,"xMax":2.2,"yMin":-1.7,"yMax":1.4,"unit":130,"grid":false,"tickLabels":true,"tickStep":0.5,"yBareTicks":[-1],"texts":[{"at":[0,-1],"text":"−1","dx":-7,"dy":17,"anchor":"end"}],"vectorField":{"P":"2x*y-2y+(y+1)^2","Q":"(x-1)^2+2x*y+2x","xStep":0.2,"yStep":0.2,"xFrom":-1.9,"xTo":1.9,"yFrom":-1.5,"yTo":1.1,"unitLength":0.17},"parametric":[{"x":"cos(t)","y":"sin(t)","from":"pi","to":"2pi","orientation":["5pi/4","7pi/4"]}]}
{{< /apfigure >}}

*The vector field $\mathbf{F}$ and the lower half of the unit circle. The arrows show directions only; their lengths are not to scale.*

The Fundamental Theorem for Line Integrals has two important consequences. The first consequence is that if $\mathbf{F}$ is conservative and $C$ is a closed curve, then the circulation of $\mathbf{F}$ along $C$ is zero—that is, $\int_C\mathbf{F}\cdot d\mathbf{r}=0.$ To see why this is true, let $f$ be a potential function for $\mathbf{F}.$ Since $C$ is a closed curve, the terminal point $\mathbf{r}(b)$ of $C$ is the same as the initial point $\mathbf{r}(a)$ of $C$—that is, $\mathbf{r}(a)=\mathbf{r}(b).$ Therefore, by the Fundamental Theorem for Line Integrals,

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_C\nabla f\cdot d\mathbf{r}\\[4pt]
&=f(\mathbf{r}(b))-f(\mathbf{r}(a))\\[4pt]
&=f(\mathbf{r}(b))-f(\mathbf{r}(b))\\[4pt]
&=0.
\end{aligned}
$$

Recall that the reason a conservative vector field $\mathbf{F}$ is called “conservative” is because such vector fields model forces in which energy is conserved. We have shown gravity to be an example of such a force. If we think of vector field $\mathbf{F}$ in integral $\int_C\mathbf{F}\cdot d\mathbf{r}$ as a gravitational field, then the equation $\int_C\mathbf{F}\cdot d\mathbf{r}=0$ follows. If a particle travels along a path that starts and ends at the same place, then the work done by gravity on the particle is zero.

The second important consequence of the Fundamental Theorem for Line Integrals is that line integrals of conservative vector fields are independent of path—meaning, they depend only on the endpoints of the given curve, and do not depend on the path between the endpoints.

{{< callout type="info" >}}
**Definition.** Let $\mathbf{F}$ be a vector field with domain $D.$ The vector field $\mathbf{F}$ is **independent of path** (or **path independent**) if $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}=\int_{C_2}\mathbf{F}\cdot d\mathbf{r}$ for any paths $C_1$ and $C_2$ in $D$ with the same initial and terminal points.
{{< /callout >}}

The second consequence is stated formally in the following theorem.

{{< callout type="info" >}}
**Path Independence of Conservative Fields**

If $\mathbf{F}$ is a conservative vector field, then $\mathbf{F}$ is independent of path.
{{< /callout >}}

**Proof**

Let $D$ denote the domain of $\mathbf{F}$ and let $C_1$ and $C_2$ be two paths in $D$ with the same initial and terminal points, as shown in the following figure. Call the initial point $P_1$ and the terminal point $P_2.$ Since $\mathbf{F}$ is conservative, there is a potential function $f$ for $\mathbf{F}.$ By the Fundamental Theorem for Line Integrals,

$$
\int_{C_1}\mathbf{F}\cdot d\mathbf{r}=f(P_2)-f(P_1)=\int_{C_2}\mathbf{F}\cdot d\mathbf{r}.
$$

Therefore, $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}=\int_{C_2}\mathbf{F}\cdot d\mathbf{r}$ and $\mathbf{F}$ is independent of path.

□

{{< apfigure kind="graph" >}}
{"ariaLabel":"A vector field with three curves from the point P sub 1 at the origin to the point P sub 2 in the first quadrant. C sub 2 is the straight line segment, C sub 1 arches above it, and C sub 3 dips below it. An arrowhead on each curve points toward P sub 2.","xMin":-0.5,"xMax":3.9,"yMin":-0.75,"yMax":1.4,"unit":140,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"y*cos(x)","Q":"sin(x)","xStep":0.2,"yStep":0.2,"xFrom":-0.3,"xTo":3.5,"yFrom":-0.6,"yTo":1.2},"parametric":[{"x":"t","y":"0.2t+0.45sin(pi*t/3)+0.08sin(pi*t)","from":0,"to":3,"orientation":[1.5]},{"x":"t","y":"0.2t-0.521sin(pi*t/3)-0.08sin(2pi*t/3)-0.024sin(3pi*t/3)+0.041sin(4pi*t/3)-0.009sin(5pi*t/3)","from":0,"to":3,"orientation":[1.65]}],"segments":[{"from":[0,0],"to":[3,0.6],"orientation":true}],"texts":[{"at":[-0.08,0.07],"text":"P_{1}","italic":true,"anchor":"end"},{"at":[3,0.6],"text":"P_{2}","italic":true,"dx":10,"dy":-6},{"at":[2.1,0.95],"text":"C_{1}","italic":true,"dy":-10},{"at":[2.1,0.42],"text":"C_{2}","italic":true,"dy":-10},{"at":[1.55,-0.36],"text":"C_{3}","italic":true}]}
{{< /apfigure >}}

*The vector field is conservative, and therefore independent of path.*

To visualize what independence of path means, imagine three hikers climbing from base camp to the top of a mountain. Hiker 1 takes a steep route directly from camp to the top. Hiker 2 takes a winding route that is not steep from camp to the top. Hiker 3 starts by taking the steep route but halfway to the top decides it is too difficult for him. Therefore he returns to camp and takes the non-steep path to the top. All three hikers are traveling along paths in a gravitational field. Since gravity is a force in which energy is conserved, the gravitational field is conservative. By independence of path, the total amount of work done by gravity on each of the hikers is the same because they all started in the same place and ended in the same place. The work done by the hikers includes other factors such as friction and muscle movement, so the total amount of energy each one expended is not the same, but the net energy expended against gravity is the same for all three hikers.

We have shown that if $\mathbf{F}$ is conservative, then $\mathbf{F}$ is independent of path. It turns out that if the domain of $\mathbf{F}$ is open and connected, then the converse is also true. That is, if $\mathbf{F}$ is independent of path and the domain of $\mathbf{F}$ is open and connected, then $\mathbf{F}$ is conservative. Therefore, the set of conservative vector fields on open and connected domains is precisely the set of vector fields independent of path.

{{< callout type="info" >}}
**The Path Independence Test for Conservative Fields**

If $\mathbf{F}$ is a continuous vector field that is independent of path and the domain $D$ of $\mathbf{F}$ is open and connected, then $\mathbf{F}$ is conservative.
{{< /callout >}}

**Proof**

We prove the theorem for vector fields in $\mathbb{R}^2.$ The proof for vector fields in $\mathbb{R}^3$ is similar. To show that $\mathbf{F}=\langle P,Q\rangle$ is conservative, we must find a potential function $f$ for $\mathbf{F}.$ To that end, let $X$ be a fixed point in $D.$ For any point $(x,y)$ in $D,$ let $C$ be a path from $X$ to $(x,y).$ Define $f(x,y)$ by $f(x,y)=\int_C\mathbf{F}\cdot d\mathbf{r}.$ (Note that this definition of $f$ makes sense only because $\mathbf{F}$ is independent of path. If $\mathbf{F}$ was not independent of path, then it might be possible to find another path $C'$ from $X$ to $(x,y)$ such that $\int_C\mathbf{F}\cdot d\mathbf{r}\ne\int_{C'}\mathbf{F}\cdot d\mathbf{r},$ and in such a case $f(x,y)$ would not be a function.) We want to show that $f$ has the property $\nabla f=\mathbf{F}.$

*Source note:* The source takes both integrals in the inequality over $C.$ The second belongs to the other path, $C',$ as corrected here.

Since domain $D$ is open, it is possible to find a disk centered at $(x,y)$ such that the disk is contained entirely inside $D.$ Let $(a,y)$ with $a<x$ be a point in that disk. Let $C$ be a path from $X$ to $(x,y)$ that consists of two pieces: $C_1$ and $C_2.$ The first piece, $C_1,$ is any path from $X$ to $(a,y)$ that stays inside $D;$ $C_2$ is the horizontal line segment from $(a,y)$ to $(x,y),$ as shown in the following figure. Then

$$
f(x,y)=\int_{C_1}\mathbf{F}\cdot d\mathbf{r}+\int_{C_2}\mathbf{F}\cdot d\mathbf{r}.
$$

The first integral does not depend on $x,$ so

$$
f_x=\tfrac{\partial}{\partial x}\int_{C_2}\mathbf{F}\cdot d\mathbf{r}.
$$

If we parameterize $C_2$ by $\mathbf{r}(t)=\langle t,y\rangle,a\le t\le x,$ then

$$
\begin{aligned}
f_x&=\tfrac{\partial}{\partial x}\int_{C_2}\mathbf{F}\cdot d\mathbf{r}\\[4pt]
&=\tfrac{\partial}{\partial x}\int_a^x\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]
&=\tfrac{\partial}{\partial x}\int_a^x\mathbf{F}(\mathbf{r}(t))\cdot\tfrac{d}{dt}(\langle t,y\rangle)\,dt\\[4pt]
&=\tfrac{\partial}{\partial x}\int_a^x\mathbf{F}(\mathbf{r}(t))\cdot\langle1,0\rangle\,dt\\[4pt]
&=\tfrac{\partial}{\partial x}\int_a^xP(t,y)\,dt.
\end{aligned}
$$

By the Fundamental Theorem of Calculus (part 1),

$$
f_x=\tfrac{\partial}{\partial x}\int_a^xP(t,y)\,dt=P(x,y).
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded region D in the shape of the letter C. Inside it, a curve C sub 1 runs from the point X in the lower part up to the point (a, y) in the upper part, and a horizontal segment C sub 2 runs right from (a, y) to (x, y). Arrowheads show those directions.","axes":false,"xMin":-4,"xMax":2.4,"yMin":-4,"yMax":4,"unit":48,"parametric":[{"x":"3cos(t)","y":"3.75sin(t)","from":"4pi/9","to":"59pi/36"},{"x":"2.2cos(59pi/36)+0.8cos(t)","y":"1.25(2.2sin(59pi/36)+0.8sin(t))","from":"59pi/36","to":"95pi/36"},{"x":"1.4cos(59pi/36-t)","y":"1.75sin(59pi/36-t)","from":0,"to":"43pi/36"},{"x":"2.2cos(4pi/9)+0.8cos(t)","y":"1.25(2.2sin(4pi/9)+0.8sin(t))","from":"-5pi/9","to":"4pi/9"},{"x":"2.2cos(14pi/9-t)","y":"2.75sin(14pi/9-t)","from":0,"to":"14pi/15","orientation":["7pi/15"]}],"areas":[{"parametric":[{"x":"3cos(t)","y":"3.75sin(t)","from":"4pi/9","to":"59pi/36","light":true},{"x":"2.2cos(59pi/36)+0.8cos(t)","y":"1.25(2.2sin(59pi/36)+0.8sin(t))","from":"59pi/36","to":"95pi/36"},{"x":"1.4cos(59pi/36-t)","y":"1.75sin(59pi/36-t)","from":0,"to":"43pi/36"},{"x":"2.2cos(4pi/9)+0.8cos(t)","y":"1.25(2.2sin(4pi/9)+0.8sin(t))","from":"-5pi/9","to":"4pi/9"}]}],"segments":[{"from":[-0.8241,2.5498],"to":[0.7,2.5498],"orientation":true}],"points":[{"at":[0.382,-2.7082]},{"at":[-0.8241,2.5498]},{"at":[0.7,2.5498]}],"texts":[{"at":[0.382,-2.7082],"text":"X","italic":true,"dy":20,"anchor":"middle"},{"at":[-0.8241,2.5498],"text":"(\\mathit{a}, \\mathit{y})","dy":-11,"anchor":"middle"},{"at":[0.7,2.5498],"text":"(\\mathit{x}, \\mathit{y})","dy":-11,"anchor":"middle"},{"at":[-0.05,2.5498],"text":"C_{2}","italic":true,"dy":20,"anchor":"middle"},{"at":[-2.1,0.1],"text":"C_{1}","italic":true,"dx":8},{"at":[-3,-2.6],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Here, $C_1$ is any path from $X$ to $(a,y)$ that stays inside $D,$ and $C_2$ is the horizontal line segment from $(a,y)$ to $(x,y).$*

*Source note:* The source’s drawing has $(a,y)$ to the right of $(x,y),$ but the proof takes $a<x.$ The drawing is turned left to right here to match the proof.

A similar argument using a vertical line segment rather than a horizontal line segment shows that $f_y=Q(x,y).$

Therefore $\nabla f=\mathbf{F}$ and $\mathbf{F}$ is conservative.

□

We have spent a lot of time discussing and proving the theorems on path independence of conservative fields and the path independence test for conservative fields, but we can summarize them simply: a vector field $\mathbf{F}$ on an open and connected domain is conservative if and only if it is independent of path. This is important to know because conservative vector fields are extremely important in applications, and these theorems give us a different way of viewing what it means to be conservative using path independence.

### Example: Showing That a Vector Field Is Not Conservative

Use path independence to show that vector field $\mathbf{F}(x,y)=\langle x^2y,y+5\rangle$ is not conservative.

**Solution**

We can indicate that $\mathbf{F}$ is not conservative by showing that $\mathbf{F}$ is not path independent. We do so by giving two different paths, $C_1$ and $C_2,$ that both start at $(0,0)$ and end at $(1,1),$ and yet $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}\ne\int_{C_2}\mathbf{F}\cdot d\mathbf{r}.$

Let $C_1$ be the curve with parameterization $\mathbf{r}_1(t)=\langle t,t\rangle,0\le t\le1$ and let $C_2$ be the curve with parameterization $\mathbf{r}_2(t)=\langle t,t^2\rangle,0\le t\le1,$ as shown in the following figure. Then

$$
\begin{aligned}
\int_{C_1}\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\mathbf{F}(\mathbf{r}_1(t))\cdot\mathbf{r}_1'(t)\,dt\\[4pt]
&=\int_0^1\langle t^3,t+5\rangle\cdot\langle1,1\rangle\,dt=\int_0^1\left(t^3+t+5\right)dt\\[4pt]
&=\left[\tfrac{t^4}{4}+\tfrac{t^2}{2}+5t\right]_0^1=\tfrac{23}{4}
\end{aligned}
$$

and

$$
\begin{aligned}
\int_{C_2}\mathbf{F}\cdot d\mathbf{r}&=\int_0^1\mathbf{F}(\mathbf{r}_2(t))\cdot\mathbf{r}_2'(t)\,dt\\[4pt]
&=\int_0^1\langle t^4,t^2+5\rangle\cdot\langle1,2t\rangle\,dt=\int_0^1\left(t^4+2t^3+10t\right)dt\\[4pt]
&=\left[\tfrac{t^5}{5}+\tfrac{t^4}{2}+5t^2\right]_0^1=\tfrac{57}{10}.
\end{aligned}
$$

Since $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}\ne\int_{C_2}\mathbf{F}\cdot d\mathbf{r},$ the value of a line integral of $\mathbf{F}$ depends on the path between two given points. Therefore, $\mathbf{F}$ is not independent of path, and $\mathbf{F}$ is not conservative.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A vector field whose arrows point almost straight up, leaning slightly to the right in the upper right. Two curves run from the origin to (1, 1): C sub 1 is the straight line segment, and C sub 2 is a parabola that sags below it. Arrowheads on both point toward (1, 1).","xMin":-0.72,"xMax":1.45,"yMin":-0.3,"yMax":1.75,"unit":210,"grid":false,"tickLabels":true,"tickStep":0.25,"xBareTicks":[-0.25,0.25,0.75,1.25],"yBareTicks":[-0.25,0.25,0.75,1.25,1.75],"vectorField":{"P":"x^2*y","Q":"y+5","xStep":0.12,"yStep":0.15,"xFrom":-0.6,"xTo":1.2,"yFrom":-0.15,"yTo":1.5},"parametric":[{"x":"t","y":"t^2","from":0,"to":1,"orientation":[0.6]}],"segments":[{"from":[0,0],"to":[1,1],"orientation":true}],"texts":[{"at":[0.42,0.56],"text":"C_{1}","italic":true,"anchor":"end"},{"at":[0.74,0.42],"text":"C_{2}","italic":true}]}
{{< /apfigure >}}

*Curves $C_1$ and $C_2$ are both oriented from left to right.*

*Source note:* The source’s drawing labels the line segment $C_2$ and the parabola $C_1.$ The labels are exchanged here to match the parameterizations in the example.

{{< fillin
  question="Let $\mathbf{F}(x,y)=\langle xy,x^2y^2\rangle.$ Calculate $\int_{C_1}\mathbf{F}\cdot d\mathbf{r},$ where $C_1$ is the line segment from $(0,0)$ to $(2,2).$ Enter the exact value."
  answer="\frac{136}{15}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{136}{15}$"
  hint="Parameterize the segment with $x=t,$ and write both components of the field in terms of $t.$"
>}}

{{< fillin
  question="Let $\mathbf{F}(x,y)=\langle xy,x^2y^2\rangle.$ Calculate $\int_{C_2}\mathbf{F}\cdot d\mathbf{r},$ where $C_2$ is the piece of the graph of $y=\tfrac{x^2}{2}$ that goes from $(0,0)$ to $(2,2).$"
  answer="10"
  answerForm="decimal"
  answerDisplay="$10$"
  hint="Parameterize the curve with $x=t.$ Its second component has a derivative that is not constant."
>}}

If these two integrals have different values, then $\mathbf{F}(x,y)=\langle xy,x^2y^2\rangle$ is not path independent.

## Conservative Vector Fields and Potential Functions

As we have learned, the Fundamental Theorem for Line Integrals says that if $\mathbf{F}$ is conservative, then calculating $\int_C\mathbf{F}\cdot d\mathbf{r}$ has two steps: first, find a potential function $f$ for $\mathbf{F}$ and, second, calculate $f(P_1)-f(P_0),$ where $P_1$ is the endpoint of $C$ and $P_0$ is the starting point. To use this theorem for a conservative field $\mathbf{F},$ we must be able to find a potential function $f$ for $\mathbf{F}.$ Therefore, we must answer the following question: Given a conservative vector field $\mathbf{F},$ how do we find a function $f$ such that $\nabla f=\mathbf{F}?$ Before giving a general method for finding a potential function, let’s motivate the method with an example.

### Example: Finding a Potential Function

Find a potential function for $\mathbf{F}(x,y)=\langle2xy^3,3x^2y^2+\cos(y)\rangle,$ thereby showing that $\mathbf{F}$ is conservative.

**Solution**

Suppose that $f(x,y)$ is a potential function for $\mathbf{F}.$ Then, $\nabla f=\mathbf{F},$ and therefore

$$
f_x=2xy^3\quad\text{and}\quad f_y=3x^2y^2+\cos y.
$$

Integrating the equation $f_x=2xy^3$ with respect to $x$ yields the equation

$$
f(x,y)=x^2y^3+h(y).
$$

Notice that since we are integrating a two-variable function with respect to $x,$ we must add a constant of integration that is a constant with respect to $x,$ but may still be a function of $y.$ The equation $f(x,y)=x^2y^3+h(y)$ can be confirmed by taking the partial derivative with respect to $x$:

$$
\tfrac{\partial f}{\partial x}=\tfrac{\partial}{\partial x}(x^2y^3)+\tfrac{\partial}{\partial x}(h(y))=2xy^3+0=2xy^3.
$$

Since $f$ is a potential function for $\mathbf{F},$

$$
f_y=3x^2y^2+\cos(y),
$$

and therefore

$$
3x^2y^2+h'(y)=3x^2y^2+\cos(y).
$$

This implies that $h'(y)=\cos y,$ so $h(y)=\sin y+C.$ Therefore, *any* function of the form $f(x,y)=x^2y^3+\sin(y)+C$ is a potential function. Taking, in particular, $C=0$ gives the potential function $f(x,y)=x^2y^3+\sin(y).$

To verify that $f$ is a potential function, note that $\nabla f=\langle2xy^3,3x^2y^2+\cos y\rangle=\mathbf{F}.$

{{< fillin
  question="Find a potential function for $\mathbf{F}(x,y)=\langle e^xy^3+y,3e^xy^2+x\rangle.$ Enter the potential function with no constant term."
  answer="e^{x}y^{3}+xy"
  accept="e^{x}y^{3}+xy+C"
  answerDisplay="$f(x,y)=e^xy^3+xy$"
  hint="Follow the steps in the previous example."
>}}

The logic of the previous example extends to finding the potential function for any conservative vector field in $\mathbb{R}^2.$ Thus, we have the following problem-solving strategy for finding potential functions:

{{< callout type="info" >}}
**Problem-Solving Strategy: Finding a Potential Function for a Conservative Vector Field $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle$**

1. Integrate $P$ with respect to $x.$ This results in a function of the form $g(x,y)+h(y),$ where $h(y)$ is unknown.
2. Take the partial derivative of $g(x,y)+h(y)$ with respect to $y,$ which results in the function $g_y(x,y)+h'(y).$
3. Use the equation $g_y(x,y)+h'(y)=Q(x,y)$ to find $h'(y).$
4. Integrate $h'(y)$ to find $h(y).$
5. Any function of the form $f(x,y)=g(x,y)+h(y)+C,$ where $C$ is a constant, is a potential function for $\mathbf{F}.$
{{< /callout >}}

We can adapt this strategy to find potential functions for vector fields in $\mathbb{R}^3,$ as shown in the next example.

### Example: Finding a Potential Function in $\mathbb{R}^3$

Find a potential function for $\mathbf{F}(x,y,z)=\langle2xy,x^2+2yz^3,3y^2z^2+2z\rangle,$ thereby showing that $\mathbf{F}$ is conservative.

**Solution**

Suppose that $f$ is a potential function. Then, $\nabla f=\mathbf{F}$ and therefore $f_x=2xy.$ Integrating this equation with respect to $x$ yields the equation $f(x,y,z)=x^2y+g(y,z)$ for some function $g.$ Notice that, in this case, the constant of integration with respect to $x$ is a function of $y$ and $z.$

Since $f$ is a potential function,

$$
x^2+2yz^3=f_y=x^2+g_y.
$$

Therefore,

$$
g_y=2yz^3.
$$

Integrating this function with respect to $y$ yields

$$
g(y,z)=y^2z^3+h(z)
$$

for some function $h(z)$ of $z$ alone. (Notice that, because we know that $g$ is a function of only $y$ and $z,$ we do not need to write $g(y,z)=y^2z^3+h(x,z).$) Therefore,

$$
f(x,y,z)=x^2y+g(y,z)=x^2y+y^2z^3+h(z).
$$

To find $f,$ we now must only find $h.$ Since $f$ is a potential function,

$$
3y^2z^2+2z=g_z=3y^2z^2+h'(z).
$$

This implies that $h'(z)=2z,$ so $h(z)=z^2+C.$ Letting $C=0$ gives the potential function

$$
f(x,y,z)=x^2y+y^2z^3+z^2.
$$

To verify that $f$ is a potential function, note that $\nabla f=\langle2xy,x^2+2yz^3,3y^2z^2+2z\rangle=\mathbf{F}.$

{{< fillin
  question="Find a potential function for $\mathbf{F}(x,y,z)=\langle12x^2,\cos y\cos z,1-\sin y\sin z\rangle.$ Enter the potential function with no constant term."
  answer="4x^{3}+\sin(y)\cos(z)+z"
  accept="4x^{3}+\sin(y)\cos(z)+z+C"
  answerDisplay="$f(x,y,z)=4x^3+\sin y\cos z+z$"
  hint="Following the previous example, begin by integrating with respect to $x.$"
>}}

We can apply the process of finding a potential function to a gravitational force. Recall that, if an object has unit mass and is located at the origin, then the gravitational force in $\mathbb{R}^2$ that the object exerts on another object of unit mass at the point $(x,y)$ is given by vector field

$$
\mathbf{F}(x,y)=-G\left\langle\tfrac{x}{(x^2+y^2)^{3/2}},\tfrac{y}{(x^2+y^2)^{3/2}}\right\rangle,
$$

where $G$ is the universal gravitational constant. In the next example, we build a potential function for $\mathbf{F},$ thus confirming what we already know: that gravity is conservative.

### Example: Finding a Potential Function for a Gravitational Force

Find a potential function $f$ for $\mathbf{F}(x,y)=-G\left\langle\tfrac{x}{(x^2+y^2)^{3/2}},\tfrac{y}{(x^2+y^2)^{3/2}}\right\rangle.$

**Solution**

Suppose that $f$ is a potential function. Then, $\nabla f=\mathbf{F}$ and therefore

$$
f_x=\tfrac{-Gx}{(x^2+y^2)^{3/2}}.
$$

To integrate this function with respect to $x,$ we can use $u$-substitution. If $u=x^2+y^2,$ then $\tfrac{du}{2}=x\,dx,$ so

$$
\begin{aligned}
\int\tfrac{-Gx}{(x^2+y^2)^{3/2}}\,dx&=\int\tfrac{-G}{2u^{3/2}}\,du\\[4pt]
&=\tfrac{G}{\sqrt u}+h(y)\\[4pt]
&=\tfrac{G}{\sqrt{x^2+y^2}}+h(y)
\end{aligned}
$$

for some function $h(y).$ Therefore,

$$
f(x,y)=\tfrac{G}{\sqrt{x^2+y^2}}+h(y).
$$

Since $f$ is a potential function for $\mathbf{F},$

$$
f_y=\tfrac{-Gy}{(x^2+y^2)^{3/2}}.
$$

Since $f(x,y)=\tfrac{G}{\sqrt{x^2+y^2}}+h(y),$ $f_y$ also equals $\tfrac{-Gy}{(x^2+y^2)^{3/2}}+h'(y).$

Therefore,

$$
\tfrac{-Gy}{(x^2+y^2)^{3/2}}+h'(y)=\tfrac{-Gy}{(x^2+y^2)^{3/2}},
$$

which implies that $h'(y)=0.$ Thus, we can take $h(y)$ to be any constant; in particular, we can let $h(y)=0.$ The function

$$
f(x,y)=\tfrac{G}{\sqrt{x^2+y^2}}
$$

is a potential function for the gravitational field $\mathbf{F}.$ To confirm that $f$ is a potential function, note that

$$
\begin{aligned}
\nabla f&=\left\langle-\tfrac12\tfrac{G}{(x^2+y^2)^{3/2}}(2x),-\tfrac12\tfrac{G}{(x^2+y^2)^{3/2}}(2y)\right\rangle\\[4pt]
&=\left\langle\tfrac{-Gx}{(x^2+y^2)^{3/2}},\tfrac{-Gy}{(x^2+y^2)^{3/2}}\right\rangle\\[4pt]
&=\mathbf{F}.
\end{aligned}
$$

{{< fillin
  question="Find a potential function $f$ for the three-dimensional gravitational force $\mathbf{F}(x,y,z)=\left\langle\tfrac{-Gx}{(x^2+y^2+z^2)^{3/2}},\tfrac{-Gy}{(x^2+y^2+z^2)^{3/2}},\tfrac{-Gz}{(x^2+y^2+z^2)^{3/2}}\right\rangle.$ Enter the potential function with no constant term."
  answer="\frac{G}{\sqrt{x^{2}+y^{2}+z^{2}}}"
  accept="\frac{G}{\sqrt{x^{2}+y^{2}+z^{2}}}+C"
  answerDisplay="$f(x,y,z)=\tfrac{G}{\sqrt{x^2+y^2+z^2}}$"
  hint="Use the Problem-Solving Strategy."
>}}

## Testing a Vector Field

Until now, we have worked with vector fields that we know are conservative, but if we are not told that a vector field is conservative, we need to be able to test whether it is conservative. Recall that, if $\mathbf{F}$ is conservative, then $\mathbf{F}$ has the cross-partial property (see [Vector Fields](/math/calculus-volume-3/06-vector-calculus/01-vector-fields/)). That is, if $\mathbf{F}=\langle P,Q,R\rangle$ is conservative, then $P_y=Q_x,$ $P_z=R_x,$ and $Q_z=R_y.$ So, if $\mathbf{F}$ has the cross-partial property, then is $\mathbf{F}$ conservative? If the domain of $\mathbf{F}$ is open and simply connected, then the answer is yes.

{{< callout type="info" >}}
**The Cross-Partial Test for Conservative Fields**

If $\mathbf{F}=\langle P,Q,R\rangle$ is a vector field on an open, simply connected region $D$ and $P_y=Q_x,$ $P_z=R_x,$ and $Q_z=R_y$ throughout $D,$ then $\mathbf{F}$ is conservative.
{{< /callout >}}

Although a proof of this theorem is beyond the scope of the text, we can discover its power with some examples. Later, we see why it is necessary for the region to be simply connected.

Combining this theorem with the cross-partial property, we can determine whether a given vector field is conservative:

{{< callout type="info" >}}
**Cross-Partial Property of Conservative Fields**

Let $\mathbf{F}=\langle P,Q,R\rangle$ be a vector field on an open, simply connected region $D.$ Then $P_y=Q_x,$ $P_z=R_x,$ and $Q_z=R_y$ throughout $D$ if and only if $\mathbf{F}$ is conservative.
{{< /callout >}}

The version of this theorem in $\mathbb{R}^2$ is also true. If $\mathbf{F}=\langle P,Q\rangle$ is a vector field on an open, simply connected domain in $\mathbb{R}^2,$ then $\mathbf{F}$ is conservative if and only if $P_y=Q_x.$

### Example: Determining Whether a Vector Field Is Conservative

Determine whether vector field $\mathbf{F}(x,y,z)=\langle xy^2z,x^2yz,z^2\rangle$ is conservative.

**Solution**

Note that the domain of $\mathbf{F}$ is all of $\mathbb{R}^3$ and $\mathbb{R}^3$ is simply connected. Therefore, we can use the cross-partial property of conservative fields to determine whether $\mathbf{F}$ is conservative. Let

$$
P(x,y,z)=xy^2z,\quad Q(x,y,z)=x^2yz,\quad\text{and}\quad R(x,y,z)=z^2.
$$

Since $Q_z=x^2y$ and $R_y=0,$ the vector field is not conservative.

*Source note:* The source gives the domain of $\mathbf{F}$ here as $\mathbb{R}^2.$ A field with three variables has its domain in $\mathbb{R}^3,$ as corrected here.

### Example: Determining Whether a Vector Field in $\mathbb{R}^2$ Is Conservative

Determine whether vector field $\mathbf{F}(x,y)=\left\langle x\ln(y),\tfrac{x^2}{2y}\right\rangle$ is conservative.

**Solution**

Note that the domain of $\mathbf{F}$ is the part of $\mathbb{R}^2$ in which $y>0.$ Thus, the domain of $\mathbf{F}$ is part of a plane above the $x$-axis, and this domain is simply connected (there are no holes in this region and this region is connected). Therefore, we can use the cross-partial property of conservative fields to determine whether $\mathbf{F}$ is conservative. Let

$$
P(x,y)=x\ln(y)\quad\text{and}\quad Q(x,y)=\tfrac{x^2}{2y}.
$$

Then $P_y=\tfrac{x}{y}=Q_x$ and thus $\mathbf{F}$ is conservative.

{{< multiplechoice
  question="Determine whether $\mathbf{F}(x,y)=\langle\sin x\cos y,\cos x\sin y\rangle$ is conservative."
  answer="conservative"
  hint="Use the cross-partial property of conservative fields."
>}}
conservative
not conservative
{{< /multiplechoice >}}

When using the cross-partial property of conservative fields, it is important to remember that a theorem is a tool, and like any tool, it can be applied only under the right conditions. In the case of the cross-partial property of conservative fields, the theorem can be applied only if the domain of the vector field is simply connected.

To see what can go wrong when misapplying the theorem, consider the vector field:

$$
\mathbf{F}(x,y)=\tfrac{y}{x^2+y^2}\mathbf{i}+\tfrac{-x}{x^2+y^2}\mathbf{j}.
$$

This vector field satisfies the cross-partial property, since

$$
\tfrac{\partial}{\partial y}\left(\tfrac{y}{x^2+y^2}\right)=\tfrac{(x^2+y^2)-y(2y)}{(x^2+y^2)^2}=\tfrac{x^2-y^2}{(x^2+y^2)^2}
$$

and

$$
\tfrac{\partial}{\partial x}\left(\tfrac{-x}{x^2+y^2}\right)=\tfrac{-(x^2+y^2)+x(2x)}{(x^2+y^2)^2}=\tfrac{x^2-y^2}{(x^2+y^2)^2}.
$$

Since $\mathbf{F}$ satisfies the cross-partial property, we might be tempted to conclude that $\mathbf{F}$ is conservative. However, $\mathbf{F}$ is not conservative. To see this, let

$$
\mathbf{r}(t)=\langle\cos t,\sin t\rangle,0\le t\le\pi
$$

be a parameterization of the upper half of a unit circle oriented counterclockwise (denote this $C_1$) and let

$$
\mathbf{s}(t)=\langle\cos t,-\sin t\rangle,0\le t\le\pi
$$

be a parameterization of the lower half of a unit circle oriented clockwise (denote this $C_2$). Notice that $C_1$ and $C_2$ have the same starting point and endpoint. Since $\sin^2t+\cos^2t=1,$

$$
\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)=\langle\sin(t),-\cos(t)\rangle\cdot\langle-\sin(t),\cos(t)\rangle=-1
$$

and

$$
\begin{aligned}
\mathbf{F}(\mathbf{s}(t))\cdot\mathbf{s}'(t)&=\langle-\sin t,-\cos t\rangle\cdot\langle-\sin t,-\cos t\rangle\\[4pt]
&=\sin^2t+\cos^2t\\[4pt]
&=1.
\end{aligned}
$$

Therefore,

$$
\int_{C_1}\mathbf{F}\cdot d\mathbf{r}=\int_0^\pi-1\,dt=-\pi\quad\text{and}\quad\int_{C_2}\mathbf{F}\cdot d\mathbf{r}=\int_0^\pi1\,dt=\pi.
$$

Thus, $C_1$ and $C_2$ have the same starting point and endpoint, but $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}\ne\int_{C_2}\mathbf{F}\cdot d\mathbf{r}.$ Therefore, $\mathbf{F}$ is not independent of path and $\mathbf{F}$ is not conservative.

To summarize: $\mathbf{F}$ satisfies the cross-partial property and yet $\mathbf{F}$ is not conservative. What went wrong? Does this contradict the cross-partial property of conservative fields? The issue is that the domain of $\mathbf{F}$ is all of $\mathbb{R}^2$ except for the origin. In other words, the domain of $\mathbf{F}$ has a hole at the origin, and therefore the domain is not simply connected. Since the domain is not simply connected, the cross-partial property of conservative fields does not apply to $\mathbf{F}.$

We close this section by looking at an example of the usefulness of the Fundamental Theorem for Line Integrals. Now that we can test whether a vector field is conservative, we can always decide whether the Fundamental Theorem for Line Integrals can be used to calculate a vector line integral. If we are asked to calculate an integral of the form $\int_C\mathbf{F}\cdot d\mathbf{r},$ then our first question should be: Is $\mathbf{F}$ conservative? If the answer is yes, then we should find a potential function and use the Fundamental Theorem for Line Integrals to calculate the integral. If the answer is no, then the Fundamental Theorem for Line Integrals can’t help us and we have to use other methods, such as using the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/).

### Example: Using the Fundamental Theorem for Line Integrals

Calculate line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y,z)=\langle2xe^yz+e^xz,x^2e^yz,x^2e^y+e^x\rangle$ and $C$ is any smooth curve that goes from the origin to $(1,1,1).$

**Solution**

Before trying to compute the integral, we need to determine whether $\mathbf{F}$ is conservative and whether the domain of $\mathbf{F}$ is simply connected. The domain of $\mathbf{F}$ is all of $\mathbb{R}^3,$ which is connected and has no holes. Therefore, the domain of $\mathbf{F}$ is simply connected. Let

$$
P(x,y,z)=2xe^yz+e^xz,\quad Q(x,y,z)=x^2e^yz,\quad\text{and}\quad R(x,y,z)=x^2e^y+e^x
$$

so that $\mathbf{F}=\langle P,Q,R\rangle.$ Since the domain of $\mathbf{F}$ is simply connected, we can check the cross partials to determine whether $\mathbf{F}$ is conservative. Note that

$$
\begin{aligned}
P_y&=2xe^yz=Q_x\\[4pt]
P_z&=2xe^y+e^x=R_x\\[4pt]
Q_z&=x^2e^y=R_y.
\end{aligned}
$$

Therefore, $\mathbf{F}$ is conservative.

To evaluate $\int_C\mathbf{F}\cdot d\mathbf{r}$ using the Fundamental Theorem for Line Integrals, we need to find a potential function $f$ for $\mathbf{F}.$ Let $f$ be a potential function for $\mathbf{F}.$ Then, $\nabla f=\mathbf{F},$ and therefore $f_x=2xe^yz+e^xz.$ Integrating this equation with respect to $x$ gives $f(x,y,z)=x^2e^yz+e^xz+h(y,z)$ for some function $h.$ Differentiating this equation with respect to $y$ gives $x^2e^yz+h_y=Q=x^2e^yz,$ which implies that $h_y=0.$ Therefore, $h$ is a function of $z$ only, and $f(x,y,z)=x^2e^yz+e^xz+h(z).$ To find $h,$ note that $f_z=x^2e^y+e^x+h'(z)=R=x^2e^y+e^x.$ Therefore, $h'(z)=0$ and we can take $h(z)=0.$ A potential function for $\mathbf{F}$ is $f(x,y,z)=x^2e^yz+e^xz.$

Now that we have a potential function, we can use the Fundamental Theorem for Line Integrals to evaluate the integral. By the theorem,

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_C\nabla f\cdot d\mathbf{r}\\[4pt]
&=f(1,1,1)-f(0,0,0)\\[4pt]
&=2e.
\end{aligned}
$$

**Analysis**

Notice that if we hadn’t recognized that $\mathbf{F}$ is conservative, we would have had to parameterize $C$ and use the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/). Since curve $C$ is unknown, using the Fundamental Theorem for Line Integrals is much simpler.

{{< fillin
  question="Calculate integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y)=\langle\sin x\sin y,5-\cos x\cos y\rangle$ and $C$ is a semicircle with starting point $(0,\pi)$ and endpoint $(0,-\pi).$ Enter the exact value."
  answer="-10\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$-10\pi$"
  hint="Use the Fundamental Theorem for Line Integrals."
>}}

### Example: Work Done on a Particle

Let $\mathbf{F}(x,y)=\langle2xy^2,2x^2y\rangle$ be a force field. Suppose that a particle begins its motion at the origin and ends its movement at any point in a plane that is not on the $x$-axis or the $y$-axis. Furthermore, the particle’s motion can be modeled with a smooth parameterization. Show that $\mathbf{F}$ does positive work on the particle.

**Solution**

We show that $\mathbf{F}$ does positive work on the particle by showing that $\mathbf{F}$ is conservative and then by using the Fundamental Theorem for Line Integrals.

To show that $\mathbf{F}$ is conservative, suppose $f(x,y)$ were a potential function for $\mathbf{F}.$ Then, $\nabla f=\mathbf{F}=\langle2xy^2,2x^2y\rangle$ and therefore $f_x=2xy^2$ and $f_y=2x^2y.$ Equation $f_x=2xy^2$ implies that $f(x,y)=x^2y^2+h(y).$ Differentiating both sides with respect to $y$ yields $f_y=2x^2y+h'(y).$ Therefore, $h'(y)=0$ and we can take $h(y)=0.$

If $f(x,y)=x^2y^2,$ then note that $\nabla f=\langle2xy^2,2x^2y\rangle=\mathbf{F},$ and therefore $f$ is a potential function for $\mathbf{F}.$

Let $(a,b)$ be the point at which the particle stops its motion, and let $C$ denote the curve that models the particle’s motion. The work done by $\mathbf{F}$ on the particle is $\int_C\mathbf{F}\cdot d\mathbf{r}.$ By the Fundamental Theorem for Line Integrals,

$$
\begin{aligned}
\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_C\nabla f\cdot d\mathbf{r}\\[4pt]
&=f(a,b)-f(0,0)\\[4pt]
&=a^2b^2.
\end{aligned}
$$

Since $a\ne0$ and $b\ne0,$ by assumption, $a^2b^2>0.$ Therefore, $\int_C\mathbf{F}\cdot d\mathbf{r}>0,$ and $\mathbf{F}$ does positive work on the particle.

**Analysis**

Notice that this problem would be much more difficult without using the Fundamental Theorem for Line Integrals. To apply the tools we have learned, we would need to give a curve parameterization and use the formula for a vector line integral from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/). Since the path of motion $C$ can be as exotic as we wish (as long as it is smooth), it can be very difficult to parameterize the motion of the particle.

{{< multiplechoice
  question="Let $\mathbf{F}(x,y)=\langle4x^3y^4,4x^4y^3\rangle,$ and suppose that a particle moves from point $(4,4)$ to $(1,1)$ along any smooth curve. Is the work done by $\mathbf{F}$ on the particle positive, negative, or zero?"
  answer="negative"
  hint="Use the Fundamental Theorem for Line Integrals."
>}}
positive
negative
zero
{{< /multiplechoice >}}

## Key concepts

- The theorems in this section require curves that are closed, simple, or both, and regions that are connected or simply connected.
- The line integral of a conservative vector field can be calculated using the Fundamental Theorem for Line Integrals. This theorem is a generalization of the Fundamental Theorem of Calculus in higher dimensions. Using this theorem usually makes the calculation of the line integral easier.
- Conservative fields are independent of path. The line integral of a conservative field depends only on the value of the potential function at the endpoints of the domain curve.
- Given vector field $\mathbf{F},$ we can test whether $\mathbf{F}$ is conservative by using the cross-partial property. If $\mathbf{F}$ has the cross-partial property and the domain is simply connected, then $\mathbf{F}$ is conservative (and thus has a potential function). If $\mathbf{F}$ is conservative, we can find a potential function by using the Problem-Solving Strategy.
- The circulation of a conservative vector field on a simply connected domain over a closed curve is zero.

## Key equations

| | |
| :--- | :--- |
| **Fundamental Theorem for Line Integrals** | $\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a))$ |
| **Circulation of a conservative field over curve $C$ that encloses a simply connected region** | $\int_C\nabla f\cdot d\mathbf{r}=0$ |

## Key terms

- **closed curve** — a curve that begins and ends at the same point
- **connected region** — a region in which any two points can be connected by a path with a trace contained entirely inside the region
- **Fundamental Theorem for Line Integrals** — the value of line integral $\int_C\nabla f\cdot d\mathbf{r}$ depends only on the value of $f$ at the endpoints of $C$: $\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a))$
- **independence of path** — a vector field $\mathbf{F}$ has path independence if $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}=\int_{C_2}\mathbf{F}\cdot d\mathbf{r}$ for any curves $C_1$ and $C_2$ in the domain of $\mathbf{F}$ with the same initial points and terminal points
- **simple curve** — a curve that does not cross itself
- **simply connected region** — a region that is connected and has the property that any closed curve that lies entirely inside the region encompasses points that are entirely inside the region

## Practice

### Describe simple and closed curves; define connected and simply connected regions

{{< multiplechoice
  question="True or false? If vector field $\mathbf{F}$ is conservative on the open and connected region $D,$ then line integrals of $\mathbf{F}$ are path independent on $D,$ regardless of the shape of $D.$"
  answer="true"
  hint="Look at which conditions on the domain each theorem about path independence needs."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider the curve with parameterization $\mathbf{r}(t)=\langle t^2-1,t^3-t\rangle,-2\le t\le2.$ Which of these describes the curve?"
  answer="neither simple nor closed"
  hint="Compare the two endpoints, and look for two different values of $t$ that give the same point."
>}}
simple and closed
simple but not closed
closed but not simple
neither simple nor closed
{{< /multiplechoice >}}

### Explain how to find a potential function for a conservative vector field

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the conservative vector field for the potential function $f(x,y)=5x^2+3xy+10y^2.$ Enter $\mathbf{F}(x,y)$ as a vector."
  answer="\langle10x+3y,3x+20y\rangle"
  answerDisplay="$\mathbf{F}(x,y)=(10x+3y)\mathbf{i}+(3x+20y)\mathbf{j}$"
  hint="A potential function and its field are related by $\nabla f=\mathbf{F}.$"
>}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y,z)=(ye^z)\mathbf{i}+(xe^z)\mathbf{j}+(xye^z)\mathbf{k}$ is conservative."
  answer="conservative"
  hint="Compare $P_y$ with $Q_x,$ $P_z$ with $R_x,$ and $Q_z$ with $R_y.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find a potential function for the vector field $\mathbf{F}(x,y,z)=(ye^z)\mathbf{i}+(xe^z)\mathbf{j}+(xye^z)\mathbf{k}.$ Enter the potential function with no constant term."
  answer="xye^{z}"
  accept="xye^{z}+C"
  answerDisplay="$f(x,y,z)=xye^z$"
  hint="Integrate the first component with respect to $x.$ What you add is a function of $y$ and $z,$ and the other two components determine it."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y,z)=\left(-\tfrac1y\right)\mathbf{i}+\left(\tfrac{x}{y^2}\right)\mathbf{j}+(2z-1)\mathbf{k}$ is conservative."
  answer="conservative"
  hint="Compare $P_y$ with $Q_x,$ $P_z$ with $R_x,$ and $Q_z$ with $R_y.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find a potential function for the vector field $\mathbf{F}(x,y,z)=\left(-\tfrac1y\right)\mathbf{i}+\left(\tfrac{x}{y^2}\right)\mathbf{j}+(2z-1)\mathbf{k}.$ Enter the potential function with no constant term."
  answer="z^{2}-z-\frac{x}{y}"
  accept="z^{2}-z-\frac{x}{y}+C"
  answerDisplay="$f(x,y,z)=z^2-z-\tfrac{x}{y}$"
  hint="Integrate the first component with respect to $x,$ treating $y$ as a constant. Then use the other two components to find the function of $y$ and $z$ that you add."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y,z)=(2xy)\mathbf{i}+(x^2+2yz)\mathbf{j}+y^2\mathbf{k}$ is conservative."
  answer="conservative"
  hint="Compare $P_y$ with $Q_x,$ $P_z$ with $R_x,$ and $Q_z$ with $R_y.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find a potential function for the vector field $\mathbf{F}(x,y,z)=(2xy)\mathbf{i}+(x^2+2yz)\mathbf{j}+y^2\mathbf{k}.$ Enter the potential function with no constant term."
  answer="x^{2}y+y^{2}z"
  accept="x^{2}y+y^{2}z+C"
  answerDisplay="$f(x,y,z)=x^2y+y^2z$"
  hint="Integrate the first component with respect to $x,$ and compare the partial derivative of the result with respect to $y$ with the second component."
>}}
{{< /followup >}}

### Use the Fundamental Theorem for Line Integrals to evaluate a line integral in a vector field

{{< fillin
  question="Find $\int_C\mathbf{F}\cdot d\mathbf{r}$ when $\mathbf{F}(x,y)=(2x+2y)\mathbf{i}+(2x+2y)\mathbf{j}$ and $C$ is a portion of circle $x^2+y^2=25$ oriented counterclockwise from $(5,0)$ to $(3,4).$"
  answer="24"
  answerForm="decimal"
  answerDisplay="$\int_C\mathbf{F}\cdot d\mathbf{r}=24$"
  hint="Find a potential function for $\mathbf{F},$ and use its values at the endpoints of $C.$"
>}}

{{< fillin
  question="Evaluate line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y)=(e^x\sin y-y)\mathbf{i}+(e^x\cos y-x-2)\mathbf{j},$ and $C$ is the path given by $\mathbf{r}(t)=\left[t^3\sin\tfrac{\pi t}{2}\right]\mathbf{i}-\left[\tfrac{\pi}{2}\cos\left(\tfrac{\pi t}{2}+\tfrac{\pi}{2}\right)\right]\mathbf{j}$ for $0\le t\le1.$ Enter the exact value."
  answer="e-\frac{3\pi}{2}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\int_C\mathbf{F}\cdot d\mathbf{r}=e-\tfrac{3\pi}{2}$"
  hint="Find a potential function for $\mathbf{F}.$ The parameterization is needed only to find the endpoints of $C.$"
>}}

{{< fillin
  question="Evaluate $\int_C(2y\,dx+2x\,dy),$ where $C$ is the line segment from $(0,0)$ to $(4,4),$ using the Fundamental Theorem for Line Integrals."
  answer="32"
  answerForm="decimal"
  answerDisplay="$\int_C(2y\,dx+2x\,dy)=32$"
  hint="The coefficients of $dx$ and $dy$ are the partial derivatives of a potential function."
>}}

{{< fillin
  question="Evaluate $\int_C\nabla f\cdot d\mathbf{r},$ where $f(x,y)=xy+e^x$ and $C$ is a straight line from $(0,0)$ to $(2,1).$ Enter the exact value."
  answer="e^{2}+1"
  answerForm="exact"
  answerDisplay="$\int_C\nabla f\cdot d\mathbf{r}=e^2+1$"
  hint="The potential function is given, so only its values at the endpoints of $C$ are needed. Recall the value of $e^0.$"
>}}

{{< fillin
  question="Evaluate $\int_C\nabla f\cdot d\mathbf{r},$ where $f(x,y,z)=xyz^2-yz$ and $C$ has initial point $(1,2,3)$ and terminal point $(3,5,1).$"
  answer="-2"
  answerForm="decimal"
  answerDisplay="$\int_C\nabla f\cdot d\mathbf{r}=-2$"
  hint="Subtract the value of $f$ at the initial point from its value at the terminal point."
>}}

The next two questions use $\mathbf{G}(x,y)=(y+x)\mathbf{i}+(y-x)\mathbf{j}.$ The following figure shows this field with the two curves.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field G(x, y) = (y + x)i + (y − x)j, whose arrows turn clockwise about the origin and spread away from it, growing longer farther out. C sub 1 is the circle of radius 2 centered at the origin with counterclockwise arrowheads. C sub 2 goes in a straight line from (0, 0) to (1, 1) and then in a straight line to (3, 1).","xMin":-2.6,"xMax":3.8,"yMin":-2.6,"yMax":3.8,"unit":74,"grid":false,"tickLabels":true,"tickStep":1,"xBareTicks":[-2,2],"yBareTicks":[-2,2],"vectorField":{"P":"y+x","Q":"y-x","xStep":0.4,"yStep":0.4,"xFrom":-2.2,"xTo":3.4,"yFrom":-2,"yTo":2.8},"circles":[{"at":[0,0],"r":2,"orientation":[45,225]}],"polylines":[{"through":[[0,0],[1,1],[3,1]],"orientation":true}],"points":[{"at":[0,0]},{"at":[1,1]},{"at":[3,1]}],"texts":[{"at":[0.3,3.45],"text":"\\mathbf{G}(\\mathit{x}, \\mathit{y}) = (\\mathit{y} + \\mathit{x})\\mathbf{i} + (\\mathit{y} − \\mathit{x})\\mathbf{j}"},{"at":[2,0],"text":"2","dx":6,"dy":16,"anchor":"start"},{"at":[-2,0],"text":"−2","dx":-6,"dy":16,"anchor":"end"},{"at":[0,2],"text":"2","dx":-7,"dy":-7,"anchor":"end"},{"at":[0,-2],"text":"−2","dx":-7,"dy":17,"anchor":"end"},{"at":[-1.5,1.5],"text":"C_{1}","italic":true,"dx":-4,"dy":-6,"anchor":"end"},{"at":[2.25,1],"text":"C_{2}","italic":true,"dy":21,"anchor":"middle"},{"at":[0,0],"text":"(0, 0)","dx":-8,"dy":-9,"anchor":"end"},{"at":[1,1],"text":"(1, 1)","dx":-2,"dy":-11,"anchor":"middle"},{"at":[3,1],"text":"(3, 1)","dy":-11,"anchor":"middle"}]}
{{< /apfigure >}}

*The vector field $\mathbf{G}$ and the curves $C_1$ and $C_2.$*

{{< fillin
  question="Let $\mathbf{G}(x,y)=(y+x)\mathbf{i}+(y-x)\mathbf{j},$ and let $C_1$ be the curve consisting of the circle of radius $2,$ centered at the origin and oriented counterclockwise. Calculate the line integral of $\mathbf{G}$ over $C_1.$ Enter the exact value."
  answer="-8\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\int_{C_1}\mathbf{G}\cdot d\mathbf{r}=-8\pi$"
  hint="Test whether $\mathbf{G}$ is conservative before you choose a method. The circle can be parameterized with a sine and a cosine."
>}}

{{< fillin
  question="Let $\mathbf{G}(x,y)=(y+x)\mathbf{i}+(y-x)\mathbf{j},$ and let $C_2$ be the curve consisting of a line segment from $(0,0)$ to $(1,1)$ followed by a line segment from $(1,1)$ to $(3,1).$ Calculate the line integral of $\mathbf{G}$ over $C_2.$"
  answer="7"
  answerForm="decimal"
  answerDisplay="$\int_{C_2}\mathbf{G}\cdot d\mathbf{r}=7$"
  hint="Parameterize each segment separately, and add the two integrals."
>}}

{{< fillin
  question="Find line integral $\int_C\mathbf{F}\cdot d\mathbf{r}$ of vector field $\mathbf{F}(x,y,z)=3x^2z\mathbf{i}+z^2\mathbf{j}+(x^3+2yz)\mathbf{k}$ along curve $C$ parameterized by $\mathbf{r}(t)=\left(\tfrac{\ln t}{\ln2}\right)\mathbf{i}+t^{3/2}\mathbf{j}+t\cos(\pi t)\mathbf{k},1\le t\le4.$"
  answer="159"
  answerForm="decimal"
  answerDisplay="$\int_C\mathbf{F}\cdot d\mathbf{r}=159$"
  hint="Find a potential function for $\mathbf{F},$ and use the parameterization only to find the endpoints of $C.$"
>}}

{{< fillin
  question="Calculate $\int_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\tfrac{2x}{y^2+1}\mathbf{i}-\tfrac{2y(x^2+1)}{(y^2+1)^2}\mathbf{j},$ where $C$ is parameterized by $x=t^3-1,y=t^6-t,0\le t\le1.$"
  answer="-1"
  answerForm="decimal"
  answerDisplay="$\int_C\mathbf{F}\cdot d\mathbf{r}=-1$"
  hint="This field is conservative. Integrate its first component with respect to $x,$ and check the result against the second component."
>}}

{{< fillin
  question="The mass of Earth is approximately $6\times10^{27}$ g and that of the Sun is $330{,}000$ times as much. The gravitational constant is $6.7\times10^{-8}\text{ cm}^3/(\text{s}^2\cdot\text{g}).$ The distance of Earth from the Sun is about $1.5\times10^{12}$ cm. Compute, approximately, the work necessary to increase the distance of Earth from the Sun by $1$ cm. Enter the work in ergs, in scientific notation, rounded to one significant figure."
  answer="4\times10^{29}"
  answerForm="sig-figs:1 last-digit:0 scientific-notation"
  answerDisplay="$4\times10^{29}$ erg"
  hint="Over so small a change in distance, the gravitational force $\tfrac{Gm_1m_2}{r^2}$ is almost constant."
>}}

*Source note:* The source’s distance of Earth from the Sun, $1.5\times10^{12}$ cm, is a tenth of the true distance, which is about $1.5\times10^{13}$ cm. The exercise’s own figures are kept here.

{{< fillin
  question="Let $\mathbf{r}:[1,2]\to\mathbb{R}^2$ be given by $x=e^{t-1},y=\sin\left(\tfrac{\pi}{t}\right).$ Compute the integral $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C2x\cos y\,dx-x^2\sin y\,dy,$ where $\mathbf{F}=(2x\cos y)\mathbf{i}-(x^2\sin y)\mathbf{j}.$ Round to four decimal places."
  answer="2.9923"
  answerForm="decimal"
  answerDisplay="$\int_C\mathbf{F}\cdot d\mathbf{r}\approx2.9923$"
  hint="Find a potential function for $\mathbf{F},$ and evaluate it at the endpoints of the curve with your calculator in radian mode."
>}}

The next two questions are about the closed semicircular path in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A vector field whose arrows circle the origin counterclockwise, growing longer farther out. A closed path is drawn on it: the upper semicircle r sub 1 from the point labeled a at x = 2 over to the point labeled negative a at x = negative 2, then the segment r sub 2 along the x-axis through the origin (0, 0) back to a.","xMin":-2.7,"xMax":2.7,"yMin":-1.2,"yMax":2.49,"unit":88,"grid":false,"tickLabels":true,"tickStep":0.5,"xBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"yBareTicks":[2],"vectorField":{"P":"-y","Q":"x","xStep":0.3,"yStep":0.3,"xFrom":-2.1,"xTo":2.1,"yFrom":-0.9,"yTo":2.1},"parametric":[{"x":"2cos(t)","y":"2sin(t)","from":0,"to":"pi","orientation":["pi/4","3pi/4"]}],"segments":[{"from":[-2.42,0.17],"to":[-2.05,0.02]},{"from":[2.32,0.36],"to":[2.04,0.05]},{"from":[-0.55,2.27],"to":[-0.55,1.94]},{"from":[0.3,-0.03],"to":[0.72,-0.86]},{"from":[-2,0],"to":[2,0],"orientation":[0.75]}],"points":[{"at":[-2,0]},{"at":[0,0],"label":"(0, 0)","labelSide":"nw"},{"at":[2,0]}],"texts":[{"at":[-2.42,0.2],"text":"−\\mathit{a}","dx":-3,"dy":-2,"anchor":"end"},{"at":[2.32,0.4],"text":"a","italic":true,"dx":3,"dy":-2},{"at":[-0.55,2.3],"text":"\\mathbf{r}_{1}","dy":-3,"anchor":"middle"},{"at":[0.75,-0.9],"text":"\\mathbf{r}_{2}","dy":15,"anchor":"middle"},{"at":[0,2],"text":"2","dx":-7,"dy":-7,"anchor":"end"}]}
{{< /apfigure >}}

*The vector field $\mathbf{F}=-y\mathbf{i}+x\mathbf{j}$ and the closed semicircular path.*

{{< fillin
  question="Find the circulation of field $\mathbf{F}=-y\mathbf{i}+x\mathbf{j}$ around the closed semicircular path that consists of semicircular arch $\mathbf{r}_1(t)=(a\cos t)\mathbf{i}+(a\sin t)\mathbf{j},0\le t\le\pi,$ followed by line segment $\mathbf{r}_2(t)=t\mathbf{i},-a\le t\le a,$ where $a>0.$ Enter the exact circulation in terms of $a.$"
  answer="\pi a^{2}"
  answerForm="single-term"
  answerDisplay="$\pi a^2$"
  hint="Calculate $\int\mathbf{F}\cdot d\mathbf{r}$ over the arch and over the segment separately, and add the results."
>}}

{{< fillin
  question="Find the flux of field $\mathbf{F}=-y\mathbf{i}+x\mathbf{j}$ across the closed semicircular path that consists of semicircular arch $\mathbf{r}_1(t)=(a\cos t)\mathbf{i}+(a\sin t)\mathbf{j},0\le t\le\pi,$ followed by line segment $\mathbf{r}_2(t)=t\mathbf{i},-a\le t\le a,$ where $a>0.$"
  answer="0"
  answerForm="decimal"
  answerDisplay="$0$"
  hint="Find a vector normal to each piece of the path, and take its dot product with $\mathbf{F}$ on that piece."
>}}

### Explain how to test a vector field to determine whether it is conservative

{{< multiplechoice
  question="True or false? Vector field $\mathbf{F}(x,y,z)=(y\sin z)\mathbf{i}+(x\sin z)\mathbf{j}+(xy\cos z)\mathbf{k}$ is conservative."
  answer="true"
  hint="Compare $P_y$ with $Q_x,$ $P_z$ with $R_x,$ and $Q_z$ with $R_y.$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="True or false? Vector field $\mathbf{F}(x,y,z)=\langle yz,xz,xy+x\rangle$ is conservative."
  answer="false"
  hint="Compare $P_y$ with $Q_x,$ $P_z$ with $R_x,$ and $Q_z$ with $R_y.$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y)=(-y+e^x\sin y)\mathbf{i}+[(x+2)e^x\cos y]\mathbf{j}$ is conservative."
  answer="not conservative"
  hint="Compare $P_y$ with $Q_x.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y)=(6x+5y)\mathbf{i}+(5x+4y)\mathbf{j}$ is conservative."
  answer="conservative"
  hint="Compare $P_y$ with $Q_x.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find a potential function for the vector field $\mathbf{F}(x,y)=(6x+5y)\mathbf{i}+(5x+4y)\mathbf{j}.$ Enter the potential function with no constant term."
  answer="3x^{2}+5xy+2y^{2}"
  accept="3x^{2}+5xy+2y^{2}+C"
  answerDisplay="$f(x,y)=3x^2+5xy+2y^2$"
  hint="Integrate $P$ with respect to $x$ and add an unknown function $h(y).$ Then use $Q$ to find $h'(y).$"
>}}
{{< /followup >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y)=[ye^x+\sin(y)]\mathbf{i}+[e^x+x\cos(y)]\mathbf{j}$ is conservative."
  answer="conservative"
  hint="Compare $P_y$ with $Q_x.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< followup >}}
{{< fillin
  question="Find a potential function for the vector field $\mathbf{F}(x,y)=[ye^x+\sin(y)]\mathbf{i}+[e^x+x\cos(y)]\mathbf{j}.$ Enter the potential function with no constant term."
  answer="ye^{x}+x\sin(y)"
  accept="ye^{x}+x\sin(y)+C"
  answerDisplay="$f(x,y)=ye^x+x\sin(y)$"
  hint="When you integrate $P$ with respect to $x,$ treat $y$ and $\sin(y)$ as constants."
>}}
{{< /followup >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y)=(e^x\cos y)\mathbf{i}+6(e^x\sin y)\mathbf{j}$ is conservative."
  answer="not conservative"
  hint="Compare $P_y$ with $Q_x.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the vector field $\mathbf{F}(x,y)=\left(ye^{x^2}\right)\mathbf{i}+\left(x^2e^{y^2}\right)\mathbf{j}$ is conservative."
  answer="not conservative"
  hint="Compare $P_y$ with $Q_x.$"
>}}
conservative
not conservative
{{< /multiplechoice >}}

*Source note:* The source’s answer to the last question does not fit the field as the source prints it; the answer here follows the field.

---

<small>This section is adapted from [Calculus Volume 3, Section 6.3: Conservative Vector Fields](https://openstax.org/books/calculus-volume-3/pages/6-3-conservative-vector-fields) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The curves and regions that the source draws freehand are redrawn from formulas, so their outlines differ from the source’s, and the figure of simply connected, connected, and not connected regions is separated into three, with its caption divided among them. The four kinds of curve in the first figure are named in its caption. In the figure for the checkpoint on a shaded region, the inner circle is drawn clear of the outer one. In the figure for path independence of conservative fields, whose field the source does not name, the field and the curves are formulas fitted to the source’s drawing, and the *y*-axis is numbered evenly. The figure for the proof of the path independence test is turned left to right, so that $(a,y)$ lies to the left of $(x,y)$ as the proof has it, with a note in place, and in the figure for the example on showing that a field is not conservative, the labels $C_1$ and $C_2$ are exchanged to match the example, with a note in place. The figure of the closed semicircular path numbers the *x*-axis at whole numbers only. The arrows in the figure for the checkpoint on the lower half of the unit circle show directions only, and that figure has a caption, as do the figures for the checkpoint on a shaded region and for the practice questions. The definition of a simply connected region, which lacks a word in the source, is completed. In the example on applying the Fundamental Theorem, the coefficient $2$ in the last line of the first display is corrected to $4$ and the missing $dt$ is supplied where the integration by parts is set up, each with a note in place, and a repeated clause there is dropped. In the proof of the path independence test, the second integral of the inequality is taken over $C',$ and in the first example on testing a vector field, the domain is given as $\mathbb{R}^3,$ not $\mathbb{R}^2,$ each with a note in place. Smaller slips are corrected: “integral $\mathbf{F}$” is “the integral of $\mathbf{F},$” “Determine vector field” is “Determine whether vector field,” “Deriving” is “Differentiating,” “stops is motion” is “stops its motion,” “Line Intervals” in a hint is “Line Integrals,” “Fundamental Theorem of Line Integrals” is “for Line Integrals” throughout, and vectors printed without bold are set in bold. Two examples that share their titles with earlier ones have longer titles. Cross-references to equations, figures, theorems, examples, and sections are reworded to name what they point to, in the text and in three hints. The curves in the figures for the lower half of the unit circle and for path independence all have arrowheads. A sentence is added to the hint of the checkpoint on a simple closed curve. Each checkpoint is an interactive component: the one on a shaded region is asked in two parts, and the one on a field that is not path independent asks for the two integrals, whose values are not in the source, with a sentence after them on what a difference would show. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those that ask whether a field is conservative and for a potential function are asked in two parts, and so is the one on circulation and flux, where $a>0$ is stated. The exercise that asks to verify the theorem asks for the value of the integral once, and the one that asks to show by computer that its field is conservative asks only for the integral. The pair of questions on $\mathbf{G}$ omits the field $\mathbf{F}$ of their set and its figure, which only exercises not used here need. One question’s answer is corrected, with a note in place. In the exercise on the work to move Earth away from the Sun, the source’s distance is kept, with a note in place that it is a tenth of the true one. The $[\mathrm{T}]$ markers and calls for a computer are dropped. The hints on the practice questions, the instructions on how to enter an answer, and the line on typing a vector are added, as are two questions written for this page.</small>
