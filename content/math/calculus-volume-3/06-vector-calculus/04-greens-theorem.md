---
title: Green’s Theorem
description: >-
  Green’s theorem in its circulation and flux forms, areas from line integrals, stream functions and harmonic functions, and regions with holes — adapted from OpenStax Calculus Volume 3, Section 6.4.
source_section: "6.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply the circulation form of Green’s theorem.
- Apply the flux form of Green’s theorem.
- Calculate circulation and flux on more general regions.
{{< /callout >}}

In this section, we examine Green’s theorem, which is an extension of the Fundamental Theorem of Calculus to two dimensions. Green’s theorem has two forms: a circulation form and a flux form, both of which require region $D$ in the double integral to be simply connected. However, we will extend Green’s theorem to regions that are not simply connected.

Put simply, Green’s theorem relates a line integral around a simple closed plane curve $C$ and a double integral over the region enclosed by $C.$ The theorem is useful because it allows us to translate difficult line integrals into more simple double integrals, or difficult double integrals into more simple line integrals.

## Extending the Fundamental Theorem of Calculus

Recall that the Fundamental Theorem of Calculus says that

$$\int_a^bF'(x)\,dx=F(b)-F(a).$$

As a geometric statement, this equation says that the integral over the region below the graph of $F'(x)$ and above the line segment $[a,b]$ depends only on the value of $F$ at the endpoints $a$ and $b$ of that segment. Since the numbers $a$ and $b$ are the boundary of the line segment $[a,b],$ the theorem says we can calculate integral $\int_a^bF'(x)\,dx$ based on information about the boundary of line segment $[a,b]$ (see the figure below). The same idea is true of the Fundamental Theorem for Line Integrals:

$$\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a)).$$

When we have a potential function (an “antiderivative”), we can calculate the line integral based solely on information about the boundary of curve $C.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve F′(x) in the first quadrant. It rises from the origin to a rounded peak, falls to a low point, and rises a little at its right end. The region under the curve between x = a, left of the peak, and x = b, right of it, is shaded and labeled the integral from a to b of F′(x) dx.","xMin":0,"xMax":11.6,"yMin":0,"yMax":6.6,"unit":36,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.0,0.932714,0.212378,0.183625],"from":0,"to":1.2,"arrows":false},{"coeffs":[-2.651997373761,6.008820971208,-3.249299975193,1.713985018899,-0.7367829012367,0.2129055597704,-0.03851171995692,0.004228497518486,-0.0002702502229739,9.108852510992e-06,-1.223311925128e-07],"from":1.2,"to":10.9733,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[-2.651997373761,6.008820971208,-3.249299975193,1.713985018899,-0.7367829012367,0.2129055597704,-0.03851171995692,0.004228497518486,-0.0002702502229739,9.108852510992e-06,-1.223311925128e-07]}},"from":3,"to":7}],"segments":[{"from":[3,0],"to":[3,4.0366]},{"from":[7,0],"to":[7,3.9439]},{"from":[5,2.45],"to":[7,5]}],"xMarks":[{"at":3,"label":"a"},{"at":7,"label":"b"}],"texts":[{"at":[7.1,5.25],"text":"∫_{\\mathit{a}}^{\\mathit{b}} \\mathit{F}′(\\mathit{x}) \\mathit{dx}"},{"at":[8.6,3.25],"text":"\\mathit{F}′(\\mathit{x})"}]}
{{< /apfigure >}}

*The Fundamental Theorem of Calculus says that the integral over line segment $[a,b]$ depends only on the values of the antiderivative at the endpoints of $[a,b].$*

*Source note:* The source’s drawing names this curve $f(x).$ It is the graph of $F'(x)$ in the text, and it has that name here.

**Green’s theorem** takes this idea and extends it to calculating double integrals. Green’s theorem says that we can calculate a double integral over region $D$ based solely on information about the boundary of $D.$ Green’s theorem also says we can calculate a line integral over a simple closed curve $C$ based solely on information about the region that $C$ encloses. In particular, Green’s theorem connects a double integral over region $D$ to a line integral around the boundary of $D.$

## Circulation Form of Green’s Theorem

The first form of Green’s theorem that we examine is the circulation form. This form of the theorem relates the vector line integral over a simple, closed plane curve $C$ to a double integral over the region enclosed by $C.$ Therefore, the circulation of a vector field along a simple closed curve can be transformed into a double integral and vice versa.

{{< callout type="info" >}}
**Green’s Theorem, Circulation Form**

Let $D$ be an open, simply connected region with a boundary curve $C$ that is a piecewise smooth, simple closed curve oriented counterclockwise (see the figure below). Let $\mathbf{F}=\langle P,Q\rangle$ be a vector field with component functions that have continuous partial derivatives on an open region containing $D$ and $C.$ Then,

$$\int_C\mathbf{F}\cdot d\mathbf{r}=\int_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA.$$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A field of equal arrows, all pointing up and to the right, on axes from −6 to 6 and from −4 to 4. A closed curve C, traced counterclockwise around the origin, encloses a shaded region D. At three points of the curve an arrow labeled dr is tangent to it and points the way the curve is traced.","xMin":-6.3,"xMax":6.3,"yMin":-4.3,"yMax":4.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"1","Q":"1","xStep":1,"yStep":1,"xFrom":-6,"xTo":5,"yFrom":-4,"yTo":3,"scale":0.6},"parametric":[{"x":"-0.013+0.483cos(t)-3.334sin(t)+0.064cos(2t)-0.077sin(2t)-0.017cos(3t)+0.149sin(3t)-0.052cos(4t)-0.005sin(4t)-0.077cos(5t)+0.017sin(5t)-0.039cos(6t)-0.045sin(6t)-0.012cos(7t)-0.016sin(7t)","y":"0.332+1.973cos(t)+0.324sin(t)+0.291cos(2t)+0.022sin(2t)-0.365cos(3t)-0.245sin(3t)+0.147cos(4t)+0.069sin(4t)-0.043cos(5t)+0.006sin(5t)-0.018cos(6t)-0.062sin(6t)+0.004cos(7t)+0.028sin(7t)","from":0,"to":"2pi","light":true,"orientation":[0.529,3.5927]}],"areas":[{"parametric":{"x":"-0.013+0.483cos(t)-3.334sin(t)+0.064cos(2t)-0.077sin(2t)-0.017cos(3t)+0.149sin(3t)-0.052cos(4t)-0.005sin(4t)-0.077cos(5t)+0.017sin(5t)-0.039cos(6t)-0.045sin(6t)-0.012cos(7t)-0.016sin(7t)","y":"0.332+1.973cos(t)+0.324sin(t)+0.291cos(2t)+0.022sin(2t)-0.365cos(3t)-0.245sin(3t)+0.147cos(4t)+0.069sin(4t)-0.043cos(5t)+0.006sin(5t)-0.018cos(6t)-0.062sin(6t)+0.004cos(7t)+0.028sin(7t)","from":0,"to":"2pi","light":true}}],"segments":[{"from":[2.6429,1.842],"to":[1.7655,2.7324],"arrows":"end"},{"from":[-3.242,-0.5973],"to":[-2.8406,-1.7811],"arrows":"end"},{"from":[2.7597,-1.5174],"to":[3.8608,-0.9258],"arrows":"end"}],"texts":[{"at":[-3.1,2.6],"text":"Curve \\mathit{C}"},{"at":[1.7,0.35],"text":"D","italic":true},{"at":[1.7655,2.7324],"text":"\\mathit{d}\\mathbf{r}","dx":-6,"dy":-6},{"at":[-2.8406,-1.7811],"text":"\\mathit{d}\\mathbf{r}","dx":6,"dy":10},{"at":[3.8608,-0.9258],"text":"\\mathit{d}\\mathbf{r}","dx":6,"dy":14},{"at":[0,-1],"text":"−1","dx":-7,"dy":11,"anchor":"end"}],"yBareTicks":[-1]}
{{< /apfigure >}}

*The circulation form of Green’s theorem relates a line integral over curve $C$ to a double integral over region $D.$*

*Source note:* The source asks in this theorem for continuous partial derivatives on $D$ only. The line integral is taken along $C,$ which is not part of the open region $D,$ so the condition here takes in $C$ as well, as it does in the flux form below.

*Source note:* The source draws two arrows at each of the three points and labels one of each pair $\mathbf{r}.$ Only the tangent arrow is drawn here, labeled $d\mathbf{r}$ for the vector in the line integral, which is tangent to the curve.

Notice that Green’s theorem can be used only for a two-dimensional vector field $\mathbf{F}.$ If $\mathbf{F}$ is a three-dimensional field, then Green’s theorem does not apply. Since

$$\int_CP\,dx+Q\,dy=\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$$

this version of Green’s theorem is sometimes referred to as the *tangential form* of Green’s theorem.

The proof of Green’s theorem is rather technical, and beyond the scope of this text. Here we examine a proof of the theorem in the special case that $D$ is a rectangle. For now, notice that we can quickly confirm that the theorem is true for the special case in which $\mathbf{F}=\langle P,Q\rangle$ is conservative. In this case,

$$\int_CP\,dx+Q\,dy=0$$

because the circulation is zero in conservative vector fields. By the [Cross-Partial Property of Conservative Fields](/math/calculus-volume-3/06-vector-calculus/03-conservative-vector-fields/), $\mathbf{F}$ satisfies the cross-partial condition, so $P_y=Q_x.$ Therefore,

$$\iint_D(Q_x-P_y)\,dA=\iint_D0\,dA=0=\int_CP\,dx+Q\,dy,$$

which confirms Green’s theorem in the case of conservative vector fields.

**Proof**

Let’s now prove that the circulation form of Green’s theorem is true when the region $D$ is a rectangle. Let $D$ be the rectangle $[a,b]\times[c,d]$ oriented counterclockwise. Then, the boundary $C$ of $D$ consists of four piecewise smooth pieces $C_1,$ $C_2,$ $C_3,$ and $C_4$ (see the figure below). We parameterize each side of $D$ as follows:

$$\begin{aligned}C_1&:\ \mathbf{r}_1(t)=\langle t,c\rangle,\ a\le t\le b\\[4pt]C_2&:\ \mathbf{r}_2(t)=\langle b,t\rangle,\ c\le t\le d\\[4pt]-C_3&:\ \mathbf{r}_3(t)=\langle t,d\rangle,\ a\le t\le b\\[4pt]-C_4&:\ \mathbf{r}_4(t)=\langle a,t\rangle,\ c\le t\le d.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded rectangle in the first quadrant, from x = a to x = b and from y = c to y = d. Its sides are traced counterclockwise: C1 along the bottom to the right, C2 up the right side, C3 along the top to the left, and C4 down the left side.","xMin":0,"xMax":8.2,"yMin":0,"yMax":6.2,"unit":38,"grid":false,"tickLabels":false,"polylines":[{"through":[[2,2],[6,2],[6,4],[2,4],[2,2]],"orientation":true}],"areas":[{"top":4,"bottom":2,"from":2,"to":6}],"xMarks":[{"at":2,"label":"a"},{"at":6,"label":"b"}],"yMarks":[{"at":2,"label":"c"},{"at":4,"label":"d"}],"texts":[{"at":[4,2],"text":"C_{1}","italic":true,"dy":20,"anchor":"middle"},{"at":[6,3],"text":"C_{2}","italic":true,"dx":11,"dy":4},{"at":[4,4],"text":"C_{3}","italic":true,"dy":-11,"anchor":"middle"},{"at":[2,3],"text":"C_{4}","italic":true,"dx":-11,"dy":4,"anchor":"end"}]}
{{< /apfigure >}}

*Rectangle $D$ is oriented counterclockwise.*

Then,

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_{C_1}\mathbf{F}\cdot d\mathbf{r}+\int_{C_2}\mathbf{F}\cdot d\mathbf{r}+\int_{C_3}\mathbf{F}\cdot d\mathbf{r}+\int_{C_4}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_{C_1}\mathbf{F}\cdot d\mathbf{r}+\int_{C_2}\mathbf{F}\cdot d\mathbf{r}-\int_{-C_3}\mathbf{F}\cdot d\mathbf{r}-\int_{-C_4}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_a^b\mathbf{F}(\mathbf{r}_1(t))\cdot\mathbf{r}_1'(t)\,dt+\int_c^d\mathbf{F}(\mathbf{r}_2(t))\cdot\mathbf{r}_2'(t)\,dt\\[4pt]&\quad-\int_a^b\mathbf{F}(\mathbf{r}_3(t))\cdot\mathbf{r}_3'(t)\,dt-\int_c^d\mathbf{F}(\mathbf{r}_4(t))\cdot\mathbf{r}_4'(t)\,dt\\[4pt]&=\int_a^bP(t,c)\,dt+\int_c^dQ(b,t)\,dt-\int_a^bP(t,d)\,dt-\int_c^dQ(a,t)\,dt\\[4pt]&=\int_a^b(P(t,c)-P(t,d))\,dt+\int_c^d(Q(b,t)-Q(a,t))\,dt\\[4pt]&=-\int_a^b(P(t,d)-P(t,c))\,dt+\int_c^d(Q(b,t)-Q(a,t))\,dt.\end{aligned}$$

By the Fundamental Theorem of Calculus,

$$P(t,d)-P(t,c)=\int_c^d\tfrac{\partial}{\partial y}P(t,y)\,dy\quad\text{and}\quad Q(b,t)-Q(a,t)=\int_a^b\tfrac{\partial}{\partial x}Q(x,t)\,dx.$$

Therefore,

$$\begin{aligned}&-\int_a^b(P(t,d)-P(t,c))\,dt+\int_c^d(Q(b,t)-Q(a,t))\,dt\\[4pt]&\quad=-\int_a^b\int_c^d\tfrac{\partial}{\partial y}P(t,y)\,dy\,dt+\int_c^d\int_a^b\tfrac{\partial}{\partial x}Q(x,t)\,dx\,dt.\end{aligned}$$

But,

$$\begin{aligned}&-\int_a^b\int_c^d\tfrac{\partial}{\partial y}P(t,y)\,dy\,dt+\int_c^d\int_a^b\tfrac{\partial}{\partial x}Q(x,t)\,dx\,dt\\[4pt]&\quad=-\int_a^b\int_c^d\tfrac{\partial}{\partial y}P(x,y)\,dy\,dx+\int_c^d\int_a^b\tfrac{\partial}{\partial x}Q(x,y)\,dx\,dy\\[4pt]&\quad=\int_a^b\int_c^d(Q_x-P_y)\,dy\,dx\\[4pt]&\quad=\iint_D(Q_x-P_y)\,dA.\end{aligned}$$

Therefore, $\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_D(Q_x-P_y)\,dA$ and we have proved Green’s theorem in the case of a rectangle.

To prove Green’s theorem over a general region $D,$ we can decompose $D$ into many tiny rectangles and use the proof that the theorem works over rectangles. The details are technical, however, and beyond the scope of this text. $\square$

### Example: Applying Green’s Theorem over a Rectangle

Calculate the line integral

$$\int_Cx^2y\,dx+(y-3)\,dy,$$

where $C$ is a rectangle with vertices $(1,1),$ $(4,1),$ $(4,5),$ and $(1,5)$ oriented counterclockwise.

**Solution**

Let $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle=\langle x^2y,y-3\rangle.$ Then, $Q_x=0$ and $P_y=x^2.$ Therefore, $Q_x-P_y=-x^2.$

Let $D$ be the rectangular region enclosed by $C$ (see the figure below). By Green’s theorem,

$$\begin{aligned}\int_Cx^2y\,dx+(y-3)\,dy&=\iint_D(Q_x-P_y)\,dA\\[4pt]&=\iint_D-x^2\,dA=\int_1^5\int_1^4-x^2\,dx\,dy\\[4pt]&=\int_1^5-21\,dy=-84.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨x²y, y − 3⟩ with the rectangle whose corners are (1, 1), (4, 1), (4, 5), and (1, 5), each marked with a dot, traced counterclockwise. All arrows have one length. Above the x-axis they point to the right, except near the axes, where they turn up above y = 3 and down below it. Below the x-axis they point down and to the left.","xMin":-1.7,"xMax":7.8,"yMin":-1.3,"yMax":7.3,"unit":42,"grid":false,"tickLabels":true,"tickStep":2.5,"xMarks":[{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5},{"at":5.5},{"at":6.0},{"at":6.5},{"at":7.0}],"points":[{"at":[1,1]},{"at":[4,1]},{"at":[4,5]},{"at":[1,5]}],"yMarks":[{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5},{"at":5.5},{"at":6.0},{"at":6.5},{"at":7.0}],"vectorField":{"P":"x^2*y","Q":"y-3","xStep":0.5,"yStep":0.5,"xFrom":-1.25,"xTo":7.25,"yFrom":-0.75,"yTo":6.75,"unitLength":0.42},"polylines":[{"through":[[1,1],[4,1],[4,5],[1,5],[1,1]],"orientation":true}],"texts":[{"at":[1,5],"text":"(1, 5)","dx":0,"dy":-8},{"at":[4,5],"text":"(4, 5)","dx":0,"dy":-8,"anchor":"end"},{"at":[4,1],"text":"(4, 1)","dx":0,"dy":18,"anchor":"end"},{"at":[1,1],"text":"(1, 1)","dx":0,"dy":18}]}
{{< /apfigure >}}

*The line integral over the boundary of the rectangle can be transformed into a double integral over the rectangle.*

**Analysis**

If we were to evaluate this line integral without using Green’s theorem, we would need to parameterize each side of the rectangle, break the line integral into four separate line integrals, and use the methods from [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/) to evaluate each integral. Furthermore, since the vector field here is not conservative, we cannot apply the Fundamental Theorem for Line Integrals. Green’s theorem makes the calculation much simpler.

### Example: Applying Green’s Theorem to Calculate Work

Calculate the work done on a particle by force field

$$\mathbf{F}(x,y)=\langle y+\sin x,e^y-x\rangle$$

as the particle traverses circle $x^2+y^2=4$ exactly once in the counterclockwise direction, starting and ending at point $(2,0).$

**Solution**

Let $C$ denote the circle and let $D$ be the disk enclosed by $C.$ The work done on the particle is

$$W=\int_C(y+\sin x)\,dx+(e^y-x)\,dy.$$

As with the example of the rectangle, this integral can be calculated using tools we have learned, but it is easier to use the double integral given by Green’s theorem (see the figure below).

Let $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle=\langle y+\sin x,e^y-x\rangle.$ Then, $Q_x=-1$ and $P_y=1.$ Therefore, $Q_x-P_y=-2.$

We apply Green’s theorem with a positive sign because of the counterclockwise orientation.

$$\begin{aligned}W&=\int_C(y+\sin(x))\,dx+(e^y-x)\,dy\\[4pt]&=\iint_D(Q_x-P_y)\,dA=\iint_D-2\,dA\\[4pt]&=-2(\text{area}(D))=-2\pi(2^2)=-8\pi.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨y + sin x, e^y − x⟩ with the circle of radius 2 centered at the origin, traced counterclockwise. All arrows have one length. They turn clockwise around a point below and to the right of the origin, inside the circle, and point almost straight up in the upper part of the figure.","xMin":-4.7,"xMax":4.7,"yMin":-3.7,"yMax":3.7,"unit":50,"grid":false,"tickLabels":true,"tickStep":2.5,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-3.5},{"at":-3.0},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5}],"vectorField":{"P":"y+sin(x)","Q":"e^(y)-x","xStep":0.5,"yStep":0.5,"xFrom":-4.25,"xTo":4.25,"yFrom":-3.25,"yTo":3.25,"unitLength":0.42},"circles":[{"at":[0,0],"r":2,"orientation":[112,292]}]}
{{< /apfigure >}}

*The line integral over the boundary circle can be transformed into a double integral over the disk enclosed by the circle.*

{{< fillin
  question="Use Green’s theorem to calculate line integral $\int_C\sin(x^2)\,dx+(3x-y)\,dy,$ where $C$ is a right triangle with vertices $(-1,2),$ $(4,2),$ and $(4,5)$ oriented counterclockwise."
  answer="\frac{45}{2}"
  answerForm="decimal-or-fraction"
  hint="Transform the line integral into a double integral."
>}}

In the preceding two examples, the double integral in Green’s theorem was easier to calculate than the line integral, so we used the theorem to calculate the line integral. In the next example, the double integral is more difficult to calculate than the line integral, so we use Green’s theorem to translate a double integral into a line integral.

### Example: Applying Green’s Theorem over an Ellipse

Calculate the area enclosed by ellipse $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"An ellipse C centered at the origin, with its longer axis along the x-axis. It meets the axes at the marked points (−a, 0), (a, 0), (0, b), and (0, −b), and the region inside it is labeled D. On numbered axes, a is between 2.5 and 5 and b is between 0 and 2.5.","xMin":-5.6,"xMax":5.6,"yMin":-3.1,"yMax":3.1,"unit":36,"grid":false,"tickLabels":true,"tickStep":2.5,"circles":[{"at":[0,0],"rx":3.75,"ry":2}],"points":[{"at":[3.75,0]},{"at":[-3.75,0]},{"at":[0,2]},{"at":[0,-2]}],"texts":[{"at":[3.75,0],"text":"(\\mathit{a}, 0)","dx":5,"dy":-12},{"at":[-3.75,0],"text":"(−\\mathit{a}, 0)","dx":-5,"dy":-12,"anchor":"end"},{"at":[0,2],"text":"(0, \\mathit{b})","dx":9,"dy":-8},{"at":[0,-2],"text":"(0, −\\mathit{b})","dx":9,"dy":19},{"at":[2.6,1.75],"text":"C","italic":true},{"at":[-1.8,-1.1],"text":"D","italic":true}]}
{{< /apfigure >}}

*Ellipse $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$ is denoted by $C.$*

**Solution**

Let $C$ denote the ellipse and let $D$ be the region enclosed by $C.$ Recall that ellipse $C$ can be parameterized by

$$x=a\cos t,\ y=b\sin t,\ 0\le t\le2\pi.$$

Calculating the area of $D$ is equivalent to computing double integral $\iint_DdA.$ To calculate this integral without Green’s theorem, we would need to divide $D$ into two regions: the region above the $x$-axis and the region below. The area of the ellipse is

$$\int_{-a}^a\int_0^{\sqrt{b^2-(bx/a)^2}}dy\,dx+\int_{-a}^a\int_{-\sqrt{b^2-(bx/a)^2}}^0dy\,dx.$$

These two integrals are not straightforward to calculate (although when we know the value of the first integral, we know the value of the second by symmetry). Instead of trying to calculate them, we use Green’s theorem to transform $\iint_DdA$ into a line integral around the boundary $C.$

Consider vector field

$$\mathbf{F}(x,y)=\langle P,Q\rangle=\left\langle-\tfrac{y}{2},\tfrac{x}{2}\right\rangle.$$

Then, $Q_x=\tfrac{1}{2}$ and $P_y=-\tfrac{1}{2},$ and therefore $Q_x-P_y=1.$ Notice that $\mathbf{F}$ was chosen to have the property that $Q_x-P_y=1.$ Since this is the case, Green’s theorem transforms the line integral of $\mathbf{F}$ over $C$ into the double integral of $1$ over $D.$

By Green’s theorem,

$$\begin{aligned}\iint_DdA&=\iint_D(Q_x-P_y)\,dA\\[4pt]&=\int_C\mathbf{F}\cdot d\mathbf{r}=\tfrac{1}{2}\int_C-y\,dx+x\,dy\\[4pt]&=\tfrac{1}{2}\int_0^{2\pi}\left[-b\sin t(-a\sin t)+a(\cos t)b\cos t\right]dt\\[4pt]&=\tfrac{1}{2}\int_0^{2\pi}(ab\cos^2t+ab\sin^2t)\,dt=\tfrac{1}{2}\int_0^{2\pi}ab\,dt=\pi ab.\end{aligned}$$

Therefore, the area of the ellipse is $\pi ab.$

In the example of the ellipse, we used vector field $\mathbf{F}(x,y)=\langle P,Q\rangle=\left\langle-\tfrac{y}{2},\tfrac{x}{2}\right\rangle$ to find the area of any ellipse. The logic of the previous example can be extended to derive a formula for the area of any region $D.$ Let $D$ be any region with a boundary that is a simple closed curve $C$ oriented counterclockwise. If $\mathbf{F}(x,y)=\langle P,Q\rangle=\left\langle-\tfrac{y}{2},\tfrac{x}{2}\right\rangle,$ then $Q_x-P_y=1.$ Therefore, by the same logic as in the example of the ellipse,

$$\text{area of }D=\iint_DdA=\tfrac{1}{2}\int_C-y\,dx+x\,dy.$$

It’s worth noting that if $\mathbf{F}=\langle P,Q\rangle$ is any vector field with $Q_x-P_y=1,$ then the logic of the previous paragraph works. So the equation above is not the only equation that uses a vector field’s mixed partials to get the area of a region.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A closed curve above the x-axis, shaped like an upside-down teardrop and symmetric about the y-axis. It has a point at the origin, is widest at x = −0.5 and x = 0.5, and crosses the y-axis again at y = 1.","xMin":-1.15,"xMax":1.15,"yMin":-0.35,"yMax":1.15,"unit":150,"grid":false,"tickLabels":true,"tickStep":0.5,"parametric":[{"x":"sin(t)*cos(t)","y":"sin(t)","from":0,"to":"pi","light":true}],"yBareTicks":[1],"texts":[{"at":[0,1],"text":"1","dx":-7,"dy":-7,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="Find the area of the region enclosed by the curve with parameterization $\mathbf{r}(t)=\langle\sin t\cos t,\sin t\rangle,$ $0\le t\le\pi.$ Enter the exact value."
  answer="\frac{2}{3}"
  answerForm="decimal-or-fraction"
  hint="Use the equation for the area of $D$ as a line integral, just above the graph of the curve."
>}}

## Flux Form of Green’s Theorem

The circulation form of Green’s theorem relates a double integral over region $D$ to line integral $\int_C\mathbf{F}\cdot\mathbf{T}\,ds,$ where $C$ is the boundary of $D.$ The flux form of Green’s theorem relates a double integral over region $D$ to the flux across boundary $C.$ The flux of a fluid across a curve can be difficult to calculate using the flux line integral. This form of Green’s theorem allows us to translate a difficult flux integral into a double integral that is often easier to calculate.

{{< callout type="info" >}}
**Green’s Theorem, Flux Form**

Let $D$ be an open, simply connected region with a boundary curve $C$ that is a piecewise smooth, simple closed curve that is oriented counterclockwise (see the figure below). Let $\mathbf{F}=\langle P,Q\rangle$ be a vector field with component functions that have continuous partial derivatives on an open region containing $D$ and $C.$ Then,

$$\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D(P_x+Q_y)\,dA.$$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A field of equal arrows, all pointing up and to the right, on axes from −6 to 6 and from −4 to 4. A closed curve C, traced counterclockwise around the origin, encloses a shaded region D. At three points of the curve an arrow labeled N stands at a right angle to it and points out of the region.","xMin":-6.3,"xMax":6.3,"yMin":-4.3,"yMax":4.4,"unit":38,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"1","Q":"1","xStep":1,"yStep":1,"xFrom":-6,"xTo":5,"yFrom":-4,"yTo":3,"scale":0.6},"parametric":[{"x":"-0.013+0.483cos(t)-3.334sin(t)+0.064cos(2t)-0.077sin(2t)-0.017cos(3t)+0.149sin(3t)-0.052cos(4t)-0.005sin(4t)-0.077cos(5t)+0.017sin(5t)-0.039cos(6t)-0.045sin(6t)-0.012cos(7t)-0.016sin(7t)","y":"0.332+1.973cos(t)+0.324sin(t)+0.291cos(2t)+0.022sin(2t)-0.365cos(3t)-0.245sin(3t)+0.147cos(4t)+0.069sin(4t)-0.043cos(5t)+0.006sin(5t)-0.018cos(6t)-0.062sin(6t)+0.004cos(7t)+0.028sin(7t)","from":0,"to":"2pi","light":true,"orientation":[0.529,3.5927]}],"areas":[{"parametric":{"x":"-0.013+0.483cos(t)-3.334sin(t)+0.064cos(2t)-0.077sin(2t)-0.017cos(3t)+0.149sin(3t)-0.052cos(4t)-0.005sin(4t)-0.077cos(5t)+0.017sin(5t)-0.039cos(6t)-0.045sin(6t)-0.012cos(7t)-0.016sin(7t)","y":"0.332+1.973cos(t)+0.324sin(t)+0.291cos(2t)+0.022sin(2t)-0.365cos(3t)-0.245sin(3t)+0.147cos(4t)+0.069sin(4t)-0.043cos(5t)+0.006sin(5t)-0.018cos(6t)-0.062sin(6t)+0.004cos(7t)+0.028sin(7t)","from":0,"to":"2pi","light":true}}],"segments":[{"from":[3.0025,1.3845],"to":[4.0897,2.0972],"arrows":"end"},{"from":[-3.211,-0.6856],"to":[-4.4319,-1.132],"arrows":"end"},{"from":[2.8792,-1.4328],"to":[3.7464,-2.4013],"arrows":"end"}],"texts":[{"at":[-3.1,2.6],"text":"Curve \\mathit{C}"},{"at":[1.7,0.35],"text":"D","italic":true},{"at":[4.0897,2.0972],"text":"N","dx":5,"dy":2,"bold":true},{"at":[-4.4319,-1.132],"text":"N","dx":-14,"dy":8,"bold":true},{"at":[3.7464,-2.4013],"text":"N","dx":5,"dy":10,"bold":true},{"at":[0,-1],"text":"−1","dx":-7,"dy":11,"anchor":"end"}],"yBareTicks":[-1]}
{{< /apfigure >}}

*The flux form of Green’s theorem relates a double integral over region $D$ to the flux across curve $C.$*

Because this form of Green’s theorem contains unit normal vector $\mathbf{N},$ it is sometimes referred to as the *normal form* of Green’s theorem.

**Proof**

Recall that $\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\int_C-Q\,dx+P\,dy.$ Let $M=-Q$ and $N=P.$ By the circulation form of Green’s theorem,

$$\begin{aligned}\int_C-Q\,dx+P\,dy&=\int_CM\,dx+N\,dy\\[4pt]&=\iint_D(N_x-M_y)\,dA\\[4pt]&=\iint_D(P_x-(-Q)_y)\,dA\\[4pt]&=\iint_D(P_x+Q_y)\,dA.\qquad\square\end{aligned}$$

### Example: Applying Green’s Theorem for Flux across a Circle

Let $C$ be a circle of radius $r$ centered at the origin (see the figure below) and let $\mathbf{F}(x,y)=\langle x,y\rangle.$ Calculate the flux across $C.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨x, y⟩ with the circle C of radius 2 centered at the origin. Every arrow points straight away from the origin. The arrows are short near the origin and grow longer farther out.","xMin":-4.7,"xMax":4.7,"yMin":-3.7,"yMax":3.7,"unit":50,"grid":false,"tickLabels":true,"tickStep":2.5,"xMarks":[{"at":-4.5},{"at":-4.0},{"at":-3.5},{"at":-3.0},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5},{"at":4.0},{"at":4.5}],"yMarks":[{"at":-3.5},{"at":-3.0},{"at":-2.0},{"at":-1.5},{"at":-1.0},{"at":-0.5},{"at":0.5},{"at":1.0},{"at":1.5},{"at":2.0},{"at":3.0},{"at":3.5}],"vectorField":{"P":"x","Q":"y","xStep":0.5,"yStep":0.5,"xFrom":-4.25,"xTo":4.25,"yFrom":-3.25,"yTo":3.25},"circles":[{"at":[0,0],"r":2}]}
{{< /apfigure >}}

*Curve $C$ is a circle of radius $r$ centered at the origin.*

**Solution**

Let $D$ be the disk enclosed by $C.$ The flux across $C$ is $\int_C\mathbf{F}\cdot\mathbf{N}\,ds.$ We could evaluate this integral using tools we have learned, but Green’s theorem makes the calculation much more simple. Let $P(x,y)=x$ and $Q(x,y)=y$ so that $\mathbf{F}=\langle P,Q\rangle.$ Note that $P_x=1=Q_y,$ and therefore $P_x+Q_y=2.$ By Green’s theorem,

$$\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D2\,dA=2\iint_DdA.$$

Since $\iint_DdA$ is the area of the circle, $\iint_DdA=\pi r^2.$ Therefore, the flux across $C$ is $2\pi r^2.$

### Example: Applying Green’s Theorem for Flux across a Triangle

Let $S$ be the triangle with vertices $(0,0),$ $(1,0),$ and $(0,3)$ oriented clockwise (see the figure below). Calculate the flux of $\mathbf{F}(x,y)=\langle P(x,y),Q(x,y)\rangle=\langle x^2+e^y,x+y\rangle$ across $S.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨x² + e^y, x + y⟩ with a triangle S whose corners are (0, 0), (1, 0), and (0, 3). The triangle is traced clockwise: up the y-axis, down the slanted side, and back along the x-axis. All arrows have one length. They point to the right, most of them a little upward.","xMin":-0.9,"xMax":1.98,"yMin":-0.95,"yMax":4.9,"xUnit":170,"yUnit":56,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":1,"vectorField":{"P":"x^2+e^y","Q":"x+y","xStep":0.15,"yStep":0.4,"xFrom":-0.825,"xTo":1.725,"yFrom":-0.6,"yTo":4.6,"unitLength":0.12},"polylines":[{"through":[[0,0],[0,3],[1,0],[0,0]],"orientation":[0.5,1.5,2.6]}],"texts":[{"at":[0,0],"text":"(0, 0)","dx":-7,"dy":-7,"anchor":"end"},{"at":[1,0],"text":"(1, 0)","dx":6,"dy":-7},{"at":[0,3],"text":"(0, 3)","dx":8,"dy":-3},{"at":[0.55,1.75],"text":"S","italic":true}]}
{{< /apfigure >}}

*Curve $S$ is a triangle with vertices $(0,0),$ $(1,0),$ and $(0,3)$ oriented clockwise.*

**Solution**

To calculate the flux without Green’s theorem, we would need to break the flux integral into three line integrals, one integral for each side of the triangle. Using Green’s theorem to translate the flux line integral into a single double integral is much more simple.

Let $D$ be the region enclosed by $S.$ Note that $P_x=2x$ and $Q_y=1;$ therefore, $P_x+Q_y=2x+1.$ Green’s theorem applies only to simple closed curves oriented counterclockwise, but we can still apply the theorem because $\int_S\mathbf{F}\cdot\mathbf{N}\,ds=-\int_{-S}\mathbf{F}\cdot\mathbf{N}\,ds$ and $-S$ is oriented counterclockwise. By Green’s theorem, the flux is

$$\begin{aligned}\int_S\mathbf{F}\cdot\mathbf{N}\,ds&=-\int_{-S}\mathbf{F}\cdot\mathbf{N}\,ds\\[4pt]&=-\iint_D(P_x+Q_y)\,dA\\[4pt]&=-\iint_D(2x+1)\,dA.\end{aligned}$$

*Source note:* The source writes $C$ for the curve $S$ in two of these integrals, and leaves the minus sign out of the first line of the calculation. The sentence before it has the sign.

Notice that the top edge of the triangle is the line $y=-3x+3.$ Therefore, in the iterated double integral, the $y$-values run from $y=0$ to $y=-3x+3,$ and we have

$$\begin{aligned}-\iint_D(2x+1)\,dA&=-\int_0^1\int_0^{-3x+3}(2x+1)\,dy\,dx\\[4pt]&=-\int_0^1(2x+1)(-3x+3)\,dx=-\int_0^1(-6x^2+3x+3)\,dx\\[4pt]&=-\left[-2x^3+\tfrac{3x^2}{2}+3x\right]_0^1=-\tfrac{5}{2}.\end{aligned}$$

{{< fillin
  question="Calculate the flux of $\mathbf{F}(x,y)=\langle x^3,y^3\rangle$ across a unit circle oriented counterclockwise. Enter the exact value."
  answer="\frac{3\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Apply Green’s theorem and use polar coordinates."
>}}

### Example: Applying Green’s Theorem for Water Flow across a Rectangle

Water flows from a spring located at the origin. The velocity of the water is modeled by vector field $\mathbf{v}(x,y)=\langle5x+y,x+3y\rangle$ m/sec. Find the amount of water per second that flows across the rectangle with vertices $(-1,-2),$ $(1,-2),$ $(1,3),$ and $(-1,3),$ oriented counterclockwise (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨5x + y, x + 3y⟩, each arrow starting at a dot, with the rectangle whose corners are (−1, −2), (1, −2), (1, 3), and (−1, 3), traced counterclockwise. The arrows point away from the origin. They are short near the origin and longer farther out.","xMin":-4.7,"xMax":4.7,"yMin":-3.4,"yMax":3.6,"unit":54,"grid":false,"tickLabels":true,"tickStep":1,"xMarks":[{"at":-4.5},{"at":-3.5},{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5},{"at":3.5},{"at":4.5}],"yMarks":[{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5}],"vectorField":{"P":"5x+y","Q":"x+3y","xStep":0.5,"yStep":0.5,"xFrom":-4.25,"xTo":4.25,"yFrom":-2.75,"yTo":2.75,"dots":true},"polylines":[{"through":[[-1,-2],[1,-2],[1,3],[-1,3],[-1,-2]],"orientation":[0.7,1.5,2.3,3.5]}],"texts":[{"at":[-1,3],"text":"(−1, 3)","dx":-5,"dy":-5,"anchor":"end"},{"at":[1,3],"text":"(1, 3)","dx":5,"dy":-5},{"at":[-1,-2],"text":"(−1, −2)","dx":-5,"dy":15,"anchor":"end"},{"at":[1,-2],"text":"(1, −2)","dx":5,"dy":15},{"at":[-1,0],"text":"−1","dx":-6,"dy":16,"anchor":"end"},{"at":[1,0],"text":"1","dx":6,"dy":16,"anchor":"start"},{"at":[0,-2],"text":"−2","dx":-7,"dy":17,"anchor":"end"},{"at":[0,3],"text":"3","dx":-7,"dy":-7,"anchor":"end"}],"xBareTicks":[-1,1],"yBareTicks":[-2,3]}
{{< /apfigure >}}

*Water flows across the rectangle with vertices $(-1,-2),$ $(1,-2),$ $(1,3),$ and $(-1,3),$ oriented counterclockwise.*

**Solution**

Let $C$ represent the given rectangle and let $D$ be the rectangular region enclosed by $C.$ To find the amount of water flowing across $C,$ we calculate flux $\int_C\mathbf{v}\cdot\mathbf{N}\,ds.$ Let $P(x,y)=5x+y$ and $Q(x,y)=x+3y$ so that $\mathbf{v}=\langle P,Q\rangle.$ Then, $P_x=5$ and $Q_y=3.$ By Green’s theorem,

$$\begin{aligned}\int_C\mathbf{v}\cdot\mathbf{N}\,ds&=\iint_D(P_x+Q_y)\,dA\\[4pt]&=\iint_D8\,dA\\[4pt]&=8(\text{area of }D)=80.\end{aligned}$$

Therefore, the water flux is $80$ m²/sec.

Recall that if vector field $\mathbf{F}$ is conservative, then $\mathbf{F}$ does no work around closed curves—that is, the circulation of $\mathbf{F}$ around a closed curve is zero. In fact, if the domain of $\mathbf{F}$ is simply connected, then $\mathbf{F}$ is conservative if and only if the circulation of $\mathbf{F}$ around any closed curve is zero. If we replace “circulation of $\mathbf{F}$” with “flux of $\mathbf{F},$” then we get a definition of a source-free vector field. The following statements are all equivalent ways of defining a source-free field $\mathbf{F}=\langle P,Q\rangle$ on a simply connected domain (note the similarities with properties of conservative vector fields):

1. The flux $\int_C\mathbf{F}\cdot\mathbf{N}\,ds$ across any closed curve $C$ is zero.
2. If $C_1$ and $C_2$ are curves in the domain of $\mathbf{F}$ with the same starting points and endpoints, then $\int_{C_1}\mathbf{F}\cdot\mathbf{N}\,ds=\int_{C_2}\mathbf{F}\cdot\mathbf{N}\,ds.$ In other words, flux is independent of path.
3. There is a **stream function** $g(x,y)$ for $\mathbf{F}.$ A stream function for $\mathbf{F}=\langle P,Q\rangle$ is a function $g$ such that $P=g_y$ and $Q=-g_x.$ Geometrically, $\mathbf{F}(a,b)$ is tangential to the level curve of $g$ at $(a,b).$ Since the gradient of $g$ is perpendicular to the level curve of $g$ at $(a,b),$ stream function $g$ has the property $\mathbf{F}(a,b)\cdot\nabla g(a,b)=0$ for any point $(a,b)$ in the domain of $g.$ (Stream functions play the same role for source-free fields that potential functions play for conservative fields.)
4. $P_x+Q_y=0$

### Example: Finding a Stream Function

Verify that rotation vector field $\mathbf{F}(x,y)=\langle y,-x\rangle$ is source free, and find a stream function for $\mathbf{F}.$

**Solution**

Note that the domain of $\mathbf{F}$ is all of $\mathbb{R}^2,$ which is simply connected. Therefore, to show that $\mathbf{F}$ is source free, we can show any of items 1 through 4 from the previous list to be true. In this example, we show that item 4 is true. Let $P(x,y)=y$ and $Q(x,y)=-x.$ Then $P_x+Q_y=0+0=0.$ Thus, $\mathbf{F}$ is source free.

To find a stream function for $\mathbf{F},$ proceed in the same manner as finding a potential function for a conservative field. Let $g$ be a stream function for $\mathbf{F}.$ Then $g_y=y,$ which implies that

$$g(x,y)=\tfrac{y^2}{2}+h(x).$$

Since $-g_x=Q=-x,$ we have $h'(x)=x.$ Therefore,

$$h(x)=\tfrac{x^2}{2}+C.$$

Letting $C=0$ gives stream function

$$g(x,y)=\tfrac{x^2}{2}+\tfrac{y^2}{2}.$$

To confirm that $g$ is a stream function for $\mathbf{F},$ note that $g_y=y=P$ and $-g_x=-x=Q.$

Notice that source-free rotation vector field $\mathbf{F}(x,y)=\langle y,-x\rangle$ is perpendicular to conservative radial vector field $\nabla g=\langle x,y\rangle$ (see the two figures below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field F(x, y) = ⟨y, −x⟩ with three circles centered at the origin, of radius about 1.4, 2, and 2.4. The arrows run clockwise around the origin and grow longer farther out. On each circle they are tangent to it.","caption":"(a)","xMin":-4.3,"xMax":4.3,"yMin":-3.3,"yMax":3.9,"unit":44,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"y","Q":"-x","xStep":0.5,"yStep":0.5,"xFrom":-3.75,"xTo":3.75,"yFrom":-2.75,"yTo":2.75},"circles":[{"at":[0,0],"r":1.4142},{"at":[0,0],"r":2},{"at":[0,0],"r":2.4495}],"texts":[{"at":[0.45,3.55],"text":"\\mathbf{F}(\\mathit{x}, \\mathit{y}) = ⟨\\mathit{y}, −\\mathit{x}⟩"},{"at":[-2,0],"text":"−2","dx":5,"dy":16,"anchor":"start"},{"at":[2,0],"text":"2","dx":6,"dy":16,"anchor":"start"},{"at":[0,-2],"text":"−2","dx":-7,"dy":17,"anchor":"end"},{"at":[0,2],"text":"2","dx":-7,"dy":-7,"anchor":"end"}],"xBareTicks":[-2,2],"yBareTicks":[-2,2]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ∇g = ⟨x, y⟩ with the same three circles centered at the origin. The arrows point straight away from the origin and grow longer farther out. They cross each circle at right angles.","caption":"(b)","xMin":-4.3,"xMax":4.3,"yMin":-3.3,"yMax":3.9,"unit":44,"grid":false,"tickLabels":true,"tickStep":1,"vectorField":{"P":"x","Q":"y","xStep":0.5,"yStep":0.5,"xFrom":-3.75,"xTo":3.75,"yFrom":-2.75,"yTo":2.75},"circles":[{"at":[0,0],"r":1.4142},{"at":[0,0],"r":2},{"at":[0,0],"r":2.4495}],"texts":[{"at":[0.45,3.55],"text":"∇\\mathit{g} = ⟨\\mathit{x}, \\mathit{y}⟩"},{"at":[-2,0],"text":"−2","dx":5,"dy":16,"anchor":"start"},{"at":[2,0],"text":"2","dx":6,"dy":16,"anchor":"start"},{"at":[0,-2],"text":"−2","dx":-7,"dy":17,"anchor":"end"},{"at":[0,2],"text":"2","dx":-7,"dy":-7,"anchor":"end"}],"xBareTicks":[-2,2],"yBareTicks":[-2,2]}
{{< /apfigure >}}

*(a) In this image, we see the three level curves of $g$ and vector field $\mathbf{F}.$ Note that the $\mathbf{F}$ vectors on a given level curve are tangent to the level curve. (b) In this image, we see the three level curves of $g$ and vector field $\nabla g.$ The gradient vectors are perpendicular to the corresponding level curve. Therefore, $\mathbf{F}(a,b)\cdot\nabla g(a,b)=0$ for any point in the domain of $g.$*

*Source note:* The source labels the field in panel (b) $\langle x,-y\rangle.$ The arrows it draws, and the text, are those of $\langle x,y\rangle.$

{{< fillin
  question="Find a stream function for vector field $\mathbf{F}(x,y)=\langle x\sin y,\cos y\rangle.$ Enter the stream function with no constant term."
  answer="-x\cos(y)"
  accept="-x\cos(y)+C"
  answerDisplay="$g(x,y)=-x\cos y$"
  hint="Follow the outline provided in the previous example."
>}}

Vector fields that are both conservative and source free are important vector fields. One important feature of conservative and source-free vector fields on a simply connected domain is that any potential function $f$ of such a field satisfies Laplace’s equation $f_{xx}+f_{yy}=0.$ Laplace’s equation is foundational in the field of partial differential equations because it models such phenomena as gravitational and magnetic potentials in space, and the velocity potential of an ideal fluid. A function that satisfies Laplace’s equation is called a *harmonic* function. Therefore any potential function of a conservative and source-free vector field is harmonic.

To see that any potential function of a conservative and source-free vector field on a simply connected domain is harmonic, let $f$ be such a potential function of vector field $\mathbf{F}=\langle P,Q\rangle.$ Then, $f_x=P$ and $f_y=Q$ because $\nabla f=\mathbf{F}.$ Therefore, $f_{xx}=P_x$ and $f_{yy}=Q_y.$ Since $\mathbf{F}$ is source free, $f_{xx}+f_{yy}=P_x+Q_y=0,$ and we have that $f$ is harmonic.

### Example: Satisfying Laplace’s Equation

For vector field $\mathbf{F}(x,y)=\langle e^x\sin y,e^x\cos y\rangle,$ verify that the field is both conservative and source free, find a potential function for $\mathbf{F},$ and verify that the potential function is harmonic.

**Solution**

Let $P(x,y)=e^x\sin y$ and $Q(x,y)=e^x\cos y.$ Notice that the domain of $\mathbf{F}$ is all of two-space, which is simply connected. Therefore, we can check the cross-partials of $\mathbf{F}$ to determine whether $\mathbf{F}$ is conservative. Note that $P_y=e^x\cos y=Q_x,$ so $\mathbf{F}$ is conservative. Since $P_x=e^x\sin y$ and $Q_y=-e^x\sin y,$ $P_x+Q_y=0$ and the field is source free.

To find a potential function for $\mathbf{F},$ let $f$ be a potential function. Then, $\nabla f=\mathbf{F},$ so $f_x=e^x\sin y.$ Integrating this equation with respect to $x$ gives $f(x,y)=e^x\sin y+h(y).$ Since $f_y=e^x\cos y,$ differentiating $f$ with respect to $y$ gives $e^x\cos y=e^x\cos y+h'(y).$ Therefore, we can take $h(y)=0,$ and $f(x,y)=e^x\sin y$ is a potential function for $\mathbf{F}.$

To verify that $f$ is a harmonic function, note that $f_{xx}=\tfrac{\partial}{\partial x}(e^x\sin y)=e^x\sin y$ and $f_{yy}=\tfrac{\partial}{\partial y}(e^x\cos y)=-e^x\sin y.$ Therefore, $f_{xx}+f_{yy}=0,$ and $f$ satisfies Laplace’s equation.

*Source note:* The source calls $e^x\sin y$ a potential function for $f,$ and writes $\tfrac{\partial}{\partial x}$ in the calculation of $f_{yy}.$ It is a potential function for the field $\mathbf{F},$ and $f_{yy}$ is a derivative with respect to $y.$

{{< multiplechoice
  question="Is the function $f(x,y)=e^{x+5y}$ harmonic?"
  answer="not harmonic"
  hint="Determine whether the function satisfies Laplace’s equation."
>}}
harmonic
not harmonic
{{< /multiplechoice >}}

## Green’s Theorem on General Regions

Green’s theorem, as stated, applies only to regions that are simply connected—that is, Green’s theorem as stated so far cannot handle regions with holes. Here, we extend Green’s theorem so that it does work on regions with finitely many holes (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded oval region with three circular holes side by side.","axes":false,"xMin":-5.2,"xMax":5.2,"yMin":-2.9,"yMax":2.9,"unit":32,"circles":[{"at":[0,0],"rx":5,"ry":2.7},{"at":[-2.7,0],"r":0.92},{"at":[0,0],"r":0.92},{"at":[2.7,0],"r":0.92}],"areas":[{"parametric":{"x":"5cos(t)","y":"2.7sin(t)","from":0,"to":"2pi","light":true},"holes":[{"x":"-2.7+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"},{"x":"0+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"},{"x":"2.7+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"}]}]}
{{< /apfigure >}}

*Green’s theorem, as stated, does not apply to a nonsimply connected region with three holes like this one.*

Before discussing extensions of Green’s theorem, we need to go over some terminology regarding the boundary of a region. Let $D$ be a region and let $C$ be a component of the boundary of $D.$ We say that $C$ is *positively oriented* if, as we walk along $C$ in the direction of orientation, region $D$ is always on our left. Therefore, the counterclockwise orientation of the boundary of a disk is a positive orientation, for example. Curve $C$ is *negatively oriented* if, as we walk along $C$ in the direction of orientation, region $D$ is always on our right. The clockwise orientation of the boundary of a disk is a negative orientation, for example.

Let $D$ be a region with finitely many holes (so that $D$ has finitely many boundary curves), and denote the boundary of $D$ by $\partial D$ (see figure (a) below). To extend Green’s theorem so it can handle $D,$ we divide region $D$ into two regions, $D_1$ and $D_2$ (with respective boundaries $\partial D_1$ and $\partial D_2$), in such a way that $D=D_1\cup D_2$ and neither $D_1$ nor $D_2$ has any holes (see figure (b) below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded oval region D with three circular holes side by side. The outer boundary is traced counterclockwise, and the edge of each hole is traced clockwise.","caption":"(a)","axes":false,"xMin":-5.2,"xMax":5.2,"yMin":-2.9,"yMax":2.9,"unit":32,"circles":[{"at":[0,0],"rx":5,"ry":2.7,"orientation":[90,270]},{"at":[-2.7,0],"r":0.92,"from":360,"to":0,"orientation":[5,175]},{"at":[0,0],"r":0.92,"from":360,"to":0,"orientation":[60,240]},{"at":[2.7,0],"r":0.92,"from":360,"to":0,"orientation":[5,175]}],"areas":[{"parametric":{"x":"5cos(t)","y":"2.7sin(t)","from":0,"to":"2pi","light":true},"holes":[{"x":"-2.7+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"},{"x":"0+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"},{"x":"2.7+0.92cos(t)","y":"0.92sin(t)","from":0,"to":"2pi"}]}],"texts":[{"at":[0,1.6],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same region cut along the line through the centers of its holes and pulled apart into an upper piece D1 and a lower piece D2. Neither piece has a hole. The boundary of each piece is traced counterclockwise, to the right along the cuts of D1 and to the left along the cuts of D2.","caption":"(b)","axes":false,"xMin":-5.2,"xMax":5.2,"yMin":-4.3,"yMax":4.3,"unit":32,"circles":[{"at":[0,1.35],"rx":5,"ry":2.7,"from":0,"to":180,"orientation":[90]},{"at":[-2.7,1.35],"r":0.92,"from":180,"to":0},{"at":[0,1.35],"r":0.92,"from":180,"to":0},{"at":[2.7,1.35],"r":0.92,"from":180,"to":0},{"at":[0,-1.35],"rx":5,"ry":2.7,"from":180,"to":360,"orientation":[270]},{"at":[-2.7,-1.35],"r":0.92,"from":360,"to":180},{"at":[0,-1.35],"r":0.92,"from":360,"to":180},{"at":[2.7,-1.35],"r":0.92,"from":360,"to":180}],"segments":[{"from":[-5,1.35],"to":[-3.62,1.35],"orientation":true},{"from":[-1.78,1.35],"to":[-0.92,1.35],"orientation":true},{"from":[0.92,1.35],"to":[1.78,1.35],"orientation":true},{"from":[3.62,1.35],"to":[5,1.35],"orientation":true},{"from":[-3.62,-1.35],"to":[-5,-1.35],"orientation":true},{"from":[-0.92,-1.35],"to":[-1.78,-1.35],"orientation":true},{"from":[1.78,-1.35],"to":[0.92,-1.35],"orientation":true},{"from":[5,-1.35],"to":[3.62,-1.35],"orientation":true}],"areas":[{"parametric":[{"x":"5cos(t)","y":"1.35+2.7sin(t)","from":0,"to":"pi","light":true},{"x":"-2.7-0.92cos(t)","y":"1.35+0.92sin(t)","from":0,"to":"pi"},{"x":"0-0.92cos(t)","y":"1.35+0.92sin(t)","from":0,"to":"pi"},{"x":"2.7-0.92cos(t)","y":"1.35+0.92sin(t)","from":0,"to":"pi"}]},{"parametric":[{"x":"5cos(t)","y":"-1.35-2.7sin(t)","from":0,"to":"pi","light":true},{"x":"-2.7-0.92cos(t)","y":"-1.35-0.92sin(t)","from":0,"to":"pi"},{"x":"0-0.92cos(t)","y":"-1.35-0.92sin(t)","from":0,"to":"pi"},{"x":"2.7-0.92cos(t)","y":"-1.35-0.92sin(t)","from":0,"to":"pi"}]}],"texts":[{"at":[0,3],"text":"D_{1}","italic":true,"anchor":"middle"},{"at":[0,-3.2],"text":"D_{2}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) Region $D$ with an oriented boundary has three holes. (b) Region $D$ split into two simply connected regions has no holes.*

*Source note:* The source prints the letter $R$ in both panels of this figure. The labels here are the names in the text: $D,$ $D_1,$ and $D_2.$

Assume the boundary of $D$ is oriented as in the figure, with the inner holes given a negative orientation and the outer boundary given a positive orientation. The boundary of each simply connected region $D_1$ and $D_2$ is positively oriented. If $\mathbf{F}$ is a vector field defined on $D,$ then Green’s theorem says that

$$\begin{aligned}\int_{\partial D}\mathbf{F}\cdot d\mathbf{r}&=\int_{\partial D_1}\mathbf{F}\cdot d\mathbf{r}+\int_{\partial D_2}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\iint_{D_1}(Q_x-P_y)\,dA+\iint_{D_2}(Q_x-P_y)\,dA\\[4pt]&=\iint_D(Q_x-P_y)\,dA.\end{aligned}$$

Therefore, Green’s theorem still works on a region with holes.

To see how this works in practice, consider annulus $D$ in the first of the two figures below and suppose that $\mathbf{F}=\langle P,Q\rangle$ is a vector field defined on this annulus. Region $D$ has a hole, so it is not simply connected. Orient the outer circle of the annulus counterclockwise and the inner circle clockwise so that, when we divide the region into $D_1$ and $D_2,$ we are able to keep the region on our left as we walk along a path that traverses the boundary. Let $D_1$ be the upper half of the annulus and $D_2$ be the lower half. Neither of these regions has holes, so we have divided $D$ into two simply connected regions.

We label each piece of these new boundaries as $P_i$ for some $i,$ as in the second figure. If we begin at $P$ and travel along the oriented boundary, the first segment is $P_1,$ then $P_2,$ $P_3,$ and $P_4.$ Now we have traversed $D_1$ and returned to $P.$ Next, we start at $P$ again and traverse $D_2.$ Since the first piece of the boundary is the same as $P_4$ in $D_1,$ but oriented in the opposite direction, the first piece of $D_2$ is $-P_4.$ Next, we have $P_5,$ then $-P_2,$ and finally $P_6.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded ring D between two circles with the same center. The outer circle is traced counterclockwise and the inner circle clockwise. The point P is at the right end of the horizontal diameter of the outer circle.","axes":false,"xMin":-3.2,"xMax":3.7,"yMin":-3.2,"yMax":3.2,"unit":42,"circles":[{"at":[0,0],"r":3,"orientation":[90,270]},{"at":[0,0],"r":1.27,"from":360,"to":0,"orientation":[90,270]}],"areas":[{"parametric":{"r":"3","from":0,"to":"2pi","light":true},"holes":[{"r":"1.27","from":0,"to":"2pi"}]}],"points":[{"at":[3,0]}],"texts":[{"at":[3,0],"text":"P","italic":true,"dx":9,"dy":5},{"at":[0,2],"text":"D","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The ring cut along its horizontal diameter into an upper half D1 and a lower half D2, drawn apart. The boundary of D1 starts at P and runs counterclockwise along the outer arc P1, right along the cut P2, over the inner arc P3, and right along the cut P4 back to P. The boundary of D2 starts at P and runs left along −P4, under the inner arc P5, left along −P2, and along the outer arc P6 back to P.","axes":false,"xMin":-3.3,"xMax":3.7,"yMin":-4.5,"yMax":4.5,"unit":42,"circles":[{"at":[0,0.8],"r":3,"from":0,"to":180,"orientation":true},{"at":[0,0.8],"r":1.27,"from":180,"to":0,"orientation":true},{"at":[0,-0.8],"r":3,"from":180,"to":360,"orientation":true},{"at":[0,-0.8],"r":1.27,"from":360,"to":180,"orientation":true}],"segments":[{"from":[-3,0.8],"to":[-1.27,0.8],"orientation":true},{"from":[1.27,0.8],"to":[3,0.8],"orientation":true},{"from":[3,-0.8],"to":[1.27,-0.8],"orientation":true},{"from":[-1.27,-0.8],"to":[-3,-0.8],"orientation":true}],"areas":[{"parametric":{"x":"3cos(t)","y":"0.8+3sin(t)","from":0,"to":"pi","light":true},"inner":{"x":"1.27cos(t)","y":"0.8+1.27sin(t)","from":0,"to":"pi"}},{"parametric":{"x":"3cos(t)","y":"-0.8-3sin(t)","from":0,"to":"pi","light":true},"inner":{"x":"1.27cos(t)","y":"-0.8-1.27sin(t)","from":0,"to":"pi"}}],"points":[{"at":[3,0.8]},{"at":[3,-0.8]}],"texts":[{"at":[3,0.8],"text":"P","italic":true,"dx":9,"dy":5},{"at":[3,-0.8],"text":"P","italic":true,"dx":9,"dy":5},{"at":[0,3.8],"text":"P_{1}","italic":true,"anchor":"middle","dy":-10},{"at":[0,2.8],"text":"D_{1}","italic":true,"anchor":"middle","dy":4},{"at":[0,2.0700000000000003],"text":"P_{3}","italic":true,"anchor":"middle","dy":19},{"at":[-2.13,0.8],"text":"P_{2}","italic":true,"anchor":"middle","dy":19},{"at":[2.13,0.8],"text":"P_{4}","italic":true,"anchor":"middle","dy":19},{"at":[-2.13,-0.8],"text":"−P_{2}","italic":true,"anchor":"middle","dy":-11},{"at":[2.13,-0.8],"text":"−P_{4}","italic":true,"anchor":"middle","dy":-11},{"at":[0,-2.0700000000000003],"text":"P_{5}","italic":true,"anchor":"middle","dy":-11},{"at":[0,-3.0],"text":"D_{2}","italic":true,"anchor":"middle","dy":4},{"at":[0,-3.8],"text":"P_{6}","italic":true,"anchor":"middle","dy":20}]}
{{< /apfigure >}}

*Breaking the annulus into two separate regions gives us two simply connected regions. The line integrals over the common boundaries cancel out.*

The figure above shows a path that traverses the boundary of $D.$ Notice that this path traverses the boundary of region $D_1,$ returns to the starting point, and then traverses the boundary of region $D_2.$ Furthermore, as we walk along the path, the region is always on our left. Notice that this traversal of the $P_i$ paths covers the entire boundary of region $D.$ If we had traversed only one portion of the boundary of $D,$ then we could not have applied Green’s theorem to $D.$

The boundary of the upper half of the annulus, therefore, is $P_1\cup P_2\cup P_3\cup P_4$ and the boundary of the lower half of the annulus is $-P_4\cup P_5\cup-P_2\cup P_6.$ Then, Green’s theorem implies

$$\begin{aligned}\int_{\partial D}\mathbf{F}\cdot d\mathbf{r}&=\int_{P_1}\mathbf{F}\cdot d\mathbf{r}+\int_{P_2}\mathbf{F}\cdot d\mathbf{r}+\int_{P_3}\mathbf{F}\cdot d\mathbf{r}+\int_{P_4}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&\quad+\int_{-P_4}\mathbf{F}\cdot d\mathbf{r}+\int_{P_5}\mathbf{F}\cdot d\mathbf{r}-\int_{P_2}\mathbf{F}\cdot d\mathbf{r}+\int_{P_6}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_{P_1}\mathbf{F}\cdot d\mathbf{r}+\int_{P_2}\mathbf{F}\cdot d\mathbf{r}+\int_{P_3}\mathbf{F}\cdot d\mathbf{r}+\int_{P_4}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&\quad-\int_{P_4}\mathbf{F}\cdot d\mathbf{r}+\int_{P_5}\mathbf{F}\cdot d\mathbf{r}-\int_{P_2}\mathbf{F}\cdot d\mathbf{r}+\int_{P_6}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_{P_1}\mathbf{F}\cdot d\mathbf{r}+\int_{P_3}\mathbf{F}\cdot d\mathbf{r}+\int_{P_5}\mathbf{F}\cdot d\mathbf{r}+\int_{P_6}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_{\partial D_1}\mathbf{F}\cdot d\mathbf{r}+\int_{\partial D_2}\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\iint_{D_1}(Q_x-P_y)\,dA+\iint_{D_2}(Q_x-P_y)\,dA\\[4pt]&=\iint_D(Q_x-P_y)\,dA.\end{aligned}$$

Therefore, we arrive at the equation found in Green’s theorem—namely,

$$\int_{\partial D}\mathbf{F}\cdot d\mathbf{r}=\iint_D(Q_x-P_y)\,dA.$$

The same logic implies that the flux form of Green’s theorem can also be extended to a region with finitely many holes:

$$\int_{\partial D}\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D(P_x+Q_y)\,dA.$$

*Source note:* The source writes this line integral over $C.$ It is taken over the whole boundary of $D,$ which is $\partial D.$

### Example: Using Green’s Theorem on a Region with Holes

Calculate integral

$$\oint_{\partial D}\left(\sin x-\tfrac{y^3}{3}\right)dx+\left(\tfrac{x^3}{3}+\sin y\right)dy,$$

where $D$ is the annulus given by the polar inequalities $1\le r\le2,$ $0\le\theta\le2\pi.$

**Solution**

Although $D$ is not simply connected, we can use the extended form of Green’s theorem to calculate the integral. Since the integration occurs over an annulus, we convert to polar coordinates:

$$\begin{aligned}\int_{\partial D}\left(\sin x-\tfrac{y^3}{3}\right)dx+\left(\tfrac{x^3}{3}+\sin y\right)dy&=\iint_D(Q_x-P_y)\,dA\\[4pt]&=\iint_D(x^2+y^2)\,dA\\[4pt]&=\int_0^{2\pi}\int_1^2r^3\,dr\,d\theta=\int_0^{2\pi}\tfrac{15}{4}\,d\theta\\[4pt]&=\tfrac{15\pi}{2}.\end{aligned}$$

### Example: Using the Extended Form of Green’s Theorem

Let $\mathbf{F}=\langle P,Q\rangle=\left\langle\tfrac{y}{x^2+y^2},-\tfrac{x}{x^2+y^2}\right\rangle$ and let $C$ be any simple closed curve in the plane that does not pass through the origin, oriented counterclockwise. What are the possible values of $\int_C\mathbf{F}\cdot d\mathbf{r}?$

*Source note:* The source allows any simple closed curve in a plane. The field is not defined at the origin, so a curve through the origin is left out here.

**Solution**

We use the extended form of Green’s theorem to show that $\int_C\mathbf{F}\cdot d\mathbf{r}$ is either $0$ or $-2\pi$—that is, no matter how crazy curve $C$ is, the line integral of $\mathbf{F}$ along $C$ can have only one of two possible values. We consider two cases: the case when $C$ encompasses the origin and the case when $C$ does not encompass the origin.

**Case 1: $C$ Does Not Encompass the Origin**

In this case, the region enclosed by $C$ is simply connected because the only hole in the domain of $\mathbf{F}$ is at the origin. We showed in our discussion of cross-partials that $\mathbf{F}$ satisfies the cross-partial condition. If we restrict the domain of $\mathbf{F}$ just to $C$ and the region it encloses, then $\mathbf{F}$ with this restricted domain is now defined on a simply connected domain. Since $\mathbf{F}$ satisfies the cross-partial property on its restricted domain, the field $\mathbf{F}$ is conservative on this simply connected region and hence the circulation $\int_C\mathbf{F}\cdot d\mathbf{r}$ is zero.

**Case 2: $C$ Does Encompass the Origin**

In this case, the region enclosed by $C$ is not simply connected because this region contains a hole at the origin. Let $C_1$ be a circle of radius $a$ centered at the origin so that $C_1$ is entirely inside the region enclosed by $C$ (see the figure below). Give $C_1$ a clockwise orientation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A closed curve C, traced counterclockwise, that winds around the origin through all four quadrants. Inside it is a circle C1 centered at the origin and traced clockwise.","xMin":-5.5,"xMax":6.5,"yMin":-3.5,"yMax":4.3,"unit":38,"grid":false,"tickLabels":false,"parametric":[{"x":"0.413+3.989cos(t)-3.105sin(t)+0.233cos(2t)+0.138sin(2t)+0.007cos(3t)-0.425sin(3t)-0.146cos(4t)-0.195sin(4t)-0.069cos(5t)+0.130sin(5t)+0.106cos(6t)-0.012sin(6t)-0.012cos(7t)-0.047sin(7t)","y":"0.787+2.195cos(t)+1.912sin(t)-0.157cos(2t)-0.698sin(2t)+0.569cos(3t)-0.154sin(3t)+0.307cos(4t)+0.036sin(4t)+0.034cos(5t)-0.146sin(5t)-0.017cos(6t)-0.003cos(7t)+0.020sin(7t)","from":0,"to":"2pi","light":true,"orientation":[4.0536]}],"circles":[{"at":[0,0],"r":1.44,"from":360,"to":0,"orientation":[300]}],"points":[{"at":[0,0]}],"texts":[{"at":[1.35,0.85],"text":"C_{1}","italic":true},{"at":[1.75,-3],"text":"C","italic":true}]}
{{< /apfigure >}}

*Choose circle $C_1$ centered at the origin that is contained entirely inside $C.$*

Let $D$ be the region between $C_1$ and $C,$ and $C$ is orientated counterclockwise. By the extended version of Green’s theorem,

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}+\int_{C_1}\mathbf{F}\cdot d\mathbf{r}&=\iint_D(Q_x-P_y)\,dA\\[4pt]&=\iint_D\left(-\tfrac{y^2-x^2}{(x^2+y^2)^2}+\tfrac{y^2-x^2}{(x^2+y^2)^2}\right)dA\\[4pt]&=0,\end{aligned}$$

and therefore

$$\int_C\mathbf{F}\cdot d\mathbf{r}=-\int_{C_1}\mathbf{F}\cdot d\mathbf{r}.$$

Since $C_1$ is a specific curve, we can evaluate $\int_{C_1}\mathbf{F}\cdot d\mathbf{r}.$ Let

$$x=a\cos t,\ y=-a\sin t,\ 0\le t\le2\pi$$

be a parameterization of $C_1.$ Then,

$$\begin{aligned}\int_{C_1}\mathbf{F}\cdot d\mathbf{r}&=\int_0^{2\pi}\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\[4pt]&=\int_0^{2\pi}\left\langle-\tfrac{\sin(t)}{a},-\tfrac{\cos(t)}{a}\right\rangle\cdot\langle-a\sin(t),-a\cos(t)\rangle\,dt\\[4pt]&=\int_0^{2\pi}(\sin^2(t)+\cos^2(t))\,dt=\int_0^{2\pi}dt=2\pi.\end{aligned}$$

Therefore, $\int_C\mathbf{F}\cdot d\mathbf{r}=-2\pi.$

{{< fillin
  question="Calculate integral $\int_{\partial D}\mathbf{F}\cdot d\mathbf{r},$ where $D$ is the annulus given by the polar inequalities $2\le r\le5,$ $0\le\theta\le2\pi,$ and $\mathbf{F}(x,y)=\langle x^3,5x+e^y\sin y\rangle.$ Enter the exact value."
  answer="105\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Use the extended version of Green’s theorem."
>}}

### Student Project: Measuring Area from a Boundary: The Planimeter

Imagine you are a doctor who has just received a magnetic resonance image of your patient’s brain. The brain has a tumor. How large is the tumor? To be precise, what is the area of the region it covers in the image? The cross-section of the tumor has an irregular shape, and therefore it is unlikely that you would be able to find a set of equations or inequalities for the region and then be able to calculate its area by conventional means. You could approximate the area by chopping the region into tiny squares (a Riemann sum approach), but this method always gives an answer with some error.

Instead of trying to measure the area of the region directly, we can use a device called a *rolling planimeter* to calculate the area of the region exactly, simply by measuring its boundary. In this project you investigate how a planimeter works, and you use Green’s theorem to show the device calculates area correctly.

A rolling planimeter is a device that measures the area of a planar region by tracing out the boundary of that region. To measure the area of a region, we simply run the tracer of the planimeter around the boundary of the region. The planimeter measures the number of turns through which the wheel rotates as we trace the boundary; the area of the shape is proportional to this number of wheel turns. We can derive the precise proportionality equation using Green’s theorem. As the tracer moves around the boundary of the region, the tracer arm rotates and the roller moves back and forth (but does not rotate).

The roller is joined by a pivot to the tracer arm, which carries the wheel partway along it and has the tracer at its end. The pivot allows the tracer arm to rotate. The roller itself does not rotate; it only moves back and forth. Notice that the wheel cannot turn if the planimeter is moving back and forth with the tracer arm perpendicular to the roller.

Let $C$ denote the boundary of region $D,$ the area to be calculated. As the tracer traverses curve $C,$ assume the roller moves along the $y$-axis (since the roller does not rotate, one can assume it moves along a straight line). Use the coordinates $(x,y)$ to represent points on boundary $C,$ and coordinates $(0,Y)$ to represent the position of the pivot. As the planimeter traces $C,$ the pivot moves along the $y$-axis while the tracer arm rotates on the pivot.

Watch a [short animation](http://www.openstax.org/l/20_planimeter) of a planimeter in action.

Begin the analysis by considering the motion of the tracer as it moves from point $(x,y)$ counterclockwise to point $(x+dx,y+dy)$ that is close to $(x,y)$ (see the figure below). The pivot also moves, from point $(0,Y)$ to nearby point $(0,Y+dY).$ How much does the wheel turn as a result of this motion? To answer this question, break the motion into two parts. First, roll the pivot along the $y$-axis from $(0,Y)$ to $(0,Y+dY)$ without rotating the tracer arm. As the pivot moves from $(0,Y)$ to $(0,Y+dY),$ the tracer moves from $(x,y)$ to $(x,y+dY),$ and the tracer arm maintains a constant angle $\phi$ with the positive $y$-axis. Second, rotate the tracer arm by an angle $d\theta$ without moving the roller. Now the tracer is at point $(x+dx,y+dy).$ Let $l$ be the distance from the pivot to the wheel and let $L$ be the distance from the pivot to the tracer (the length of the tracer arm).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A region D with an irregular boundary, mostly in the first quadrant. Two points Y and Y + dY are marked on the y-axis below it; Y is the pivot. A line of length L runs from Y to the point (x, y) on the boundary, the tracer, and a small rectangle across it, outside D and at distance l from Y, is the wheel. A parallel line runs from Y + dY to (x, y + dY). A third line runs from Y + dY to (x + dx, y + dy), farther along the boundary. The angle at Y between the y-axis and the first line is ϕ, and the angle at Y + dY between the other two lines is dθ.","xMin":-3.2,"xMax":8.6,"yMin":-1.2,"yMax":10.6,"unit":40,"grid":false,"tickLabels":false,"parametric":[{"x":"2.995+2.287t-0.405t^2+3.578t^3-6.671t^4+3.263t^5","y":"4.298-0.022t+1.631t^2-2.103t^3+2.162t^4-0.730t^5","from":0,"to":1,"light":true},{"x":"5.048+1.845t+2.938t^2-22.200t^3+28.660t^4-11.094t^5","y":"5.236+1.929t+0.994t^2-2.840t^3+3.743t^4-1.604t^5","from":0,"to":1,"light":true},{"x":"5.197+0.291t-2.641t^2-3.013t^3+7.542t^4-3.583t^5","y":"7.458+2.351t-1.103t^2+1.492t^3-1.817t^4+0.775t^5","from":0,"to":1,"light":true},{"x":"3.792-2.077t-3.079t^2+7.670t^3-8.108t^4+2.969t^5","y":"9.156+1.433t+0.303t^2-1.470t^3-0.111t^4+0.503t^5","from":0,"to":1,"light":true},{"x":"1.168-2.809t+0.977t^2-2.603t^3+3.114t^4-1.105t^5","y":"9.813-0.304t+0.250t^2-3.171t^3+3.535t^4-1.423t^5","from":0,"to":1,"light":true},{"x":"-1.258-1.485t+0.591t^2+7.470t^3-8.652t^4+2.893t^5","y":"8.700-1.967t-1.681t^2+4.135t^3-3.078t^4+0.807t^5","from":0,"to":1,"light":true},{"x":"-0.441+1.962t+0.018t^2+3.176t^3-5.379t^4+2.236t^5","y":"6.916-1.201t+0.326t^2+3.728t^3-6.818t^4+2.943t^5","from":0,"to":1,"light":true},{"x":"1.571+1.188t-0.371t^2-1.333t^3+3.857t^4-1.917t^5","y":"5.894-1.921t+0.034t^2-2.826t^3+5.270t^4-2.155t^5","from":0,"to":1,"light":true}],"segments":[{"from":[0,1.44],"to":[5.1499,7.1592]},{"from":[0,2.1423],"to":[5.1499,7.8615]},{"from":[0,2.1423],"to":[4.8499,8.2833]},{"from":[3.05,2.55],"to":[2.2527,3.314],"arrows":"end"},{"from":[1.15,0.55],"to":[0.2,1.3],"arrows":"end"},{"from":[6.2,6.05],"to":[5.3099,6.9792],"arrows":"end"}],"polylines":[{"through":[[1.6358,3.7349],[2.1114,3.3066],[2.2453,3.4552],[1.7697,3.8835],[1.6358,3.7349]]}],"circles":[{"at":[0,1.44],"r":0.6,"from":47.9981,"to":90},{"at":[0,2.1423],"r":6.7,"from":47.9981,"to":51.6997}],"points":[{"at":[0,1.44]},{"at":[0,2.1423]},{"at":[5.1499,7.1592]},{"at":[5.1499,7.8615]},{"at":[4.8499,8.2833]}],"yMarks":[{"at":1.44,"label":"Y"},{"at":2.1423,"label":"Y + dY"}],"texts":[{"at":[5.1499,7.1592],"text":"(\\mathit{x}, \\mathit{y})","dx":11,"dy":6},{"at":[5.1499,7.8615],"text":"(\\mathit{x}, \\mathit{y} + \\mathit{dY})","dx":11,"dy":4},{"at":[4.8499,8.2833],"text":"(\\mathit{x} + \\mathit{dx}, \\mathit{y} + \\mathit{dy})","dx":11,"dy":-3},{"at":[6.2,6.05],"text":"Tracer","dx":2,"dy":13},{"at":[3.05,2.55],"text":"Wheel","dx":0,"dy":14},{"at":[1.15,0.55],"text":"Pivot","dx":4,"dy":6},{"at":[-0.75,6.3],"text":"D","italic":true},{"at":[2.2,5.55],"text":"L","italic":true},{"at":[1.05,2.1],"text":"l","italic":true},{"at":[0.28,2.12],"text":"ϕ","italic":true},{"at":[3.35,7.55],"text":"\\mathit{dθ}"}]}
{{< /apfigure >}}

*Mathematical analysis of the motion of the planimeter.*

1. Explain why the total distance through which the wheel rolls in the small motion just described is $\sin\phi\,dY+l\,d\theta=\tfrac{x}{L}\,dY+l\,d\theta.$
2. Show that $\int_Cd\theta=0.$
3. Use step 2 to show that the total rolling distance of the wheel as the tracer traverses curve $C$ is

   Total wheel roll $=\tfrac{1}{L}\int_Cx\,dY.$

   Now that you have an equation for the total rolling distance of the wheel, connect this equation to Green’s theorem to calculate area $D$ enclosed by $C.$
4. Show that $x^2+(y-Y)^2=L^2.$
5. Assume the orientation of the planimeter is as shown in the figure above. Explain why $Y\le y,$ and use this inequality to show there is a unique value of $Y$ for each point $(x,y){:}$ $Y=y-\sqrt{L^2-x^2}.$
6. Use step 5 to show that $dY=dy+\tfrac{x}{\sqrt{L^2-x^2}}\,dx.$
7. Use Green’s theorem to show that $\int_C\tfrac{x}{\sqrt{L^2-x^2}}\,dx=0.$
8. Use step 7 to show that the total wheel roll is

   Total wheel roll $=\tfrac{1}{L}\int_Cx\,dy.$

   It took a bit of work, but this equation says that the variable of integration $Y$ in step 3 can be replaced with $y.$
9. Use Green’s theorem to show that the area of $D$ is $\int_Cx\,dy.$ The logic is similar to the logic used to show that the area of $D=\tfrac{1}{2}\int_C-y\,dx+x\,dy.$
10. Conclude that the area of $D$ equals the length of the tracer arm multiplied by the total rolling distance of the wheel.

You now know how a planimeter works and you have used Green’s theorem to justify that it works. To calculate the area of a planar region $D,$ use a planimeter to trace the boundary of the region. The area of the region is the length of the tracer arm multiplied by the distance the wheel rolled.

## Key concepts

- Green’s theorem relates the integral over a connected region to an integral over the boundary of the region. Green’s theorem is a version of the Fundamental Theorem of Calculus in one higher dimension.
- Green’s Theorem comes in two forms: a circulation form and a flux form. In the circulation form, the integrand is $\mathbf{F}\cdot\mathbf{T}.$ In the flux form, the integrand is $\mathbf{F}\cdot\mathbf{N}.$
- Green’s theorem can be used to transform a difficult line integral into an easier double integral, or to transform a difficult double integral into an easier line integral.
- A vector field is source free if it has a stream function. The flux of a source-free vector field across a closed curve is zero, just as the circulation of a conservative vector field across a closed curve is zero.

## Key equations

| Name | Equation |
|---|---|
| Green’s theorem, circulation form | $\int_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA,$ where $C$ is the boundary of $D$ |
| Green’s theorem, flux form | $\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D(P_x+Q_y)\,dA$ |
| Green’s theorem, extended version | $\int_{\partial D}\mathbf{F}\cdot d\mathbf{r}=\iint_D(Q_x-P_y)\,dA$ |

## Key terms

- **Green’s theorem** — relates the integral over a connected region to an integral over the boundary of the region
- **stream function** — if $\mathbf{F}=\langle P,Q\rangle$ is a source-free vector field, then stream function $g$ is a function such that $P=g_y$ and $Q=-g_x$

## Practice

### Apply the circulation form of Green’s theorem

{{< fillin
  question="Evaluate the line integral by applying Green’s theorem: $\int_C2xy\,dx+(x+y)\,dy,$ where $C$ is the boundary of the region lying between the graphs of $y=0$ and $y=4-x^2$ oriented in the counterclockwise direction. Enter the exact value."
  answer="\frac{32}{3}"
  answerForm="decimal-or-fraction"
  hint="Find $Q_x-P_y,$ then integrate it over the region between the $x$-axis and the parabola."
>}}

{{< fillin
  question="Evaluate the line integral by applying Green’s theorem: $\int_C\sin x\cos y\,dx+(xy+\cos x\sin y)\,dy,$ where $C$ is the boundary of the region lying between the graphs of $y=x$ and $y=\sqrt{x}$ oriented in the counterclockwise direction. Enter the exact value."
  answer="\frac{1}{12}"
  answerForm="decimal-or-fraction"
  hint="Find $Q_x-P_y$ and simplify it before you set up the double integral."
>}}

{{< fillin
  question="Evaluate the line integral by applying Green’s theorem: $\int_C(-y\,dx+x\,dy),$ where $C$ consists of line segment $C_1$ from $(-1,0)$ to $(1,0),$ followed by the semicircular arc $C_2$ from $(1,0)$ back to $(-1,0),$ oriented in the counterclockwise direction. Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  hint="When $Q_x-P_y$ is a constant, the double integral is that constant times an area."
>}}

*Source note:* The source does not say whether the arc lies above or below the $x$-axis. The direction is added because it settles that, and the sign of the integral depends on it.

{{< fillin
  question="Use Green’s theorem to evaluate $\int_Cy^3\,dx-x^3y^2\,dy,$ where $C$ is the positively oriented circle of radius $2$ centered at the origin. Enter the exact value."
  answer="-20\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Convert the double integral of $Q_x-P_y$ to polar coordinates, and integrate its two terms separately."
>}}

{{< fillin
  question="Use Green’s theorem to calculate $\int_C-x^2y\,dx+xy^2\,dy,$ where $C$ is a circle of radius $2$ centered at the origin and oriented in the counterclockwise direction. Enter the exact value."
  answer="8\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find $Q_x-P_y,$ then use polar coordinates."
>}}

{{< fillin
  question="Use Green’s theorem to find the area of the region bounded by hypocycloid $\mathbf{r}(t)=\cos^3(t)\,\mathbf{i}+\sin^3(t)\,\mathbf{j}.$ The curve is parameterized by $t\in[0,2\pi].$ Enter the exact value."
  answer="\frac{3\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  hint="Write the area as a line integral, substitute the parameterization, and factor the integrand before you integrate."
>}}

{{< fillin
  question="Use Green’s theorem to find the area of one loop of a four-leaf rose $r=3\sin2\theta.$ Enter the exact value."
  answer="\frac{9\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  hint="$x\,dy-y\,dx=r^2\,d\theta.$ Find where one loop starts and ends."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded teardrop-shaped region, symmetric about the x-axis. Its boundary is rounded where it meets the x-axis at the origin and comes to a point at x = 3.","xMin":-0.75,"xMax":3.75,"yMin":-1.25,"yMax":1.25,"unit":88,"grid":false,"tickLabels":true,"tickStep":0.5,"parametric":[{"x":"t^2","y":"t^3/3-t","from":"-sqrt(3)","to":"sqrt(3)","light":true}],"areas":[{"parametric":{"x":"t^2","y":"t^3/3-t","from":"-sqrt(3)","to":"sqrt(3)","light":true}}]}
{{< /apfigure >}}

{{< fillin
  question="Use Green’s theorem to find the area of the region shown in the graph above, enclosed by curve $\mathbf{r}(t)=t^2\,\mathbf{i}+\left(\tfrac{t^3}{3}-t\right)\mathbf{j},$ $-\sqrt{3}\le t\le\sqrt{3}.$ Enter the exact value."
  answer="\frac{8\sqrt{3}}{5}"
  answerForm="exact"
  hint="Write the area as a line integral in $t.$ An area is positive, so check which way the curve is traced. After typing a square root, press the right-arrow key before typing what follows it."
>}}

{{< fillin
  question="Evaluate $\int_C(x^2y-2xy+y^2)\,ds,$ where $C$ is the boundary of the unit square $0\le x\le1,$ $0\le y\le1,$ traversed counterclockwise."
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  hint="This integral is with respect to arc length. Work along the four sides one at a time; on each side, one of the variables is constant."
>}}

*Source note:* The source tells the reader to replace $ds$ by $dx+dy.$ That sentence is left out: along a side traversed in the negative direction, $dx+dy$ is negative, and an element of arc length is not.

{{< fillin
  question="Use Green’s theorem to calculate the work done by force $\mathbf{F}(x,y)=(x^{3/2}-3y)\,\mathbf{i}+(6x+5\sqrt{y})\,\mathbf{j}$ on a particle that is moving counterclockwise around closed path $C,$ the boundary of a triangle with vertices $(0,0),$ $(5,0),$ and $(0,5).$"
  answer="\frac{225}{2}"
  answerForm="decimal-or-fraction"
  hint="Find $Q_x-P_y$ first, and compare it with the area of the triangle."
>}}

{{< fillin
  question="A particle starts at point $(-2,0),$ moves along the $x$-axis to $(2,0),$ and then travels along semicircle $y=\sqrt{4-x^2}$ to the starting point. Use Green’s theorem to find the work done on this particle by force field $\mathbf{F}(x,y)=x\,\mathbf{i}+(x^3+3xy^2)\,\mathbf{j}.$ Enter the exact value."
  answer="12\pi"
  answerForm="evaluated-trig radians single-term"
  hint="The path encloses half of a disk. Describe it in polar coordinates."
>}}

{{< fillin
  question="Use Green’s theorem to find the work done by force field $\mathbf{F}(x,y)=(3y-4x)\,\mathbf{i}+(4x-y)\,\mathbf{j}$ when an object moves once counterclockwise around ellipse $4x^2+y^2=4.$ Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Write the ellipse in the form $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$ to find the area it encloses."
>}}

{{< fillin
  question="Use Green’s theorem to evaluate line integral $\int_Cy^2\,dx+x^2\,dy,$ where $C$ is the boundary of a triangle with vertices $(0,0),$ $(1,1),$ and $(1,0),$ with the counterclockwise orientation. Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  hint="Sketch the triangle, and write its upper side as a function of $x$ for the limits on $y.$"
>}}

{{< fillin
  question="Use Green’s theorem to evaluate line integral $\int_C\sqrt{1+x^3}\,dx+2xy\,dy$ where $C$ is a triangle with vertices $(0,0),$ $(1,0),$ and $(1,3)$ oriented clockwise."
  answer="-3"
  answerForm="decimal"
  hint="Green’s theorem is stated for a counterclockwise curve. Decide how this orientation changes it."
>}}

{{< fillin
  question="Use Green’s theorem to evaluate line integral $\int_C(3y-e^{\sin x})\,dx+(7x+\sqrt{y^4+1})\,dy$ where $C$ is circle $x^2+y^2=9$ oriented in the counterclockwise direction. Enter the exact value."
  answer="36\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Two of the four terms drop out of $Q_x-P_y.$"
>}}

{{< fillin
  question="Let $C$ be a triangular closed curve from $(0,0)$ to $(1,0)$ to $(1,1)$ and finally back to $(0,0).$ Let $\mathbf{F}(x,y)=4y\,\mathbf{i}+6x^2\,\mathbf{j}.$ Use Green’s theorem to evaluate $\int_C\mathbf{F}\cdot d\mathbf{r}.$"
  answer="2"
  answerForm="decimal"
  hint="Integrate $Q_x-P_y$ over the triangle, with $y$ running from the $x$-axis up to the slanted side."
>}}

{{< fillin
  question="Use Green’s theorem to evaluate $\int_Cxy\,dx+x^3y^3\,dy,$ where $C$ is a triangle with vertices $(0,0),$ $(1,0),$ and $(1,2)$ with positive orientation. Enter the exact value."
  answer="\frac{22}{21}"
  answerForm="decimal-or-fraction"
  hint="Find the equation of the slanted side, and integrate first with respect to $y.$"
>}}

{{< fillin
  question="Let $C$ be the boundary of square $0\le x\le\pi,$ $0\le y\le\pi,$ traversed counterclockwise. Use Green’s theorem to find $\int_C\sin(x+y)\,dx+\cos(x+y)\,dy.$"
  answer="4"
  answerForm="decimal"
  hint="Both terms of $Q_x-P_y$ are functions of $x+y.$ Integrate one variable at a time."
>}}

{{< fillin
  question="Use Green’s theorem to evaluate integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y)=(xy^2)\,\mathbf{i}+x\,\mathbf{j},$ and $C$ is a unit circle oriented in the counterclockwise direction. Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Split the double integral of $Q_x-P_y$ into two, and use the symmetry of the disk on the term that has both variables."
>}}

{{< fillin
  question="Let $C$ be unit circle $x^2+y^2=1$ traversed once counterclockwise. Evaluate $\int_C[-y^3+\sin(xy)+xy\cos(xy)]\,dx+[x^3+x^2\cos(xy)]\,dy.$ Round to four decimal places."
  answer="4.7124"
  answerForm="decimal"
  hint="Work out $P_y$ and $Q_x$ with the product rule and the chain rule, and look for terms that cancel when you subtract."
>}}

{{< fillin
  question="Consider region $R$ bounded by parabolas $y=x^2$ and $x=y^2.$ Let $C$ be the boundary of $R$ oriented counterclockwise. Use Green’s theorem to evaluate $\int_C\left(y+e^{\sqrt{x}}\right)dx+(2x+\cos(y^2))\,dy.$ Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  hint="Find $Q_x-P_y,$ then find where the two parabolas meet to set the limits."
>}}

### Apply the flux form of Green’s theorem

{{< fillin
  question="Use Green’s theorem to calculate the outward flux of $\mathbf{F}=-x\,\mathbf{i}+2y\,\mathbf{j}$ over a square with corners $(\pm1,\pm1),$ where the unit normal is outward pointing and oriented in the counterclockwise direction."
  answer="4"
  answerForm="decimal"
  hint="The flux form uses the sum $P_x+Q_y.$"
>}}

{{< multiplechoice
  question="Is the function $f(x,y)=xy$ harmonic?"
  answer="harmonic"
  hint="Find both second partial derivatives, $f_{xx}$ and $f_{yy},$ and test them in Laplace’s equation."
>}}
harmonic
not harmonic
{{< /multiplechoice >}}

{{< fillin
  question="Use Green’s theorem to find the flux of field $\mathbf{F}=-x\,\mathbf{i}+y\,\mathbf{j}$ across $x^2+y^2=16$ oriented in the counterclockwise direction."
  answer="0"
  answerForm="decimal"
  hint="Decide which form of Green’s theorem a flux calls for, and which partial derivatives it uses."
>}}

### Calculate circulation and flux on more general regions

{{< fillin
  question="Use Green’s theorem to evaluate line integral $\int_Cxe^{-2x}\,dx+(x^4+2x^2y^2)\,dy,$ where $C$ is the boundary of the region between circles $x^2+y^2=1$ and $x^2+y^2=4,$ and is a positively oriented curve."
  answer="0"
  answerForm="decimal"
  hint="Integrate $Q_x-P_y$ over the ring between the circles, in polar coordinates."
>}}

{{< fillin
  question="Use Green’s theorem to find the area between ellipse $\tfrac{x^2}{9}+\tfrac{y^2}{4}=1$ and circle $x^2+y^2=25.$ Enter the exact value."
  answer="19\pi"
  answerForm="evaluated-trig radians single-term"
  hint="The region has a hole. Its boundary is the circle traced counterclockwise and the ellipse traced clockwise."
>}}

{{< fillin
  question="Let $\mathbf{F}(x,y)=\left(\cos(x^5)-\tfrac{1}{3}y^3\right)\mathbf{i}+\tfrac{1}{3}x^3\,\mathbf{j}.$ Find the counterclockwise circulation $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $C$ is a curve consisting of the line segment joining $(-2,0)$ and $(-1,0),$ half circle $y=\sqrt{1-x^2},$ the line segment joining $(1,0)$ and $(2,0),$ and half circle $y=\sqrt{4-x^2}.$ Enter the exact value."
  answer="\frac{15\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Sketch the region the four pieces enclose, and describe it in polar coordinates."
>}}

*Source note:* The source closes a parenthesis after $\cos(x^5),$ so that $\mathbf{i}$ multiplies only the second term. Both terms belong to the first component.

{{< fillin
  question="Use Green’s theorem to evaluate $\int_C\tfrac{x\,dx+y\,dy}{x^2+y^2},$ where $C$ is any piecewise, smooth simple closed curve enclosing the origin, traversed counterclockwise."
  answer="0"
  answerForm="decimal"
  hint="The field is not defined at the origin. Compare $C$ with a small circle around the origin, as in the last worked example."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.4: Green’s Theorem](https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The arrows of the vector fields stand on a coarser grid than the source’s, and in the figures of the first two worked examples and of the triangle they show direction only, all with one length. The outlines of the curves drawn freehand, and the graph of $F'(x),$ are redrawn from formulas fitted to the source’s; that graph has the name it has in the text, with a note in place. In the figure for the circulation form, one arrow is drawn at each of three points in the place of two, with a new label, and the label of the gradient field and the letters on the region with three holes are corrected, each with a note in place. A source figure with two panels is drawn as separate figures, and the arrow between the two drawings of the annulus is left out. In the figures of the first two worked examples, the corners of the rectangle are marked and the circle has arrowheads. In the figure of the planimeter, the angles are labeled without leader arrows, and the wheel is a small rectangle nearer the pivot. The brain scan and the drawings of a planimeter are omitted: the sentences that point to them are reworded, the words of the planimeter’s caption stand in the text, and a sentence is added that says how its parts are joined. Cross-references to numbered examples, figures, and equations are reworded to name what they point to. The condition on the partial derivatives in the circulation form of the theorem, the boundary in the extended flux form, and the curves allowed in the example on a field that is not defined at the origin are corrected, each with a note in place, and the condition in the flux form names the boundary too. In the flux across a triangle, the name of the curve and a sign are corrected, and in the example on Laplace’s equation, a letter and the variable of a derivative, each with a note in place. The word “simply” before “closed” in the first paragraph, the tenses in a sentence on a path along part of a boundary, a stray period, a hyphen in the caption of the level curves, and a missing word in the first step of the project are corrected, a vector in the example on water flow is written in angle brackets, all double integrals are written with one sign, two long calculations are broken over more lines, and parentheses are added around integrands that are sums. Each checkpoint is an interactive component. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, and the technology marker and the instruction to use a computer algebra system are dropped. An orientation is added to the exercise on a line segment and a semicircular arc, and an instruction about $ds$ is left out of the exercise on the unit square, each with a note in place. In the exercise on two half circles, a parenthesis is moved so that it closes the whole first component, with a note in place. The hint of the exercise on the rose is lengthened, and the graph of the teardrop-shaped region stands above its exercise, whose question now points to it. A sentence on typing after a square root is added to the hint of that exercise. One question is written for this page from the section’s own text. Instructions on the form of an answer, and hints for the practice exercises, are added.</small>
