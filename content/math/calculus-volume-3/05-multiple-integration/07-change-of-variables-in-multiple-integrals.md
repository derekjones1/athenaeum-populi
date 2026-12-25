---
title: Change of Variables in Multiple Integrals
description: >-
  Planar transformations and their images, one-to-one transformations and inverses, the Jacobian, and changing variables in double and triple integrals — adapted from OpenStax Calculus Volume 3, Section 5.7.
source_section: "5.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the image of a region under a given transformation of variables.
- Compute the Jacobian of a given transformation.
- Evaluate a double integral using a change of variables.
- Evaluate a triple integral using a change of variables.
{{< /callout >}}

Recall from [Substitution Rule](/math/calculus-volume-2/01-integration/05-substitution/) the method of integration by substitution. When evaluating an integral such as $\int_2^3 x(x^2-4)^5\,dx,$ we substitute $u=g(x)=x^2-4.$ Then $du=2x\,dx$ or $x\,dx=\tfrac{1}{2}du$ and the limits change to $u=g(2)=2^2-4=0$ and $u=g(3)=9-4=5.$ Thus the integral becomes $\int_0^5\tfrac{1}{2}u^5\,du$ and this integral is much simpler to evaluate. In other words, when solving integration problems, we make appropriate substitutions to obtain an integral that becomes much simpler than the original integral.

We also used this idea when we transformed double integrals in rectangular coordinates to polar coordinates and transformed triple integrals in rectangular coordinates to cylindrical or spherical coordinates to make the computations simpler. More generally,

$$\int_a^b f(x)\,dx=\int_c^d f(g(u))g'(u)\,du,$$

where $x=g(u),$ $dx=g'(u)\,du,$ and $u=c$ and $u=d$ satisfy $c=g^{-1}(a)$ and $d=g^{-1}(b).$

A similar result occurs in double integrals when we substitute $x=h(r,\theta)=r\cos\theta,$ $y=g(r,\theta)=r\sin\theta,$ and $dA=dx\,dy=r\,dr\,d\theta.$ Then we get

$$\iint_R f(x,y)\,dA=\iint_S f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$$

where the domain $R$ is replaced by the domain $S$ in polar coordinates. Generally, the function that we use to change the variables to make the integration simpler is called a **transformation** or mapping.

## Planar Transformations

A **planar transformation** $T$ is a function that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables. Both $G$ and $R$ are subsets of $\mathbb{R}^2.$ For example, the following figures show a region $G$ in the $uv$-plane transformed into a region $R$ in the $xy$-plane by the change of variables $x=g(u,v)$ and $y=h(u,v),$ or sometimes we write $x=x(u,v)$ and $y=y(u,v).$ We shall typically assume that each of these functions has continuous first partial derivatives, which means $g_u,$ $g_v,$ $h_u,$ and $h_v$ exist and are also continuous. The need for this requirement will become clear soon.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The Cartesian u v‐plane with a shaded region G shaped like a square with rounded corners. The v-axis runs through its left part. A point inside G is labeled (u, v).","xMin":-1.4,"xMax":5.4,"yMin":-1.4,"yMax":4.4,"unit":37.5,"xLabel":"u","yLabel":"v","grid":false,"tickLabels":false,"functions":[{"f":"3.29+sqrt(0.25-((abs(x-0.945)-1.085+abs(abs(x-0.945)-1.085))/2)^2)","from":-0.64,"to":2.53,"arrows":false},{"f":"1.147-sqrt(0.25-((abs(x-0.945)-1.085+abs(abs(x-0.945)-1.085))/2)^2)","from":-0.64,"to":2.53,"arrows":false}],"segments":[{"from":[-0.64,1.147],"to":[-0.64,3.29]},{"from":[2.53,1.147],"to":[2.53,3.29]}],"areas":[{"top":{"function":{"f":"3.29+sqrt(0.25-((abs(x-0.945)-1.085+abs(abs(x-0.945)-1.085))/2)^2)"}},"bottom":{"function":{"f":"1.147-sqrt(0.25-((abs(x-0.945)-1.085+abs(abs(x-0.945)-1.085))/2)^2)"}},"from":-0.64,"to":2.53}],"points":[{"at":[1,3]}],"texts":[{"at":[1.14,2.92],"text":"(\\mathit{u}, \\mathit{v})","anchor":"start"},{"at":[-0.34,2.1],"text":"G","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=g(u,v),$ $y=h(u,v)$ takes this region to the next one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The Cartesian x y‐plane with a shaded bean-shaped region R. The y-axis runs through its left part. A point inside R is labeled (x, y).","xMin":-1.4,"xMax":5.4,"yMin":-1.4,"yMax":4.4,"unit":37.5,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"parametric":[{"x":"1.4638-2.1049cos(1t)-0.103sin(1t)-0.0133cos(2t)-0.1299cos(3t)-0.0265sin(3t)-0.014cos(5t)","y":"2.5605+0.0224cos(1t)-1.2277sin(1t)-0.0993cos(2t)+0.035sin(2t)-0.18sin(3t)+0.047cos(4t)-0.0208sin(4t)+0.023cos(5t)","from":0,"to":"2pi","light":true}],"areas":[{"parametric":{"x":"1.4638-2.1049cos(1t)-0.103sin(1t)-0.0133cos(2t)-0.1299cos(3t)-0.0265sin(3t)-0.014cos(5t)","y":"2.5605+0.0224cos(1t)-1.2277sin(1t)-0.0993cos(2t)+0.035sin(2t)-0.18sin(3t)+0.047cos(4t)-0.0208sin(4t)+0.023cos(5t)","from":0,"to":"2pi","light":true}}],"points":[{"at":[1,3]}],"texts":[{"at":[1.14,2.92],"text":"(\\mathit{x}, \\mathit{y})","anchor":"start"},{"at":[-0.34,2.35],"text":"R","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The transformation of a region $G$ in the $uv$-plane into a region $R$ in the $xy$-plane.*

{{< callout type="info" >}}
**Definition.** A transformation $T\text{:}\ G\to R,$ defined as $T(u,v)=(x,y),$ is said to be a **one-to-one transformation** if no two points map to the same image point.
{{< /callout >}}

To show that $T$ is a one-to-one transformation, we assume $T(u_1,v_1)=T(u_2,v_2)$ and show that as a consequence we obtain $(u_1,v_1)=(u_2,v_2).$ If the transformation $T$ is one-to-one in the domain $G,$ then the inverse $T^{-1}$ exists with the domain $R$ such that $T^{-1}\circ T$ and $T\circ T^{-1}$ are identity functions.

The preceding figures show the mapping $T(u,v)=(x,y)$ where $x$ and $y$ are related to $u$ and $v$ by the equations $x=g(u,v)$ and $y=h(u,v).$ The region $G$ is the domain of $T$ and the region $R$ is the range of $T,$ also known as the *image* of $G$ under the transformation $T.$

### Example: Determining How the Transformation Works

Suppose a transformation $T$ is defined as $T(r,\theta)=(x,y)$ where $x=r\cos\theta,$ $y=r\sin\theta.$ Find the image of the polar rectangle $G=\{(r,\theta)\mid0<r\le1,0\le\theta\le\pi/2\}$ in the $r\theta$-plane to a region $R$ in the $xy$-plane. Show that $T$ is a one-to-one transformation in $G$ and find $T^{-1}(x,y).$

**Solution**

Since $r$ varies from $0$ to $1$ in the $r\theta$-plane, we have a circular disc of radius $0$ to $1$ in the $xy$-plane. Because $\theta$ varies from $0$ to $\pi/2$ in the $r\theta$-plane, we end up getting a quarter circle of radius $1$ in the first quadrant of the $xy$-plane (see the following figures). Hence $R$ is a quarter circle bounded by $x^2+y^2=1$ in the first quadrant.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The r θ‐plane with a shaded rectangle G from r = 0 to r = 1 and from θ = 0 to θ = π/2. Two vertical lines and two horizontal lines cut it, and the small rectangle where the two strips cross is shaded darker.","xMin":-0.5,"xMax":1.8,"yMin":-0.7853981633974483,"yMax":2.2776546738526,"xUnit":112,"yUnit":71.30141450516912,"xLabel":"r","yLabel":"θ","grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false}],"yMarks":[{"at":1.5708,"label":"\\frac{π}{2}","italic":false}],"segments":[{"from":[0,1.5708],"to":[1,1.5708]},{"from":[1,0],"to":[1,1.5708]},{"from":[0.42,0],"to":[0.42,1.5708]},{"from":[0.59,0],"to":[0.59,1.5708]},{"from":[0,0.2618],"to":[1,0.2618]},{"from":[0,0.7854],"to":[1,0.7854]}],"areas":[{"top":1.5708,"bottom":0,"from":0,"to":1},{"top":0.7854,"bottom":0.2618,"from":0.42,"to":0.59},{"top":0.7854,"bottom":0.2618,"from":0.42,"to":0.59}],"texts":[{"at":[0.8,1.14],"text":"G","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=r\cos\theta,$ $y=r\sin\theta$ takes this rectangle to the next region.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The x y‐plane with a shaded quarter disk R of radius 1 in the first quadrant. The ray θ = 0 lies on the x-axis and the ray θ = π/2 on the y-axis. Two rays from the origin and two arcs cut the quarter disk, and the small polar rectangle where the two strips cross is shaded darker.","xMin":-0.5,"xMax":1.8,"yMin":-0.5,"yMax":1.45,"unit":112,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"1","italic":false}],"yMarks":[{"at":1,"label":"1","italic":false}],"circles":[{"at":[0,0],"r":1,"from":0,"to":90},{"at":[0,0],"r":0.42,"from":0,"to":90},{"at":[0,0],"r":0.59,"from":0,"to":90}],"segments":[{"from":[0,0],"to":[0.9659,0.2588]},{"from":[0,0],"to":[0.7071,0.7071]}],"areas":[{"parametric":{"x":"1*cos(t)","y":"1*sin(t)","from":0,"to":"pi/2"},"toPole":true},{"parametric":{"x":"0.59*cos(t)","y":"0.59*sin(t)","from":"pi/12","to":"pi/4"},"inner":{"x":"0.42*cos(t)","y":"0.42*sin(t)","from":"pi/12","to":"pi/4"}},{"parametric":{"x":"0.59*cos(t)","y":"0.59*sin(t)","from":"pi/12","to":"pi/4"},"inner":{"x":"0.42*cos(t)","y":"0.42*sin(t)","from":"pi/12","to":"pi/4"}}],"texts":[{"at":[0.34,0.72],"text":"R","italic":true,"anchor":"middle"},{"at":[0.07,1.17],"text":"\\mathit{θ} = \\frac{π}{2}","anchor":"start"},{"at":[1.07,0.1],"text":"\\mathit{θ} = 0","anchor":"start"}]}
{{< /apfigure >}}

*A rectangle in the $r\theta$-plane is mapped into a quarter circle in the $xy$-plane.*

*Source note:* The source draws the strips of $R$ at other radii and angles than the strips of $G.$ Here they are the images of the strips of $G,$ at the same radii and angles.

In order to show that $T$ is a one-to-one transformation, assume $T(r_1,\theta_1)=T(r_2,\theta_2)$ and show as a consequence that $(r_1,\theta_1)=(r_2,\theta_2).$ In this case, we have

$$\begin{aligned}T(r_1,\theta_1)&=T(r_2,\theta_2),\\[4pt](x_1,y_1)&=(x_2,y_2),\\[4pt](r_1\cos\theta_1,r_1\sin\theta_1)&=(r_2\cos\theta_2,r_2\sin\theta_2),\\[4pt]r_1\cos\theta_1&=r_2\cos\theta_2,\\[4pt]r_1\sin\theta_1&=r_2\sin\theta_2.\end{aligned}$$

Dividing, we obtain

$$\begin{aligned}\tfrac{r_1\cos\theta_1}{r_1\sin\theta_1}&=\tfrac{r_2\cos\theta_2}{r_2\sin\theta_2}\\[4pt]\tfrac{\cos\theta_1}{\sin\theta_1}&=\tfrac{\cos\theta_2}{\sin\theta_2}\\[4pt]\cot\theta_1&=\cot\theta_2\\[4pt]\theta_1&=\theta_2\end{aligned}$$

since the cotangent function is a one-one function in the interval $0<\theta\le\pi/2.$ (If one of the angles is $0,$ then $r_1\sin\theta_1=r_2\sin\theta_2=0,$ so both angles are $0.$) Also, since $0<r\le1,$ we have $r_1=r_2,$ $\theta_1=\theta_2.$ Therefore, $(r_1,\theta_1)=(r_2,\theta_2)$ and $T$ is a one-to-one transformation from $G$ into $R.$

*Source note:* The source gives the interval as $0\le\theta\le\pi/2.$ The cotangent is not defined at $0,$ so the interval is corrected here and the case of a zero angle is added.

To find $T^{-1}(x,y)$ solve for $r,\theta$ in terms of $x,y.$ We already know that $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}.$ Thus $T^{-1}(x,y)=(r,\theta)$ is defined as $r=\sqrt{x^2+y^2}$ and $\theta=\tan^{-1}\left(\tfrac{y}{x}\right)$ for $x\ne0,$ and $\theta=\tfrac{\pi}{2}$ when $x=0.$

*Source note:* The source gives only the formula with $\tan^{-1}.$ It has no value on the $y$-axis, where $x=0,$ so the angle there is added.

### Example: Finding the Image under $T$

Let the transformation $T$ be defined by $T(u,v)=(x,y)$ where $x=u^2-v^2$ and $y=uv.$ Find the image of the triangle in the $uv$-plane with vertices $(0,0),$ $(0,1),$ and $(1,1).$

**Solution**

The triangle and its image are shown in the following figures. To understand how the sides of the triangle transform, call the side that joins $(0,0)$ and $(0,1)$ side $A,$ the side that joins $(0,0)$ and $(1,1)$ side $B,$ and the side that joins $(1,1)$ and $(0,1)$ side $C.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The u v‐plane with a shaded triangle whose vertices are (0, 0), (0, 1), and (1, 1). Side A lies on the v-axis, side B on the line v = u, and side C on the line v = 1.","xMin":-1.1,"xMax":1.6,"yMin":-1.2,"yMax":1.7,"xUnit":130,"yUnit":78,"xLabel":"u","yLabel":"v","grid":false,"tickLabels":true,"xTickStep":0.25,"yTickStep":0.5,"xBareTicks":[-0.75,-0.25,0.25,0.75,1.25],"segments":[{"from":[0,1],"to":[1.5,1]},{"from":[-1,-1],"to":[1.5,1.5]}],"areas":[{"top":1,"bottom":{"line":{"slope":1}},"from":0,"to":1}],"texts":[{"at":[-0.09,0.68],"text":"A","italic":true,"anchor":"middle"},{"at":[0.65,0.33],"text":"B","italic":true,"anchor":"middle"},{"at":[0.5,1.12],"text":"C","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=u^2-v^2,$ $y=uv$ takes this triangle to the next region.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The x y‐plane with a shaded region in the second quadrant bounded by the x-axis from (−1, 0) to the origin, marked A′, the y-axis from the origin to (0, 1), marked B′, and the curve x = y² − 1 from (−1, 0) up to (0, 1), marked C′. The curve goes on to the right past (0, 1).","xMin":-1.12,"xMax":1.15,"yMin":0,"yMax":1.5,"xUnit":140,"yUnit":175,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xTickStep":0.25,"yTickStep":0.2,"yTickOffset":8,"xBareTicks":[-0.75,-0.25,0.25,0.75],"functions":[{"f":"sqrt(x+1)","from":-1,"to":1,"arrows":false}],"areas":[{"top":{"function":{"f":"sqrt(x+1)"}},"from":-1,"to":0}],"texts":[{"at":[-0.49,-0.27],"text":"\\mathit{A}′","anchor":"middle"},{"at":[0.16,0.5],"text":"\\mathit{B}′","anchor":"middle"},{"at":[-0.8,0.58],"text":"\\mathit{C}′","anchor":"middle"}]}
{{< /apfigure >}}

*A triangular region in the $uv$-plane is transformed into an image in the $xy$-plane.*

For the side $A\text{:}$ $u=0,$ $0\le v\le1$ transforms to $x=-v^2,$ $y=0$ so this is the side $A'$ that joins $(-1,0)$ and $(0,0).$

For the side $B\text{:}$ $u=v,$ $0\le u\le1$ transforms to $x=0,$ $y=u^2$ so this is the side $B'$ that joins $(0,0)$ and $(0,1).$

For the side $C\text{:}$ $0\le u\le1,$ $v=1$ transforms to $x=u^2-1,$ $y=u$ (hence $x=y^2-1$) so this is the side $C'$ that makes the upper half of the parabolic arc joining $(-1,0)$ and $(0,1).$

All the points in the entire region of the triangle in the $uv$-plane are mapped inside the parabolic region in the $xy$-plane.

{{< fillin
  question="Let a transformation $T$ be defined as $T(u,v)=(x,y)$ where $x=u+v,$ $y=3v,$ on the rectangle $G=\{(u,v)\mid0\le u\le1,0\le v\le2\}$ in the $uv$-plane. Find $T^{-1}(x,y).$ Enter $T^{-1}(x,y)$ as an ordered pair in $x$ and $y.$"
  answer="(\frac{3x-y}{3},\frac{y}{3})"
  answerDisplay="$\left(\tfrac{3x-y}{3},\tfrac{y}{3}\right)$"
  hint="Follow the steps of the example on how the transformation works: solve the two equations for $u$ and $v.$"
>}}

## Jacobians

Recall that we mentioned near the beginning of this section that each of the component functions must have continuous first partial derivatives, which means that $g_u,$ $g_v,$ $h_u,$ and $h_v$ exist and are also continuous. A transformation that has this property is called a $C^1$ transformation (here $C$ denotes continuous). Let $T(u,v)=(g(u,v),h(u,v)),$ where $x=g(u,v)$ and $y=h(u,v),$ be a one-to-one $C^1$ transformation. We want to see how it transforms a small rectangular region $S,$ $\Delta u$ units by $\Delta v$ units, in the $uv$-plane (see the following figures).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The u v‐plane with a shaded rectangle S. Its lower left corner is the point (u₀, v₀), its bottom side has length Δu and lies on the line v = v₀, and its left side has length Δv and lies on the line u = u₀.","xMin":-1,"xMax":7.5,"yMin":-1,"yMax":5.5,"unit":37.5,"xLabel":"u","yLabel":"v","grid":false,"tickLabels":false,"polylines":[{"through":[[2,2],[6,2],[6,4],[2,4],[2,2]]}],"areas":[{"top":4,"bottom":2,"from":2,"to":6}],"points":[{"at":[2,2]}],"segments":[{"from":[2.95,4.45],"to":[2.02,3.02],"arrows":"end"},{"from":[5.65,1.35],"to":[5.2,1.98],"arrows":"end"}],"texts":[{"at":[3.6,4.57],"text":"\\mathit{u} = \\mathit{u}_{0}","anchor":"middle"},{"at":[6.35,0.85],"text":"\\mathit{v} = \\mathit{v}_{0}","anchor":"middle"},{"at":[4,2.85],"text":"S","italic":true,"anchor":"middle"},{"at":[1.5,2.85],"text":"Δ\\mathit{v}","anchor":"middle"},{"at":[4,1.45],"text":"Δ\\mathit{u}","anchor":"middle"},{"at":[1.8,1.55],"text":"(\\mathit{u}_{0}, \\mathit{v}_{0})","anchor":"end"}]}
{{< /apfigure >}}

The transformation $T$ takes this rectangle to the next region.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The x y‐plane with a shaded four-sided region R whose sides are curves. Its lower left corner is the point (x₀, y₀), its bottom side is the curve r(u, v₀), and its left side is the curve r(u₀, v).","xMin":-1,"xMax":7.5,"yMin":-1,"yMax":5.6,"unit":37.5,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"parametric":[{"x":"2+2.5235*t+0.2075*t^2","y":"2+1.5322*t-0.6252*t^2","from":0,"to":1,"light":true},{"x":"2.176+2.5586*t+0.2894*t^2","y":"3.733+1.828*t-0.809*t^2","from":0,"to":1,"light":true},{"x":"2-0.2538*t+0.4298*t^2","y":"2+1.7766*t-0.0436*t^2","from":0,"to":1,"light":true},{"x":"4.731-0.3077*t+0.6007*t^2","y":"2.907+1.9405*t-0.0955*t^2","from":0,"to":1,"light":true}],"areas":[{"parametric":{"x":"2-0.1269*(t+1-abs(t-1))+0.1075*(t+1-abs(t-1))^2+1.2793*(t-1+abs(t-1))+0.0724*(t-1+abs(t-1))^2","y":"2+0.8883*(t+1-abs(t-1))-0.0109*(t+1-abs(t-1))^2+0.914*(t-1+abs(t-1))-0.2022*(t-1+abs(t-1))^2","from":0,"to":2,"light":true},"inner":{"x":"2+1.2617*(t+1-abs(t-1))+0.0519*(t+1-abs(t-1))^2-0.1539*(t-1+abs(t-1))+0.1502*(t-1+abs(t-1))^2","y":"2+0.7661*(t+1-abs(t-1))-0.1563*(t+1-abs(t-1))^2+0.9702*(t-1+abs(t-1))-0.0239*(t-1+abs(t-1))^2","from":0,"to":2,"light":true}}],"points":[{"at":[2,2]}],"segments":[{"from":[1.1,4.3],"to":[1.9904,2.9639],"arrows":"end"},{"from":[2.98,1.27],"to":[3.2591,2.5914],"arrows":"end"}],"texts":[{"at":[1.1,4.6],"text":"\\mathbf{r}(\\mathit{u}_{0}, \\mathit{v})","anchor":"middle"},{"at":[3.05,0.8],"text":"\\mathbf{r}(\\mathit{u}, \\mathit{v}_{0})","anchor":"middle"},{"at":[3.25,3.2],"text":"R","italic":true,"anchor":"middle"},{"at":[1.8,1.55],"text":"(\\mathit{x}_{0}, \\mathit{y}_{0})","anchor":"end"}]}
{{< /apfigure >}}

*A small rectangle $S$ in the $uv$-plane is transformed into a region $R$ in the $xy$-plane.*

Since $x=g(u,v)$ and $y=h(u,v),$ we have the position vector $\mathbf{r}(u,v)=g(u,v)\mathbf{i}+h(u,v)\mathbf{j}$ of the image of the point $(u,v).$ Suppose that $(u_0,v_0)$ is the coordinate of the point at the lower left corner that mapped to $(x_0,y_0)=T(u_0,v_0).$ The line $v=v_0$ maps to the image curve with vector function $\mathbf{r}(u,v_0),$ and the tangent vector at $(x_0,y_0)$ to the image curve is

$$\mathbf{r}_u=g_u(u_0,v_0)\mathbf{i}+h_u(u_0,v_0)\mathbf{j}=\tfrac{\partial x}{\partial u}\mathbf{i}+\tfrac{\partial y}{\partial u}\mathbf{j}.$$

Similarly, the line $u=u_0$ maps to the image curve with vector function $\mathbf{r}(u_0,v),$ and the tangent vector at $(x_0,y_0)$ to the image curve is

$$\mathbf{r}_v=g_v(u_0,v_0)\mathbf{i}+h_v(u_0,v_0)\mathbf{j}=\tfrac{\partial x}{\partial v}\mathbf{i}+\tfrac{\partial y}{\partial v}\mathbf{j}.$$

Now, note that

$$\mathbf{r}_u=\lim_{\Delta u\to0}\tfrac{\mathbf{r}(u_0+\Delta u,v_0)-\mathbf{r}(u_0,v_0)}{\Delta u}\ \text{so}\ \mathbf{r}(u_0+\Delta u,v_0)-\mathbf{r}(u_0,v_0)\approx\Delta u\,\mathbf{r}_u.$$

Similarly,

$$\mathbf{r}_v=\lim_{\Delta v\to0}\tfrac{\mathbf{r}(u_0,v_0+\Delta v)-\mathbf{r}(u_0,v_0)}{\Delta v}\ \text{so}\ \mathbf{r}(u_0,v_0+\Delta v)-\mathbf{r}(u_0,v_0)\approx\Delta v\,\mathbf{r}_v.$$

This allows us to estimate the area $\Delta A$ of the image $R$ by finding the area of the parallelogram formed by the sides $\Delta v\,\mathbf{r}_v$ and $\Delta u\,\mathbf{r}_u.$ By using the cross product of these two vectors by adding the $\mathbf{k}$ component as $0,$ the area $\Delta A$ of the image $R$ (refer to [The Cross Product](/math/calculus-volume-3/02-vectors-in-space/04-the-cross-product/)) is approximately $\lVert\Delta u\,\mathbf{r}_u\times\Delta v\,\mathbf{r}_v\rVert=\lVert\mathbf{r}_u\times\mathbf{r}_v\rVert\Delta u\Delta v.$ In determinant form, the cross product is

$$\mathbf{r}_u\times\mathbf{r}_v=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}&0\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}&0\end{vmatrix}=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}\end{vmatrix}\mathbf{k}=\left(\tfrac{\partial x}{\partial u}\tfrac{\partial y}{\partial v}-\tfrac{\partial x}{\partial v}\tfrac{\partial y}{\partial u}\right)\mathbf{k}.$$

Since $\lVert\mathbf{k}\rVert=1,$ we have $\Delta A\approx\lVert\mathbf{r}_u\times\mathbf{r}_v\rVert\Delta u\Delta v=\left\lvert\tfrac{\partial x}{\partial u}\tfrac{\partial y}{\partial v}-\tfrac{\partial x}{\partial v}\tfrac{\partial y}{\partial u}\right\rvert\Delta u\Delta v.$

{{< callout type="info" >}}
**Definition.** The **Jacobian** of the $C^1$ transformation $T(u,v)=(g(u,v),h(u,v))$ is denoted by $J(u,v)$ and is defined by the $2\times2$ determinant

$$J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}\end{vmatrix}=\left(\tfrac{\partial x}{\partial u}\tfrac{\partial y}{\partial v}-\tfrac{\partial x}{\partial v}\tfrac{\partial y}{\partial u}\right).$$
{{< /callout >}}

Using the definition, we have

$$\Delta A\approx\lvert J(u,v)\rvert\Delta u\Delta v=\left\lvert\tfrac{\partial(x,y)}{\partial(u,v)}\right\rvert\Delta u\Delta v.$$

*Source note:* A Jacobian can be negative, and an area cannot. The source leaves the absolute value out of its approximations of $\Delta A,$ here and at the start of the next part, and prints bars around $\tfrac{\partial(x,y)}{\partial(u,v)}$ in the definition, where the determinant keeps its sign. Both are corrected here.

Note that the Jacobian is frequently denoted simply by

$$J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}.$$

Note also that

$$\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}\end{vmatrix}=\left(\tfrac{\partial x}{\partial u}\tfrac{\partial y}{\partial v}-\tfrac{\partial x}{\partial v}\tfrac{\partial y}{\partial u}\right)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}\end{vmatrix}.$$

Hence the notation $J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}$ suggests that we can write the Jacobian determinant with partials of $x$ in the first row and partials of $y$ in the second row.

### Example: Finding the Jacobian

Find the Jacobian of the transformation given in the example Determining How the Transformation Works.

**Solution**

The transformation in the example is $T(r,\theta)=(r\cos\theta,r\sin\theta)$ where $x=r\cos\theta$ and $y=r\sin\theta.$ Thus the Jacobian is

$$\begin{aligned}J(r,\theta)&=\tfrac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\tfrac{\partial x}{\partial r}&\tfrac{\partial x}{\partial\theta}\\[4pt]\tfrac{\partial y}{\partial r}&\tfrac{\partial y}{\partial\theta}\end{vmatrix}=\begin{vmatrix}\cos\theta&-r\sin\theta\\[4pt]\sin\theta&r\cos\theta\end{vmatrix}\\[4pt]&=r\cos^2\theta+r\sin^2\theta=r(\cos^2\theta+\sin^2\theta)=r.\end{aligned}$$

### Example: Finding the Jacobian

Find the Jacobian of the transformation given in the example Finding the Image under $T.$

**Solution**

The transformation in the example is $T(u,v)=(u^2-v^2,uv)$ where $x=u^2-v^2$ and $y=uv.$ Thus the Jacobian is

$$J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}\end{vmatrix}=\begin{vmatrix}2u&-2v\\[4pt]v&u\end{vmatrix}=2u^2+2v^2.$$

{{< fillin
  question="Find the Jacobian $J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$ of the transformation $T(u,v)=(u+v,2v).$ Enter $J.$"
  answer="2"
  answerForm="decimal"
  hint="Follow the steps in the previous two examples."
>}}

## Change of Variables for Double Integrals

We have already seen that, under the change of variables $T(u,v)=(x,y)$ where $x=g(u,v)$ and $y=h(u,v),$ a small region $\Delta A$ in the $xy$-plane is related to the area formed by the product $\Delta u\Delta v$ in the $uv$-plane by the approximation

$$\Delta A\approx\lvert J(u,v)\rvert\Delta u\Delta v.$$

Now let’s go back to the definition of double integral for a minute:

$$\iint_R f(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(x_{ij},y_{ij})\Delta A.$$

Referring to the following figures, observe that we divided the region $S$ in the $uv$-plane into small subrectangles $S_{ij}$ and we let the subrectangles $R_{ij}$ in the $xy$-plane be the images of $S_{ij}$ under the transformation $T(u,v)=(x,y).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The u v‐plane with a rectangle S ruled into five rows and seven columns of small rectangles, with an ellipse inscribed in S. One small rectangle, S sub i j, is shaded. Its width is Δu, its height is Δv, and its lower left corner is the point (u sub i j, v sub i j).","xMin":-1,"xMax":7.5,"yMin":-1,"yMax":5.5,"unit":44,"xLabel":"u","yLabel":"v","grid":false,"tickLabels":false,"polylines":[{"through":[[2,2],[6,2],[6,4],[2,4],[2,2]]}],"circles":[{"at":[4,3],"rx":2,"ry":1}],"segments":[{"from":[2.5714,2],"to":[2.5714,4],"faint":true},{"from":[3.1429,2],"to":[3.1429,4],"faint":true},{"from":[3.7143,2],"to":[3.7143,4],"faint":true},{"from":[4.2857,2],"to":[4.2857,4],"faint":true},{"from":[4.8571,2],"to":[4.8571,4],"faint":true},{"from":[5.4286,2],"to":[5.4286,4],"faint":true},{"from":[2,2.4],"to":[6,2.4],"faint":true},{"from":[2,2.8],"to":[6,2.8],"faint":true},{"from":[2,3.2],"to":[6,3.2],"faint":true},{"from":[2,3.6],"to":[6,3.6],"faint":true},{"from":[3.7143,2.8],"to":[4.2857,2.8]},{"from":[3.7143,3.2],"to":[4.2857,3.2]},{"from":[3.7143,2.8],"to":[3.7143,3.2]},{"from":[4.2857,2.8],"to":[4.2857,3.2]},{"from":[5.05,4.4],"to":[4.08,3.06],"arrows":"end"},{"from":[2.55,1.4],"to":[3.62,2.7],"arrows":"end"}],"areas":[{"top":3.2,"bottom":2.8,"from":3.7143,"to":4.2857}],"points":[{"at":[3.7143,2.8]}],"texts":[{"at":[5.35,4.55],"text":"S_{ij}","italic":true,"anchor":"middle"},{"at":[3.6,2.9],"text":"Δ\\mathit{v}","anchor":"end"},{"at":[4.05,2.44],"text":"Δ\\mathit{u}","anchor":"middle"},{"at":[1.6,2.9],"text":"S","italic":true,"anchor":"middle"},{"at":[2.4,1],"text":"(\\mathit{u}_{\\mathit{i}\\mathit{j}}, \\mathit{v}_{\\mathit{i}\\mathit{j}})","anchor":"middle"}]}
{{< /apfigure >}}

The transformation $T$ takes this region and its ruling to the next one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The x y‐plane with a region R whose four sides are curves, the image of S. The images of the ruling lines divide it into thirty-five small curved pieces, and the image of the ellipse touches its sides. One small piece, R sub i j, is shaded, and its lower left corner is the point (x sub i j, y sub i j). The left side of R is the curve r(u₀, v).","xMin":-0.5,"xMax":6,"yMin":-0.5,"yMax":5.6,"unit":64,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"parametric":[{"x":"2.3647-0.2716*t+0.4542*t^2","y":"2.2061+1.8225*t-0.051*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"2.7379-0.2859*t+0.4787*t^2","y":"2.3867+1.8609*t-0.0584*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"3.1196-0.297*t+0.5031*t^2","y":"2.5418+1.8919*t-0.0658*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"3.5097-0.3047*t+0.5275*t^2","y":"2.6714+1.9153*t-0.0732*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"3.9084-0.309*t+0.5519*t^2","y":"2.7754+1.9312*t-0.0806*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"4.3154-0.31*t+0.5763*t^2","y":"2.854+1.9396*t-0.0881*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"1.9664+2.5032*t+0.2239*t^2","y":"2.3536+1.5997*t-0.662*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"1.9672+2.4965*t+0.2403*t^2","y":"2.7037+1.663*t-0.6987*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"2.0024+2.5035*t+0.2567*t^2","y":"3.0503+1.7221*t-0.7355*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"2.072+2.5242*t+0.273*t^2","y":"3.3934+1.7771*t-0.7722*t^2","from":0,"to":1,"light":true,"faint":true},{"x":"2+2.5235*t+0.2075*t^2","y":"2+1.5322*t-0.6252*t^2","from":0,"to":1,"light":true},{"x":"2.176+2.5586*t+0.2894*t^2","y":"3.733+1.828*t-0.809*t^2","from":0,"to":1,"light":true},{"x":"2-0.2538*t+0.4298*t^2","y":"2+1.7766*t-0.0436*t^2","from":0,"to":1,"light":true},{"x":"4.731-0.3077*t+0.6007*t^2","y":"2.907+1.9405*t-0.0955*t^2","from":0,"to":1,"light":true},{"x":"1.9672+2.4965*t+0.2403*t^2","y":"2.7037+1.663*t-0.6987*t^2","from":0.4286,"to":0.5714,"light":true},{"x":"2.0024+2.5035*t+0.2567*t^2","y":"3.0503+1.7221*t-0.7355*t^2","from":0.4286,"to":0.5714,"light":true},{"x":"3.1196-0.297*t+0.5031*t^2","y":"2.5418+1.8919*t-0.0658*t^2","from":0.4,"to":0.6,"light":true},{"x":"3.5097-0.3047*t+0.5275*t^2","y":"2.6714+1.9153*t-0.0732*t^2","from":0.4,"to":0.6,"light":true},{"x":"3.3873+1.3787*cos(1t)+0.1096*sin(1t)-0.0334*cos(2t)+0.0146*sin(2t)-0.0053*cos(3t)+0.0026*sin(3t)","y":"3.4463+0.4864*cos(1t)+0.9117*sin(1t)-0.0809*cos(2t)+0.014*sin(2t)+0.0016*cos(3t)-0.0057*sin(3t)","from":0,"to":"2pi","light":true}],"areas":[{"parametric":{"x":"3.0813+0.0105*(t+1-abs(t-1))+0.005*(t+1-abs(t-1))^2+0.1945*(t-1+abs(t-1))+0.0013*(t-1+abs(t-1))^2","y":"3.288+0.1839*(t+1-abs(t-1))-0.0007*(t+1-abs(t-1))^2+0.078*(t-1+abs(t-1))-0.0038*(t-1+abs(t-1))^2","from":0,"to":2,"light":true},"inner":{"x":"3.0813+0.193*(t+1-abs(t-1))+0.0012*(t+1-abs(t-1))^2+0.0117*(t-1+abs(t-1))+0.0053*(t-1+abs(t-1))^2","y":"3.288+0.076*(t+1-abs(t-1))-0.0036*(t+1-abs(t-1))^2+0.1857*(t-1+abs(t-1))-0.0007*(t-1+abs(t-1))^2","from":0,"to":2,"light":true}}],"points":[{"at":[3.0813,3.288]}],"segments":[{"from":[1.1,4.3],"to":[1.9904,2.9639],"arrows":"end"},{"from":[4.6,4.95],"to":[3.4118,3.6447],"arrows":"end"},{"from":[3.1,1.3],"to":[3.0613,3.178],"arrows":"end"}],"texts":[{"at":[1.1,4.6],"text":"\\mathbf{r}(\\mathit{u}_{0}, \\mathit{v})","anchor":"middle"},{"at":[4.85,5.1],"text":"R_{ij}","italic":true,"anchor":"middle"},{"at":[1.5,2.55],"text":"R","italic":true,"anchor":"middle"},{"at":[3.05,0.85],"text":"(\\mathit{x}_{\\mathit{i}\\mathit{j}}, \\mathit{y}_{\\mathit{i}\\mathit{j}})","anchor":"middle"}]}
{{< /apfigure >}}

The next figure enlarges $R_{ij}$ and shows vectors that start at the corner $(x_{ij},y_{ij})$ and are tangent to two of its sides.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The small region R sub i j enlarged. Two arrows start at its lower left corner, one along the bottom side and one along the left side.","xMin":1.6,"xMax":5.4,"yMin":1.7,"yMax":5.1,"unit":64,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"parametric":[{"x":"2+2.5235*t+0.2075*t^2","y":"2+1.5322*t-0.6252*t^2","from":0,"to":1,"light":true},{"x":"2.176+2.5586*t+0.2894*t^2","y":"3.733+1.828*t-0.809*t^2","from":0,"to":1,"light":true},{"x":"2-0.2538*t+0.4298*t^2","y":"2+1.7766*t-0.0436*t^2","from":0,"to":1,"light":true},{"x":"4.731-0.3077*t+0.6007*t^2","y":"2.907+1.9405*t-0.0955*t^2","from":0,"to":1,"light":true}],"areas":[{"parametric":{"x":"2-0.1269*(t+1-abs(t-1))+0.1075*(t+1-abs(t-1))^2+1.2793*(t-1+abs(t-1))+0.0724*(t-1+abs(t-1))^2","y":"2+0.8883*(t+1-abs(t-1))-0.0109*(t+1-abs(t-1))^2+0.914*(t-1+abs(t-1))-0.2022*(t-1+abs(t-1))^2","from":0,"to":2,"light":true},"inner":{"x":"2+1.2617*(t+1-abs(t-1))+0.0519*(t+1-abs(t-1))^2-0.1539*(t-1+abs(t-1))+0.1502*(t-1+abs(t-1))^2","y":"2+0.7661*(t+1-abs(t-1))-0.1563*(t+1-abs(t-1))^2+0.9702*(t-1+abs(t-1))-0.0239*(t-1+abs(t-1))^2","from":0,"to":2,"light":true}}],"points":[{"at":[2,2]}],"segments":[{"from":[2,2],"to":[3.5645,2.95],"arrows":"end"},{"from":[2,2],"to":[1.7335,3.8654],"arrows":"end"}],"texts":[{"at":[3.5,3.25],"text":"R_{ij}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The subrectangles $S_{ij}$ in the $uv$-plane transform into subrectangles $R_{ij}$ in the $xy$-plane.*

*Source note:* In the source’s drawing the arrow from the label $(x_{ij},y_{ij})$ ends on the lower side of $R.$ Here it ends on the corner of $R_{ij}$ that the label names. The source also shades a piece of $R$ one row above the image of $S_{ij}.$ Here the shaded piece is the image of $S_{ij}.$

Then the double integral becomes

$$\begin{aligned}\iint_R f(x,y)\,dA&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(x_{ij},y_{ij})\Delta A\\[4pt]&=\lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n}f(g(u_{ij},v_{ij}),h(u_{ij},v_{ij}))\lvert J(u_{ij},v_{ij})\rvert\Delta u\Delta v.\end{aligned}$$

Notice this is exactly the double Riemann sum for the integral

$$\iint_S f(g(u,v),h(u,v))\left\lvert\tfrac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv.$$

{{< callout type="info" >}}
**Change of Variables for Double Integrals**

Let $T(u,v)=(x,y)$ where $x=g(u,v)$ and $y=h(u,v)$ be a one-to-one $C^1$ transformation, with a nonzero Jacobian on the interior of the region $S$ in the $uv$-plane; it maps $S$ into the region $R$ in the $xy$-plane. If $f$ is continuous on $R,$ then

$$\iint_R f(x,y)\,dA=\iint_S f(g(u,v),h(u,v))\left\lvert\tfrac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv.$$
{{< /callout >}}

With this theorem for double integrals, we can change the variables from $(x,y)$ to $(u,v)$ in a double integral simply by replacing

$$dA=dx\,dy=\left\lvert\tfrac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv$$

when we use the substitutions $x=g(u,v)$ and $y=h(u,v)$ and then change the limits of integration accordingly. This change of variables often makes any computations much simpler.

### Example: Changing Variables from Rectangular to Polar Coordinates

Consider the integral

$$\int_0^2\int_0^{\sqrt{2x-x^2}}\sqrt{x^2+y^2}\,dy\,dx.$$

Use the change of variables $x=r\cos\theta$ and $y=r\sin\theta,$ and find the resulting integral.

**Solution**

First we need to find the region of integration. This region is bounded below by $y=0$ and above by $y=\sqrt{2x-x^2}$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The upper half of the circle with center (1, 0) and radius 1, from (0, 0) to (2, 0), labeled y equals the square root of 2x minus x squared. The half disk R between it and the x-axis is shaded.","xMin":-0.75,"xMax":2.8,"yMin":-0.75,"yMax":2.2,"unit":90,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"circles":[{"at":[1,0],"r":1,"from":0,"to":180}],"segments":[{"from":[1.95,1.42],"to":[1.36,0.96],"arrows":"end"}],"points":[],"texts":[{"at":[2.35,1.5],"text":"\\mathit{y} = √(2\\mathit{x} − \\mathit{x}^{2})","anchor":"middle"},{"at":[-0.08,-0.25],"text":"(0, 0)","anchor":"end"},{"at":[2,-0.28],"text":"(2, 0)","anchor":"middle"},{"at":[1,0.4],"text":"R","italic":true,"anchor":"middle"}],"xMarks":[{"at":2}],"areas":[{"top":{"function":{"f":"sqrt(2x-x^2)"}},"from":0,"to":2}]}
{{< /apfigure >}}

*Changing a region from rectangular to polar coordinates.*

Squaring and collecting terms, we find that the region is the upper half of the circle $x^2+y^2-2x=0,$ that is, $y^2+(x-1)^2=1.$ In polar coordinates, the circle is $r=2\cos\theta$ so the region of integration in polar coordinates is bounded by $0\le r\le2\cos\theta$ and $0\le\theta\le\tfrac{\pi}{2}.$

The Jacobian is $J(r,\theta)=r,$ as shown in the first example Finding the Jacobian. Since $r\ge0,$ we have $\lvert J(r,\theta)\rvert=r.$

The integrand $\sqrt{x^2+y^2}$ changes to $r$ in polar coordinates, so the double iterated integral is

$$\int_0^2\int_0^{\sqrt{2x-x^2}}\sqrt{x^2+y^2}\,dy\,dx=\int_0^{\pi/2}\int_0^{2\cos\theta}r\lvert J(r,\theta)\rvert\,dr\,d\theta=\int_0^{\pi/2}\int_0^{2\cos\theta}r^2\,dr\,d\theta.$$

{{< multiplechoice
  question="Considering the integral $\int_0^1\int_0^{\sqrt{1-x^2}}(x^2+y^2)\,dy\,dx,$ use the change of variables $x=r\cos\theta$ and $y=r\sin\theta,$ and find the resulting integral."
  answer="$\int_0^{\pi/2}\int_0^1 r^3\,dr\,d\theta$"
  hint="Follow the steps in the previous example."
>}}
$\int_0^{\pi/2}\int_0^1 r^2\,dr\,d\theta$
$\int_0^{\pi}\int_0^1 r^3\,dr\,d\theta$
$\int_0^{\pi/2}\int_0^1 r^3\,dr\,d\theta$
$\int_0^{\pi}\int_0^1 r^2\,dr\,d\theta$
{{< /multiplechoice >}}

Notice in the next example that the region over which we are to integrate may suggest a suitable transformation for the integration. This is a common and important situation.

### Example: Changing Variables

Consider the integral $\iint_R(x-y)\,dy\,dx,$ where $R$ is the parallelogram joining the points $(1,2),$ $(3,4),$ $(4,3),$ and $(6,5)$ (see the following figure). Make appropriate changes of variables, and write the resulting integral.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded parallelogram R in the first quadrant with vertices (1, 2), (3, 4), (6, 5), and (4, 3).","xMin":-1.4,"xMax":6.6,"yMin":-1.4,"yMax":5.6,"unit":40,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"polylines":[{"through":[[1,2],[3,4],[6,5],[4,3],[1,2]]}],"areas":[{"top":{"polyline":{"through":[[1,2],[3,4],[6,5]]}},"bottom":{"polyline":{"through":[[1,2],[4,3],[6,5]]}},"from":1,"to":6}],"points":[{"at":[1,2],"label":"(1, 2)","labelSide":"s"},{"at":[3,4],"label":"(3, 4)","labelSide":"nw"},{"at":[4,3],"label":"(4, 3)","labelSide":"se"},{"at":[6,5],"label":"(6, 5)","labelSide":"n"}],"texts":[{"at":[3.5,3.4],"text":"R","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The region of integration for the given integral.*

**Solution**

First, we need to understand the region over which we are to integrate. The sides of the parallelogram are $x-y+1=0,$ $x-y-1=0,$ $x-3y+5=0,$ and $x-3y+9=0$ (see the following figure). Another way to look at them is $x-y=-1,$ $x-y=1,$ $x-3y=-5,$ and $x-3y=-9.$

Clearly the parallelogram is bounded by the lines $y=x+1,$ $y=x-1,$ $y=\tfrac{1}{3}(x+5),$ and $y=\tfrac{1}{3}(x+9).$

Notice that if we were to make $u=x-y$ and $v=x-3y,$ then the limits on the integral would be $-1\le u\le1$ and $-9\le v\le-5.$

To solve for $x$ and $y,$ we multiply the first equation by $3$ and subtract the second equation, $3u-v=(3x-3y)-(x-3y)=2x.$ Then we have $x=\tfrac{3u-v}{2}.$ Moreover, if we simply subtract the second equation from the first, we get $u-v=(x-y)-(x-3y)=2y$ and $y=\tfrac{u-v}{2}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The four lines y = x + 1, y = x − 1, y = (x + 9)/3, and y = (x + 5)/3. They enclose a shaded parallelogram R, whose corners are the points (1, 2), (3, 4), (6, 5), and (4, 3), where the lines meet in pairs.","xMin":0,"xMax":8.3,"yMin":-1.2,"yMax":8.4,"xUnit":48,"yUnit":36,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"tickStep":1,"segments":[{"from":[0,1],"to":[7,8]},{"from":[0,-1],"to":[8,7]},{"from":[0,3],"to":[8,5.6667]},{"from":[0,1.6667],"to":[8,4.3333]}],"texts":[{"at":[6.35,8.05],"text":"\\mathit{y} = \\mathit{x} + 1","anchor":"end"},{"at":[8.1,7.1],"text":"\\mathit{y} = \\mathit{x} − 1","anchor":"start"},{"at":[8.1,5.5],"text":"\\mathit{y} = \\frac{\\mathit{x} + 9}{3}","anchor":"start"},{"at":[8.1,4.05],"text":"\\mathit{y} = \\frac{\\mathit{x} + 5}{3}","anchor":"start"},{"at":[3.5,3.35],"text":"R","italic":true,"anchor":"middle"}],"areas":[{"top":{"line":{"slope":1,"intercept":1}},"bottom":{"line":{"slope":0.3333333333333333,"intercept":1.6666666666666667}},"from":1,"to":3},{"top":{"line":{"slope":0.3333333333333333,"intercept":3}},"bottom":{"line":{"slope":0.3333333333333333,"intercept":1.6666666666666667}},"from":3,"to":4},{"top":{"line":{"slope":0.3333333333333333,"intercept":3}},"bottom":{"line":{"slope":1,"intercept":-1}},"from":4,"to":6}]}
{{< /apfigure >}}

*A parallelogram in the $xy$-plane that we want to transform by a change in variables.*

Thus, we can choose the transformation

$$T(u,v)=\left(\tfrac{3u-v}{2},\tfrac{u-v}{2}\right)$$

and compute the Jacobian $J(u,v).$ We have

$$J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}\end{vmatrix}=\begin{vmatrix}3/2&-1/2\\[4pt]1/2&-1/2\end{vmatrix}=-\tfrac{3}{4}+\tfrac{1}{4}=-\tfrac{1}{2}.$$

Therefore, $\lvert J(u,v)\rvert=\tfrac{1}{2}.$ Also, the original integrand becomes

$$x-y=\tfrac{1}{2}[3u-v-u+v]=\tfrac{1}{2}[3u-u]=\tfrac{1}{2}[2u]=u.$$

Therefore, by the use of the transformation $T,$ the integral changes to

$$\iint_R(x-y)\,dy\,dx=\int_{-9}^{-5}\int_{-1}^{1}\lvert J(u,v)\rvert u\,du\,dv=\int_{-9}^{-5}\int_{-1}^{1}\left(\tfrac{1}{2}\right)u\,du\,dv,$$

which is much simpler to compute. In fact, it is easily found to be zero. And this is just one example of why we transform integrals like this.

*Source note:* The source prints $J(u,v)$ in the last line and, in the strategy below, in its last step. The theorem has the absolute value $\lvert J(u,v)\rvert,$ which is restored in both places.

{{< multiplechoice
  question="Make appropriate changes of variables in the integral $\iint_R\frac{4}{(x-y)^2}\,dy\,dx,$ where $R$ is the trapezoid bounded by the lines $x-y=2,$ $x-y=4,$ $x=0,$ and $y=0.$ Use $u=x-y$ and $v=x+y,$ and write the resulting integral."
  answer="$\int_2^4\int_{-u}^{u}\frac{4}{u^2}\left(\frac{1}{2}\right)dv\,du$"
  hint="Follow the steps in the previous example."
>}}
$\int_2^4\int_{-u}^{u}\frac{4}{u^2}\left(\frac{1}{2}\right)dv\,du$
$\int_2^4\int_{-u}^{u}\frac{4}{u^2}(2)\,dv\,du$
$\int_2^4\int_{0}^{u}\frac{4}{u^2}\left(\frac{1}{2}\right)dv\,du$
$\int_2^4\int_{0}^{u}\frac{4}{u^2}(2)\,dv\,du$
{{< /multiplechoice >}}

We are ready to give a problem-solving strategy for change of variables.

{{< callout type="info" >}}
**Problem-Solving Strategy: Change of Variables**

1. Sketch the region given by the problem in the $xy$-plane and then write the equations of the curves that form the boundary.
2. Depending on the region or the integrand, choose the transformations $x=g(u,v)$ and $y=h(u,v).$
3. Determine the new limits of integration in the $uv$-plane.
4. Find the Jacobian $J(u,v).$
5. In the integrand, replace the variables to obtain the new integrand.
6. Replace $dy\,dx$ or $dx\,dy,$ whichever occurs, by $\lvert J(u,v)\rvert\,du\,dv.$
{{< /callout >}}

In the next example, we find a substitution that makes the integrand much simpler to compute.

### Example: Evaluating an Integral

Using the change of variables $u=x-y$ and $v=x+y,$ evaluate the integral

$$\iint_R(x-y)e^{x^2-y^2}\,dA,$$

where $R$ is the region bounded by the lines $x+y=1$ and $x+y=3$ and the curves $x^2-y^2=-1$ and $x^2-y^2=1$ (see the first region in the following figures).

**Solution**

As before, first find the region $R$ and picture the transformation so it becomes easier to obtain the limits of integration after the transformations are made (see the following figures).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded region R in the x y‐plane bounded by the lines x + y = 1 and x + y = 3 and the curves x² − y² = −1 and x² − y² = 1. It touches the y-axis at (0, 1) and the x-axis at (1, 0).","xMin":-1.4,"xMax":6.2,"yMin":-1.4,"yMax":4.4,"unit":42,"xLabel":"x","yLabel":"y","grid":false,"tickLabels":false,"segments":[{"from":[-1,4],"to":[4,-1]},{"from":[-1,2],"to":[2,-1]},{"from":[3.75,0.75],"to":[2.72,0.33],"arrows":"end"},{"from":[1.6,-1.35],"to":[1.84,-0.9],"arrows":"end"}],"functions":[{"f":"sqrt(1+x^2)","from":-1,"to":3.87,"arrows":false}],"parametric":[{"x":"sqrt(1+t^2)","y":"t","from":-1,"to":4,"light":true}],"areas":[{"top":{"function":{"f":"sqrt(1+x^2)"}},"bottom":{"line":{"slope":-1,"intercept":1}},"from":0,"to":1},{"top":{"function":{"f":"sqrt(1+x^2)"}},"bottom":{"function":{"f":"sqrt(x^2-1)"}},"from":1,"to":1.3333},{"top":{"line":{"slope":-1,"intercept":3}},"bottom":{"function":{"f":"sqrt(x^2-1)"}},"from":1.3333,"to":1.6667}],"texts":[{"at":[0.85,0.8],"text":"R","italic":true,"anchor":"middle"},{"at":[1.5,3.62],"text":"\\mathit{x}^{2} − \\mathit{y}^{2} = −1","anchor":"middle"},{"at":[2.85,2.15],"text":"\\mathit{x}^{2} − \\mathit{y}^{2} = 1","anchor":"start"},{"at":[3.85,0.67],"text":"\\mathit{x} + \\mathit{y} = 3","anchor":"start"},{"at":[1.5,-1.75],"text":"\\mathit{x} + \\mathit{y} = 1","anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=\tfrac{u+v}{2},$ $y=\tfrac{v-u}{2}$ takes $S,$ shown next, to this region.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded region S in the u v‐plane bounded below by the line v = 1, above by the line v = 3, on the left by the curve uv = −1, and on the right by the curve uv = 1. S is widest at the bottom, from u = −1 to u = 1, and narrows toward the top.","xMin":-3.6,"xMax":4.6,"yMin":-1.4,"yMax":4.4,"unit":42,"xLabel":"u","yLabel":"v","grid":false,"tickLabels":false,"segments":[{"from":[-2,1],"to":[2,1]},{"from":[-2,3],"to":[2,3]},{"from":[-1.7,2],"to":[-0.53,2],"arrows":"end"},{"from":[1.7,2],"to":[0.53,2],"arrows":"end"}],"parametric":[{"x":"1/t","y":"t","from":0.55,"to":3.6,"light":true},{"x":"-1/t","y":"t","from":0.55,"to":3.6,"light":true}],"areas":[{"parametric":{"x":"1/t","y":"t","from":1,"to":3,"light":true},"inner":{"x":"-1/t","y":"t","from":1,"to":3,"light":true}}],"texts":[{"at":[0.22,1.9],"text":"S","italic":true,"anchor":"middle"},{"at":[-1.8,1.9],"text":"\\mathit{u}\\mathit{v} = −1","anchor":"end"},{"at":[1.8,1.9],"text":"\\mathit{u}\\mathit{v} = 1","anchor":"start"},{"at":[2.15,2.93],"text":"\\mathit{v} = 3","anchor":"start"},{"at":[2.15,0.93],"text":"\\mathit{v} = 1","anchor":"start"}]}
{{< /apfigure >}}

*Transforming the region $R$ into the region $S$ to simplify the computation of an integral.*

*Source note:* The source draws both side curves of $S$ narrowest halfway up. On $uv=1$ and $uv=-1$ the region narrows all the way from $v=1$ to $v=3,$ and it is drawn that way here.

Given $u=x-y$ and $v=x+y,$ we have $x=\tfrac{u+v}{2}$ and $y=\tfrac{v-u}{2}$ and hence the transformation to use is $T(u,v)=\left(\tfrac{u+v}{2},\tfrac{v-u}{2}\right).$ The lines $x+y=1$ and $x+y=3$ become $v=1$ and $v=3,$ respectively. The curves $x^2-y^2=1$ and $x^2-y^2=-1$ become $uv=1$ and $uv=-1,$ respectively.

Thus we can describe the region $S$ (see the second region above) as

$$S=\left\{(u,v)\mid1\le v\le3,\tfrac{-1}{v}\le u\le\tfrac{1}{v}\right\}.$$

The Jacobian for this transformation is

$$J(u,v)=\tfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}\end{vmatrix}=\begin{vmatrix}1/2&1/2\\[4pt]-1/2&1/2\end{vmatrix}=\tfrac{1}{2}.$$

*Source note:* The source prints the minus sign of this determinant in the upper right corner, the place of $\tfrac{\partial x}{\partial v}.$ It belongs to $\tfrac{\partial y}{\partial u}.$ The value is the same.

Therefore, by using the transformation $T,$ the integral changes to

$$\iint_R(x-y)e^{x^2-y^2}\,dA=\tfrac{1}{2}\int_1^3\int_{-1/v}^{1/v}ue^{uv}\,du\,dv.$$

Doing the evaluation, we have

$$\tfrac{1}{2}\int_1^3\int_{-1/v}^{1/v}ue^{uv}\,du\,dv=\tfrac{2}{3e}\approx0.245.$$

{{< fillin
  question="Using the substitutions $x=v$ and $y=\sqrt{u+v},$ evaluate the integral $\iint_R y\sin(y^2-x)\,dA$ where $R$ is the region bounded by the curve $y=\sqrt{x}$ and the lines $x=2$ and $y=0.$ Enter the exact value."
  answer="\frac{1}{2}(\sin2-2)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2}(\sin2-2)$"
  hint="Sketch a picture and find the limits of integration."
>}}

## Change of Variables for Triple Integrals

Changing variables in triple integrals works in exactly the same way. Cylindrical and spherical coordinate substitutions are special cases of this method, which we demonstrate here.

Suppose that $G$ is a region in $uvw$-space and is mapped to $D$ in $xyz$-space (see the following figures) by a one-to-one $C^1$ transformation $T(u,v,w)=(x,y,z)$ where $x=g(u,v,w),$ $y=h(u,v,w),$ and $z=k(u,v,w).$

{{< apfigure kind="space" >}}
{"ariaLabel":"A rectangular box G in u v w‐space, with its faces parallel to the coordinate planes.","projection":{"x":[222,1],"y":[-14.8,1],"z":[90,1]},"unit":30,"axes":{"x":{"from":0,"to":4.7,"label":"u"},"y":{"from":0,"to":7,"label":"v"},"z":{"from":0,"to":6.4,"label":"w"}},"boxes":[{"from":[1,3.1,3.76],"to":[2.93,8.17,6.86],"fill":0.12}],"texts":[{"at":[2.93,8.17,3.76],"text":"G","dx":16,"dy":16,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=g(u,v,w),$ $y=h(u,v,w),$ $z=k(u,v,w)$ takes this region to the next one.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid region D in x y z‐space, a box whose upright edges and side faces are curved.","projection":{"x":[222,1],"y":[-14.8,1],"z":[90,1]},"unit":30,"axes":{"x":{"from":0,"to":4.7,"label":"x"},"y":{"from":0,"to":7,"label":"y"},"z":{"from":0,"to":6.4,"label":"z"}},"surfaces":[{"x":"2.93","y":"u-0.17*sin(2.027*(v-3.76))","z":"v","u":[3.1,8.17],"v":[3.76,6.86],"samples":[2,24]},{"x":"u","y":"8.17-0.17*sin(2.027*(v-3.76))","z":"v","u":[1,2.93],"v":[3.76,6.86],"samples":[2,24],"fill":0.24}],"polygons":[{"points":[[1,3.1,6.86],[2.93,3.1,6.86],[2.93,8.17,6.86],[1,8.17,6.86]],"fill":0.06}],"texts":[{"at":[2.93,8.17,3.76],"text":"D","dx":16,"dy":16,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*A region $G$ in $uvw$-space mapped to a region $D$ in $xyz$-space.*

Then any function $F(x,y,z)$ defined on $D$ can be thought of as another function $H(u,v,w)$ that is defined on $G\text{:}$

$$F(x,y,z)=F(g(u,v,w),h(u,v,w),k(u,v,w))=H(u,v,w).$$

Now we need to define the Jacobian for three variables.

{{< callout type="info" >}}
**Definition.** The Jacobian determinant $J(u,v,w)$ in three variables is defined as follows:

$$J(u,v,w)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}&\tfrac{\partial z}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}&\tfrac{\partial z}{\partial v}\\[4pt]\tfrac{\partial x}{\partial w}&\tfrac{\partial y}{\partial w}&\tfrac{\partial z}{\partial w}\end{vmatrix}.$$

This is also the same as

$$J(u,v,w)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}&\tfrac{\partial x}{\partial w}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}&\tfrac{\partial y}{\partial w}\\[4pt]\tfrac{\partial z}{\partial u}&\tfrac{\partial z}{\partial v}&\tfrac{\partial z}{\partial w}\end{vmatrix}.$$

The Jacobian can also be simply denoted as $\tfrac{\partial(x,y,z)}{\partial(u,v,w)}.$
{{< /callout >}}

With the transformations and the Jacobian for three variables, we are ready to establish the theorem that describes change of variables for triple integrals.

{{< callout type="info" >}}
**Change of Variables for Triple Integrals**

Let $T(u,v,w)=(x,y,z)$ where $x=g(u,v,w),$ $y=h(u,v,w),$ and $z=k(u,v,w),$ be a one-to-one $C^1$ transformation, with a nonzero Jacobian, that maps the region $G$ in the $uvw$-space into the region $R$ in the $xyz$-space. As in the two-dimensional case, if $F$ is continuous on $R,$ then

$$\begin{aligned}&\iiint_R F(x,y,z)\,dV\\[4pt]&=\iiint_G F(g(u,v,w),h(u,v,w),k(u,v,w))\left\lvert\tfrac{\partial(x,y,z)}{\partial(u,v,w)}\right\rvert du\,dv\,dw\\[4pt]&=\iiint_G H(u,v,w)\lvert J(u,v,w)\rvert\,du\,dv\,dw.\end{aligned}$$
{{< /callout >}}

Let us now see how changes in triple integrals for cylindrical and spherical coordinates are affected by this theorem. We expect to obtain the same formulas as in [Triple Integrals in Cylindrical and Spherical Coordinates](/math/calculus-volume-3/05-multiple-integration/05-triple-integrals-in-cylindrical-and-spherical-coordinates/).

### Example: Obtaining Formulas in Triple Integrals for Cylindrical and Spherical Coordinates

Derive the formula in triple integrals for

a. cylindrical and

b. spherical coordinates.

**Solution**

a. For cylindrical coordinates, the transformation is $T(r,\theta,z)=(x,y,z)$ from the Cartesian $r\theta z$-space to the Cartesian $xyz$-space (see the following figures). Here $x=r\cos\theta,$ $y=r\sin\theta,$ and $z=z.$ The Jacobian for the transformation is

$$\begin{aligned}J(r,\theta,z)&=\tfrac{\partial(x,y,z)}{\partial(r,\theta,z)}=\begin{vmatrix}\tfrac{\partial x}{\partial r}&\tfrac{\partial x}{\partial\theta}&\tfrac{\partial x}{\partial z}\\[4pt]\tfrac{\partial y}{\partial r}&\tfrac{\partial y}{\partial\theta}&\tfrac{\partial y}{\partial z}\\[4pt]\tfrac{\partial z}{\partial r}&\tfrac{\partial z}{\partial\theta}&\tfrac{\partial z}{\partial z}\end{vmatrix}\\[4pt]&=\begin{vmatrix}\cos\theta&-r\sin\theta&0\\[4pt]\sin\theta&r\cos\theta&0\\[4pt]0&0&1\end{vmatrix}=r\cos^2\theta+r\sin^2\theta=r(\cos^2\theta+\sin^2\theta)=r.\end{aligned}$$

We know that $r\ge0,$ so $\lvert J(r,\theta,z)\rvert=r.$ Then the triple integral is

$$\iiint_D f(x,y,z)\,dV=\iiint_G f(r\cos\theta,r\sin\theta,z)\,r\,dr\,d\theta\,dz.$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A box G in r θ z‐space, with its faces parallel to the coordinate planes.","projection":{"x":[222,1],"y":[-14.8,1],"z":[90,1]},"unit":30,"axes":{"x":{"from":0,"to":4.7,"label":"r"},"y":{"from":0,"to":7,"label":"θ"},"z":{"from":0,"to":6.4,"label":"z"}},"boxes":[{"from":[1,3.87,4.3],"to":[3.45,6.93,7.37],"fill":0.12}],"texts":[{"at":[3.45,6.93,4.3],"text":"G","dx":16,"dy":16,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=r\cos\theta,$ $y=r\sin\theta,$ $z=z$ takes this cube, with sides parallel to the coordinate axes, to the next region.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid region D in x y z‐space bounded by two horizontal planes, two upright planes through the z-axis, and two cylinders about the z-axis. The flat top is labeled z = constant, the flat side is labeled θ = constant, and the outer curved side is labeled r = constant. Thin lines join the top and the bottom of D to the z-axis.","projection":{"x":[224.4,0.731],"y":[-14.8,1],"z":[90,1]},"unit":42,"axes":{"x":{"from":0,"to":4.6,"label":"x"},"y":{"from":0,"to":5.4,"label":"y"},"z":{"from":0,"to":5,"label":"z"}},"quadrics":[{"kind":"cylinder","r":6.22,"from":2.125,"to":4.175,"turn":[64.7,85.2],"fill":0.24}],"circles":[{"at":[0,0,4.175],"r":6.22,"inner":3.53,"plane":"xy","from":64.7,"to":85.2,"fill":0.06}],"polygons":[{"points":[["3.53cos(64.7pi/180)","3.53sin(64.7pi/180)",2.125],["6.22cos(64.7pi/180)","6.22sin(64.7pi/180)",2.125],["6.22cos(64.7pi/180)","6.22sin(64.7pi/180)",4.175],["3.53cos(64.7pi/180)","3.53sin(64.7pi/180)",4.175]],"fill":0.12}],"segments":[{"from":[0,0,2.125],"to":["3.53cos(64.7pi/180)","3.53sin(64.7pi/180)",2.125],"faint":true,"hidden":"omit"},{"from":[0,0,2.125],"to":["2.498cos(85.2pi/180)","2.498sin(85.2pi/180)",2.125],"faint":true,"hidden":"omit"},{"from":[0,0,4.175],"to":["3.53cos(64.7pi/180)","3.53sin(64.7pi/180)",4.175],"faint":true,"hidden":"omit"},{"from":[0,0,4.175],"to":["3.53cos(85.2pi/180)","3.53sin(85.2pi/180)",4.175],"faint":true,"hidden":"omit"},{"from":[0,5.3,5.4],"to":["4.9cos(75pi/180)","4.9sin(75pi/180)",4.175],"width":"thin"},{"from":[0,7.05,1.98],"to":["6.22cos(76pi/180)","6.22sin(76pi/180)",2.75],"width":"thin"},{"from":[1.5,3.4,0.55],"to":["4.9cos(64.7pi/180)","4.9sin(64.7pi/180)",2.9],"width":"thin","hidden":"show"}],"texts":[{"at":[0,5.4,5.5],"text":"\\mathit{z} = constant","dy":-3,"anchor":"middle"},{"at":[0,7.05,1.98],"text":"\\mathit{r} = constant","dy":17,"dx":10,"anchor":"middle"},{"at":[1.5,3.4,0.55],"text":"\\mathit{θ} = constant","dy":17,"anchor":"middle"},{"at":["6.22cos(85.2pi/180)","6.22sin(85.2pi/180)",4.175],"text":"D","dx":14,"dy":-4,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The transformation from rectangular coordinates to cylindrical coordinates can be treated as a change of variables from region $G$ in $r\theta z$-space to region $D$ in $xyz$-space.*

b. For spherical coordinates, the transformation is $T(\rho,\theta,\varphi)=(x,y,z)$ from the Cartesian $\rho\theta\varphi$-space to the Cartesian $xyz$-space (see the following figures). Here $x=\rho\sin\varphi\cos\theta,$ $y=\rho\sin\varphi\sin\theta,$ and $z=\rho\cos\varphi.$ The Jacobian for the transformation is

$$\begin{aligned}J(\rho,\theta,\varphi)&=\tfrac{\partial(x,y,z)}{\partial(\rho,\theta,\varphi)}=\begin{vmatrix}\tfrac{\partial x}{\partial\rho}&\tfrac{\partial x}{\partial\theta}&\tfrac{\partial x}{\partial\varphi}\\[4pt]\tfrac{\partial y}{\partial\rho}&\tfrac{\partial y}{\partial\theta}&\tfrac{\partial y}{\partial\varphi}\\[4pt]\tfrac{\partial z}{\partial\rho}&\tfrac{\partial z}{\partial\theta}&\tfrac{\partial z}{\partial\varphi}\end{vmatrix}\\[4pt]&=\begin{vmatrix}\sin\varphi\cos\theta&-\rho\sin\varphi\sin\theta&\rho\cos\varphi\cos\theta\\[4pt]\sin\varphi\sin\theta&\rho\sin\varphi\cos\theta&\rho\cos\varphi\sin\theta\\[4pt]\cos\varphi&0&-\rho\sin\varphi\end{vmatrix}.\end{aligned}$$

*Source note:* The source leaves out the minus sign of $\tfrac{\partial x}{\partial\theta}$ in this determinant, though its expansion below has it. It also calls the spaces of parts a and b planes, and prints the letter $p$ for $\rho$ in the name of the second.

Expanding the determinant with respect to the third row:

$$\begin{aligned}&=\cos\varphi\begin{vmatrix}-\rho\sin\varphi\sin\theta&\rho\cos\varphi\cos\theta\\[4pt]\rho\sin\varphi\cos\theta&\rho\cos\varphi\sin\theta\end{vmatrix}-\rho\sin\varphi\begin{vmatrix}\sin\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\[4pt]\sin\varphi\sin\theta&\rho\sin\varphi\cos\theta\end{vmatrix}\\[4pt]&=\cos\varphi(-\rho^2\sin\varphi\cos\varphi\sin^2\theta-\rho^2\sin\varphi\cos\varphi\cos^2\theta)\\[4pt]&\quad-\rho\sin\varphi(\rho\sin^2\varphi\cos^2\theta+\rho\sin^2\varphi\sin^2\theta)\\[4pt]&=-\rho^2\sin\varphi\cos^2\varphi(\sin^2\theta+\cos^2\theta)-\rho^2\sin\varphi\sin^2\varphi(\sin^2\theta+\cos^2\theta)\\[4pt]&=-\rho^2\sin\varphi\cos^2\varphi-\rho^2\sin\varphi\sin^2\varphi\\[4pt]&=-\rho^2\sin\varphi(\cos^2\varphi+\sin^2\varphi)=-\rho^2\sin\varphi.\end{aligned}$$

*Source note:* In the first small determinant, the source prints $\rho\sin\varphi\sin\theta$ in the lower left corner. The entry is $\tfrac{\partial y}{\partial\theta}=\rho\sin\varphi\cos\theta,$ which the next line uses.

Since $0\le\varphi\le\pi,$ we must have $\sin\varphi\ge0.$ Thus $\lvert J(\rho,\theta,\varphi)\rvert=\lvert-\rho^2\sin\varphi\rvert=\rho^2\sin\varphi.$

{{< apfigure kind="space" >}}
{"ariaLabel":"A box G in ρ θ φ‐space, with its faces parallel to the coordinate planes.","projection":{"x":[222,1],"y":[-14.8,1],"z":[90,1]},"unit":30,"axes":{"x":{"from":0,"to":4.7,"label":"ρ"},"y":{"from":0,"to":7,"label":"θ"},"z":{"from":0,"to":6.4,"label":"φ"}},"boxes":[{"from":[1,4,4.2],"to":[3,7,7.2],"fill":0.12}],"texts":[{"at":[3,7,4.2],"text":"G","dx":16,"dy":16,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=\rho\sin\varphi\cos\theta,$ $y=\rho\sin\varphi\sin\theta,$ $z=\rho\cos\varphi$ takes this cube, with sides parallel to the coordinate axes, to the next region.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid region D in x y z‐space bounded by two spheres about the origin, two cones about the z-axis, and two upright planes through the z-axis. The outer side is labeled ρ = constant, the flat side is labeled θ = constant, and the lower side is labeled φ = constant. The inner corner nearest the z-axis on the flat side is the point (x, y, z), at distance ρ from the origin. The angle from the z-axis down to it is φ, and the angle from the x-axis to the point below it in the x y‐plane is θ.","projection":{"x":[220,0.62],"y":[-9,1],"z":[90,1]},"unit":46,"axes":{"x":{"from":0,"to":4,"label":"x"},"y":{"from":0,"to":4.6,"label":"y"},"z":{"from":0,"to":4.3,"label":"z"}},"quadrics":[{"kind":"sphere","r":7.08,"from":"7.08cos(54pi/180)","to":"7.08cos(36pi/180)","turn":[56.2,77.5],"fill":0.12},{"kind":"sphere","r":4.2,"from":"4.2cos(54pi/180)","to":"4.2cos(36pi/180)","turn":[56.2,77.5],"fill":0.2},{"kind":"cone","a":"tan(36pi/180)","b":"tan(36pi/180)","from":"4.2cos(36pi/180)","to":"7.08cos(36pi/180)","turn":[56.2,77.5],"fill":0.06,"inside":0.06},{"kind":"cone","a":"tan(54pi/180)","b":"tan(54pi/180)","from":"4.2cos(54pi/180)","to":"7.08cos(54pi/180)","turn":[56.2,77.5],"fill":0.24,"inside":0.24}],"surfaces":[{"x":"v*sin(u)*cos(56.2pi/180)","y":"v*sin(u)*sin(56.2pi/180)","z":"v*cos(u)","u":["36pi/180","54pi/180"],"v":[4.2,7.08],"samples":[16,2],"fill":0.18},{"x":"v*sin(u)*cos(77.5pi/180)","y":"v*sin(u)*sin(77.5pi/180)","z":"v*cos(u)","u":["36pi/180","54pi/180"],"v":[4.2,7.08],"samples":[16,2],"fill":0.18}],"points":[{"at":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)","4.2cos(36pi/180)"]}],"segments":[{"from":[0,0,0],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)","4.2cos(36pi/180)"],"label":"ρ","italic":true,"labelOffset":[10,4]},{"from":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)","4.2cos(36pi/180)"],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)",0]},{"from":[0,0,0],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)",0]},{"from":[0,0.75,4.05],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)","4.2cos(36pi/180)"],"width":"thin"},{"from":[0,1.65,5.1],"to":["5.5sin(42pi/180)cos(56.2pi/180)","5.5sin(42pi/180)sin(56.2pi/180)","5.5cos(42pi/180)"],"width":"thin","hidden":"show"},{"from":[0,5.35,5.25],"to":["7.08sin(46pi/180)cos(70pi/180)","7.08sin(46pi/180)sin(70pi/180)","7.08cos(46pi/180)"],"width":"thin"},{"from":[0,4.1,1.25],"to":["5.8sin(54pi/180)cos(67pi/180)","5.8sin(54pi/180)sin(67pi/180)","5.8cos(54pi/180)"],"width":"thin","hidden":"show"}],"angles":[{"from":[0,0,1],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)","4.2cos(36pi/180)"],"r":2.1,"label":"φ","arrows":"end"},{"from":[1,0,0],"to":["4.2sin(36pi/180)cos(56.2pi/180)","4.2sin(36pi/180)sin(56.2pi/180)",0],"r":0.9,"label":"θ","arrows":"end"}],"texts":[{"at":[0,0.7,4.15],"text":"(\\mathit{x}, \\mathit{y}, \\mathit{z})","dy":-3,"anchor":"middle"},{"at":[0,1.6,5.2],"text":"\\mathit{θ} = constant","dy":-3,"anchor":"middle"},{"at":[0,5.4,5.25],"text":"\\mathit{ρ} = constant","anchor":"start","dx":3,"dy":4},{"at":[0,4.1,1.25],"text":"\\mathit{φ} = constant","dy":17,"anchor":"middle"},{"at":["7.08sin(54pi/180)cos(77.5pi/180)","7.08sin(54pi/180)sin(77.5pi/180)","7.08cos(54pi/180)"],"text":"D","dx":13,"dy":6,"italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*The transformation from rectangular coordinates to spherical coordinates can be treated as a change of variables from region $G$ in $\rho\theta\varphi$-space to region $D$ in $xyz$-space.*

*Source note:* The source marks one axis of the first drawing $r.$ That axis is $\rho,$ as in the equations, and it is marked so here.

Then the triple integral becomes

$$\iiint_D f(x,y,z)\,dV=\iiint_G f(\rho\sin\varphi\cos\theta,\rho\sin\varphi\sin\theta,\rho\cos\varphi)\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.$$

Let’s try another example with a different substitution.

### Example: Evaluating a Triple Integral with a Change of Variables

Evaluate the triple integral

$$\int_0^3\int_0^4\int_{y/2}^{(y/2)+1}\left(x+\tfrac{z}{3}\right)dx\,dy\,dz$$

in $xyz$-space by using the transformation

$$u=(2x-y)/2,\ v=y/2,\ \text{and}\ w=z/3.$$

Then integrate over an appropriate region in $uvw$-space.

**Solution**

As before, some kind of sketch of the region $D$ in $xyz$-space over which we have to perform the integration can help identify the region $G$ in $uvw$-space (see the figures below). Clearly $D$ in $xyz$-space is bounded by the planes $x=y/2,$ $x=(y/2)+1,$ $y=0,$ $y=4,$ $z=0,$ and $z=3.$ We also know that we have to use $u=(2x-y)/2,$ $v=y/2,$ and $w=z/3$ for the transformations. We need to solve for $x,$ $y,$ and $z.$ Here we find that $x=u+v,$ $y=2v,$ and $z=3w.$

Using elementary algebra, we can find the corresponding surfaces for the region $G$ and the limits of integration in $uvw$-space. It is convenient to list these equations in a table.

| Equations in $xyz$ for the region $D$ | Corresponding equations in $uvw$ for the region $G$ | Limits for the integration in $uvw$ |
| :--- | :--- | :--- |
| $x=y/2$ | $u+v=2v/2=v$ | $u=0$ |
| $x=(y/2)+1$ | $u+v=(2v/2)+1=v+1$ | $u=1$ |
| $y=0$ | $2v=0$ | $v=0$ |
| $y=4$ | $2v=4$ | $v=2$ |
| $z=0$ | $3w=0$ | $w=0$ |
| $z=3$ | $3w=3$ | $w=1$ |

*Source note:* The first paragraph of the source’s solution exchanges the names $G$ and $D$ and gives the last plane as $z=4,$ and the second row of its table repeats $x=y/2.$ These are corrected here to agree with the integral and with the rest of the example.

{{< apfigure kind="space" >}}
{"ariaLabel":"A box G in u v w‐space with one corner at the origin and sides of length 1 along the u-axis, 2 along the v-axis, and 1 along the w-axis.","projection":{"x":[224.4,0.793],"y":[-15,0.857],"z":[90,1]},"unit":95,"axes":{"x":{"from":0,"to":2,"label":"u"},"y":{"from":0,"to":2.75,"label":"v"},"z":{"from":0,"to":1.65,"label":"w"}},"boxes":[{"from":[0,0,0],"to":[1,2,1],"fill":0.12,"opaque":"glass"}],"texts":[{"at":[0.5,1,1],"text":"G","dy":5,"italic":true,"anchor":"middle"},{"at":[1,0,0],"text":"1","dx":-11,"dy":2,"anchor":"middle"},{"at":[0,2,0],"text":"2","dx":11,"dy":-7,"anchor":"middle"},{"at":[0,0,1],"text":"1","dx":-9,"dy":-4,"anchor":"middle"}]}
{{< /apfigure >}}

The transformation $x=u+v,$ $y=2v,$ $z=3w$ takes this box to the next region.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid D in x y z‐space from z = 0 to z = 3 and from y = 0 to y = 4. Its base is a parallelogram with corners at the origin, 1 on the x-axis, (3, 4, 0), and (2, 4, 0). The upright side through the origin is labeled rear plane, x = y/2, or y = 2x. The upright side in front of it is labeled front plane, x = y/2 + 1, or y = 2x − 2.","projection":{"x":[224.4,0.813],"y":[-14.7,1.05],"z":[90,0.96]},"unit":58,"axes":{"x":{"from":0,"to":3.4,"label":"x"},"y":{"from":0,"to":5,"label":"y"},"z":{"from":0,"to":4.1,"label":"z"}},"polygons":[{"points":[[1,0,0],[3,4,0],[3,4,3],[1,0,3]],"fill":0.2,"opaque":"glass"},{"points":[[3,4,0],[2,4,0],[2,4,3],[3,4,3]],"fill":0.12,"opaque":"glass"},{"points":[[0,0,3],[1,0,3],[3,4,3],[2,4,3]],"fill":0.06,"opaque":"glass"},{"points":[[0,0,0],[2,4,0],[2,4,3],[0,0,3]],"fill":0.03,"opaque":"glass"},{"points":[[0,0,0],[1,0,0],[1,0,3],[0,0,3]],"fill":0.03,"opaque":"glass"}],"segments":[{"from":[0,4,0],"to":[2,4,0],"width":"thin"},{"from":[0,3.6,5.4],"to":[1.4,2.8,3],"width":"thin"},{"from":[3.2,1,-0.75],"to":[2,2,0.8],"width":"thin"}],"texts":[{"at":[1.35,1.7,3],"text":"D","dy":5,"italic":true,"anchor":"middle"},{"at":[1,0,0],"text":"1","dx":-11,"dy":0,"anchor":"middle"},{"at":[0,4,0],"text":"4","dx":8,"dy":-8,"anchor":"middle"},{"at":[0,0,3],"text":"3","dx":-10,"dy":-3,"anchor":"middle"},{"at":[0,3.6,5.4],"text":"Rear plane:","dy":-36,"anchor":"middle"},{"at":[0,3.6,5.4],"text":"\\mathit{x} = \\frac{\\mathit{y}}{2}, or \\mathit{y} = 2\\mathit{x}","dy":-12,"anchor":"middle"},{"at":[3.2,1,-0.75],"text":"Front plane:","dy":17,"anchor":"middle"},{"at":[3.2,1,-0.75],"text":"\\mathit{x} = \\frac{\\mathit{y}}{2} + 1, or \\mathit{y} = 2\\mathit{x} − 2","dy":45,"anchor":"middle"}]}
{{< /apfigure >}}

*The region $G$ in $uvw$-space is transformed to region $D$ in $xyz$-space.*

*Source note:* The source draws the rear plane through the point $(1,4,0)$ and the front plane through $(2,4,0).$ The equations on its labels put them through $(2,4,0)$ and $(3,4,0),$ as they are drawn here.

Now we can calculate the Jacobian for the transformation:

$$J(u,v,w)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial x}{\partial v}&\tfrac{\partial x}{\partial w}\\[4pt]\tfrac{\partial y}{\partial u}&\tfrac{\partial y}{\partial v}&\tfrac{\partial y}{\partial w}\\[4pt]\tfrac{\partial z}{\partial u}&\tfrac{\partial z}{\partial v}&\tfrac{\partial z}{\partial w}\end{vmatrix}=\begin{vmatrix}1&1&0\\[4pt]0&2&0\\[4pt]0&0&3\end{vmatrix}=6.$$

The function to be integrated becomes

$$f(x,y,z)=x+\tfrac{z}{3}=u+v+\tfrac{3w}{3}=u+v+w.$$

We are now ready to put everything together and complete the problem.

$$\begin{aligned}&\int_0^3\int_0^4\int_{y/2}^{(y/2)+1}\left(x+\tfrac{z}{3}\right)dx\,dy\,dz\\[4pt]&=\int_0^1\int_0^2\int_0^1(u+v+w)\lvert J(u,v,w)\rvert\,du\,dv\,dw\\[4pt]&=\int_0^1\int_0^2\int_0^1(u+v+w)\lvert6\rvert\,du\,dv\,dw\\[4pt]&=6\int_0^1\int_0^2\int_0^1(u+v+w)\,du\,dv\,dw=6\int_0^1\int_0^2\left[\tfrac{u^2}{2}+vu+wu\right]_0^1dv\,dw\\[4pt]&=6\int_0^1\int_0^2\left(\tfrac{1}{2}+v+w\right)dv\,dw=6\int_0^1\left[\tfrac{1}{2}v+\tfrac{v^2}{2}+wv\right]_0^2dw\\[4pt]&=6\int_0^1(3+2w)\,dw=6\left[3w+w^2\right]_0^1=24.\end{aligned}$$

{{< fillin
  question="Let $D$ be the region in $xyz$-space defined by $1\le x\le2,$ $0\le xy\le2,$ and $0\le z\le1.$ Evaluate $\iiint_D(x^2y+3xyz)\,dx\,dy\,dz$ by using the transformation $u=x,$ $v=xy,$ and $w=3z.$ Enter the exact value."
  answer="2+\ln8"
  answerForm="exact"
  answerDisplay="$2+\ln8$"
  hint="Make a table for each surface of the regions and decide on the limits, as shown in the example."
>}}

## Key concepts

- A transformation $T$ is a function that transforms a region $G$ in one plane (space) into a region $R$ in another plane (space) by a change of variables.
- A transformation $T\text{:}\ G\to R$ defined as $T(u,v)=(x,y)$ (or $T(u,v,w)=(x,y,z)$) is said to be a one-to-one transformation if no two points map to the same image point.
- If $f$ is continuous on $R,$ then $\iint_R f(x,y)\,dA=\iint_S f(g(u,v),h(u,v))\left\lvert\tfrac{\partial(x,y)}{\partial(u,v)}\right\rvert du\,dv.$
- If $F$ is continuous on $R,$ then

$$\begin{aligned}&\iiint_R F(x,y,z)\,dV\\[4pt]&=\iiint_G F(g(u,v,w),h(u,v,w),k(u,v,w))\left\lvert\tfrac{\partial(x,y,z)}{\partial(u,v,w)}\right\rvert du\,dv\,dw\\[4pt]&=\iiint_G H(u,v,w)\lvert J(u,v,w)\rvert\,du\,dv\,dw.\end{aligned}$$

## Key terms

- **Jacobian** — the Jacobian $J(u,v)$ in two variables is a $2\times2$ determinant: $J(u,v)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}\end{vmatrix};$ the Jacobian $J(u,v,w)$ in three variables is a $3\times3$ determinant: $J(u,v,w)=\begin{vmatrix}\tfrac{\partial x}{\partial u}&\tfrac{\partial y}{\partial u}&\tfrac{\partial z}{\partial u}\\[4pt]\tfrac{\partial x}{\partial v}&\tfrac{\partial y}{\partial v}&\tfrac{\partial z}{\partial v}\\[4pt]\tfrac{\partial x}{\partial w}&\tfrac{\partial y}{\partial w}&\tfrac{\partial z}{\partial w}\end{vmatrix}$
- **one-to-one transformation** — a transformation $T\text{:}\ G\to R$ defined as $T(u,v)=(x,y)$ is said to be one-to-one if no two points map to the same image point
- **planar transformation** — a function $T$ that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables
- **transformation** — a function that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables

## Practice

### Determine the image of a region under a given transformation of variables

{{< fillin
  question="The function $T\text{:}\ S\to R,$ $T(u,v)=(x,y)$ on the region $S=\{(u,v)\mid0\le u\le1,0\le v\le1\}$ bounded by the unit square is given by $x=\frac{u}{2},$ $y=\frac{v}{3}.$ Find the images of the vertices $(1,0),$ $(0,1),$ and $(1,1)$ of $S.$ Enter $T(1,0),$ $T(0,1),$ and $T(1,1),$ in that order, as points separated by commas. Enter exact values."
  answer="(\frac{1}{2},0),(0,\frac{1}{3}),(\frac{1}{2},\frac{1}{3})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{1}{2},0\right),$ $\left(0,\tfrac{1}{3}\right),$ $\left(\tfrac{1}{2},\tfrac{1}{3}\right)$"
  hint="Substitute the coordinates $u$ and $v$ of each vertex into both formulas."
>}}

{{< fillin
  question="The function $T\text{:}\ S\to R,$ $T(u,v)=(x,y)$ on the region $S=\{(u,v)\mid0\le u\le1,0\le v\le1\}$ bounded by the unit square is given by $x=2u-v,$ $y=u+2v.$ Find the images of the vertices $(1,0),$ $(0,1),$ and $(1,1)$ of $S.$ Enter $T(1,0),$ $T(0,1),$ and $T(1,1),$ in that order, as points separated by commas."
  answer="(2,1),(-1,2),(1,3)"
  answerForm="decimal"
  answerDisplay="$(2,1),$ $(-1,2),$ $(1,3)$"
  hint="Substitute the coordinates $u$ and $v$ of each vertex into both formulas."
>}}

{{< multiplechoice
  question="Determine whether the transformation $T\text{:}\ S\to R$ is one-to-one or not: $x=u^4,$ $y=u^2+v,$ where $S$ is the triangle of vertices $(-2,0),$ $(2,0),$ and $(0,2).$"
  answer="not one-to-one"
  hint="Suppose two points of $S$ have the same image, and see whether they must be the same point."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the transformation $T\text{:}\ S\to R$ is one-to-one or not: $T(u,v)=(2u-v,u),$ where $S$ is the triangle of vertices $(-1,1),$ $(-1,-1),$ and $(1,-1).$"
  answer="one-to-one"
  hint="Suppose two points of $S$ have the same image, and see whether they must be the same point."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine whether the transformation $T\text{:}\ S\to R$ is one-to-one or not: $x=u^2+v+w,$ $y=u^2+v,$ $z=w,$ where $S=R=\mathbb{R}^3.$"
  answer="not one-to-one"
  hint="Suppose two points of $S$ have the same image, and see whether they must be the same point."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

{{< fillin
  question="The transformation $T\text{:}\ S\to R$ is one-to-one. Find its related inverse transformation $T^{-1}\text{:}\ R\to S\text{:}$ $x=u+2v,$ $y=-u+v,$ where $S=R=\mathbb{R}^2.$ Enter it in the form $u=\ldots,$ $v=\ldots,$ separated by commas."
  answer="u=\frac{x-2y}{3},v=\frac{x+y}{3}"
  accept="(\frac{x-2y}{3},\frac{x+y}{3})"
  answerMode="unordered"
  answerDisplay="$u=\tfrac{x-2y}{3},$ $v=\tfrac{x+y}{3}$"
  hint="Add the two equations to eliminate $u,$ and then find the other variable by substitution."
>}}

{{< fillin
  question="The transformation $T\text{:}\ S\to R$ is one-to-one. Find its related inverse transformation $T^{-1}\text{:}\ R\to S\text{:}$ $x=\ln u,$ $y=\ln(uv),$ where $S=\{(u,v)\mid u>0,v>0\}$ and $R=\mathbb{R}^2.$ Enter it in the form $u=\ldots,$ $v=\ldots,$ separated by commas."
  answer="u=e^{x},v=e^{y-x}"
  accept="(e^{x},e^{y-x})"
  answerMode="unordered"
  answerDisplay="$u=e^x,$ $v=e^{y-x}$"
  hint="Write each equation in exponential form. Solve the first for one variable, and use it in the second."
>}}

{{< fillin
  question="The transformation $T\text{:}\ S\to R$ is one-to-one. Find its related inverse transformation $T^{-1}\text{:}\ R\to S\text{:}$ $x=u+v,$ $y=v+w,$ $z=u+w,$ where $S=R=\mathbb{R}^3.$ Enter it in the form $u=\ldots,$ $v=\ldots,$ $w=\ldots,$ separated by commas."
  answer="u=\frac{x-y+z}{2},v=\frac{x+y-z}{2},w=\frac{-x+y+z}{2}"
  accept="(\frac{x-y+z}{2},\frac{x+y-z}{2},\frac{-x+y+z}{2})"
  answerMode="unordered"
  answerDisplay="$u=\tfrac{x-y+z}{2},$ $v=\tfrac{x+y-z}{2},$ $w=\tfrac{-x+y+z}{2}$"
  hint="Add all three equations to find the sum of $u,$ $v,$ and $w,$ and compare that sum with each equation."
>}}

{{< fillin
  question="The transformation $T\text{:}\ S\to R,$ $T(u,v)=(x,y)$ and the region $R\subset\mathbb{R}^2$ are given: $x=au,$ $y=bv,$ $R=\left\{(x,y)\mid\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\right\},$ where $a,b>0.$ Find the region $S\subset\mathbb{R}^2.$ Enter an inequality in $u$ and $v$ that describes $S.$"
  answer="u^{2}+v^{2}\le1"
  answerForm="no-like-terms"
  answerDisplay="$u^2+v^2\le1$"
  hint="Substitute the formulas for $x$ and $y$ into the inequality that describes $R,$ and simplify."
>}}

{{< fillin
  question="The transformation $T\text{:}\ S\to R,$ $T(u,v,w)=(x,y,z)$ and the region $R\subset\mathbb{R}^3$ are given: $x=au,$ $y=bv,$ $z=cw,$ $R=\left\{(x,y,z)\mid\frac{x^2}{a^2}-\frac{y^2}{b^2}-\frac{z^2}{c^2}\le1,z>0\right\},$ where $a,b,c>0.$ The region $S\subset\mathbb{R}^3$ is described by $w>0$ together with a second inequality. Enter the second inequality, in $u,$ $v,$ and $w.$"
  answer="u^{2}-v^{2}-w^{2}\le1"
  answerForm="no-like-terms"
  answerDisplay="$u^2-v^2-w^2\le1$"
  hint="Substitute the formulas for $x,$ $y,$ and $z$ into the inequality that describes $R,$ and simplify."
>}}

*Source note:* The source writes the set $R$ of this exercise with points $(x,y)$ and places it in $\mathbb{R}^2.$ It has three variables, so it is written here with points $(x,y,z)$ in $\mathbb{R}^3.$

{{< fillin
  question="The transformations $T_i\text{:}\ \mathbb{R}^2\to\mathbb{R}^2,$ $i=1,\ldots,4,$ defined by $T_1(u,v)=(u,-v),$ $T_2(u,v)=(-u,v),$ $T_3(u,v)=(-u,-v),$ and $T_4(u,v)=(v,u)$ are called reflections about the $x$-axis, $y$-axis, origin, and the line $y=x,$ respectively. Find the image of the region $S=\{(u,v)\mid u^2+v^2-2u-4v+1\le0\}$ in the $xy$-plane through the transformation $T_1\circ T_2\circ T_3\circ T_4.$ Enter an inequality in $x$ and $y$ that describes the image."
  answer="x^{2}+y^{2}-4x-2y+1\le0"
  answerForm="decimal"
  answerDisplay="$x^2+y^2-4x-2y+1\le0$"
  hint="Apply the four transformations one after another, starting with $T_4,$ to find $x$ and $y$ in terms of $u$ and $v.$"
>}}

{{< fillin
  question="The transformation $T_{a,0}\text{:}\ \mathbb{R}^2\to\mathbb{R}^2,$ $T_{a,0}(u,v)=(u+av,v),$ where $a\ne0$ is a real number, is called a shear in the $x$-direction. The transformation $T_{0,b}\text{:}\ \mathbb{R}^2\to\mathbb{R}^2,$ $T_{0,b}(u,v)=(u,bu+v),$ where $b\ne0$ is a real number, is called a shear in the $y$-direction. Find the transformation $T_{0,2}\circ T_{3,0}.$ Enter $(T_{0,2}\circ T_{3,0})(u,v)$ as an ordered pair in $u$ and $v.$"
  answer="(u+3v,2u+7v)"
  answerDisplay="$(u+3v,2u+7v)$"
  hint="Apply $T_{3,0}$ first. Its two components take the places of $u$ and $v$ in the formula for $T_{0,2}.$"
>}}

### Compute the Jacobian of a given transformation

{{< fillin
  question="Find the Jacobian $J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$ of the transformation $x=\frac{u^3}{2},$ $y=\frac{v}{u^2}.$ Enter $J.$"
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{2}$"
  hint="Put the partial derivatives of $x$ in the first row of a determinant and those of $y$ in the second."
>}}

{{< fillin
  question="Find the Jacobian $J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$ of the transformation $x=ue^v,$ $y=e^{-v}.$ Enter $J.$"
  answer="-1"
  answerForm="decimal"
  hint="One of the four partial derivatives is $0.$ In the product that is left, the exponential factors combine."
>}}

{{< fillin
  question="Find the Jacobian $J(u,v)=\frac{\partial(x,y)}{\partial(u,v)}$ of the transformation $x=v\sin(u^2),$ $y=v\cos(u^2).$ Enter $J.$"
  answer="2uv"
  answerForm="evaluated-trig no-like-terms"
  answerDisplay="$2uv$"
  hint="Use the chain rule for the partial derivatives with respect to $u,$ and a Pythagorean identity to simplify the determinant."
>}}

{{< fillin
  question="Find the Jacobian $J(u,v,w)=\frac{\partial(x,y,z)}{\partial(u,v,w)}$ of the transformation $x=v\cosh\left(\frac{1}{u}\right),$ $y=v\sinh\left(\frac{1}{u}\right),$ $z=u+w^2.$ Enter $J$ as a single fraction."
  answer="\frac{2vw}{u^{2}}"
  answerForm="reduced-fraction"
  answerDisplay="$\tfrac{2vw}{u^2}$"
  hint="Expand the $3\times3$ determinant along the column of partial derivatives with respect to $w,$ and use $\cosh^2t-\sinh^2t=1.$"
>}}

*Source note:* The source’s answer gives a second form beside the correct one. That form puts $z$ in the place of $v,$ and it is not equal to the first.

{{< fillin
  question="Find the Jacobian $J(u,v,w)=\frac{\partial(x,y,z)}{\partial(u,v,w)}$ of the transformation $x=u-v,$ $y=u+v,$ $z=u+v+w.$ Enter $J.$"
  answer="2"
  answerForm="decimal"
  hint="Write the $3\times3$ determinant of partial derivatives, and expand it along the row or column with the most zeros."
>}}

### Evaluate a double integral using a change of variables

The triangular region $R$ with the vertices $(0,0),$ $(2,0),$ and $(1,3)$ is shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded triangle R with vertices (0, 0), (2, 0), and (1, 3).","polylines":[{"through":[[0,0],[2,0],[1,3],[0,0]]}],"areas":[{"top":{"polyline":{"through":[[0,0],[1,3],[2,0]]}},"from":0,"to":2}],"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xMin":0,"xMax":2.3,"yMin":0,"yMax":3.3,"unit":85,"xTickStep":0.5,"yTickStep":0.5,"xBareTicks":[0.5,1.5],"yBareTicks":[0.5,1.5,2.5]}
{{< /apfigure >}}

{{< fillin
  question="Find a transformation $T\text{:}\ S\to R,$ $T(u,v)=(x,y)=(au+bv,cu+dv),$ where $a,$ $b,$ $c,$ and $d$ are real numbers with $ad-bc\ne0$ such that $T^{-1}(0,0)=(0,0),$ $T^{-1}(2,0)=(1,0),$ and $T^{-1}(1,3)=(0,1),$ for the triangular region $R$ shown in the figure above. Enter $T(u,v)$ as an ordered pair in $u$ and $v.$"
  answer="(2u+v,3v)"
  answerDisplay="$(2u+v,3v)$"
  hint="The conditions give $T(1,0)$ and $T(0,1).$ The first settles $a$ and $c,$ and the second settles $b$ and $d.$"
>}}

{{< fillin
  question="Use the linear transformation $T\text{:}\ S\to R$ with $T(0,0)=(0,0),$ $T(1,0)=(2,0),$ and $T(0,1)=(1,3)$ to find the area $A(R)$ of the triangular region $R$ shown in the figure above."
  answer="3"
  answerForm="decimal"
  hint="Integrate the absolute value of the Jacobian over the triangle $S$ in the $uv$-plane."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded parallelogram R with vertices (0, 0), (1, 0), (2, 1), and (1, 1).","polylines":[{"through":[[0,0],[1,0],[2,1],[1,1],[0,0]]}],"areas":[{"top":{"polyline":{"through":[[0,0],[1,1],[2,1]]}},"bottom":{"polyline":{"through":[[0,0],[1,0],[2,1]]}},"from":0,"to":2}],"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xMin":0,"xMax":2.15,"yMin":0,"yMax":1.08,"xUnit":135,"yUnit":280,"xTickStep":0.25,"yTickStep":0.1,"xBareTicks":[0.25,0.75,1.25,1.75],"yBareTicks":[0.1,0.3,0.5,0.7,0.9]}
{{< /apfigure >}}

*The parallelogram $R$ of vertices $(0,0),$ $(1,0),$ $(2,1),$ and $(1,1).$*

{{< fillin
  question="Use the transformation $u=y-x,$ $v=y,$ to evaluate the integral $\iint_R(y^2-xy)\,dA$ on the parallelogram $R$ of vertices $(0,0),$ $(1,0),$ $(2,1),$ and $(1,1)$ shown in the figure above. Enter the exact value."
  answer="-\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1}{4}$"
  hint="Factor the integrand. Each side of $R$ lies on a line where $u$ or $v$ is constant."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded square R with vertices (0, 0), (1, 1), (0, 2), and (−1, 1).","polylines":[{"through":[[0,0],[1,1],[0,2],[-1,1],[0,0]]}],"areas":[{"top":{"polyline":{"through":[[-1,1],[0,2],[1,1]]}},"bottom":{"polyline":{"through":[[-1,1],[0,0],[1,1]]}},"from":-1,"to":1}],"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xMin":-1.12,"xMax":1.15,"yMin":0,"yMax":2.15,"unit":140,"xTickStep":0.25,"yTickStep":0.25,"xBareTicks":[-0.75,-0.25,0.25,0.75],"yBareTicks":[0.25,0.75,1.25,1.75]}
{{< /apfigure >}}

*The square $R$ determined by the lines $y=x,$ $y=-x+2,$ $y=x+2,$ and $y=-x.$*

{{< fillin
  question="Use the transformation $y-x=u,$ $x+y=v$ to evaluate the integral $\iint_R\sin(x-y)\,dA$ on the square $R$ determined by the lines $y=x,$ $y=-x+2,$ $y=x+2,$ and $y=-x$ shown in the figure above. Enter the exact value."
  answer="-1+\cos2"
  answerForm="exact"
  answerDisplay="$-1+\cos2$"
  hint="Write each of the four lines in terms of $u$ and $v$ to find the limits. The integrand depends on one of the new variables only."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded ellipse R centered at the origin, crossing the x-axis at −1 and 1 and the y-axis at −0.2 and 0.2.","xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xMin":-1.19,"xMax":1.19,"yMin":-0.28,"yMax":0.28,"xUnit":170,"yUnit":340,"xTickStep":0.2,"yTickStep":0.1,"xBareTicks":[-1,-0.8,-0.4,0.4,0.8,1],"yBareTicks":[-0.2,0.2],"texts":[{"at":[-1.03,-0.053],"text":"−1","anchor":"end","fontSize":11},{"at":[1.03,-0.053],"text":"1","anchor":"start","fontSize":11},{"at":[-0.03,0.218],"text":"0.2","anchor":"end","fontSize":11},{"at":[-0.03,-0.244],"text":"−0.2","anchor":"end","fontSize":11}],"circles":[{"at":[0,0],"rx":1,"ry":0.2}],"areas":[{"top":{"circle":{"at":[0,0],"rx":1,"ry":0.2,"arc":"upper"}},"bottom":{"circle":{"at":[0,0],"rx":1,"ry":0.2,"arc":"lower"}},"from":-1,"to":1}]}
{{< /apfigure >}}

*The region $R$ bounded by the ellipse $x^2+25y^2=1.$*

{{< fillin
  question="Use the transformation $x=u,$ $5y=v$ to evaluate the integral $\iint_R(x^2+25y^2)^2\,dA$ on the region $R$ bounded by the ellipse $x^2+25y^2=1$ shown in the figure above. Enter the exact value."
  answer="\frac{\pi}{15}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{15}$"
  hint="The new region is a disk, so a second change of variables, to polar coordinates, finishes the work."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A shaded trapezoid R with vertices (1, 0), (2, 0), (0, 2), and (0, 1).","polylines":[{"through":[[1,0],[2,0],[0,2],[0,1],[1,0]]}],"areas":[{"top":{"line":{"slope":-1,"intercept":2}},"bottom":{"polyline":{"through":[[0,1],[1,0],[2,0]]}},"from":0,"to":2}],"xLabel":"x","yLabel":"y","grid":false,"tickLabels":true,"xMin":0,"xMax":2.15,"yMin":0,"yMax":2.15,"unit":140,"xTickStep":0.25,"yTickStep":0.25,"xBareTicks":[0.25,0.75,1.25,1.75],"yBareTicks":[0.25,0.75,1.25,1.75]}
{{< /apfigure >}}

*The trapezoidal region $R$ determined by the points $(1,0),$ $(2,0),$ $(0,2),$ and $(0,1).$*

{{< fillin
  question="Use the transformation $u=x+y,$ $v=x-y$ to evaluate the integral $\iint_R(x^3+3x^2y+3xy^2+y^3)\,dA$ on the trapezoidal region $R$ determined by the points $(1,0),$ $(2,0),$ $(0,2),$ and $(0,1)$ shown in the figure above. Enter the exact value."
  answer="\frac{31}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{31}{5}$"
  hint="The integrand is a perfect cube. On the axes, one of the new variables is equal to the other or to its opposite."
>}}

{{< fillin
  question="Find the area of the region in the first quadrant bounded by the curves $xy=2,$ $xy=3,$ $y=x,$ and $y=2x$ by using the transformation $u=xy$ and $v=\frac{y}{x}.$ Enter the exact value."
  answer="\frac{\ln2}{2}"
  answerForm="exact"
  answerDisplay="$\tfrac{\ln2}{2}$"
  hint="Each boundary curve becomes a line on which $u$ or $v$ is constant. The Jacobian of $x$ and $y$ is the reciprocal of the Jacobian of $u$ and $v.$"
>}}

*Source note:* The source does not name the quadrant. The four curves also bound a region of the same shape in the third quadrant.

{{< fillin
  question="Let $S=\{(u,v)\mid u^2+v^2-2u-4v+1\le0\}.$ Evaluate the integral $\iint_S\sin(u^2)\,du\,dv$ by using a calculator or a computer. Round to two decimal places."
  answer="3.16"
  answerForm="decimal"
  hint="Complete the squares to see what kind of region $S$ is, integrate with respect to $v$ first, and approximate the integral that is left."
>}}

{{< fillin
  question="A shear in the $x$-direction is $T_{a,0}(u,v)=(u+av,v),$ and a shear in the $y$-direction is $T_{0,b}(u,v)=(u,bu+v),$ where $a$ and $b$ are nonzero real numbers. Let $R$ be the image of the trapezoidal region $S$ bounded by $u=0,$ $v=0,$ $v=1,$ and $v=2-u$ through the transformation $T_{0,2}\circ T_{3,0}.$ Find the area of the region $R$ by using the area of region $S.$"
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{2}$"
  hint="Find the area of the trapezoid, and see what the absolute value of the Jacobian of a shear does to an area."
>}}

{{< fillin
  question="Lamé ovals (or superellipses) are plane curves of equations $\left(\frac{x}{a}\right)^n+\left(\frac{y}{b}\right)^n=1$ in the first quadrant, continued by symmetry about both axes, where $a,$ $b,$ and $n$ are positive real numbers. They have been consistently used by designers and architects. A parking garage in a shopping center in Peterborough, Ontario, has the shape of a superellipse with $\frac{a}{b}=\frac{9}{7}.$ Use a calculator or a computer to find an approximation of the area of the parking garage in the case $a=900$ yards, $b=700$ yards, and $n=2.72.$ Round to the nearest square yard."
  answer="2177216"
  answerForm="decimal"
  answerDisplay="$2{,}177{,}216$"
  hint="By symmetry, find the area in the first quadrant first. The transformation $x=au,$ $y=bv$ leaves an integral with $n$ alone in it."
>}}

*Source note:* The source gives the equation without saying how the curve continues where $x$ or $y$ is negative, and there a power with exponent $2.72$ is not a real number. The question says how. The source also gives two values of $n,$ the number $e$ for the design and $2.72$ for the calculation; the question gives $2.72,$ which the source’s answer uses.

### Evaluate a triple integral using a change of variables

The solid $R$ bounded by the circular cylinder $x^2+y^2=9$ and the planes $z=0,$ $z=1,$ $x=0,$ and $y=0$ is shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid R in a numbered box. The solid is a quarter of a circular cylinder x² + y² = 9 about the z-axis, from z = 0 to z = 1, on the side where x and y are not negative.","projection":{"x":[231.5,0.72],"y":[-14,1],"z":[90,2.65]},"unit":78,"boxes":[{"from":[0,0,0],"to":[3,3,1],"hidden":"dashed","ticks":[{"edge":"1*0","step":1,"from":0,"along":"x","label":"y"},{"edge":"*10","step":1,"from":0,"along":"y","label":"x"},{"edge":"10*","step":0.25,"from":0,"along":"-y","label":"z"},{"edge":"1*0","step":0.1,"along":"x","labels":false,"length":2},{"edge":"*10","step":0.1,"along":"y","labels":false,"length":2},{"edge":"10*","step":0.05,"along":"-y","labels":false,"length":2}]}],"quadrics":[{"kind":"cylinder","r":3,"from":0,"to":1,"turn":[0,90]}],"circles":[{"at":[0,0,1],"r":3,"plane":"xy","from":0,"to":90,"fill":0.2}]}
{{< /apfigure >}}

{{< fillin
  question="The transformation $T(r,\theta,z)=(r\cos\theta,r\sin\theta,z)$ takes a cylindrical box $S$ in $r\theta z$-space to the solid $R$ shown in the figure above, which is bounded by the circular cylinder $x^2+y^2=9$ and the planes $z=0,$ $z=1,$ $x=0,$ and $y=0.$ Find the values of $r$ in $S.$ Enter the inequality for $r$ in the form $a\le r\le b.$"
  answer="0\le r\le3"
  answerForm="decimal"
  answerDisplay="$0\le r\le3$"
  hint="Write the equation of the cylinder in terms of $r.$"
>}}

*To enter $\theta,$ type theta, and to enter $\pi,$ type pi.*

{{< fillin
  question="The transformation $T(r,\theta,z)=(r\cos\theta,r\sin\theta,z)$ takes a cylindrical box $S$ in $r\theta z$-space to the solid $R$ shown in the figure above, which is bounded by the circular cylinder $x^2+y^2=9$ and the planes $z=0,$ $z=1,$ $x=0,$ and $y=0.$ Find the values of $\theta$ in $S,$ with $0\le\theta<2\pi.$ Enter the inequality for $\theta$ in the form $a\le\theta\le b.$"
  answer="0\le\theta\le\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$0\le\theta\le\tfrac{\pi}{2}$"
  hint="Find the angle at which each of the two upright planes stands."
>}}

{{< fillin
  question="Evaluate the triple integral $\int_0^2\int_4^6\int_{3z}^{3z+2}(5-4y)\,dx\,dz\,dy$ by using the transformation $u=x-3z,$ $v=4y,$ and $w=z.$"
  answer="8"
  answerForm="decimal"
  hint="Solve for $x,$ $y,$ and $z,$ find the Jacobian, and write each limit in terms of the new variables."
>}}

{{< fillin
  question="Find the volume of a football whose shape is a spheroid $\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}=1$ whose length from tip to tip is $11$ inches and circumference at the center is $22$ inches. Give the volume in cubic inches. Round to two decimal places."
  answer="282.45"
  answerForm="decimal"
  hint="Find $a$ from the circumference and $c$ from the length. The transformation $x=au,$ $y=av,$ $z=cw$ takes the unit ball to the football."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 5.7: Change of Variables in Multiple Integrals](https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. A source figure with two panels is drawn as separate figures, one under another, with the words between them in the place of its arrow, and the enlarged piece of one drawing is a figure of its own. Five drawings are corrected, each with a note in place: the strips of the quarter circle, the arrow and the shaded piece in the region $R$ ruled by curves, the side curves of the region $S$ between two hyperbolas, two planes of the solid $D$ with a parallelogram for its base, and the name of an axis for spherical coordinates. In the last of these figures, the axes of the second panel are turned a few degrees so that the lower side of $D$ can be seen. The vectors on the enlarged piece are drawn as straight tangent arrows, where the source bends them along the sides. The names of the planes and spaces printed under the source’s panels are left to the captions and the text. Cross-references to figures and examples are reworded to name what they point to. Small slips of punctuation, one missing article, and one letter form in the running text are corrected. The interval in the proof that a transformation is one-to-one is corrected and the case of a zero angle is added; the absolute value of the Jacobian is restored where the source leaves it out, and the bars are left out of the definition of the Jacobian, where the determinant keeps its sign; and signs, entries, and names in three worked calculations are corrected, each with a note in place. Some long calculations are broken over more lines. Each checkpoint is an interactive component: the first asks for the inverse transformation only, without the image of the rectangle and the proof, and the one on the trapezoid states the substitution. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The exercises on the unit square ask for the images of three vertices, without the justification that the function is a $C^1$ transformation and without the graph. One region in space is written with points of three coordinates, one area names its quadrant, and one answer of the source is given in its correct form alone, each with a note in place. The exercise on the triangle is asked in two parts, the second with the conditions of the first restated. The exercises on reflections and on shears are asked in separate parts, without their graphs and without the vertices of the second image. The exercise on the quarter cylinder states the transformation and asks for two of the three intervals of the box. The exercise on the parking garage says how the curve is continued into the other quadrants and leaves out the name of its architect and the second value of the exponent, with a note in place. The $[\mathrm{T}]$ marker is dropped, and a calculator or a computer stands for a computer algebra system. Instructions on the form of an answer, a line on typing Greek letters, captions for four figures, and hints for the practice exercises are added. The region of integration is shaded in the figures of a half disk and of a parallelogram. The formula for $\theta$ in the first inverse transformation has its value on the $y$-axis added, with a note in place, and the square root curve that bounds one region is called a curve and not a line.</small>
