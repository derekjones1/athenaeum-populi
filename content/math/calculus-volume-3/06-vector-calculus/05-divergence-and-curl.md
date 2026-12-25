---
title: Divergence and Curl
description: >-
  Two operations on a vector field — divergence, which measures how much
  the field flows out of a point, and curl, which measures how it rotates
  about a point — with the tests they give for source-free and conservative
  fields and their place in Green’s theorem, magnetism, gravitation, and
  harmonic functions — adapted from OpenStax Calculus Volume 3, Section 6.5.
source_section: "6.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine divergence from the formula for a given vector field.
- Determine curl from the formula for a given vector field.
- Use the properties of curl and divergence to determine whether a vector field is conservative.
{{< /callout >}}

In this section, we examine two important operations on a vector field: divergence and curl. They are important to the field of calculus for several reasons, including the use of curl and divergence to develop some higher-dimensional versions of the Fundamental Theorem of Calculus. In addition, curl and divergence appear in mathematical descriptions of fluid mechanics, electromagnetism, and elasticity theory, which are important concepts in physics and engineering. We can also apply curl and divergence to other concepts we already explored. For example, under certain conditions, a vector field is conservative if and only if its curl is zero.

In addition to defining curl and divergence, we look at some physical interpretations of them, and show their relationship to conservative and source-free vector fields.

## Divergence

Divergence is an operation on a vector field that tells us how the field behaves toward or away from a point. Locally, the divergence of a vector field $\mathbf{F}$ in $\mathbb{R}^2$ or $\mathbb{R}^3$ at a particular point $P$ is a measure of the “outflowing-ness” of the vector field at $P.$ If $\mathbf{F}$ represents the velocity of a fluid, then the divergence of $\mathbf{F}$ at $P$ measures the net rate of change with respect to time of the amount of fluid flowing away from $P$ (the tendency of the fluid to flow “out of” $P$). In particular, if the amount of fluid flowing into $P$ is the same as the amount flowing out, then the divergence at $P$ is zero.

{{< callout type="info" >}}
**Definition.** If $\mathbf{F}=\langle P,Q,R\rangle$ is a vector field in $\mathbb{R}^3$ and $P_x,$ $Q_y,$ and $R_z$ all exist, then the **divergence** of $\mathbf{F}$ is defined by

$$
\operatorname{div}\mathbf{F}=P_x+Q_y+R_z=\tfrac{\partial P}{\partial x}+\tfrac{\partial Q}{\partial y}+\tfrac{\partial R}{\partial z}.
$$
{{< /callout >}}

Note the divergence of a vector field is not a vector field, but a scalar function. In terms of the gradient operator $\nabla=\left\langle\tfrac{\partial}{\partial x},\tfrac{\partial}{\partial y},\tfrac{\partial}{\partial z}\right\rangle,$ divergence can be written symbolically as the dot product

$$
\operatorname{div}\mathbf{F}=\nabla\cdot\mathbf{F}.
$$

Note this is merely helpful notation, because the dot product of a vector of operators and a vector of functions is not meaningfully defined given our current definition of dot product.

If $\mathbf{F}=\langle P,Q\rangle$ is a vector field in $\mathbb{R}^2,$ and $P_x$ and $Q_y$ both exist, then the divergence of $\mathbf{F}$ is defined similarly as

$$
\operatorname{div}\mathbf{F}=P_x+Q_y=\tfrac{\partial P}{\partial x}+\tfrac{\partial Q}{\partial y}=\nabla\cdot\mathbf{F}.
$$

To illustrate this point, consider the two vector fields in the following two figures, (a) and (b). At any particular point, the amount flowing in is the same as the amount flowing out, so at every point the “outflowing-ness” of the field is zero. Therefore, we expect the divergence of both fields to be zero, and this is indeed the case, as

$$
\operatorname{div}(\langle1,2\rangle)=\tfrac{\partial}{\partial x}(1)+\tfrac{\partial}{\partial y}(2)=0\quad\text{and}\quad\operatorname{div}(\langle-y,x\rangle)=\tfrac{\partial}{\partial x}(-y)+\tfrac{\partial}{\partial y}(x)=0.
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨1, 2⟩ on a coordinate plane with x from −5 to 5 and y from −3 to 3. Every arrow points up and to the right, and all the arrows have the same direction and the same length.","caption":"(a)","xMin":-5.3,"xMax":5.3,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"1","Q":"2","xStep":0.5,"yStep":0.5,"xFrom":-4.8,"xTo":4.7,"yFrom":-2.95,"yTo":2.55,"dots":true},"xBareTicks":[-5,-4.5,-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5,4.5,5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"texts":[{"at":[0,0],"text":"0","dx":-6,"dy":16,"anchor":"end"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨−y, x⟩ on a coordinate plane with x from −5 to 5 and y from −3 to 3. The arrows run counterclockwise around the origin. They are shortest near the origin and grow longer farther out.","caption":"(b)","xMin":-5.3,"xMax":5.3,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"-y","Q":"x","xStep":0.5,"yStep":0.5,"xFrom":-4.75,"xTo":4.75,"yFrom":-2.75,"yTo":2.75,"dots":true},"xBareTicks":[-5,-4.5,-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5,4.5,5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"texts":[{"at":[0,0],"text":"0","dx":-6,"dy":16,"anchor":"end"}]}
{{< /apfigure >}}

*(a) Vector field $\langle1,2\rangle$ has zero divergence. (b) Vector field $\langle-y,x\rangle$ also has zero divergence.*

By contrast, consider radial vector field $\mathbf{R}(x,y)=\langle-x,-y\rangle$ in the following figure. At any given point, more fluid is flowing in than is flowing out, and therefore the “outgoingness” of the field is negative. We expect the divergence of this field to be negative, and this is indeed the case, as $\operatorname{div}(\mathbf{R})=\tfrac{\partial}{\partial x}(-x)+\tfrac{\partial}{\partial y}(-y)=-2.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨−x, −y⟩ on a coordinate plane with x from −5 to 5 and y from −3 to 3. Every arrow points straight toward the origin. The arrows are longest far from the origin and grow shorter closer to it.","xMin":-5.3,"xMax":5.3,"yMin":-3.4,"yMax":3.4,"unit":46,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"-x","Q":"-y","xStep":0.5,"yStep":0.5,"xFrom":-4.75,"xTo":4.75,"yFrom":-2.75,"yTo":2.75,"dots":true},"xBareTicks":[-5,-4.5,-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5,4.5,5],"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"texts":[{"at":[0,0],"text":"0","dx":-6,"dy":16,"anchor":"end"}]}
{{< /apfigure >}}

*This vector field has negative divergence.*

To get a global sense of what divergence is telling us, suppose that a vector field in $\mathbb{R}^2$ represents the velocity of a fluid. Imagine taking an elastic circle (a circle with a shape that can be changed by the vector field) and dropping it into a fluid. If the circle maintains its exact area as it flows through the fluid, then the divergence is zero. This would occur for both of the vector fields $\langle1,2\rangle$ and $\langle-y,x\rangle$ drawn in (a) and (b) above. On the other hand, if the circle’s shape is distorted so that its area shrinks or expands, then the divergence is not zero. Imagine dropping such an elastic circle into the radial vector field in the preceding figure so that the center of the circle lands at point $(3,3).$ The circle would flow toward the origin, and as it did so the front of the circle would travel more slowly than the back, causing the circle to “scrunch” and lose area. This is how you can see a negative divergence.

### Example: Calculating Divergence at a Point

If $\mathbf{F}(x,y,z)=e^x\,\mathbf{i}+yz\,\mathbf{j}-yz^2\,\mathbf{k},$ then find the divergence of $\mathbf{F}$ at $(0,2,-1).$

**Solution**

The divergence of $\mathbf{F}$ is

$$
\tfrac{\partial}{\partial x}(e^x)+\tfrac{\partial}{\partial y}(yz)-\tfrac{\partial}{\partial z}(yz^2)=e^x+z-2yz.
$$

Therefore, the divergence at $(0,2,-1)$ is $e^0-1+4=4.$ If $\mathbf{F}$ represents the velocity of a fluid, then more fluid is flowing out than flowing in at point $(0,2,-1).$

{{< fillin
  question="Find $\operatorname{div}\mathbf{F}$ for $\mathbf{F}(x,y,z)=\langle xy,5-z^2y,x^2+y^2\rangle.$"
  answer="y-z^2"
  hint="Follow the example on calculating divergence at a point."
>}}

One application for divergence occurs in physics, when working with magnetic fields. A magnetic field is a vector field that models the influence of electric currents and magnetic materials. Physicists use divergence in **Gauss’s law for magnetism**, which states that if $\mathbf{B}$ is a magnetic field, then $\nabla\cdot\mathbf{B}=0;$ in other words, the divergence of a magnetic field is zero.

### Example: Determining Whether a Field Is Magnetic

Is it possible for $\mathbf{F}(x,y)=\langle x^2y,y-xy^2\rangle$ to be a magnetic field?

**Solution**

If $\mathbf{F}$ were magnetic, then its divergence would be zero. The divergence of $\mathbf{F}$ is

$$
\tfrac{\partial}{\partial x}(x^2y)+\tfrac{\partial}{\partial y}(y-xy^2)=2xy+1-2xy=1
$$

and therefore $\mathbf{F}$ cannot model a magnetic field (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The directions of the vector field ⟨x²y, y − xy²⟩ on a coordinate plane with x from −4 to 4 and y from −3 to 3. Near the y‐axis the arrows are almost vertical, pointing up above the x‐axis and down below it. Away from the y‐axis they point to the right above the x‐axis and to the left below it. They tilt upward in the second quadrant, downward in the fourth, and turn from upward to downward in the first and from downward to upward in the third.","xMin":-4.6,"xMax":4.6,"yMin":-3.75,"yMax":3.75,"unit":48,"grid":false,"tickLabels":true,"tickStep":0.5,"vectorField":{"P":"x^2*y","Q":"y-x*y^2","xStep":0.5,"yStep":0.5,"xFrom":-4.25,"xTo":4.25,"yFrom":-3.25,"yTo":3.25,"dots":true,"unitLength":0.4},"xBareTicks":[-4.5,-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5,4.5],"yBareTicks":[-3.5,-2.5,-1.5,-0.5,0.5,1.5,2.5,3.5],"texts":[{"at":[0,0],"text":"0","dx":-6,"dy":16,"anchor":"end"}]}
{{< /apfigure >}}

*The divergence of vector field $\mathbf{F}(x,y)=\langle x^2y,y-xy^2\rangle$ is one, so it cannot model a magnetic field. The arrows show direction only; their lengths are not to scale.*

Another application for divergence is detecting whether a field is source free. Recall that a source-free field is a vector field that has a stream function; equivalently, a source-free field is a field with a flux that is zero along any closed curve. The next two theorems say that, under certain conditions, source-free vector fields are precisely the vector fields with zero divergence.

{{< callout type="info" >}}
**Divergence of a Source-Free Vector Field**

If $\mathbf{F}=\langle P,Q\rangle$ is a source-free continuous vector field with differentiable component functions, then $\operatorname{div}\mathbf{F}=0.$
{{< /callout >}}

**Proof**

Since $\mathbf{F}$ is source free, there is a function $g(x,y)$ with $g_y=P$ and $-g_x=Q.$ Therefore, $\mathbf{F}=\langle g_y,-g_x\rangle$ and $\operatorname{div}\mathbf{F}=g_{yx}-g_{xy}=0$ by Clairaut’s theorem.

□

The converse of this theorem is true on simply connected regions, but the proof is too technical to include here. Thus, we have the following theorem, which can test whether a vector field in $\mathbb{R}^2$ is source free.

{{< callout type="info" >}}
**Divergence Test for Source-Free Vector Fields**

Let $\mathbf{F}=\langle P,Q\rangle$ be a continuous vector field with differentiable component functions with a domain that is simply connected. Then, $\operatorname{div}\mathbf{F}=0$ if and only if $\mathbf{F}$ is source free.
{{< /callout >}}

### Example: Determining Whether a Field Is Source Free

Is field $\mathbf{F}(x,y)=\langle x^2y,5-xy^2\rangle$ source free?

**Solution**

Note the domain of $\mathbf{F}$ is $\mathbb{R}^2,$ which is simply connected. Furthermore, $\mathbf{F}$ is continuous with differentiable component functions. Therefore, we can use the divergence test for source-free vector fields to analyze $\mathbf{F}.$ The divergence of $\mathbf{F}$ is

$$
\tfrac{\partial}{\partial x}(x^2y)+\tfrac{\partial}{\partial y}(5-xy^2)=2xy-2xy=0.
$$

Therefore, $\mathbf{F}$ is source free by the divergence test for source-free vector fields.

{{< multiplechoice
  question="Let $\mathbf{F}(x,y)=\langle-ay,bx\rangle$ be a rotational field where $a$ and $b$ are positive constants. Is $\mathbf{F}$ source free?"
  answer="yes"
  hint="Calculate the divergence."
>}}
yes
no
{{< /multiplechoice >}}

Recall that the flux form of Green’s theorem says that

$$
\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D(P_x+Q_y)\,dA,
$$

where $C$ is a simple closed curve and $D$ is the region enclosed by $C.$ Since $P_x+Q_y=\operatorname{div}\mathbf{F},$ Green’s theorem is sometimes written as

$$
\int_C\mathbf{F}\cdot\mathbf{N}\,ds=\iint_D\operatorname{div}\mathbf{F}\,dA.
$$

Therefore, Green’s theorem can be written in terms of divergence. If we think of divergence as a derivative of sorts, then Green’s theorem says the “derivative” of $\mathbf{F}$ on a region can be translated into a line integral of $\mathbf{F}$ along the boundary of the region. This is analogous to the Fundamental Theorem of Calculus, in which the derivative of a function $f$ on a line segment $[a,b]$ can be translated into a statement about $f$ on the boundary of $[a,b].$ Using divergence, we can see that Green’s theorem is a higher-dimensional analog of the Fundamental Theorem of Calculus.

We can use all of what we have learned in the application of divergence. Let $\mathbf{v}$ be a vector field modeling the velocity of a fluid. Since the divergence of $\mathbf{v}$ at point $P$ measures the “outflowing-ness” of the fluid at $P,$ $\operatorname{div}\mathbf{v}(P)>0$ implies that more fluid is flowing out of $P$ than flowing in. Similarly, $\operatorname{div}\mathbf{v}(P)<0$ implies that more fluid is flowing in to $P$ than is flowing out, and $\operatorname{div}\mathbf{v}(P)=0$ implies the same amount of fluid is flowing in as flowing out.

### Example: Determining Flow of a Fluid

Suppose $\mathbf{v}(x,y)=\langle-xy,y\rangle,$ $y>0$ models the flow of a fluid. Is more fluid flowing into point $(1,4)$ than flowing out?

**Solution**

To determine whether more fluid is flowing into $(1,4)$ than is flowing out, we calculate the divergence of $\mathbf{v}$ at $(1,4)$:

$$
\operatorname{div}(\mathbf{v})=\tfrac{\partial}{\partial x}(-xy)+\tfrac{\partial}{\partial y}(y)=-y+1.
$$

To find the divergence at $(1,4),$ substitute the point into the divergence: $-4+1=-3.$ Since the divergence of $\mathbf{v}$ at $(1,4)$ is negative, more fluid is flowing in than flowing out (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The directions of the vector field ⟨−xy, y⟩ on a coordinate plane with x from −0.5 to 4.5 and y from 0 to 5. All the arrows start above the x‐axis. They point up and toward the y‐axis from both sides, and they are flatter the farther they are from the y‐axis. The point (1, 4) is marked.","xMin":-0.9,"xMax":4.95,"yMin":-0.7,"yMax":5.4,"unit":60,"grid":false,"tickLabels":true,"tickStep":0.5,"yBareTicks":[-0.5,0.5,1.5,2.5,3.5,4.5],"vectorField":{"P":"-x*y","Q":"y","xStep":0.4,"yStep":0.4,"xFrom":-0.6,"xTo":4.6,"yFrom":0.2,"yTo":5,"dots":true,"unitLength":0.32},"points":[{"at":[1,4],"label":"(1, 4)","labelSide":"e"}],"texts":[{"at":[0,0],"text":"0","dx":-6,"dy":16,"anchor":"end"}]}
{{< /apfigure >}}

*Vector field $\mathbf{v}(x,y)=\langle-xy,y\rangle$ has negative divergence at $(1,4).$ The arrows show direction only; their lengths are not to scale.*

{{< fillin
  question="For vector field $\mathbf{v}(x,y)=\langle-xy,y\rangle,$ $y>0,$ find all points $P$ such that the amount of fluid flowing in to $P$ equals the amount of fluid flowing out of $P.$ Enter the equation of the line on which these points lie."
  answer="y=1"
  answerForm="solved:y decimal"
  hint="Find where the divergence is zero."
>}}

## Curl

The second operation on a vector field that we examine is the curl, which measures the extent of rotation of the field about a point. Suppose that $\mathbf{F}$ represents the velocity field of a fluid. Then, the curl of $\mathbf{F}$ at point $P$ is a vector that measures the tendency of particles near $P$ to rotate about the axis that points in the direction of this vector. The magnitude of the curl vector at $P$ measures how quickly the particles rotate around this axis. In other words, the curl at a point is a measure of the vector field’s “spin” at that point. Visually, imagine placing a paddlewheel into a fluid at $P,$ with the axis of the paddlewheel aligned with the curl vector (see the following figure). The curl measures the tendency of the paddlewheel to rotate.

{{< apfigure kind="space" >}}
{"ariaLabel":"A small paddlewheel with four flat paddles set at right angles around an upright hub. Four curved arrows run counterclockwise around the wheel. The axis of the wheel is a vector labeled n that points straight up.","projection":{"azimuth":35,"elevation":28},"unit":60,"quadrics":[{"kind":"cylinder","r":0.25,"from":-0.3,"to":0.3,"fill":0.25}],"boxes":[{"at":[0.0828,0.2393,-0.25],"u":[0.2778,1.5757,0],"v":[-0.0788,0.0139,0],"w":[0,0,0.5],"fill":0.12},{"at":[-0.2393,0.0828,-0.25],"u":[-1.5757,0.2778,0],"v":[-0.0139,-0.0788,0],"w":[0,0,0.5],"fill":0.12},{"at":[-0.0828,-0.2393,-0.25],"u":[-0.2778,-1.5757,0],"v":[0.0788,-0.0139,0],"w":[0,0,0.5],"fill":0.12},{"at":[0.2393,-0.0828,-0.25],"u":[1.5757,-0.2778,0],"v":[0.0139,0.0788,0],"w":[0,0,0.5],"fill":0.12}],"vectors":[{"from":[0,0,0.3],"to":[0,0,2],"label":"n","labelAt":1}],"circles":[{"r":2.3,"plane":"xy","from":5,"to":65,"arrows":"end"},{"r":2.3,"plane":"xy","from":95,"to":155,"arrows":"end"},{"r":2.3,"plane":"xy","from":185,"to":245,"arrows":"end"},{"r":2.3,"plane":"xy","from":275,"to":335,"arrows":"end"}]}
{{< /apfigure >}}

*To visualize curl at a point, imagine placing a small paddlewheel into the vector field at a point.*

Consider the vector fields $\langle1,2\rangle$ and $\langle-y,x\rangle$ drawn in figures (a) and (b) at the start of this section. In part (a), the vector field is constant and there is no spin at any point. Therefore, we expect the curl of the field to be zero, and this is indeed the case. Part (b) shows a rotational field, so the field has spin. In particular, if you place a paddlewheel into a field at any point so that the axis of the wheel is perpendicular to the plane, the wheel rotates counterclockwise. Therefore, we expect the curl of the field to be nonzero, and this is indeed the case (the curl is $2\,\mathbf{k}$).

To see what curl is measuring globally, imagine dropping a leaf into the fluid. As the leaf moves along with the fluid flow, the curl measures the tendency of the leaf to rotate. If the curl is zero, then the leaf doesn’t rotate as it moves through the fluid.

{{< callout type="info" >}}
**Definition.** If $\mathbf{F}=\langle P,Q,R\rangle$ is a vector field in $\mathbb{R}^3,$ and $P_x,$ $P_y,$ $P_z,$ $Q_y,$ $Q_x,$ $Q_z,$ $R_z,$ $R_x,$ and $R_y$ all exist, then the **curl** of $\mathbf{F}$ is defined by

$$
\begin{aligned}
\operatorname{curl}\mathbf{F}&=(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\\
&=\left(\tfrac{\partial R}{\partial y}-\tfrac{\partial Q}{\partial z}\right)\mathbf{i}+\left(\tfrac{\partial P}{\partial z}-\tfrac{\partial R}{\partial x}\right)\mathbf{j}+\left(\tfrac{\partial Q}{\partial x}-\tfrac{\partial P}{\partial y}\right)\mathbf{k}.
\end{aligned}
$$

Note that the curl of a vector field is a vector field, in contrast to divergence.
{{< /callout >}}

The definition of curl can be difficult to remember. To help with remembering, we use the notation $\nabla\times\mathbf{F}$ to stand for a “determinant” that gives the curl formula:

$$
\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[2pt]\tfrac{\partial}{\partial x}&\tfrac{\partial}{\partial y}&\tfrac{\partial}{\partial z}\\[2pt]P&Q&R\end{vmatrix}.
$$

The determinant of this matrix is

$$
\begin{aligned}
(R_y-Q_z)\,\mathbf{i}-(R_x-P_z)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}&=(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\\
&=\operatorname{curl}\mathbf{F}.
\end{aligned}
$$

Thus, this matrix is a way to help remember the formula for curl. Keep in mind, though, that the word *determinant* is used very loosely. A determinant is not really defined on a matrix with entries that are three vectors, three operators, and three functions.

If $\mathbf{F}=\langle P,Q\rangle$ is a vector field in $\mathbb{R}^2,$ then the curl of $\mathbf{F},$ by definition, is

$$
\operatorname{curl}\mathbf{F}=(Q_x-P_y)\,\mathbf{k}=\left(\tfrac{\partial Q}{\partial x}-\tfrac{\partial P}{\partial y}\right)\mathbf{k}.
$$

### Example: Finding the Curl of a Three-Dimensional Vector Field

Find the curl of $\mathbf{F}(x,y,z)=\langle x^2z,e^y+xz,xyz\rangle.$

**Solution**

The curl is

$$
\begin{aligned}
\operatorname{curl}\mathbf{F}&=\nabla\times\mathbf{F}\\
&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\partial/\partial x&\partial/\partial y&\partial/\partial z\\P&Q&R\end{vmatrix}\\
&=(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\\
&=(xz-x)\,\mathbf{i}+(x^2-yz)\,\mathbf{j}+z\,\mathbf{k}.
\end{aligned}
$$

*Source note:* The source writes this field as $\mathbf{F}(P,Q,R).$ Its variables are $x,$ $y,$ and $z;$ the letters $P,$ $Q,$ and $R$ name its components.

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the curl of $\mathbf{F}=\langle\sin x\cos z,\sin y\sin z,\cos x\cos y\rangle$ at point $\left(0,\tfrac{\pi}{2},\tfrac{\pi}{2}\right).$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle-1,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$-\mathbf{i}$"
  hint="Find the determinant of matrix $\nabla\times\mathbf{F}.$"
>}}

### Example: Finding the Curl of a Two-Dimensional Vector Field

Find the curl of $\mathbf{F}=\langle P,Q\rangle=\langle y,0\rangle.$

**Solution**

Notice that this vector field consists of vectors that are all parallel. In fact, each vector in the field is parallel to the $x$-axis. This fact might lead us to the conclusion that the field has no spin and that the curl is zero. To test this theory, note that

$$
\operatorname{curl}\mathbf{F}=(Q_x-P_y)\,\mathbf{k}=-\mathbf{k}\ne\mathbf{0}.
$$

Therefore, this vector field does have spin. To see why, imagine placing a paddlewheel at any point in the first quadrant (see the following figure). The larger magnitudes of the vectors at the top of the wheel cause the wheel to rotate. The wheel rotates in the clockwise (negative) direction, causing the coefficient of the curl to be negative.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The vector field ⟨y, 0⟩ on a coordinate plane with x from −3 to 3 and y from −3 to 3. Every arrow is horizontal. Above the x‐axis the arrows point to the right, and below it they point to the left. They are longer the farther they are from the x‐axis, and on the x‐axis there are only dots.","xMin":-3.3,"xMax":3.4,"yMin":-3.3,"yMax":3.4,"unit":58,"grid":false,"tickLabels":true,"tickStep":0.5,"yBareTicks":[-2.5,-1.5,-0.5,0.5,1.5,2.5],"vectorField":{"P":"y","Q":"0","xStep":0.5,"yStep":0.6,"xFrom":-2.75,"xTo":2.75,"yFrom":-2.4,"yTo":2.4,"scale":0.16,"dots":true,"centered":true},"texts":[{"at":[0,0],"text":"0","dx":3,"dy":16,"anchor":"start"}]}
{{< /apfigure >}}

*Vector field $\mathbf{F}(x,y)=\langle y,0\rangle$ consists of vectors that are all parallel.*

Note that if $\mathbf{F}=\langle P,Q\rangle$ is a vector field in a plane, then $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=(Q_x-P_y)\,\mathbf{k}\cdot\mathbf{k}=Q_x-P_y.$ Therefore, the circulation form of Green’s theorem is sometimes written as

$$
\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_D\operatorname{curl}\mathbf{F}\cdot\mathbf{k}\,dA,
$$

where $C$ is a simple closed curve and $D$ is the region enclosed by $C.$ Therefore, the circulation form of Green’s theorem can be written in terms of the curl. If we think of curl as a derivative of sorts, then Green’s theorem says that the “derivative” of $\mathbf{F}$ on a region can be translated into a line integral of $\mathbf{F}$ along the boundary of the region. This is analogous to the Fundamental Theorem of Calculus, in which the derivative of a function $f$ on line segment $[a,b]$ can be translated into a statement about $f$ on the boundary of $[a,b].$ Using curl, we can see the circulation form of Green’s theorem is a higher-dimensional analog of the Fundamental Theorem of Calculus.

We can now use what we have learned about curl to show that gravitational fields have no “spin.” Suppose there is an object with mass $m_1$ at the origin and an object with mass $m_2.$ Recall that the gravitational force that object 1 exerts on object 2 is given by field

$$
\mathbf{F}(x,y,z)=-Gm_1m_2\left\langle\tfrac{x}{(x^2+y^2+z^2)^{3/2}},\tfrac{y}{(x^2+y^2+z^2)^{3/2}},\tfrac{z}{(x^2+y^2+z^2)^{3/2}}\right\rangle.
$$

### Example: Determining the Spin of a Gravitational Field

Show that a gravitational field has no spin.

**Solution**

To show that $\mathbf{F}$ has no spin, we calculate its curl. Let $P(x,y,z)=\tfrac{x}{(x^2+y^2+z^2)^{3/2}},$ $Q(x,y,z)=\tfrac{y}{(x^2+y^2+z^2)^{3/2}},$ and $R(x,y,z)=\tfrac{z}{(x^2+y^2+z^2)^{3/2}}.$ Then,

$$
\begin{aligned}
\operatorname{curl}\mathbf{F}&=-Gm_1m_2\left[(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\right]\\
&=-Gm_1m_2\left[\begin{aligned}&\left(\tfrac{-3yz}{(x^2+y^2+z^2)^{5/2}}-\left(\tfrac{-3yz}{(x^2+y^2+z^2)^{5/2}}\right)\right)\mathbf{i}\\&+\left(\tfrac{-3xz}{(x^2+y^2+z^2)^{5/2}}-\left(\tfrac{-3xz}{(x^2+y^2+z^2)^{5/2}}\right)\right)\mathbf{j}\\&+\left(\tfrac{-3xy}{(x^2+y^2+z^2)^{5/2}}-\left(\tfrac{-3xy}{(x^2+y^2+z^2)^{5/2}}\right)\right)\mathbf{k}\end{aligned}\right]\\
&=\mathbf{0}.
\end{aligned}
$$

Since the curl of the gravitational field is zero, the field has no spin.

{{< fillin
  question="Field $\mathbf{v}(x,y)=\left\langle-\tfrac{y}{x^2+y^2},\tfrac{x}{x^2+y^2}\right\rangle$ models the flow of a fluid. If you drop a leaf into this fluid, the curl of $\mathbf{v}$ tells whether the leaf rotates as it moves over time. Enter $\operatorname{curl}\mathbf{v}$ as a vector with three components."
  answer="\langle0,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{0}$"
  hint="Calculate the curl."
>}}

## Using Divergence and Curl

Now that we understand the basic concepts of divergence and curl, we can discuss their properties and establish relationships between them and conservative vector fields.

If $\mathbf{F}$ is a vector field in $\mathbb{R}^3,$ then the curl of $\mathbf{F}$ is also a vector field in $\mathbb{R}^3.$ Therefore, we can take the divergence of a curl. The next theorem says that the result is always zero. This result is useful because it gives us a way to show that some vector fields are not the curl of any other field. To give this result a physical interpretation, recall that divergence of a velocity field $\mathbf{v}$ at point $P$ measures the tendency of the corresponding fluid to flow out of $P.$ Since $\operatorname{div}\operatorname{curl}(\mathbf{v})=0,$ the net rate of flow in vector field $\operatorname{curl}(\mathbf{v})$ at any point is zero. Taking the curl of vector field $\mathbf{F}$ eliminates whatever divergence was present in $\mathbf{F}.$

{{< callout type="info" >}}
**Divergence of the Curl**

Let $\mathbf{F}=\langle P,Q,R\rangle$ be a vector field in $\mathbb{R}^3$ such that the component functions all have continuous second-order partial derivatives. Then, $\operatorname{div}\operatorname{curl}(\mathbf{F})=\nabla\cdot(\nabla\times\mathbf{F})=0.$
{{< /callout >}}

**Proof**

By the definitions of divergence and curl, and by Clairaut’s theorem,

$$
\begin{aligned}
\operatorname{div}\operatorname{curl}\mathbf{F}&=\operatorname{div}\left[(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\right]\\
&=R_{yx}-Q_{xz}+P_{yz}-R_{yx}+Q_{zx}-P_{zy}\\
&=0.
\end{aligned}
$$

□

### Example: Showing That a Vector Field Is Not the Curl of Another

Show that $\mathbf{F}(x,y,z)=e^x\,\mathbf{i}+yz\,\mathbf{j}+xz^2\,\mathbf{k}$ is not the curl of another vector field. That is, show that there is no other vector $\mathbf{G}$ with $\operatorname{curl}\mathbf{G}=\mathbf{F}.$

**Solution**

Suppose that $\mathbf{F}=\operatorname{curl}\mathbf{G}$ for a vector field $\mathbf{G}$ on $\mathbb{R}^3$ whose component functions have continuous second-order partial derivatives. Then we can apply the previous theorem to $\mathbf{G}.$

*Source note:* The source checks the second-order partial derivatives of $\mathbf{F}$ and applies the theorem to $\mathbf{F}.$ The theorem is used here for $\mathbf{G},$ the field whose curl is taken, so the condition is on $\mathbf{G}.$

The divergence of $\mathbf{F}$ is $e^x+z+2xz.$ If $\mathbf{F}$ were the curl of vector field $\mathbf{G},$ then $\operatorname{div}\mathbf{F}=\operatorname{div}\operatorname{curl}\mathbf{G}=0.$ But, the divergence of $\mathbf{F}$ is not zero, and therefore $\mathbf{F}$ is not the curl of any other vector field.

{{< multiplechoice
  question="Is it possible for $\mathbf{G}(x,y,z)=\langle\sin x,\cos y,\sin(xyz)\rangle$ to be the curl of a vector field?"
  answer="no"
  hint="Find the divergence of $\mathbf{G}.$"
>}}
yes
no
{{< /multiplechoice >}}

With the next two theorems, we show that if $\mathbf{F}$ is a conservative vector field then its curl is zero, and if the domain of $\mathbf{F}$ is simply connected then the converse is also true. This gives us another way to test whether a vector field is conservative.

{{< callout type="info" >}}
**Curl of a Conservative Vector Field**

If $\mathbf{F}=\langle P,Q,R\rangle$ is conservative, then $\operatorname{curl}\mathbf{F}=\mathbf{0}.$
{{< /callout >}}

**Proof**

Since conservative vector fields satisfy the cross-partials property, all the cross-partials of $\mathbf{F}$ are equal. Therefore,

$$
\begin{aligned}
\operatorname{curl}\mathbf{F}&=(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}\\
&=\mathbf{0}.
\end{aligned}
$$

□

The same theorem is true for vector fields in a plane.

Since a conservative vector field is the gradient of a scalar function, the previous theorem says that $\operatorname{curl}(\nabla f)=\mathbf{0}$ for any scalar function $f.$ In terms of our curl notation, $\nabla\times\nabla(f)=\mathbf{0}.$ This equation makes sense because the cross product of a vector with itself is always the zero vector. Sometimes equation $\nabla\times\nabla(f)=\mathbf{0}$ is simplified as $\nabla\times\nabla=\mathbf{0}.$

{{< callout type="info" >}}
**Curl Test for a Conservative Field**

Let $\mathbf{F}=\langle P,Q,R\rangle$ be a vector field in space on a simply connected domain. If $\operatorname{curl}\mathbf{F}=\mathbf{0},$ then $\mathbf{F}$ is conservative.
{{< /callout >}}

**Proof**

Since $\operatorname{curl}\mathbf{F}=\mathbf{0},$ we have that $R_y=Q_z,$ $P_z=R_x,$ and $Q_x=P_y.$ Therefore, $\mathbf{F}$ satisfies the cross-partials property on a simply connected domain, and the [cross-partial property of conservative fields](/math/calculus-volume-3/06-vector-calculus/03-conservative-vector-fields/) implies that $\mathbf{F}$ is conservative.

□

The same theorem is also true in a plane. Therefore, if $\mathbf{F}$ is a vector field in a plane or in space and the domain is simply connected, then $\mathbf{F}$ is conservative if and only if $\operatorname{curl}\mathbf{F}=\mathbf{0}.$

### Example: Testing Whether a Vector Field Is Conservative

Use the curl to determine whether $\mathbf{F}(x,y,z)=\langle yz,xz,xy\rangle$ is conservative.

**Solution**

Note that the domain of $\mathbf{F}$ is all of $\mathbb{R}^3,$ which is simply connected (see the following figure). Therefore, we can test whether $\mathbf{F}$ is conservative by calculating its curl.

{{< apfigure kind="space" >}}
{"ariaLabel":"The vector field ⟨yz, xz, xy⟩ in a cube with one corner at the origin and edges of length 6 along the axes, numbered 0, 2, 4, 6 and labeled x, y, and z. Every arrow points toward larger x, y, and z. The arrows are shortest near the origin and longest near the opposite corner.","projection":{"azimuth":26,"elevation":14},"unit":46,"boxes":[{"from":[0,0,0],"to":[6,6,6],"ticks":[{"edge":"1*0","step":0.5,"along":"-z","labels":false,"length":2.5},{"edge":"*10","step":0.5,"along":"y","labels":false,"length":2.5},{"edge":"10*","step":0.5,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":2,"along":"-z"},{"edge":"*10","step":2,"along":"y"},{"edge":"10*","step":2,"along":"-y"}]}],"vectorField":{"P":"y*z","Q":"x*z","R":"x*y","xFrom":0.75,"xTo":5.25,"xStep":1.5,"yFrom":0.75,"yTo":5.25,"yStep":1.5,"zFrom":0.75,"zTo":5.25,"zStep":1.5,"centered":true},"texts":[{"at":[3,6,0],"text":"x","italic":true,"dx":30,"dy":16},{"at":[6,3,0],"text":"y","italic":true,"dx":0,"dy":36},{"at":[6,0,3],"text":"z","italic":true,"dx":-32,"dy":4}]}
{{< /apfigure >}}

*The curl of vector field $\mathbf{F}(x,y,z)=\langle yz,xz,xy\rangle$ is zero.*

The curl of $\mathbf{F}$ is

$$
\begin{aligned}
&\left(\tfrac{\partial}{\partial y}xy-\tfrac{\partial}{\partial z}xz\right)\mathbf{i}+\left(\tfrac{\partial}{\partial z}yz-\tfrac{\partial}{\partial x}xy\right)\mathbf{j}+\left(\tfrac{\partial}{\partial x}xz-\tfrac{\partial}{\partial y}yz\right)\mathbf{k}\\
&\qquad=(x-x)\,\mathbf{i}+(y-y)\,\mathbf{j}+(z-z)\,\mathbf{k}=\mathbf{0}.
\end{aligned}
$$

Thus, $\mathbf{F}$ is conservative.

*Source note:* The source takes the derivatives in the second and third components of this curl with respect to $y$ and $z,$ as in the first component. By the definition of curl, they are taken with respect to $z$ and $x$ in the second, and $x$ and $y$ in the third.

We have seen that the curl of a gradient is zero. What is the divergence of a gradient? If $f$ is a function of two variables, then $\operatorname{div}(\nabla f)=\nabla\cdot(\nabla f)=f_{xx}+f_{yy}.$ We abbreviate this “double dot product” as $\nabla^2.$ This operator is called the *Laplace operator*, and in this notation Laplace’s equation becomes $\nabla^2f=0.$ Therefore, a harmonic function is a function that becomes zero after taking the divergence of a gradient.

Similarly, if $f$ is a function of three variables then

$$
\operatorname{div}(\nabla f)=\nabla\cdot(\nabla f)=f_{xx}+f_{yy}+f_{zz}.
$$

Using this notation we get Laplace’s equation for harmonic functions of three variables:

$$
\nabla^2f=0.
$$

Harmonic functions arise in many applications. For example, the potential function of an electrostatic field in a region of space that has no static charge is harmonic.

### Example: Analyzing a Function

Is it possible for $f(x,y)=x^2+x-y$ to be the potential function of an electrostatic field that is located in a region of $\mathbb{R}^2$ free of static charge?

**Solution**

If $f$ were such a potential function, then $f$ would be harmonic. Note that $f_{xx}=2$ and $f_{yy}=0,$ and so $f_{xx}+f_{yy}\ne0.$ Therefore, $f$ is not harmonic and $f$ cannot represent an electrostatic potential.

{{< multiplechoice
  question="Is it possible for function $f(x,y)=x^2-y^2+x$ to be the potential function of an electrostatic field located in a region of $\mathbb{R}^2$ free of static charge?"
  answer="yes"
  hint="Determine whether the function is harmonic."
>}}
yes
no
{{< /multiplechoice >}}

## Key concepts

- The divergence of a vector field is a scalar function. Divergence measures the “outflowing-ness” of a vector field. If $\mathbf{v}$ is the velocity field of a fluid, then the divergence of $\mathbf{v}$ at a point is the outflow of the fluid less the inflow at the point.
- The curl of a vector field is a vector field. The curl of a vector field at point $P$ measures the tendency of particles at $P$ to rotate about the axis that points in the direction of the curl at $P.$
- A vector field with a simply connected domain is conservative if and only if its curl is zero.

## Key equations

| | |
| :--- | :--- |
| **Curl** | $\nabla\times\mathbf{F}=(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k}$ |
| **Divergence** | $\nabla\cdot\mathbf{F}=P_x+Q_y+R_z$ |
| **Divergence of curl is zero** | $\nabla\cdot(\nabla\times\mathbf{F})=0$ |
| **Curl of a gradient is the zero vector** | $\nabla\times(\nabla f)=\mathbf{0}$ |

## Key terms

- **curl** — the curl of vector field $\mathbf{F}=\langle P,Q,R\rangle,$ denoted $\nabla\times\mathbf{F},$ is the “determinant” of the matrix $\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\tfrac{\partial}{\partial x}&\tfrac{\partial}{\partial y}&\tfrac{\partial}{\partial z}\\P&Q&R\end{vmatrix}$ and is given by the expression $(R_y-Q_z)\,\mathbf{i}+(P_z-R_x)\,\mathbf{j}+(Q_x-P_y)\,\mathbf{k};$ it measures the tendency of particles at a point to rotate about the axis that points in the direction of the curl at the point
- **divergence** — the divergence of a vector field $\mathbf{F}=\langle P,Q,R\rangle,$ denoted $\nabla\cdot\mathbf{F},$ is $P_x+Q_y+R_z;$ it measures the “outflowing-ness” of a vector field

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Determine divergence from the formula for a given vector field

{{< multiplechoice
  question="True or false? $\nabla\cdot(x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k})=1.$"
  answer="false"
  hint="Compare the statement with the definitions and theorems of this section."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=3xyz^2\,\mathbf{i}+y^2\sin z\,\mathbf{j}+xe^{2z}\,\mathbf{k}.$"
  answer="3yz^2+2y\sin(z)+2xe^{2z}"
  hint="Differentiate each component with respect to its own variable, and add. When you type the answer, put an exponent such as $3x$ in parentheses, as in e^(3x)."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=x^2\,\mathbf{i}+y^2\,\mathbf{j}+z^2\,\mathbf{k}.$"
  answer="2x+2y+2z"
  hint="Find $P_x,$ $Q_y,$ and $R_z.$"
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y)=\tfrac{x}{\sqrt{x^2+y^2}}\,\mathbf{i}+\tfrac{y}{\sqrt{x^2+y^2}}\,\mathbf{j}.$"
  answer="\frac{1}{\sqrt{x^2+y^2}}"
  hint="Use the quotient rule on each component, and then combine the two fractions over one denominator."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=ax\,\mathbf{i}+by\,\mathbf{j}+c\,\mathbf{k}$ for constants $a,$ $b,$ $c.$"
  answer="a+b"
  hint="Treat $a,$ $b,$ and $c$ as numbers when you differentiate."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=xy\,\mathbf{i}+yz\,\mathbf{j}+xz\,\mathbf{k}.$"
  answer="x+y+z"
  hint="In each component, only one of the two factors depends on the variable of the derivative."
>}}

{{< multiplechoice
  question="Determine whether the scalar function $w(x,y,z)=(x^2+y^2+z^2)^{-1/2}$ is harmonic."
  answer="harmonic"
  hint="Calculate $w_{xx}+w_{yy}+w_{zz}.$"
>}}
harmonic
not harmonic
{{< /multiplechoice >}}

{{< fillin
  question="If $\mathbf{F}(x,y,z)=2\,\mathbf{i}+2x\,\mathbf{j}+3y\,\mathbf{k}$ and $\mathbf{G}(x,y,z)=x\,\mathbf{i}-y\,\mathbf{j}+z\,\mathbf{k},$ find $\operatorname{div}(\mathbf{F}\times\mathbf{G}).$"
  answer="2z+3x"
  hint="Calculate the cross product first. Then take the divergence of the vector field you get."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}$ for vector field $\mathbf{F}(x,y,z)=(y^2+z^2)(x+y)\,\mathbf{i}+(z^2+x^2)(y+z)\,\mathbf{j}+(x^2+y^2)(z+x)\,\mathbf{k}.$"
  answer="2x^2+2y^2+2z^2"
  answerDisplay="$2(x^2+y^2+z^2)$"
  hint="In each component, the first factor does not depend on the variable of the derivative."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=\mathbf{i}+\mathbf{j}+\mathbf{k}$ at $(2,-1,3).$"
  answer="0"
  answerForm="decimal"
  hint="Find $P_x,$ $Q_y,$ and $R_z$ before you substitute the point."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=e^{-xy}\,\mathbf{i}+e^{xz}\,\mathbf{j}+e^{yz}\,\mathbf{k}$ at $(3,2,0).$ Enter the exact value."
  answer="2-2e^{-6}"
  answerForm="exact"
  hint="Find $P_x,$ $Q_y,$ and $R_z$ before you substitute the point."
>}}

{{< fillin
  question="Find the divergence of $\mathbf{F}(x,y,z)=e^x\sin y\,\mathbf{i}-e^x\cos y\,\mathbf{j}$ at $(0,0,3).$"
  answer="0"
  answerForm="decimal"
  hint="Find $P_x,$ $Q_y,$ and $R_z$ before you substitute the point."
>}}

{{< fillin
  question="Compute the divergence of $\mathbf{F}=(\sinh x)\,\mathbf{i}+(\cosh y)\,\mathbf{j}-xyz\,\mathbf{k}.$"
  answer="\cosh(x)+\sinh(y)-xy"
  hint="Recall the derivatives of the hyperbolic functions."
>}}

{{< multiplechoice
  question="Suppose that $\nabla\cdot\mathbf{F}=0$ and $\nabla\cdot\mathbf{G}=0.$ Does $\mathbf{F}\times\mathbf{G}$ necessarily have zero divergence?"
  answer="no"
  hint="Write out $\nabla\cdot(\mathbf{F}\times\mathbf{G})$ in components, and see whether the two conditions make it zero."
>}}
yes
no
{{< /multiplechoice >}}

{{< fillin
  question="Suppose a solid object in $\mathbb{R}^3$ has a temperature distribution given by $T(x,y,z)=100e^{-x^2+y^2+z^2}.$ The heat flow vector field in the object is $\mathbf{F}=-k\nabla T,$ where $k>0$ is a property of the material. The heat flow vector points in the direction opposite to that of the gradient, which is the direction of greatest temperature decrease. The divergence of the heat flow vector is $\nabla\cdot\mathbf{F}=-k\nabla\cdot\nabla T=-k\nabla^2T.$ Compute the divergence. Enter it in terms of $k,$ $x,$ $y,$ and $z.$"
  answer="-200k(1+2x^2+2y^2+2z^2)e^{-x^2+y^2+z^2}"
  answerDisplay="$-200k\left[1+2(x^2+y^2+z^2)\right]e^{-x^2+y^2+z^2}$"
  hint="Find $T_{xx},$ $T_{yy},$ and $T_{zz}$ with the chain rule and the product rule, and factor out the exponential."
>}}

### Determine curl from the formula for a given vector field

{{< multiplechoice
  question="True or false? If $\mathbf{F}$ is a constant vector field then $\operatorname{curl}\mathbf{F}=\mathbf{0}.$"
  answer="true"
  hint="Compare the statement with the definitions and theorems of this section."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=x^2z\,\mathbf{i}+y^2x\,\mathbf{j}+(y+2z)\,\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle1,x^2,y^2\rangle"
  answerDisplay="$\mathbf{i}+x^2\,\mathbf{j}+y^2\,\mathbf{k}$"
  hint="Write out the determinant for $\nabla\times\mathbf{F}.$"
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=x^2yz\,\mathbf{i}+xy^2z\,\mathbf{j}+xyz^2\,\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle xz^2-xy^2,x^2y-yz^2,y^2z-x^2z\rangle"
  answerDisplay="$(xz^2-xy^2)\,\mathbf{i}+(x^2y-yz^2)\,\mathbf{j}+(y^2z-x^2z)\,\mathbf{k}$"
  hint="Find the six partial derivatives in the formula for curl first."
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=(x-y)\,\mathbf{i}+(y-z)\,\mathbf{j}+(z-x)\,\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle1,1,1\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{i}+\mathbf{j}+\mathbf{k}$"
  hint="Keep track of the minus signs, both in the formula for curl and in the components."
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=xy\,\mathbf{i}+yz\,\mathbf{j}+xz\,\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle-y,-z,-x\rangle"
  answerDisplay="$-y\,\mathbf{i}-z\,\mathbf{j}-x\,\mathbf{k}$"
  hint="Write out the determinant for $\nabla\times\mathbf{F}.$"
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=ax\,\mathbf{i}+by\,\mathbf{j}+c\,\mathbf{k}$ for constants $a,$ $b,$ $c.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle0,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{0}$"
  hint="Find the six partial derivatives in the formula for curl first."
>}}

{{< fillin
  question="Use $\mathbf{r}=\langle x,y,z\rangle.$ Find $\operatorname{curl}\mathbf{r}.$ Enter $\operatorname{curl}\mathbf{r}$ as a vector."
  answer="\langle0,0,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{0}$"
  hint="Write out the determinant for $\nabla\times\mathbf{r}.$"
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=\arctan\left(\tfrac{x}{y}\right)\mathbf{i}+\ln\sqrt{x^2+y^2}\,\mathbf{j}+\mathbf{k}.$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle0,0,\frac{2x}{x^2+y^2}\rangle"
  answerDisplay="$\tfrac{2x}{x^2+y^2}\,\mathbf{k}$"
  hint="Rewrite the logarithm of the square root as a multiple of $\ln(x^2+y^2)$ before you differentiate."
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=xyz\,\mathbf{i}+y\,\mathbf{j}+x\,\mathbf{k}$ at $(1,2,3).$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle0,1,-3\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{j}-3\,\mathbf{k}$"
  hint="Find the curl at a general point, and then substitute the coordinates."
>}}

{{< fillin
  question="Find the curl of $\mathbf{F}(x,y,z)=xyz\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ at $(1,2,1).$ Enter $\operatorname{curl}\mathbf{F}$ as a vector."
  answer="\langle0,2,-1\rangle"
  answerForm="decimal"
  answerDisplay="$2\,\mathbf{j}-\mathbf{k}$"
  hint="Find the curl at a general point, and then substitute the coordinates."
>}}

For the next two exercises, consider a rigid body that is rotating counterclockwise with constant angular velocity $\boldsymbol\omega=\langle a,b,c\rangle.$ If $P$ is a point in the body located at $\mathbf{r}=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k},$ the velocity at $P$ is given by vector field $\mathbf{F}=\boldsymbol\omega\times\mathbf{r}.$

{{< apfigure kind="space" >}}
{"ariaLabel":"A rigid body on the positive x‐axis, round in the middle with a pointed end at each side, shown beside the origin of three axes. A curved arrow at its far end shows it turning about the x‐axis, and a vector labeled ω = ⟨a, b, c⟩ points along that axis. A vector r runs from the origin to the point P(x, y, z) of the body, and an arrow runs from P to the x‐axis.","projection":{"x":[182,1],"y":[-50,0.62],"z":[90,1]},"unit":62,"axes":{"x":[0,7.2],"y":[0,2.2],"z":[0,2.6]},"surfaces":[{"x":"u","y":"1.9sin(pi*(u-1.2)/4)*cos(v)","z":"1.9sin(pi*(u-1.2)/4)*sin(v)","u":[1.2,5.2],"v":[0,"2pi"],"mesh":[12,16],"samples":[28,28],"opaque":"glass","fill":0.12}],"vectors":[{"from":[0,0,0],"to":[3.7,0.658,1.628],"label":"r","labelAt":0.2,"labelOffset":[0,-12]},{"from":[5.2,0,0],"to":[6.3,0,0],"label":"\\mathbf{ω} = ⟨\\mathit{a}, \\mathit{b}, \\mathit{c}⟩","bold":false,"labelAt":1,"labelOffset":[-16,-16]}],"segments":[{"from":[3.7,0.658,1.628],"to":[3.7,0,0],"arrows":"end"},{"from":[3.7800000000000002,0.658,1.688],"to":[4.8,0,1.72]}],"circles":[{"at":[5.45,0,0],"r":0.55,"normal":[1,0,0],"from":-10,"to":200,"arrows":"end"}],"points":[{"at":[3.7,0.658,1.628]}],"texts":[{"at":[5.35,0,1.95],"text":"\\mathit{P}(\\mathit{x}, \\mathit{y}, \\mathit{z})"},{"at":[0,0,0],"text":"0","dx":-8,"dy":18}]}
{{< /apfigure >}}

*Source note:* The source says that the body rotates about the $x$-axis, and draws it so. The axis of rotation points along $\boldsymbol\omega,$ and for $\boldsymbol\omega=\langle a,b,c\rangle$ that is the $x$-axis only when $b$ and $c$ are zero. The questions leave the axis open, and the drawing shows the one case.

{{< fillin
  question="A rigid body rotates with constant angular velocity $\boldsymbol\omega=\langle a,b,c\rangle.$ The velocity at the point located at $\mathbf{r}=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ is $\mathbf{F}=\boldsymbol\omega\times\mathbf{r}.$ Express $\mathbf{F}$ in terms of $\mathbf{i},$ $\mathbf{j},$ and $\mathbf{k}$ vectors. Enter $\mathbf{F}$ as a vector."
  answer="\langle bz-cy,cx-az,ay-bx\rangle"
  answerDisplay="$(bz-cy)\,\mathbf{i}+(cx-az)\,\mathbf{j}+(ay-bx)\,\mathbf{k}$"
  hint="Write the cross product as a determinant, with $\boldsymbol\omega$ in the second row and $\mathbf{r}$ in the third."
>}}

{{< fillin
  question="A rigid body rotates with constant angular velocity $\boldsymbol\omega=\langle a,b,c\rangle.$ The velocity at the point located at $\mathbf{r}=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ is $\mathbf{F}=\boldsymbol\omega\times\mathbf{r}.$ Find the curl of $\mathbf{F}.$ Enter it as a vector in terms of $a,$ $b,$ and $c.$"
  answer="\langle2a,2b,2c\rangle"
  answerDisplay="$2\boldsymbol\omega=\langle2a,2b,2c\rangle$"
  hint="Find the components of $\mathbf{F}$ first, and treat $a,$ $b,$ and $c$ as constants."
>}}

### Use the properties of curl and divergence to determine whether a vector field is conservative

{{< multiplechoice
  question="True or false? If $\operatorname{curl}\mathbf{F}=\mathbf{0}$ on a simply connected domain, then $\mathbf{F}$ is conservative."
  answer="true"
  hint="Compare the statement with the definitions and theorems of this section."
>}}
true
false
{{< /multiplechoice >}}

*Source note:* The source states this exercise without a condition on the domain. The curl test in this section needs one, so the question names it.

{{< fillin
  question="Let $\mathbf{F}(x,y,z)=(3x^2y+az)\,\mathbf{i}+x^3\,\mathbf{j}+(3x+3z^2)\,\mathbf{k}.$ For what value of $a$ is $\mathbf{F}$ conservative?"
  answer="3"
  answerForm="decimal"
  hint="Set each component of $\operatorname{curl}\mathbf{F}$ equal to zero."
>}}

{{< multiplechoice
  question="Given vector field $\mathbf{F}(x,y)=\tfrac{1}{x^2+y^2}\langle x,y\rangle$ on domain $D=\mathbb{R}^2-\{(0,0)\}=\{(x,y)\in\mathbb{R}^2\mid(x,y)\ne(0,0)\},$ determine whether $\mathbf{F}$ is conservative."
  answer="conservative"
  hint="The domain has a hole at the origin, so a zero curl does not settle it. Is $\mathbf{F}$ the gradient of a function on all of $D$?"
>}}
conservative
not conservative
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.5: Divergence and Curl](https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The arrows of the vector fields stand on a coarser grid than the source’s, and an arrow that would cut a number on an axis is left out. In the figures of the fields $\langle x^2y,y-xy^2\rangle$ and $\langle-xy,y\rangle$ the arrows show direction only, all with one length, and a sentence in each caption says so. The arrows for the field $\langle-xy,y\rangle$ are drawn above the $x$-axis only, with the point $(1,4)$ marked, and the edges of the cube around the field $\langle yz,xz,xy\rangle$ are given their letters. The two panels of the first figure are drawn as separate figures. The paddlewheel is drawn without the water around it, and with one ring of arrows. In the figure of the rotating body, the lens-shaped outline is redrawn from a formula. Cross-references to numbered figures, examples, and theorems are reworded to name what they point to. In the example on the curl of a three-dimensional field, the variables of the field are corrected, and in the example that tests whether a field is conservative, the variables of four derivatives are corrected, and in the example on a field that is not a curl, the condition is put on the field whose curl is taken, each with a note in place. A repeated phrase is removed from the sentence on the two masses, a slip is corrected in the sentence on negative divergence, an article in the sentence on the axis of the paddlewheel, the zero vector in the last row of the key equations is set in bold, parentheses are added around an integrand that is a sum, and two long calculations are broken over more lines. Each checkpoint is an interactive component; the one on the leaf asks for the curl in place of a demonstration. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, and the technology marker and the instruction to use a computer algebra system are dropped. A condition on the domain is added to the exercise on fields with zero curl, and the axis is left out of the exercises on the rotating body, each with a note in place. The temperature distribution is stated within its exercise, and the notation $r=\lVert\mathbf{r}\rVert,$ which the exercise on $\operatorname{curl}\mathbf{r}$ does not need, is left out. Instructions on the form of an answer, a line on typing vectors, hints for the practice exercises, and a sentence on typing an exponent in one of them are added.</small>
