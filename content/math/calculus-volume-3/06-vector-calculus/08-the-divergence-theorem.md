---
title: The Divergence Theorem
description: >-
  The divergence theorem and an informal proof, flux integrals turned into triple integrals, the meaning of divergence as outward flux per unit volume, and Gauss’ law for electrostatic fields — adapted from OpenStax Calculus Volume 3, Section 6.8.
source_section: "6.8"
weight: 8
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning of the divergence theorem.
- Use the divergence theorem to calculate the flux of a vector field.
- Apply the divergence theorem to an electrostatic field.
{{< /callout >}}

We have examined several versions of the Fundamental Theorem of Calculus in higher dimensions that relate the integral around an oriented boundary of a domain to a “derivative” of that entity on the oriented domain. In this section, we state the divergence theorem, which is the final theorem of this type that we will study. The divergence theorem has many uses in physics; in particular, the divergence theorem is used in the field of partial differential equations to derive equations modeling heat flow and conservation of mass. We use the theorem to calculate flux integrals and apply it to electrostatic fields.

## Overview of Theorems

Before examining the divergence theorem, it is helpful to begin with an overview of the versions of the Fundamental Theorem of Calculus we have discussed:

1. **The Fundamental Theorem of Calculus**:

   $$\int_a^bf'(x)\,dx=f(b)-f(a).$$

   This theorem relates the integral of derivative $f'$ over line segment $[a,b]$ along the $x$-axis to a difference of $f$ evaluated on the boundary.
2. **The Fundamental Theorem for Line Integrals**:

   $$\int_C\nabla f\cdot d\mathbf{r}=f(P_1)-f(P_0),$$

   where $P_0$ is the initial point of $C$ and $P_1$ is the terminal point of $C.$ The Fundamental Theorem for Line Integrals allows path $C$ to be a path in a plane or in space, not just a line segment on the $x$-axis. If we think of the gradient as a derivative, then this theorem relates an integral of derivative $\nabla f$ over path $C$ to a difference of $f$ evaluated on the boundary of $C.$
3. **Green’s theorem, circulation form**:

   $$\iint_D(Q_x-P_y)\,dA=\int_C\mathbf{F}\cdot d\mathbf{r}.$$

   Since $Q_x-P_y=\operatorname{curl}\mathbf{F}\cdot\mathbf{k}$ and curl is a derivative of sorts, Green’s theorem relates the integral of derivative $\operatorname{curl}\mathbf{F}$ over planar region $D$ to an integral of $\mathbf{F}$ over the boundary of $D.$
4. **Green’s theorem, flux form**:

   $$\iint_D(P_x+Q_y)\,dA=\int_C\mathbf{F}\cdot\mathbf{N}\,ds.$$

   Since $P_x+Q_y=\operatorname{div}\mathbf{F}$ and divergence is a derivative of sorts, the flux form of Green’s theorem relates the integral of derivative $\operatorname{div}\mathbf{F}$ over planar region $D$ to an integral of $\mathbf{F}$ over the boundary of $D.$
5. **Stokes’ theorem**:

   $$\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\int_C\mathbf{F}\cdot d\mathbf{r}.$$

   If we think of the curl as a derivative of sorts, then Stokes’ theorem relates the integral of derivative $\operatorname{curl}\mathbf{F}$ over surface $S$ (not necessarily planar) to an integral of $\mathbf{F}$ over the boundary of $S.$

## Stating the Divergence Theorem

The divergence theorem follows the general pattern of these other theorems. If we think of divergence as a derivative of sorts, then the **divergence theorem** relates a triple integral of derivative $\operatorname{div}\mathbf{F}$ over a solid to a flux integral of $\mathbf{F}$ over the boundary of the solid. More specifically, the divergence theorem relates a flux integral of vector field $\mathbf{F}$ over a closed surface $S$ to a triple integral of the divergence of $\mathbf{F}$ over the solid enclosed by $S.$

{{< callout type="info" >}}
**The Divergence Theorem**

Let $S$ be a piecewise smooth closed surface that encloses solid $E$ in space. Assume that $S$ is oriented outward, and let $\mathbf{F}$ be a vector field with continuous partial derivatives on an open region containing $E$ (see the figure below). Then

$$\iiint_E\operatorname{div}\mathbf{F}\,dV=\iint_S\mathbf{F}\cdot d\mathbf{S}.$$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A closed surface S in space, shaped like a box whose sides bulge outward. The solid it encloses is labeled E. Six arrows labeled N, one from the middle of each side, point straight out of the solid. A field of equal arrows passes through and around the solid; they point toward negative x, positive y, and positive z.","projection":{"x":[235,0.6],"y":[0,1],"z":[90,1]},"unit":74,"axes":{"x":[0,4.3],"y":[0,6.2],"z":[0,3.1]},"surfaces":[{"x":"1+(-1)*(1+0.2*(1-(u)^2))","y":"2.2+2.2*(u)*(1+0.06*(1-(v)^2))","z":"0.8+0.8*(v)*(1+0.2*(1-(u)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"},{"x":"1+(1)*(1+0.2*(1-(u)^2))","y":"2.2+2.2*(u)*(1+0.06*(1-(v)^2))","z":"0.8+0.8*(v)*(1+0.2*(1-(u)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"},{"x":"1+(u)*(1+0.2*(1-(-1)^2))","y":"2.2+2.2*(-1)*(1+0.06*(1-(v)^2))","z":"0.8+0.8*(v)*(1+0.2*(1-(-1)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"},{"x":"1+(u)*(1+0.2*(1-(1)^2))","y":"2.2+2.2*(1)*(1+0.06*(1-(v)^2))","z":"0.8+0.8*(v)*(1+0.2*(1-(1)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"},{"x":"1+(u)*(1+0.2*(1-(v)^2))","y":"2.2+2.2*(v)*(1+0.06*(1-(-1)^2))","z":"0.8+0.8*(-1)*(1+0.2*(1-(v)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"},{"x":"1+(u)*(1+0.2*(1-(v)^2))","y":"2.2+2.2*(v)*(1+0.06*(1-(1)^2))","z":"0.8+0.8*(1)*(1+0.2*(1-(v)^2))","u":[-1,1],"v":[-1,1],"samples":[12,12],"fill":0.08,"opaque":"glass"}],"vectors":[{"from":[1,2.2,1.76],"to":[1,2.2,2.6],"label":"N","labelAt":1,"labelOffset":[8,4]},{"from":[1,2.2,-0.16],"to":[1,2.2,-1.0],"label":"N","labelAt":1,"labelOffset":[8,4]},{"from":[1,-0.132,0.8],"to":[1,-1.05,0.8],"label":"N","labelAt":1,"labelOffset":[0,-8]},{"from":[1,4.532,0.8],"to":[1,5.45,0.8],"label":"N","labelAt":1,"labelOffset":[0,-8]},{"from":[2.2,2.2,0.8],"to":[3.4,2.2,0.8],"label":"N","labelAt":1,"labelOffset":[-8,4]},{"from":[-0.2,2.2,0.8],"to":[-1.5,2.2,0.8],"label":"N","labelAt":1,"labelOffset":[8,2]}],"vectorField":{"P":"-0.3","Q":"0.6","R":"0.4","xFrom":0.4,"xTo":2.4,"xStep":2,"yFrom":-0.45,"yTo":4.05,"yStep":1.5,"zFrom":-0.5,"zTo":2.1,"zStep":1.3,"scale":1},"texts":[{"at":[1,3.1,0.75],"text":"E","italic":true},{"at":[0,4.4,1.6],"text":"S","italic":true,"dx":12,"dy":-6}]}
{{< /apfigure >}}

*The divergence theorem relates a flux integral across a closed surface $S$ to a triple integral over solid $E$ enclosed by the surface.*

Recall that the flux form of Green’s theorem states that $\iint_D\operatorname{div}\mathbf{F}\,dA=\int_C\mathbf{F}\cdot\mathbf{N}\,ds.$ Therefore, the divergence theorem is a version of Green’s theorem in one higher dimension.

The proof of the divergence theorem is beyond the scope of this text. However, we look at an informal proof that gives a general feel for why the theorem is true, but does not prove the theorem with full rigor. This explanation follows the informal explanation given for why Stokes’ theorem is true.

**Proof**

Let $B$ be a small box with sides parallel to the coordinate planes inside $E$ (see the figures below). Let the center of $B$ have coordinates $(x,y,z)$ and suppose the edge lengths are $\Delta x,$ $\Delta y,$ and $\Delta z$ (figure (b)). The normal vector out of the top of the box is $\mathbf{k}$ and the normal vector out of the bottom of the box is $-\mathbf{k}.$ The dot product of $\mathbf{F}=\langle P,Q,R\rangle$ with $\mathbf{k}$ is $R$ and the dot product with $-\mathbf{k}$ is $-R.$ The area of the top of the box (and the bottom of the box) $\Delta S$ is $\Delta x\,\Delta y.$

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid ellipsoid E in space, with three lines through its center along the directions of the axes. A small box B, with its sides parallel to the coordinate planes, stands inside the solid above the center.","projection":{"x":[222,0.7],"y":[-12,1],"z":[90,1]},"unit":62,"quadrics":[{"kind":"ellipsoid","a":1.7,"b":2.2,"c":1.6,"samples":[36,18],"fill":0.1,"opaque":"glass"}],"axes":{"x":{"from":-3,"to":3,"arrows":false,"label":false},"y":{"from":-3,"to":3,"arrows":false,"label":false},"z":{"from":-2.4,"to":2.4,"arrows":false,"label":false}},"boxes":[{"from":[-0.25,-0.9,0.7],"to":[0.25,-0.4,1.2],"hidden":"dashed","fill":0.12}],"texts":[{"at":[0.25,-0.9,0.95],"text":"B","italic":true,"dx":-8,"anchor":"end"},{"at":[0,1.25,0.1],"text":"E","italic":true},{"at":[0,0,-2.4],"text":"(a)","dy":26,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"Box B. Its edges have the lengths Δx, from left to right, Δy, from front to back, and Δz, from bottom to top. An arrow labeled k points straight up from the middle of the top, and an arrow labeled −k points straight down from the middle of the bottom.","projection":{"x":[0,1],"y":[45,0.55],"z":[90,1]},"unit":130,"boxes":[{"from":[0,0,0],"to":[1,1,1],"dashed":"hidden"}],"vectors":[{"from":[0.5,0.5,1],"to":[0.5,0.5,1.45],"label":"k","labelAt":1,"labelOffset":[9,6]},{"from":[0.5,0.5,0],"to":[0.5,0.5,-0.45],"label":"−\\mathbf{k}","bold":false,"labelAt":1,"labelOffset":[9,2]}],"segments":[{"from":[0,0,-0.4],"to":[1,0,-0.4],"arrows":true,"width":"thin"},{"from":[0,0,-0.48],"to":[0,0,-0.08],"width":"thin"},{"from":[1,0,-0.48],"to":[1,0,-0.08],"width":"thin"},{"from":[-0.16,0,0],"to":[-0.16,0,1],"arrows":true,"width":"thin"},{"from":[-0.24,0,0],"to":[-0.06,0,0],"width":"thin"},{"from":[-0.24,0,1],"to":[-0.06,0,1],"width":"thin"},{"from":[1.16,0,-0.06],"to":[1.16,1,-0.06],"arrows":true,"width":"thin"},{"from":[1.05,0,-0.02],"to":[1.24,0,-0.09],"width":"thin"},{"from":[1.05,1,-0.02],"to":[1.24,1,-0.09],"width":"thin"}],"texts":[{"at":[0.5,0,-0.4],"text":"Δ\\mathit{x}","dy":-6,"anchor":"middle"},{"at":[-0.16,0,0.5],"text":"Δ\\mathit{z}","dx":-7,"dy":5,"anchor":"end"},{"at":[1.16,0.5,-0.06],"text":"Δ\\mathit{y}","dx":8,"dy":10},{"at":[0.5,0,-0.48],"text":"(b)","dy":28,"anchor":"middle"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The side view of box B, a square of height Δz. The point (x, y, z) is marked at its center, the point (x, y, z + Δz/2) at the middle of its top side, and the point (x, y, z − Δz/2) at the middle of its bottom side.","axes":false,"xMin":-1,"xMax":1.4,"yMin":-0.85,"yMax":1.75,"unit":130,"polylines":[{"through":[[0,0],[1,0],[1,1],[0,1],[0,0]]}],"points":[{"at":[0.5,0]},{"at":[0.5,0.5]},{"at":[0.5,1]}],"segments":[{"from":[-0.16,0],"to":[-0.16,1],"arrows":true},{"from":[-0.24,0],"to":[-0.06,0]},{"from":[-0.24,1],"to":[-0.06,1]}],"texts":[{"at":[-0.16,0.5],"text":"Δ\\mathit{z}","dx":-8,"dy":5,"anchor":"end"},{"at":[0.5,0.5],"text":"(\\mathit{x}, \\mathit{y}, \\mathit{z})","dy":22,"anchor":"middle"},{"at":[0.5,1],"text":"(\\mathit{x}, \\mathit{y}, \\mathit{z} + \\frac{Δ\\mathit{z}}{2})","dy":-24,"anchor":"middle"},{"at":[0.5,0],"text":"(\\mathit{x}, \\mathit{y}, \\mathit{z} − \\frac{Δ\\mathit{z}}{2})","dy":32,"anchor":"middle"},{"at":[0.5,-0.7],"text":"(c)","anchor":"middle"}]}
{{< /apfigure >}}

*(a) A small box $B$ inside solid $E$ has sides parallel to the coordinate planes. (b) Box $B$ has side lengths $\Delta x,$ $\Delta y,$ and $\Delta z.$ (c) If we look at the side view of $B,$ we see that, since $(x,y,z)$ is the center of the box, to get to the top of the box we must travel a vertical distance of $\Delta z/2$ up from $(x,y,z).$ Similarly, to get to the bottom of the box we must travel a distance $\Delta z/2$ down from $(x,y,z).$*

*Source note:* The source’s caption calls $E$ a surface in part (a). In the theorem and the proof, $E$ is the solid and $S$ is its surface.

The flux out of the top of the box can be approximated by $R\left(x,y,z+\tfrac{\Delta z}{2}\right)\Delta x\,\Delta y$ (figure (c)) and the flux out of the bottom of the box is $-R\left(x,y,z-\tfrac{\Delta z}{2}\right)\Delta x\,\Delta y.$ If we denote the difference between these values as $\Delta R,$ then the net flux in the vertical direction can be approximated by $\Delta R\,\Delta x\,\Delta y.$ However,

$$\Delta R\,\Delta x\,\Delta y=\left(\tfrac{\Delta R}{\Delta z}\right)\Delta x\,\Delta y\,\Delta z\approx\left(\tfrac{\partial R}{\partial z}\right)\Delta V.$$

Therefore, the net flux in the vertical direction can be approximated by $\left(\tfrac{\partial R}{\partial z}\right)\Delta V.$ Similarly, the net flux in the $x$-direction can be approximated by $\left(\tfrac{\partial P}{\partial x}\right)\Delta V$ and the net flux in the $y$-direction can be approximated by $\left(\tfrac{\partial Q}{\partial y}\right)\Delta V.$ Adding the fluxes in all three directions gives an approximation of the total flux out of the box:

$$\text{Total flux}\approx\left(\tfrac{\partial P}{\partial x}+\tfrac{\partial Q}{\partial y}+\tfrac{\partial R}{\partial z}\right)\Delta V=\operatorname{div}\mathbf{F}\,\Delta V.$$

This approximation becomes arbitrarily close to the value of the total flux as the volume of the box shrinks to zero.

The sum of $\operatorname{div}\mathbf{F}\,\Delta V$ over all the small boxes approximating $E$ is approximately $\iiint_E\operatorname{div}\mathbf{F}\,dV.$ On the other hand, the sum of $\operatorname{div}\mathbf{F}\,\Delta V$ over all the small boxes approximating $E$ is the sum of the fluxes over all these boxes. Just as in the informal proof of Stokes’ theorem, adding these fluxes over all the boxes results in the cancelation of a lot of the terms. If an approximating box shares a face with another approximating box, then the flux over one face is the negative of the flux over the shared face of the adjacent box. These two integrals cancel out. When adding up all the fluxes, the only flux integrals that survive are the integrals over the faces approximating the boundary of $E.$ As the volumes of the approximating boxes shrink to zero, this approximation becomes arbitrarily close to the flux over $S.$ $\square$

### Example: Verifying the Divergence Theorem

Verify the divergence theorem for vector field $\mathbf{F}=\langle x-y,x+z,z-y\rangle$ and surface $S$ that consists of cone $x^2+y^2=z^2,$ $0\le z\le1,$ and the circular top of the cone (see the figure below). Assume this surface is oriented outward.

{{< apfigure kind="space" >}}
{"ariaLabel":"The cone x² + y² = z² from its point at the origin up to its circular top at z = 1, inside the arrows of the vector field ⟨x − y, x + z, z − y⟩. Most of the arrows near the top of the frame have an upward part, and most of those near its bottom have a downward part.","projection":{"azimuth":-60,"elevation":28},"unit":110,"axes":{"x":[-1.1,2.7],"z":[-0.9,2.5]},"boxes":[{"from":[-1.5,-1.5,-0.9],"to":[1.5,1.5,1.6],"faint":true}],"quadrics":[{"kind":"cone","a":1,"b":1,"from":0,"to":1,"opaque":"glass","fill":0.14}],"vectorField":{"P":"x-y","Q":"x+z","R":"z-y","xFrom":-0.97,"xTo":1.22,"xStep":0.73,"yFrom":-1.16,"yTo":1.34,"yStep":1.25,"zFrom":-0.74,"zTo":1.04,"zStep":0.89,"scale":0.132},"texts":[{"at":[0,0,2.9],"text":"field: \\mathbf{F} = ⟨\\mathit{x} − \\mathit{y}, \\mathit{x} + \\mathit{z}, \\mathit{z} − \\mathit{y}⟩","dy":-14,"anchor":"middle"},{"at":[0,0,-2.5],"text":"cone: \\mathit{x}^{2} + \\mathit{y}^{2} = \\mathit{z}^{2}","dy":20,"anchor":"middle"},{"at":[0,-2.1,0],"text":"−\\mathit{y}","italic":false,"dx":-6,"dy":20,"anchor":"middle"}],"segments":[{"from":[0,0,0],"to":[0,-2.1,0],"arrows":"end","width":"thin"},{"from":[0,0,0],"to":[0,1,0],"dashed":true,"width":"thin"}]}
{{< /apfigure >}}

**Solution**

Let $E$ be the solid cone enclosed by $S.$ To verify the theorem for this example, we show that $\iiint_E\operatorname{div}\mathbf{F}\,dV=\iint_S\mathbf{F}\cdot d\mathbf{S}$ by calculating each integral separately.

To compute the triple integral, note that $\operatorname{div}\mathbf{F}=P_x+Q_y+R_z=2,$ and therefore the triple integral is

$$\begin{aligned}\iiint_E\operatorname{div}\mathbf{F}\,dV&=2\iiint_EdV\\[4pt]&=2(\text{volume of }E).\end{aligned}$$

The volume of a right circular cone is given by $\pi r^2\tfrac{h}{3}.$ In this case, $h=r=1.$ Therefore,

$$\iiint_E\operatorname{div}\mathbf{F}\,dV=2(\text{volume of }E)=\tfrac{2\pi}{3}.$$

To compute the flux integral, first note that $S$ is piecewise smooth; $S$ can be written as a union of smooth surfaces. Therefore, we break the flux integral into two pieces: one flux integral across the circular top of the cone and one flux integral across the remaining portion of the cone. Call the circular top $S_1$ and the portion under the top $S_2.$ We start by calculating the flux across the circular top of the cone. Notice that $S_1$ has parameterization

$$\mathbf{r}(u,v)=\langle u\cos v,u\sin v,1\rangle,\ 0\le u\le1,\ 0\le v\le2\pi.$$

Then, the tangent vectors are $\mathbf{t}_u=\langle\cos v,\sin v,0\rangle$ and $\mathbf{t}_v=\langle-u\sin v,u\cos v,0\rangle.$ Therefore, the flux across $S_1$ is

$$\begin{aligned}\iint_{S_1}\mathbf{F}\cdot d\mathbf{S}&=\int_0^1\int_0^{2\pi}\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_u\times\mathbf{t}_v)\,dv\,du\\[4pt]&=\int_0^1\int_0^{2\pi}\langle u\cos v-u\sin v,u\cos v+1,1-u\sin v\rangle\cdot\langle0,0,u\rangle\,dv\,du\\[4pt]&=\int_0^1\int_0^{2\pi}(u-u^2\sin v)\,dv\,du=\pi.\end{aligned}$$

We now calculate the flux over $S_2.$ A parameterization of this surface is

$$\mathbf{r}(u,v)=\langle u\cos v,u\sin v,u\rangle,\ 0\le u\le1,\ 0\le v\le2\pi.$$

The tangent vectors are $\mathbf{t}_u=\langle\cos v,\sin v,1\rangle$ and $\mathbf{t}_v=\langle-u\sin v,u\cos v,0\rangle,$ so the cross product is

$$\mathbf{t}_u\times\mathbf{t}_v=\langle-u\cos v,-u\sin v,u\rangle.$$

Notice that the negative signs on the $x$ and $y$ components induce the inward orientation of the cone. Since the surface is oriented outward, we use vector $\mathbf{t}_v\times\mathbf{t}_u=\langle u\cos v,u\sin v,-u\rangle$ in the flux integral. The flux across $S_2$ is then

$$\begin{aligned}\iint_{S_2}\mathbf{F}\cdot d\mathbf{S}&=\int_0^1\int_0^{2\pi}\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_v\times\mathbf{t}_u)\,dv\,du\\[4pt]&=\int_0^1\int_0^{2\pi}\langle u\cos v-u\sin v,u\cos v+u,u-u\sin v\rangle\\[4pt]&\qquad\cdot\langle u\cos v,u\sin v,-u\rangle\,dv\,du\\[4pt]&=\int_0^1\int_0^{2\pi}(u^2\cos^2v+2u^2\sin v-u^2)\,dv\,du=-\tfrac{\pi}{3}.\end{aligned}$$

The total flux across $S$ is

$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_{S_1}\mathbf{F}\cdot d\mathbf{S}+\iint_{S_2}\mathbf{F}\cdot d\mathbf{S}=\tfrac{2\pi}{3}=\iiint_E\operatorname{div}\mathbf{F}\,dV,$$

and we have verified the divergence theorem for this example.

*Source note:* The source writes $S_2$ for $S$ under the first integral of the last equation. The integral on the left is over the whole surface.

{{< fillin
  question="Verify the divergence theorem for vector field $\mathbf{F}(x,y,z)=\langle x+y+z,y,2x-y\rangle$ and surface $S$ given by the cylinder $x^2+y^2=1,$ $0\le z\le3$ plus the circular top and bottom of the cylinder. Assume that $S$ is oriented outward. What is the common value of the two integrals? Enter the exact value."
  answer="6\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Calculate both the flux integral and the triple integral with the divergence theorem and verify they are equal."
>}}

Recall that the divergence of continuous field $\mathbf{F}$ at point $P$ is a measure of the “outflowing-ness” of the field at $P.$ If $\mathbf{F}$ represents the velocity field of a fluid, then the divergence can be thought of as the rate per unit volume of the fluid flowing out less the rate per unit volume flowing in. The divergence theorem confirms this interpretation. To see this, let $P$ be a point and let $B_r$ be a ball of small radius $r$ centered at $P$ (see the figure below). Let $S_r$ be the boundary sphere of $B_r.$ Since the radius is small and the divergence of $\mathbf{F}$ is continuous, $\operatorname{div}\mathbf{F}(Q)\approx\operatorname{div}\mathbf{F}(P)$ for all other points $Q$ in the ball. Therefore, the flux across $S_r$ can be approximated using the divergence theorem:

$$\iint_{S_r}\mathbf{F}\cdot d\mathbf{S}=\iiint_{B_r}\operatorname{div}\mathbf{F}\,dV\approx\iiint_{B_r}\operatorname{div}\mathbf{F}(P)\,dV.$$

*Source note:* The source says here, and again later in this section, that $\mathbf{F}$ is continuous. The approximation needs the divergence of $\mathbf{F}$ to be continuous, as it is when $\mathbf{F}$ has continuous partial derivatives.

Since $\operatorname{div}\mathbf{F}(P)$ is a constant,

$$\iiint_{B_r}\operatorname{div}\mathbf{F}(P)\,dV=\operatorname{div}\mathbf{F}(P)V(B_r).$$

Therefore, flux $\iint_{S_r}\mathbf{F}\cdot d\mathbf{S}$ can be approximated by $\operatorname{div}\mathbf{F}(P)V(B_r).$ This approximation gets better as the radius shrinks to zero, and therefore

$$\operatorname{div}\mathbf{F}(P)=\lim_{r\to0}\tfrac{1}{V(B_r)}\iint_{S_r}\mathbf{F}\cdot d\mathbf{S}.$$

This equation says that the divergence at $P$ is the net rate of outward flux of the fluid per unit volume.

{{< apfigure kind="space" >}}
{"ariaLabel":"A ball labeled B sub r, with its center P and a radius r marked. Six equal arrows across it all point up and to the right.","projection":{"azimuth":90,"elevation":14},"unit":62,"quadrics":[{"kind":"sphere","r":2,"fill":false}],"circles":[{"r":2,"plane":"xy","dashed":[[180,360]]}],"points":[{"at":[0,0,0],"label":"P","italic":true,"labelOffset":[-10,5]}],"segments":[{"from":[0,0,0],"to":[-2,0,0],"label":"r","italic":true,"width":"heavy"},{"from":[0.52,0,1.65],"to":[-0.58,0,2.75],"arrows":"end"},{"from":[-0.92,0,0.95],"to":[-2.02,0,2.05],"arrows":"end"},{"from":[-1.68,0,-0.4],"to":[-2.78,0,0.7],"arrows":"end"},{"from":[2.58,0,-0.4],"to":[1.48,0,0.7],"arrows":"end"},{"from":[2.02,0,-1.94],"to":[0.92,0,-0.84],"arrows":"end"},{"from":[0.62,0,-2.5],"to":[-0.48,0,-1.4],"arrows":"end"}],"texts":[{"at":[1.6,0,1.7],"text":"B_{r}","italic":true,"anchor":"end","dx":-4}]}
{{< /apfigure >}}

*Ball $B_r$ of small radius $r$ centered at $P.$*

## Using the Divergence Theorem

The divergence theorem translates between the flux integral of closed surface $S$ and a triple integral over the solid enclosed by $S.$ Therefore, the theorem allows us to compute flux integrals or triple integrals that would ordinarily be difficult to compute by translating the flux integral into a triple integral and vice versa.

### Example: Applying the Divergence Theorem

Calculate the surface integral $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $S$ is cylinder $x^2+y^2=1,$ $0\le z\le2,$ including the circular top and bottom, and $\mathbf{F}=\left\langle\tfrac{x^3}{3}+yz,\tfrac{y^3}{3}-\sin(xz),z-x-y\right\rangle.$

**Solution**

We could calculate this integral without the divergence theorem, but the calculation is not straightforward because we would have to break the flux integral into three separate integrals: one for the top of the cylinder, one for the bottom, and one for the side. Furthermore, each integral would require parameterizing the corresponding surface, calculating tangent vectors and their cross product, and using the equation for the surface integral of a vector field in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/).

By contrast, the divergence theorem allows us to calculate the single triple integral $\iiint_E\operatorname{div}\mathbf{F}\,dV,$ where $E$ is the solid enclosed by the cylinder. Using the divergence theorem and converting to cylindrical coordinates, we have

$$\begin{aligned}\iint_S\mathbf{F}\cdot d\mathbf{S}&=\iiint_E\operatorname{div}\mathbf{F}\,dV\\[4pt]&=\iiint_E(x^2+y^2+1)\,dV\\[4pt]&=\int_0^{2\pi}\int_0^1\int_0^2(r^2+1)\,r\,dz\,dr\,d\theta\\[4pt]&=\tfrac{3}{2}\int_0^{2\pi}d\theta=3\pi.\end{aligned}$$

{{< apfigure kind="space" >}}
{"ariaLabel":"The box with x from 0 to 2, y from 1 to 4, and z from 0 to 1, with the arrows of the vector field ⟨x² + yz, y − z, 2x + 2y + 2z⟩ inside it. All the arrows point steeply upward, and they grow longer as x and y grow.","projection":{"azimuth":-45,"elevation":41},"unit":104,"boxes":[{"from":[0,1,0],"to":[2,4,1],"fill":0.1,"opaque":"glass","ticks":[{"edge":"*00","step":1,"along":"-y","label":"x"},{"edge":"1*0","step":1,"along":"x","label":"y"},{"edge":"00*","step":1,"along":"-x","label":"z"}]}],"vectorField":{"P":"x^2+y*z","Q":"y-z","R":"2x+2y+2z","xFrom":0.17,"xTo":1.82,"xStep":0.55,"yFrom":1.8,"yTo":3.36,"yStep":0.39,"zFrom":0.17,"zTo":0.53,"zStep":0.36,"scale":0.032}}
{{< /apfigure >}}

*Source note:* The source numbers the $y$-edge of this box from the back to the front, which makes the three axes left-handed. Here they are right-handed, and the box is seen from a side where no arrow lies along the direction of $z.$

{{< fillin
  question="Use the divergence theorem to calculate flux integral $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $S$ is the boundary of the box given by $0\le x\le2,$ $1\le y\le4,$ $0\le z\le1,$ oriented outward, and $\mathbf{F}=\langle x^2+yz,y-z,2x+2y+2z\rangle$ (see the figure above)."
  answer="30"
  answerForm="decimal"
  hint="Calculate the corresponding triple integral."
>}}

### Example: Applying the Divergence Theorem

Let $\mathbf{v}=\left\langle-\tfrac{y}{z},\tfrac{x}{z},0\right\rangle$ be the velocity field of a fluid. Let $C$ be the solid cube given by $1\le x\le4,$ $2\le y\le5,$ $1\le z\le4,$ and let $S$ be the boundary of this cube (see the figure below). Find the flow rate of the fluid across $S.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The cube S with x from 1 to 4, y from 2 to 5, and z from 1 to 4, with the arrows of the vector field ⟨−y/z, x/z, 0⟩ inside it. A pale numbered frame stands a little outside the cube. Every arrow is level. The arrows turn counterclockwise about the z-axis as seen from above, toward negative x and positive y. They are long near the bottom of the cube and much shorter near its top.","projection":{"azimuth":-71,"elevation":50},"unit":104,"boxes":[{"from":[1,2,1],"to":[4,5,4],"fill":0.1,"opaque":"glass"},{"from":[0.75,1.75,0.75],"to":[4.25,5.25,4.25],"faint":true,"ticks":[{"edge":"*00","step":1,"from":1,"to":4,"along":"-y","label":"x"},{"edge":"0*1","step":1,"from":2,"to":5,"along":"-x","label":"y"},{"edge":"00*","step":1,"from":1,"to":4,"along":"-x","label":"z"}]}],"vectorField":{"P":"-y/z","Q":"x/z","R":"0","xFrom":1.74,"xTo":3.3,"xStep":0.52,"yFrom":2.2,"yTo":4.36,"yStep":0.72,"zFrom":1.5,"zTo":3.75,"zStep":0.75,"scale":0.108},"texts":[{"at":[2.5,3.5,4],"text":"S","italic":true,"dy":-4,"anchor":"middle"}]}
{{< /apfigure >}}

*Vector field $\mathbf{v}=\left\langle-\tfrac{y}{z},\tfrac{x}{z},0\right\rangle.$*

**Solution**

The flow rate of the fluid across $S$ is $\iint_S\mathbf{v}\cdot d\mathbf{S}.$ Before calculating this flux integral, let’s discuss what the value of the integral should be. Based on the figure above, we see that if we place this cube in the fluid (as long as the cube doesn’t meet the plane $z=0,$ where the field is not defined), then the rate of fluid entering the cube is the same as the rate of fluid exiting the cube. The field is rotational in nature and, for a given circle parallel to the $xy$-plane that has a center on the $z$-axis, the vectors along that circle are all the same magnitude. That is how we can see that the flow rate is the same entering and exiting the cube. The flow into the cube cancels with the flow out of the cube, and therefore the flow rate of the fluid across the cube should be zero.

*Source note:* The source asks only that the cube not encompass the origin. The field has $z$ in its denominators, so it is not defined anywhere on the plane $z=0.$

To verify this intuition, we need to calculate the flux integral. Calculating the flux integral directly requires breaking the flux integral into six separate flux integrals, one for each face of the cube. We also need to find tangent vectors, compute their cross product, and use the equation for the surface integral of a vector field. However, using the divergence theorem makes this calculation go much more quickly:

$$\begin{aligned}\iint_S\mathbf{v}\cdot d\mathbf{S}&=\iiint_C\operatorname{div}(\mathbf{v})\,dV\\[4pt]&=\iiint_C0\,dV=0.\end{aligned}$$

Therefore the flux is zero, as expected.

{{< apfigure kind="space" >}}
{"ariaLabel":"The cube S with x from 1 to 4, y from 2 to 5, and z from 1 to 4, with the arrows of the vector field ⟨x/z, y/z, 0⟩ inside it. A pale numbered frame stands a little outside the cube. Every arrow is level. The arrows point straight away from the z-axis, toward positive x and positive y. They are long near the bottom of the cube and much shorter near its top.","projection":{"azimuth":18,"elevation":50},"unit":104,"boxes":[{"from":[1,2,1],"to":[4,5,4],"fill":0.1,"opaque":"glass"},{"from":[0.75,1.75,0.75],"to":[4.25,5.25,4.25],"faint":true,"ticks":[{"edge":"1*0","step":1,"from":2,"to":5,"along":"x","label":"y"},{"edge":"*10","step":1,"from":1,"to":4,"along":"y","label":"x"},{"edge":"01*","step":1,"from":1,"to":4,"along":"y","label":"z"}]}],"vectorField":{"P":"x/z","Q":"y/z","R":"0","xFrom":1.34,"xTo":3.26,"xStep":0.64,"yFrom":2.37,"yTo":4.14,"yStep":0.59,"zFrom":1.42,"zTo":3.28,"zStep":0.62,"scale":0.115},"texts":[{"at":[2.5,3.5,4],"text":"S","italic":true,"dy":-4,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Let $\mathbf{v}=\left\langle\tfrac{x}{z},\tfrac{y}{z},0\right\rangle$ be the velocity field of a fluid. Let $C$ be the solid cube given by $1\le x\le4,$ $2\le y\le5,$ $1\le z\le4,$ and let $S$ be the boundary of this cube, oriented outward (see the figure above). Find the flow rate of the fluid across $S.$ Enter the exact value."
  answer="9\ln(16)"
  answerForm="exact"
  hint="Use the divergence theorem and calculate a triple integral."
>}}

The preceding example illustrates a remarkable consequence of the divergence theorem. Let $S$ be a piecewise smooth closed surface and let $\mathbf{F}$ be a vector field defined on an open region containing the solid enclosed by $S.$ If $\mathbf{F}$ has the form $\mathbf{F}=\langle f(y,z),g(x,z),h(x,y)\rangle,$ then the divergence of $\mathbf{F}$ is zero. By the divergence theorem, the flux of $\mathbf{F}$ across $S$ is also zero. This makes certain flux integrals incredibly easy to calculate. For example, suppose we wanted to calculate the flux integral $\iint_S\mathbf{F}\cdot d\mathbf{S}$ where $S$ is a cube and

$$\mathbf{F}=\langle\sin(y)e^{yz},x^2z^2,\cos(xy)e^{\sin x}\rangle.$$

*Source note:* The source writes “the surface enclosed by $S$” in this paragraph. What $S$ encloses is a solid.

Calculating the flux integral directly would be difficult, if not impossible, using techniques we studied previously. At the very least, we would have to break the flux integral into six integrals, one for each face of the cube. But, because the divergence of this field is zero, the divergence theorem immediately shows that the flux integral is zero.

We can now use the divergence theorem to justify the physical interpretation of divergence that we discussed earlier. Recall that if $\mathbf{F}$ is a continuous three-dimensional vector field and $P$ is a point in the domain of $\mathbf{F},$ then the divergence of $\mathbf{F}$ at $P$ is a measure of the “outflowing-ness” of $\mathbf{F}$ at $P.$ If $\mathbf{F}$ represents the velocity field of a fluid, then the divergence of $\mathbf{F}$ at $P$ is a measure of the net flow rate out of point $P$ (the flow of fluid out of $P$ less the flow of fluid in to $P$). To see how the divergence theorem justifies this interpretation, let $B_r$ be a ball of very small radius $r$ with center $P,$ and assume that $B_r$ is in the domain of $\mathbf{F}.$ Furthermore, assume that $B_r$ has a positive, outward orientation. Since the radius of $B_r$ is small and the divergence of $\mathbf{F}$ is continuous, the divergence of $\mathbf{F}$ is approximately constant on $B_r.$ That is, if $P'$ is any point in $B_r,$ then $\operatorname{div}\mathbf{F}(P)\approx\operatorname{div}\mathbf{F}(P').$ Let $S_r$ denote the boundary sphere of $B_r.$ We can approximate the flux across $S_r$ using the divergence theorem as follows:

$$\begin{aligned}\iint_{S_r}\mathbf{F}\cdot d\mathbf{S}&=\iiint_{B_r}\operatorname{div}\mathbf{F}\,dV\\[4pt]&\approx\iiint_{B_r}\operatorname{div}\mathbf{F}(P)\,dV\\[4pt]&=\operatorname{div}\mathbf{F}(P)V(B_r).\end{aligned}$$

As we shrink the radius $r$ to zero via a limit, the quantity $\operatorname{div}\mathbf{F}(P)V(B_r)$ gets arbitrarily close to the flux. Therefore,

$$\operatorname{div}\mathbf{F}(P)=\lim_{r\to0}\frac{1}{V(B_r)}\iint_{S_r}\mathbf{F}\cdot d\mathbf{S}$$

and we can consider the divergence at $P$ as measuring the net rate of outward flux per unit volume at $P.$ Since “outflowing-ness” is an informal term for the net rate of outward flux per unit volume, we have justified the physical interpretation of divergence we discussed earlier, and we have used the divergence theorem to give this justification.

## Application to Electrostatic Fields

The divergence theorem has many applications in physics and engineering. It allows us to write many physical laws in both an integral form and a differential form (in much the same way that Stokes’ theorem allowed us to translate between an integral and differential form of Faraday’s law). Areas of study such as fluid dynamics, electromagnetism, and quantum mechanics have equations that describe the conservation of mass, momentum, or energy, and the divergence theorem allows us to give these equations in both integral and differential forms.

One of the most common applications of the divergence theorem is to electrostatic fields. An important result in this subject is **Gauss’ law**. This law states that if $S$ is a closed surface in electrostatic field $\mathbf{E},$ then the flux of $\mathbf{E}$ across $S$ is the total charge enclosed by $S$ (divided by an electric constant). We now use the divergence theorem to justify the special case of this law in which the electrostatic field is generated by a stationary point charge at the origin.

If $(x,y,z)$ is a point in space, then the distance from the point to the origin is $r=\sqrt{x^2+y^2+z^2}.$ Let $\mathbf{F}_r$ denote radial vector field $\mathbf{F}_r=\tfrac{1}{r^2}\left\langle\tfrac{x}{r},\tfrac{y}{r},\tfrac{z}{r}\right\rangle.$ The vector at a given position in space points in the direction of unit radial vector $\left\langle\tfrac{x}{r},\tfrac{y}{r},\tfrac{z}{r}\right\rangle$ and is scaled by the quantity $1/r^2.$ Therefore, the magnitude of a vector at a given point is inversely proportional to the square of the vector’s distance from the origin. Suppose we have a stationary charge of $q$ Coulombs at the origin, existing in a vacuum. The charge generates electrostatic field $\mathbf{E}$ given by

$$\mathbf{E}=\frac{q}{4\pi\varepsilon_0}\mathbf{F}_r,$$

where the approximation $\varepsilon_0=8.854\times10^{-12}$ farad (F)/m is an electric constant. (The constant $\varepsilon_0$ is a measure of the resistance encountered when forming an electric field in a vacuum.) Notice that $\mathbf{E}$ is a radial vector field similar to the gravitational field described in [Vector Fields](/math/calculus-volume-3/06-vector-calculus/01-vector-fields/). The difference is that this field points outward whereas the gravitational field points inward. Because

$$\mathbf{E}=\frac{q}{4\pi\varepsilon_0}\mathbf{F}_r=\frac{q}{4\pi\varepsilon_0}\left(\frac{1}{r^2}\left\langle\frac{x}{r},\frac{y}{r},\frac{z}{r}\right\rangle\right),$$

we say that electrostatic fields obey an **inverse-square law**. That is, the electrostatic force at a given point is inversely proportional to the square of the distance from the source of the charge (which in this case is at the origin). Given this vector field, we show that the flux across closed surface $S$ is zero if the charge is outside of $S,$ and that the flux is $q/\varepsilon_0$ if the charge is inside of $S.$ In other words, the flux across $S$ is the charge inside the surface divided by constant $\varepsilon_0.$ This is a special case of Gauss’ law, and here we use the divergence theorem to justify this special case.

To show that the flux across $S$ is the charge inside the surface divided by constant $\varepsilon_0,$ we need two intermediate steps. First we show that the divergence of $\mathbf{F}_r$ is zero and then we show that the flux of $\mathbf{F}_r$ across any closed smooth surface $S$ is either zero or $4\pi.$ We can then justify this special case of Gauss’ law.

*Source note:* The source leaves the word “closed” out of this paragraph. The theorem below is about closed surfaces, and the flux across a surface that is not closed can have other values.

### Example: The Divergence of $\mathbf{F}_r$ Is Zero

Verify that the divergence of $\mathbf{F}_r$ is zero where $\mathbf{F}_r$ is defined (away from the origin).

**Solution**

Since $r=\sqrt{x^2+y^2+z^2},$ the quotient rule gives us

$$\begin{aligned}\frac{\partial}{\partial x}\left(\frac{x}{r^3}\right)&=\frac{\partial}{\partial x}\left(\frac{x}{(x^2+y^2+z^2)^{3/2}}\right)\\[8pt]&=\frac{(x^2+y^2+z^2)^{3/2}-x\left[\tfrac{3}{2}(x^2+y^2+z^2)^{1/2}\,2x\right]}{(x^2+y^2+z^2)^3}\\[8pt]&=\frac{r^3-3x^2r}{r^6}=\frac{r^2-3x^2}{r^5}.\end{aligned}$$

Similarly,

$$\frac{\partial}{\partial y}\left(\frac{y}{r^3}\right)=\frac{r^2-3y^2}{r^5}\quad\text{and}\quad\frac{\partial}{\partial z}\left(\frac{z}{r^3}\right)=\frac{r^2-3z^2}{r^5}.$$

Therefore,

$$\begin{aligned}\operatorname{div}\mathbf{F}_r&=\frac{r^2-3x^2}{r^5}+\frac{r^2-3y^2}{r^5}+\frac{r^2-3z^2}{r^5}\\[8pt]&=\frac{3r^2-3(x^2+y^2+z^2)}{r^5}\\[8pt]&=\frac{3r^2-3r^2}{r^5}=0.\end{aligned}$$

Notice that since the divergence of $\mathbf{F}_r$ is zero and $\mathbf{E}$ is $\mathbf{F}_r$ scaled by a constant, the divergence of electrostatic field $\mathbf{E}$ is also zero (except at the origin).

{{< callout type="info" >}}
**Flux across a Smooth Surface**

Let $S$ be a connected, piecewise smooth closed surface and let $\mathbf{F}_r=\tfrac{1}{r^2}\left\langle\tfrac{x}{r},\tfrac{y}{r},\tfrac{z}{r}\right\rangle.$ Then,

$$\iint_S\mathbf{F}_r\cdot d\mathbf{S}=\begin{cases}0&\text{if }S\text{ does not encompass the origin}\\[4pt]4\pi&\text{if }S\text{ encompasses the origin.}\end{cases}$$
{{< /callout >}}

In other words, this theorem says that the flux of $\mathbf{F}_r$ across any piecewise smooth closed surface $S$ depends only on whether the origin is inside of $S.$

**Proof**

The logic of this proof follows the logic of the example on the extended form of Green’s theorem in [Green’s Theorem](/math/calculus-volume-3/06-vector-calculus/04-greens-theorem/), only we use the divergence theorem rather than Green’s theorem.

First, suppose that $S$ does not encompass the origin. In this case, the solid enclosed by $S$ is in the domain of $\mathbf{F}_r,$ and since the divergence of $\mathbf{F}_r$ is zero, we can immediately apply the divergence theorem and find that $\iint_S\mathbf{F}_r\cdot d\mathbf{S}$ is zero.

*Source note:* The source prints $\mathbf{F}$ for $\mathbf{F}_r$ in the integral of this paragraph. The field here is the radial field $\mathbf{F}_r.$

Now suppose that $S$ does encompass the origin. We cannot just use the divergence theorem to calculate the flux, because the field is not defined at the origin. Let $S_a$ be a sphere of radius $a$ inside of $S$ centered at the origin. The outward normal vector field on the sphere, in spherical coordinates, is

$$\mathbf{t}_\phi\times\mathbf{t}_\theta=\langle a^2\cos\theta\sin^2\phi,a^2\sin\theta\sin^2\phi,a^2\sin\phi\cos\phi\rangle$$

(see the surface area of a sphere in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/)). Therefore, on the surface of the sphere, the dot product $\mathbf{F}_r\cdot\mathbf{N}$ (in spherical coordinates) is

$$\begin{aligned}\mathbf{F}_r\cdot\mathbf{N}&=\left\langle\frac{\sin\phi\cos\theta}{a^2},\frac{\sin\phi\sin\theta}{a^2},\frac{\cos\phi}{a^2}\right\rangle\\[4pt]&\qquad\cdot\langle a^2\cos\theta\sin^2\phi,a^2\sin\theta\sin^2\phi,a^2\sin\phi\cos\phi\rangle\\[8pt]&=\sin\phi\left(\langle\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi\rangle\cdot\langle\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi\rangle\right)\\[8pt]&=\sin\phi.\end{aligned}$$

The flux of $\mathbf{F}_r$ across $S_a$ is

$$\iint_{S_a}\mathbf{F}_r\cdot\mathbf{N}\,dS=\int_0^{2\pi}\int_0^\pi\sin\phi\,d\phi\,d\theta=4\pi.$$

*Source note:* In this calculation $\mathbf{N}$ is the normal vector $\mathbf{t}_\phi\times\mathbf{t}_\theta,$ which is not a unit vector. Its length is already the factor that turns $d\phi\,d\theta$ into $dS,$ so the double integral on the right needs no other factor.

Now, remember that we are interested in the flux across $S,$ not necessarily the flux across $S_a.$ To calculate the flux across $S,$ let $E$ be the solid between surfaces $S_a$ and $S.$ Then, the boundary of $E$ consists of $S_a$ and $S.$ Denote this boundary by $S-S_a$ to indicate that $S$ is oriented outward but now $S_a$ is oriented inward. We would like to apply the divergence theorem to solid $E.$ Notice that the divergence theorem, as stated, can’t handle a solid such as $E$ because $E$ has a hole. However, the divergence theorem can be extended to handle solids with holes, just as Green’s theorem can be extended to handle regions with holes. This allows us to use the divergence theorem in the following way. By the divergence theorem,

$$\begin{aligned}\iint_{S-S_a}\mathbf{F}_r\cdot d\mathbf{S}&=\iint_S\mathbf{F}_r\cdot d\mathbf{S}-\iint_{S_a}\mathbf{F}_r\cdot d\mathbf{S}\\[4pt]&=\iiint_E\operatorname{div}\mathbf{F}_r\,dV\\[4pt]&=\iiint_E0\,dV=0.\end{aligned}$$

Therefore,

$$\iint_S\mathbf{F}_r\cdot d\mathbf{S}=\iint_{S_a}\mathbf{F}_r\cdot d\mathbf{S}=4\pi,$$

and we have our desired result. $\square$

Now we return to calculating the flux across a smooth surface in the context of electrostatic field $\mathbf{E}=\tfrac{q}{4\pi\varepsilon_0}\mathbf{F}_r$ of a point charge at the origin. Let $S$ be a piecewise smooth closed surface that encompasses the origin. Then

$$\begin{aligned}\iint_S\mathbf{E}\cdot d\mathbf{S}&=\iint_S\frac{q}{4\pi\varepsilon_0}\mathbf{F}_r\cdot d\mathbf{S}\\[8pt]&=\frac{q}{4\pi\varepsilon_0}\iint_S\mathbf{F}_r\cdot d\mathbf{S}\\[8pt]&=\frac{q}{\varepsilon_0}.\end{aligned}$$

If $S$ does not encompass the origin, then

$$\iint_S\mathbf{E}\cdot d\mathbf{S}=\frac{q}{4\pi\varepsilon_0}\iint_S\mathbf{F}_r\cdot d\mathbf{S}=0.$$

Therefore, we have justified the claim that we set out to justify: the flux across closed surface $S$ is zero if the charge is outside of $S,$ and the flux is $q/\varepsilon_0$ if the charge is inside of $S.$

This analysis works only if there is a single point charge at the origin. In this case, Gauss’ law says that the flux of $\mathbf{E}$ across $S$ is the total charge enclosed by $S,$ divided by $\varepsilon_0.$ Gauss’ law can be extended to handle multiple charged solids in space, not just a single point charge at the origin. The logic is similar to the previous analysis, but beyond the scope of this text. In full generality, Gauss’ law states that if $S$ is a piecewise smooth closed surface and $Q$ is the total amount of charge inside of $S,$ then the flux of $\mathbf{E}$ across $S$ is $Q/\varepsilon_0.$

*Source note:* The source leaves the division by $\varepsilon_0$ out of the second sentence of this paragraph. Its last sentence has it.

### Example: Using Gauss’ Law

Suppose we have four stationary point charges in space, all with a charge of $0.002$ Coulombs (C). The charges are located at $(0,1,1),$ $(1,1,4),$ $(-1,0,0),$ and $(-2,-2,2).$ Let $\mathbf{E}$ denote the electrostatic field generated by these point charges. If $S$ is the sphere of radius $2$ oriented outward and centered at the origin, then find $\iint_S\mathbf{E}\cdot d\mathbf{S}.$

**Solution**

According to Gauss’ law, the flux of $\mathbf{E}$ across $S$ is the total charge inside of $S$ divided by the electric constant. Since $S$ has radius $2,$ notice that only two of the charges are inside of $S{:}$ the charge at $(0,1,1)$ and the charge at $(-1,0,0).$ Therefore, the total charge encompassed by $S$ is $0.004$ and, by Gauss’ law,

$$\iint_S\mathbf{E}\cdot d\mathbf{S}=\frac{0.004}{8.854\times10^{-12}}\approx4.518\times10^8\text{ V-m}.$$

*Source note:* The source prints the power of ten in this answer as $10^9.$ Since $0.004=4\times10^{-3},$ the quotient is about $0.45\times10^9,$ which is $4.5\times10^8.$

{{< fillin
  question="Four stationary point charges, each of $0.002$ coulomb, are located at $(0,1,1),$ $(1,1,4),$ $(-1,0,0),$ and $(-2,-2,2).$ Let $\mathbf{E}$ denote the electrostatic field generated by these point charges, and let $S$ be a sphere of radius $4$ centered at the origin, oriented outward. Find $\iint_S\mathbf{E}\cdot d\mathbf{S}$ in volt-meters. Use $\varepsilon_0=8.854\times10^{-12}$ farad per meter. Give the answer in scientific notation, rounded to four significant figures."
  answer="6.777\times10^{8}"
  answerForm="sig-figs:4 last-digit:0 scientific-notation"
  hint="Use Gauss’ law."
>}}

*Source note:* The source’s answer to this question has a wrong power of ten. The value here is computed again from the numbers in the question.

## Key concepts

- The divergence theorem relates a surface integral across closed surface $S$ to a triple integral over the solid enclosed by $S.$ The divergence theorem is a higher dimensional version of the flux form of Green’s theorem, and is therefore a higher dimensional version of the Fundamental Theorem of Calculus.
- The divergence theorem can be used to transform a difficult flux integral into an easier triple integral and vice versa.
- The divergence theorem can be used to derive Gauss’ law, a fundamental law in electrostatics.

## Key equations

| Name | Equation |
|---|---|
| Divergence theorem | $\iiint_E\operatorname{div}\mathbf{F}\,dV=\iint_S\mathbf{F}\cdot d\mathbf{S}$ |

## Key terms

- **divergence theorem** — a theorem used to transform a difficult flux integral into an easier triple integral and vice versa
- **Gauss’ law** — if $S$ is a piecewise smooth closed surface in a vacuum and $Q$ is the total stationary charge inside of $S,$ then the flux of electrostatic field $\mathbf{E}$ across $S$ is $Q/\varepsilon_0$
- **inverse-square law** — the electrostatic force at a given point is inversely proportional to the square of the distance from the source of the charge

## Practice

### Explain the meaning of the divergence theorem

{{< fillin
  question="Use the divergence theorem to compute flux integral $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=y\,\mathbf{j}-z\,\mathbf{k}$ and $S$ consists of the union of paraboloid $y=x^2+z^2,$ $0\le y\le1,$ and disk $x^2+z^2\le1,$ $y=1,$ oriented outward."
  answer="0"
  answerForm="decimal"
  hint="Check that the paraboloid and the disk together close off a solid, then integrate the divergence of $\mathbf{F}$ over it."
>}}

{{< fillin
  question="Surface $S$ consists of paraboloid $y=x^2+z^2,$ $0\le y\le1,$ together with disk $x^2+z^2\le1,$ $y=1,$ and is oriented outward. For $\mathbf{F}(x,y,z)=y\,\mathbf{j}-z\,\mathbf{k},$ what is the flux through just the paraboloid? Enter the exact value."
  answer="-\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find the flux through the disk directly from its outward unit normal vector, and compare it with the flux through all of $S.$"
>}}

{{< fillin
  question="Let $R$ be the region defined by $x^2+y^2+z^2\le1.$ Use the divergence theorem to find $\iiint_Rz^2\,dV.$ Enter the exact value."
  answer="\frac{4\pi}{15}"
  answerForm="evaluated-trig radians single-term"
  hint="Choose a vector field whose divergence is $z^2,$ and find its outward flux across the unit sphere."
>}}

{{< fillin
  question="Find $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ and $S$ is the outwardly oriented surface obtained by removing cube $[1,2]\times[1,2]\times[1,2]$ from cube $[0,2]\times[0,2]\times[0,2].$"
  answer="21"
  answerForm="decimal"
  hint="When the divergence is a constant, the flux is that constant times the volume of the solid that is left."
>}}

{{< fillin
  question="Use the divergence theorem to compute the net outward flux for the vector field $\mathbf{F}=\langle z-x,x-y,2y-z\rangle$ across the boundary of region $D,$ where $D$ is the region between spheres of radius $2$ and $4$ centered at the origin. Enter the exact value."
  answer="-224\pi"
  answerForm="evaluated-trig radians single-term"
  hint="The boundary has two pieces, but the triple integral is over one solid. Find its volume by subtraction."
>}}

### Use the divergence theorem to calculate the flux of a vector field

{{< fillin
  question="Use the divergence theorem to evaluate surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ for $\mathbf{F}(x,y,z)=(\cos yz)\,\mathbf{i}+e^{xz}\,\mathbf{j}+3z^2\,\mathbf{k},$ where $S$ is the surface of hemisphere $z=\sqrt{4-x^2-y^2}$ together with disk $x^2+y^2\le4$ in the $xy$-plane. Assume $\mathbf{N}$ is the outward unit normal vector. Enter the exact value."
  answer="24\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find the divergence, then integrate it over the solid half ball in spherical coordinates."
>}}

{{< fillin
  question="Use the divergence theorem to evaluate surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ for $\mathbf{F}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k},$ where $S$ is the surface of the solid bounded by the paraboloid $z=x^2+y^2$ and the plane $z=9.$ Assume $\mathbf{N}$ is the outward unit normal vector. Enter the exact value."
  answer="\frac{243\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Find the divergence, then find the volume of the solid in cylindrical coordinates."
>}}

*Source note:* The source calls $z=x^2+y^2$ a parabola. In space it is a paraboloid.

{{< fillin
  question="Use the divergence theorem to evaluate surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ for $\mathbf{F}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j}+(z^2-1)\,\mathbf{k},$ where $S$ is the surface of the solid bounded by cylinder $x^2+y^2=4$ and planes $z=0$ and $z=1.$ Assume $\mathbf{N}$ is the outward unit normal vector. Enter the exact value."
  answer="12\pi"
  answerForm="evaluated-trig radians single-term"
  hint="The divergence depends on $z$ only, so integrate it over $z$ and multiply by the area of the base."
>}}

{{< fillin
  question="Use the divergence theorem to evaluate surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ for $\mathbf{F}(x,y,z)=x^3\,\mathbf{i}+y^3\,\mathbf{j}+3a^2z\,\mathbf{k}$ (constant $a>0$), where $S$ is the surface of the solid bounded by cylinder $x^2+y^2=a^2$ and planes $z=0$ and $z=1.$ Assume $\mathbf{N}$ is the outward unit normal vector. Give the answer in terms of $a.$"
  answer="\frac{9\pi a^{4}}{2}"
  answerForm="single-term"
  hint="Write the divergence in cylindrical coordinates and treat $a$ as a constant while you integrate."
>}}

{{< fillin
  question="Use the divergence theorem to calculate surface integral $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=e^{y^2}\,\mathbf{i}+(y+\sin(z^2))\,\mathbf{j}+(z-1)\,\mathbf{k}$ and $S$ is the surface of the solid bounded above by the sphere $x^2+y^2+z^2=1$ and below by the plane $z=0,$ oriented outward. Enter the exact value."
  answer="\frac{4\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Differentiate each component with respect to its own variable only. The solid is half of a ball."
>}}

{{< fillin
  question="Use the divergence theorem to calculate surface integral $\iint_S\mathbf{F}\cdot d\mathbf{S}$ when $\mathbf{F}(x,y,z)=x^2z^3\,\mathbf{i}+2xyz^3\,\mathbf{j}+xz^4\,\mathbf{k}$ and $S$ is the surface of the box with vertices $(\pm1,\pm2,\pm3),$ oriented outward."
  answer="0"
  answerForm="decimal"
  hint="Combine the three terms of the divergence, then set up the triple integral with one constant interval for each variable."
>}}

{{< fillin
  question="Use the divergence theorem to calculate flux $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=(x^3+y^3)\,\mathbf{i}+(y^3+z^3)\,\mathbf{j}+(z^3+x^3)\,\mathbf{k}$ and $S$ is a sphere with center $(0,0,0)$ and radius $2,$ oriented outward. Enter the exact value."
  answer="\frac{384\pi}{5}"
  answerForm="evaluated-trig radians single-term"
  hint="Write the divergence in terms of $\rho$ and use spherical coordinates."
>}}

{{< fillin
  question="Use the divergence theorem to calculate surface integral $\iint_S\mathbf{F}\cdot d\mathbf{S}$ for $\mathbf{F}(x,y,z)=x^4\,\mathbf{i}-x^3z^2\,\mathbf{j}+4xy^2z\,\mathbf{k},$ where $S$ is the surface of the solid inside the cylinder $x^2+y^2=1$ between the planes $z=x+2$ and $z=0,$ oriented outward. Enter the exact value."
  answer="\frac{2\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Factor the divergence so that $x^2+y^2$ appears, and use cylindrical coordinates with $z$ running up to the slanted plane."
>}}

{{< fillin
  question="Use the divergence theorem to compute the net outward flux for the field $\mathbf{F}=\langle x,-2y,3z\rangle$ across sphere $S,$ the set $\{(x,y,z):x^2+y^2+z^2=6\}.$ Enter the exact value."
  answer="16\sqrt{6}\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Read the radius of the sphere from its equation with care, and use the volume of a ball. After typing a square root, press the right-arrow key before typing what follows it."
>}}

{{< fillin
  question="Use the divergence theorem to compute the net outward flux for the field $\mathbf{F}=\langle y-2x,x^3-y,y^2-z\rangle$ across sphere $S,$ the set $\{(x,y,z):x^2+y^2+z^2=4\}.$ Enter the exact value."
  answer="-\frac{128\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Find the divergence, keeping the signs, and use the volume of a ball."
>}}

{{< fillin
  question="Use the divergence theorem to compute the net outward flux for the vector field $\mathbf{F}=\langle x^2,-y^2,z^2\rangle$ across the boundary of region $D,$ where $D$ is the region in the first octant between planes $z=4-x-y$ and $z=2-x-y.$"
  answer="20"
  answerForm="decimal"
  hint="Integrate the divergence over the larger tetrahedron, then over the smaller one, and subtract. Symmetry shows that two of the three terms cancel."
>}}

{{< fillin
  question="Use the divergence theorem to find the outward flux of field $\mathbf{F}(x,y,z)=(x^3-3y)\,\mathbf{i}+(2yz+1)\,\mathbf{j}+xyz\,\mathbf{k}$ through the cube bounded by planes $x=\pm1,$ $y=\pm1,$ and $z=\pm1.$"
  answer="8"
  answerForm="decimal"
  hint="Integrate each term of the divergence over the cube separately, and watch for odd functions on symmetric intervals."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The planes x = 0, y = 0, and z = 0 and the plane x + y + z = 1, seen from the first octant, among arrows of the vector field ⟨x², xy, x³y³⟩. The four planes close off a tetrahedron S, drawn with heavy edges, whose corners are the origin and the points where the slanted plane meets the three axes. Every arrow points toward positive x, and the arrows are longest where x is farthest from 0; arrows too short to show a direction are left out.","projection":{"azimuth":60,"elevation":25},"unit":120,"axes":{"x":[0,2.2],"y":[0,2.2],"z":[0,2]},"boxes":[{"from":[-1.5,-1.5,-1.5],"to":[1.5,1.5,1.5],"faint":true}],"vectorField":{"P":"x^2","Q":"x*y","R":"x^3*y^3","xFrom":-0.94,"xTo":1.04,"xStep":0.66,"yFrom":-1.03,"yTo":0.85,"yStep":0.94,"zFrom":-1.29,"zTo":1.29,"zStep":0.86,"scale":0.163,"exclude":[{"at":[-0.94,-1.03,-1.29],"r":0.05},{"at":[-0.94,-1.03,-0.43],"r":0.05},{"at":[-0.94,-1.03,0.43],"r":0.05},{"at":[-0.94,-1.03,1.29],"r":0.05},{"at":[-0.28,-1.03,-1.29],"r":0.05},{"at":[-0.28,-1.03,-0.43],"r":0.05},{"at":[-0.28,-1.03,0.43],"r":0.05},{"at":[-0.28,-1.03,1.29],"r":0.05},{"at":[-0.28,-0.09,-1.29],"r":0.05},{"at":[-0.28,-0.09,-0.43],"r":0.05},{"at":[-0.28,-0.09,0.43],"r":0.05},{"at":[-0.28,-0.09,1.29],"r":0.05},{"at":[-0.28,0.85,-1.29],"r":0.05},{"at":[-0.28,0.85,-0.43],"r":0.05},{"at":[-0.28,0.85,0.43],"r":0.05},{"at":[-0.28,0.85,1.29],"r":0.05},{"at":[0.38,-1.03,-1.29],"r":0.05},{"at":[0.38,-1.03,-0.43],"r":0.05},{"at":[0.38,-1.03,0.43],"r":0.05},{"at":[0.38,-1.03,1.29],"r":0.05},{"at":[0.38,-0.09,-1.29],"r":0.05},{"at":[0.38,-0.09,-0.43],"r":0.05},{"at":[0.38,-0.09,0.43],"r":0.05},{"at":[0.38,-0.09,1.29],"r":0.05},{"at":[0.38,0.85,-1.29],"r":0.05},{"at":[0.38,0.85,-0.43],"r":0.05},{"at":[0.38,0.85,0.43],"r":0.05},{"at":[0.38,0.85,1.29],"r":0.05}]},"texts":[{"at":[0.333,0,0.3],"text":"S","italic":true,"anchor":"middle","dy":5}],"planes":[{"x":0,"within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"fill":0.1,"opaque":"glass"},{"y":0,"within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"fill":0.1,"opaque":"glass"},{"z":0,"within":{"x":[-1,1],"y":[-1,1],"z":[-1,1]},"fill":0.1,"opaque":"glass"},{"normal":[1,1,1],"d":1,"within":{"x":[-1.5,1.5],"y":[-1.5,1.5],"z":[-1.5,1.5]},"fill":0.22,"opaque":"glass"}],"segments":[{"from":[0,0,0],"to":[1,0,0],"width":"heavy","hidden":"show"},{"from":[0,0,0],"to":[0,1,0],"width":"heavy","hidden":"show"},{"from":[0,0,0],"to":[0,0,1],"width":"heavy","hidden":"show"},{"from":[1,0,0],"to":[0,1,0],"width":"heavy","hidden":"show"},{"from":[0,1,0],"to":[0,0,1],"width":"heavy","hidden":"show"},{"from":[1,0,0],"to":[0,0,1],"width":"heavy","hidden":"show"}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS,$ where $\mathbf{F}(x,y,z)=x^2\,\mathbf{i}+xy\,\mathbf{j}+x^3y^3\,\mathbf{k}$ and $S$ is the surface consisting of all faces of the tetrahedron bounded by plane $x+y+z=1$ and the coordinate planes, with outward unit normal vector $\mathbf{N}$ (see the figure above). Enter the exact value."
  answer="\frac{1}{8}"
  answerForm="decimal-or-fraction"
  hint="Use the divergence theorem. For the triple integral, let $z$ run from $0$ up to the slanted plane."
>}}

{{< fillin
  question="Use the divergence theorem to evaluate $\iint_S\|\mathbf{R}\|\,\mathbf{R}\cdot\mathbf{n}\,dS,$ where $\mathbf{R}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ and $S$ is sphere $x^2+y^2+z^2=a^2,$ with constant $a>0$ and outward unit normal vector $\mathbf{n}.$ Give the answer in terms of $a.$"
  answer="4\pi a^{4}"
  answerForm="single-term"
  hint="Find the divergence of $\|\mathbf{R}\|\,\mathbf{R}$ with the product rule, and write it in terms of $\rho.$"
>}}

{{< fillin
  question="Let $E$ be the solid unit cube with diagonally opposite corners at the origin and $(1,1,1),$ and faces parallel to the coordinate planes. Let $S$ be the surface of $E,$ oriented with the outward-pointing normal. Find $\iint_S\mathbf{F}\cdot d\mathbf{S}$ using the divergence theorem if $\mathbf{F}(x,y,z)=2xy\,\mathbf{i}+3ye^z\,\mathbf{j}+x\sin z\,\mathbf{k}.$ Enter the exact value."
  answer="3e-2+\frac{1}{2}\sin(1)"
  answerForm="exact"
  hint="Integrate each of the three terms of the divergence over the cube separately. Leave $e$ and the sine in the answer."
>}}

{{< fillin
  question="Compute the flux of water through parabolic cylinder $S{:}$ $y=x^2,$ from $0\le x\le2,$ $0\le z\le3,$ if the velocity vector is $\mathbf{F}(x,y,z)=3z^2\,\mathbf{i}+6\,\mathbf{j}+6xz\,\mathbf{k}.$ Orient $S$ by the normal with positive $x$-component."
  answer="72"
  answerForm="decimal"
  hint="The surface is not closed, so compute the flux directly. Parameterize $S$ by $x$ and $z,$ and check the sign of the first component of your normal vector."
>}}

*Source note:* The source does not say which normal to use. The orientation is added because the sign of the flux depends on it.

{{< fillin
  question="Find the flux of vector field $\mathbf{F}(x,y,z)=(e^y+x)\,\mathbf{i}+(3\cos(xz)-y)\,\mathbf{j}+z\,\mathbf{k}$ through surface $S,$ where $S$ is given by $z^2=4x^2+4y^2$ from $0\le z\le4,$ oriented so the unit normal vector points downward. Enter the exact value."
  answer="-\frac{32\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="The surface has no top. Close it with a disk, use the divergence theorem on the solid, and take away the flux through the disk."
>}}

{{< fillin
  question="Evaluate $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=bxy^2\,\mathbf{i}+bx^2y\,\mathbf{j}+(x^2+y^2)z^2\,\mathbf{k}$ and $S$ is the boundary of the solid cylinder $x^2+y^2\le a^2$ and $0\le z\le b,$ oriented outward. Give the answer in terms of $a$ and $b.$"
  answer="\pi a^{4}b^{2}"
  answerForm="single-term"
  hint="Factor $x^2+y^2$ out of the divergence and use cylindrical coordinates, with $a$ and $b$ as constants."
>}}

{{< fillin
  question="Use the divergence theorem to evaluate $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=xy\,\mathbf{i}-\tfrac{1}{2}y^2\,\mathbf{j}+z\,\mathbf{k}$ and $S$ is the surface consisting of three pieces: $z=4-3x^2-3y^2,$ $1\le z\le4$ on the top; $x^2+y^2=1,$ $0\le z\le1$ on the sides; and $z=0$ on the bottom. Orient $S$ outward. Enter the exact value."
  answer="\frac{5\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Simplify the divergence first. In cylindrical coordinates, $z$ runs from the bottom up to the paraboloid."
>}}

{{< fillin
  question="Use the divergence theorem to evaluate $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ and $S$ is the boundary of the solid enclosed by paraboloid $y=x^2+z^2-2,$ cylinder $x^2+z^2=1,$ and plane $x+y=2,$ and $S$ is oriented outward. Enter the exact value."
  answer="\frac{21\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Use polar coordinates in the $xz$-plane, and let $y$ run from the paraboloid to the plane."
>}}

{{< fillin
  question="Fourier’s law of heat transfer states that the heat flow vector $\mathbf{F}$ at a point is proportional to the negative gradient of the temperature; that is, $\mathbf{F}=-k\nabla T,$ which means that heat energy flows from hot regions to cold regions. The constant $k>0$ is called the *conductivity*, which has metric units of joules per meter per second-kelvin or watts per meter-kelvin. The temperature function for region $D=\{(x,y,z):0\le x\le1,0\le y\le1,0\le z\le1\}$ is $T(x,y,z)=100+e^{-z}.$ Use the divergence theorem to find net outward heat flux $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS=-k\iint_S\nabla T\cdot\mathbf{N}\,dS$ across the boundary $S$ of $D,$ where $k=1.$ Enter the exact value."
  answer="e^{-1}-1"
  answerForm="exact"
  hint="Write out $\mathbf{F}$ from the gradient of $T$ first, then find its divergence and integrate over the cube. After typing an exponent, press the right-arrow key before typing what follows it."
>}}

### Apply the divergence theorem to an electrostatic field

{{< fillin
  question="Let $\mathbf{F}_r=\tfrac{1}{r^2}\left\langle\tfrac{x}{r},\tfrac{y}{r},\tfrac{z}{r}\right\rangle,$ where $r=\sqrt{x^2+y^2+z^2}.$ Find the outward flux of the field $5\mathbf{F}_r$ across the ellipsoid $\tfrac{x^2}{4}+\tfrac{y^2}{9}+z^2=1.$ Enter the exact value."
  answer="20\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Decide whether the surface encompasses the origin, and use the theorem on the flux of $\mathbf{F}_r$ across a closed surface."
>}}

{{< fillin
  question="Three stationary point charges are placed in a vacuum: $0.003$ coulomb at $(1,0,2),$ $-0.001$ coulomb at $(0,-1,1),$ and $0.005$ coulomb at $(3,3,1).$ Let $\mathbf{E}$ denote the electrostatic field they generate, and let $S$ be the sphere of radius $3$ centered at the origin, oriented outward. Find $\iint_S\mathbf{E}\cdot d\mathbf{S}$ in volt-meters. Use $\varepsilon_0=8.854\times10^{-12}$ farad per meter. Give the answer in scientific notation, rounded to four significant figures."
  answer="2.259\times10^{8}"
  answerForm="sig-figs:4 last-digit:0 scientific-notation"
  hint="Find the distance of each charge from the origin, and add the charges inside the sphere with their signs."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.8: The Divergence Theorem](https://openstax.org/books/calculus-volume-3/pages/6-8-the-divergence-theorem) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The closed surface drawn freehand is redrawn from a stated formula, with more arrows of its field. A source figure with three panels is drawn as separate figures, one under another. The arrows of the vector fields stand on coarser grids than the source’s, with none that start outside the box or the cubes. The box is seen from another side, because the source numbers its axes in a left-handed order and some arrows would lie along the direction of $z,$ with a note in place. The two cubes are turned a few degrees and seen from higher up, so that no arrow lies along the direction of $z,$ and the frame around each is numbered at whole numbers, from the first value on the cube, without the small ticks between. The figure of the tetrahedron is seen from the first octant, with the edges of the tetrahedron drawn heavy and without the arrows that are too short to show a direction. Cross-references to numbered examples, figures, and equations are reworded to name what they point to; those to the surface integral of a vector field, to the gravitational field, and to the normal vector of a sphere point to those subjects, where the source’s links lead to others. A stray comma after the word “piecewise,” a missing period in a caption, and the capital letter of one title are corrected, and parentheses are added around integrands that are sums. A name in a caption, a letter in the total flux across the cone, a condition for the meaning of divergence, the condition on where the cube of the first example on a flow rate may stand, one word on what a surface encloses, the missing word “closed” in the paragraph on the flux of the radial field, the name of that field in one integral of the proof about it, a missing division in Gauss’ law, the numbering of one axis, and the power of ten in the example on point charges are corrected, each with a note in place, and a note is added on the normal vector in the proof about the radial field. The letter under one integral over the cylinder is written as a capital, as in the rest of the example. The variables of integration are written out in two integrals where the source has $dA,$ and two long calculations are broken over more lines. Each checkpoint is an interactive component: the first asks for the common value of the two integrals, without the verification, and the last states the charges and the constant again and has its answer in corrected form, with a note in place. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question, and the technology marker and the instruction to use a computer algebra system are dropped. The outward orientation is stated wherever the source leaves it to the theorem, $dS$ is written for $ds$ in the integrals over surfaces, and the wording of the solids in the exercises on the half ball and on the slanted cylinder is made complete. The exercise on the paraboloid and its disk is asked in two parts, the second with the conditions restated. One surface is named correctly and an orientation is added to the exercise on the parabolic cylinder, each with a note in place, and a missing word is added to the statement of Fourier’s law. Two questions are written for this page from the section’s own text. Instructions on the form of an answer, a sentence on typing after a square root in one hint and one on typing after an exponent in another, and hints for the practice exercises are added.</small>
