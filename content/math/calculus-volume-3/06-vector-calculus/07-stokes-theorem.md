---
title: Stokes’ Theorem
description: >-
  Relate the flux of the curl of a vector field across a surface to the
  circulation of the field around the boundary of the surface, use Stokes’
  theorem to calculate line integrals and surface integrals, and derive
  Faraday’s law — adapted from OpenStax Calculus Volume 3, Section 6.7.
source_section: "6.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain the meaning of Stokes’ theorem.
- Use Stokes’ theorem to evaluate a line integral.
- Use Stokes’ theorem to calculate a surface integral.
- Use Stokes’ theorem to calculate a curl.
{{< /callout >}}

In this section, we study Stokes’ theorem, a higher-dimensional generalization of Green’s theorem. This theorem, like the Fundamental Theorem for Line Integrals and Green’s theorem, is a generalization of the Fundamental Theorem of Calculus to higher dimensions. Stokes’ theorem relates a vector surface integral over surface $S$ in space to a line integral around the boundary of $S.$ Therefore, just as the theorems before it, Stokes’ theorem can be used to reduce an integral over a geometric object $S$ to an integral over the boundary of $S.$

In addition to allowing us to translate between line integrals and surface integrals, Stokes’ theorem connects the concepts of curl and circulation. Furthermore, the theorem has applications in fluid mechanics and electromagnetism. We use Stokes’ theorem to derive Faraday’s law, an important result involving electric fields.

## Stokes’ Theorem

**Stokes’ theorem** says we can calculate the flux of $\operatorname{curl}\mathbf{F}$ across surface $S$ by knowing information only about the values of $\mathbf{F}$ along the boundary of $S.$ Conversely, we can calculate the line integral of vector field $\mathbf{F}$ along the boundary of surface $S$ by translating to a double integral of the curl of $\mathbf{F}$ over $S.$

Let $S$ be an oriented smooth surface with unit normal vector $\mathbf{N}.$ Furthermore, suppose the boundary of $S$ is a simple closed curve $C.$ The orientation of $S$ induces the positive orientation of $C$ if, as you walk in the positive direction around $C$ with your head pointing in the direction of $\mathbf{N},$ the surface is always on your left. With this definition in place, we can state Stokes’ theorem.

{{< callout type="info" >}}
**Stokes’ Theorem**

Let $S$ be a piecewise smooth oriented surface with a boundary that is a simple closed curve $C$ with positive orientation (see the figure below). If $\mathbf{F}$ is a vector field with component functions that have continuous partial derivatives on an open region containing $S,$ then

$$\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$$
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A dome-shaped surface S with a lower and a higher hump, above the origin of x-, y-, and z-axes. Its boundary is a horizontal circle C, traced counterclockwise when viewed from above. Four normal vectors N point out of the surface, up and away from it.","projection":{"azimuth":32,"elevation":16},"unit":84,"axes":{"x":[0,3.2],"y":[-2.6,2.9],"z":[0,3.7]},"surfaces":[{"x":"1.9cos(v)*cos(u)","y":"1.9cos(v)*sin(u)","z":"1+sin(v)*(1.25+0.75e^(-((1.9cos(v)*sin(u)-0.75)^2+(1.9cos(v)*cos(u)+0.3)^2)/0.45))","u":[0,"2pi"],"v":[0,"pi/2"],"samples":[40,14],"fill":0.14}],"circles":[{"at":[0,0,1],"r":1.9,"plane":"xy","orientation":[-25,32,85,150,212,272]}],"vectors":[{"from":[0.3742,-1.5009,1.7259],"to":[0.5136,-2.06,2.3507],"label":"N","labelAt":1},{"from":[-0.2082,-0.9793,2.0632],"to":[-0.2746,-1.2978,2.8485],"label":"N","labelAt":1},{"from":[-0.4744,0.7896,2.7042],"to":[-0.942,1.1524,3.3143],"label":"N","labelAt":1},{"from":[-1.0571,1.2161,1.731],"to":[-1.5425,1.7141,2.2197],"label":"N","labelAt":1}],"texts":[{"at":[0,0,1.25],"text":"S","italic":true,"dx":12},{"at":[1.1810589397142623,1.4883211282922184,1],"text":"C","italic":true,"dx":10,"dy":20}]}
{{< /apfigure >}}

*Stokes’ theorem relates the flux integral over the surface to a line integral around the boundary of the surface. Note that the orientation of the curve is positive.*

Suppose surface $S$ is a flat region in the $xy$-plane with upward orientation. Then the unit normal vector is $\mathbf{k}$ and surface integral $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ is actually the double integral $\iint_S\operatorname{curl}\mathbf{F}\cdot\mathbf{k}\,dA.$ In this special case, Stokes’ theorem gives $\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_S\operatorname{curl}\mathbf{F}\cdot\mathbf{k}\,dA.$ However, this is the circulation form of Green’s theorem, which shows us that Green’s theorem is a special case of Stokes’ theorem. Green’s theorem can only handle surfaces in a plane, but Stokes’ theorem can handle surfaces in a plane or in space.

The complete proof of Stokes’ theorem is beyond the scope of this text. We look at an intuitive explanation for the truth of the theorem and then see proof of the theorem in the special case that surface $S$ is a portion of a graph of a function, and $S,$ the boundary of $S,$ and $\mathbf{F}$ are all fairly tame.

**Proof**

First, we look at an informal proof of the theorem. This proof is not rigorous, but it is meant to give a general feeling for why the theorem is true. Let $S$ be a surface and let $D$ be a small piece of the surface so that $D$ does not share any points with the boundary of $S.$ We choose $D$ to be small enough so that it can be approximated by an oriented square $E.$ Let $D$ inherit its orientation from $S,$ and give $E$ the same orientation. This square has four sides; denote them $E_l,$ $E_r,$ $E_u,$ and $E_d$ for the left, right, up, and down sides, respectively. On the square, we can use the circulation form of Green’s theorem:

$$\int_{E_l+E_d+E_r+E_u}\mathbf{F}\cdot d\mathbf{r}=\iint_E\operatorname{curl}\mathbf{F}\cdot\mathbf{N}\,dS=\iint_E\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$$

*Source note:* The source calls this the flux form of Green’s theorem. A line integral of $\mathbf{F}\cdot d\mathbf{r}$ on one side and a curl on the other make it the circulation form.

To approximate the flux over the entire surface, we add the values of the flux on the small squares approximating small pieces of the surface (see the first figure below). By Green’s theorem, the flux across each approximating square is a line integral over its boundary. Let $F$ be an approximating square with an orientation inherited from $S$ and with a right side $E_l$ (so $F$ is to the left of $E$). Let $F_r$ denote the right side of $F;$ then, $E_l=-F_r.$ In other words, the right side of $F$ is the same curve as the left side of $E,$ just oriented in the opposite direction. Therefore,

$$\int_{E_l}\mathbf{F}\cdot d\mathbf{r}=-\int_{F_r}\mathbf{F}\cdot d\mathbf{r}.$$

As we add up all the fluxes over all the squares approximating surface $S,$ line integrals $\int_{E_l}\mathbf{F}\cdot d\mathbf{r}$ and $\int_{F_r}\mathbf{F}\cdot d\mathbf{r}$ cancel each other out. The same goes for the line integrals over the other three sides of $E.$ These three line integrals cancel out with the line integral of the lower side of the square above $E,$ the line integral over the left side of the square to the right of $E,$ and the line integral over the upper side of the square below $E$ (see the figures of separate squares below). After all this cancelation occurs over all the approximating squares, the only line integrals that survive are the line integrals over sides approximating the boundary of $S.$ Therefore, the sum of all the fluxes (which, by Green’s theorem, is the sum of all the line integrals around the boundaries of approximating squares) can be approximated by a line integral over the boundary of $S.$ In the limit, as the areas of the approximating squares go to zero, this approximation gets arbitrarily close to the flux.

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface S cut into a grid of 30 small squares. All but one hold a circular arrow that turns counterclockwise, labeled: orientation of each square is same as S. From the remaining one, labeled approximating square E, two vectors start: N, normal to the surface, and F, slanting to the right.","projection":{"azimuth":-106,"elevation":50},"unit":64,"surfaces":[{"x":"3u*sqrt(1-0.425v^2)","y":"2.5v*sqrt(1-0.425u^2)","z":"0.8-0.06(3u*sqrt(1-0.425v^2))^2-0.07(2.5v*sqrt(1-0.425u^2))^2+0.012(3u*sqrt(1-0.425v^2))*(2.5v*sqrt(1-0.425u^2))","u":[-1,1],"v":[-1,1],"samples":[36,30],"mesh":[6,5],"fill":0.12}],"circles":[{"at":[-2.1331,-1.6791,0.3726],"r":0.1316,"normal":[-0.2249,-0.1998,0.9537],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-2.4135,-0.8396,0.4255],"r":0.1935,"normal":[-0.2682,-0.085,0.9596],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-2.5,0.0,0.425],"r":0.2086,"normal":[-0.2872,0.0287,0.9574],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-2.4135,0.8396,0.3768],"r":0.1958,"normal":[-0.2843,0.139,0.9486],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-2.1331,1.6791,0.2867],"r":0.1343,"normal":[-0.2581,0.2437,0.9349],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-1.2798,-1.8908,0.4805],"r":0.1879,"normal":[-0.126,-0.24,0.9626],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-1.4481,-0.9454,0.628],"r":0.22,"normal":[-0.1593,-0.1128,0.9808],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-1.5,0.0,0.665],"r":0.22,"normal":[-0.1771,0.0177,0.984],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-1.4481,0.9454,0.5952],"r":0.22,"normal":[-0.1801,0.1457,0.9728],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-1.2798,1.8908,0.4224],"r":0.1905,"normal":[-0.1673,0.2659,0.9494],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-0.4266,-1.9882,0.5226],"r":0.2082,"normal":[-0.0264,-0.2635,0.9643],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-0.4827,-0.9941,0.7226],"r":0.22,"normal":[-0.0455,-0.1321,0.9902],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-0.5,0.0,0.785],"r":0.22,"normal":[-0.0599,0.006,0.9982],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-0.4827,0.9941,0.7111],"r":0.22,"normal":[-0.069,0.1431,0.9873],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[-0.4266,1.9882,0.5022],"r":0.2094,"normal":[-0.072,0.272,0.9596],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[0.4266,-1.9882,0.5022],"r":0.2094,"normal":[0.072,-0.272,0.9596],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[0.4827,-0.9941,0.7111],"r":0.22,"normal":[0.069,-0.1431,0.9873],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[0.5,0.0,0.785],"r":0.22,"normal":[0.0599,-0.006,0.9982],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[0.4827,0.9941,0.7226],"r":0.22,"normal":[0.0455,0.1321,0.9902],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[0.4266,1.9882,0.5226],"r":0.2082,"normal":[0.0264,0.2635,0.9643],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[1.2798,-1.8908,0.4224],"r":0.1905,"normal":[0.1673,-0.2659,0.9494],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[1.4481,-0.9454,0.5952],"r":0.22,"normal":[0.1801,-0.1457,0.9728],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[1.5,0.0,0.665],"r":0.22,"normal":[0.1771,-0.0177,0.984],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[1.2798,1.8908,0.4805],"r":0.1879,"normal":[0.126,0.24,0.9626],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[2.1331,-1.6791,0.2867],"r":0.1343,"normal":[0.2581,-0.2437,0.9349],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[2.4135,-0.8396,0.3768],"r":0.1958,"normal":[0.2843,-0.139,0.9486],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[2.5,0.0,0.425],"r":0.2086,"normal":[0.2872,-0.0287,0.9574],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[2.4135,0.8396,0.4255],"r":0.1935,"normal":[0.2682,0.085,0.9596],"from":0,"to":290,"arrows":"end","hidden":"show"},{"at":[2.1331,1.6791,0.3726],"r":0.1316,"normal":[0.2249,0.1998,0.9537],"from":0,"to":290,"arrows":"end","hidden":"show"}],"vectors":[{"from":[1.4481,0.9454,0.628],"to":[1.703,1.1258,2.1973],"label":"N","labelAt":1},{"from":[1.4481,0.9454,0.628],"to":[3.8481,1.0454,1.328],"label":"F","labelAt":1}],"segments":[{"from":[1.1397,1.1585,0.644],"to":[0.3,3.4,0.9],"hidden":"show"},{"from":[-1.7013,1.4177,0.4567],"to":[-2.6,3.0,0.6],"hidden":"show"},{"from":[-0.3627,-1.1841,0.7226],"to":[0.7,-3.0,0],"hidden":"show"}],"texts":[{"at":[0.3,3.4,0.9],"text":"Approximating square \\mathit{E}","anchor":"end","dx":4,"dy":-6},{"at":[-2.6,3.0,0.6],"text":"Surface \\mathit{S}","anchor":"end","dx":4,"dy":-6},{"at":[0.7,-3.0,0],"text":"Orientation of each","dx":-20,"dy":16},{"at":[0.7,-3.0,0],"text":"square is same as \\mathit{S}","dx":-20,"dy":32}]}
{{< /apfigure >}}

*Chop the surface into small pieces. The pieces should be small enough that they can be approximated by a square.*

{{< apfigure kind="graph" >}}
{"ariaLabel":"Two squares side by side, F on the left and E on the right, each traced counterclockwise. The right side of F is labeled F sub r. The left, right, upper, and lower sides of E are labeled E sub l, E sub r, E sub u, and E sub d.","axes":false,"xMin":-0.2,"xMax":11.2,"yMin":-0.2,"yMax":5.2,"unit":26,"polylines":[{"through":[[0,0],[5,0],[5,5],[0,5],[0,0]],"orientation":true},{"through":[[6,0],[11,0],[11,5],[6,5],[6,0]],"orientation":true}],"texts":[{"at":[2.5,2.2],"text":"F","italic":true,"anchor":"middle"},{"at":[4.6,3.1],"text":"F_{r}","italic":true,"anchor":"end"},{"at":[8.5,2.2],"text":"E","italic":true,"anchor":"middle"},{"at":[6.45,1.45],"text":"E_{l}","italic":true,"anchor":"start"},{"at":[10.6,3.1],"text":"E_{r}","italic":true,"anchor":"end"},{"at":[7.9,3.95],"text":"E_{u}","italic":true,"anchor":"middle"},{"at":[9.2,0.65],"text":"E_{d}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(a) The line integral along $E_l$ cancels out the line integral along $F_r$ because $E_l=-F_r.$*

{{< apfigure kind="graph" >}}
{"ariaLabel":"Five squares, each traced counterclockwise: E in the middle, F to its left, H to its right, G above it, and I below it. The sides of E are labeled E sub l, E sub r, E sub u, and E sub d. The sides that face E are labeled F sub r, H sub l, G sub d, and I sub u.","axes":false,"xMin":-0.2,"xMax":17.2,"yMin":-6.2,"yMax":11.2,"unit":24,"polylines":[{"through":[[0,0],[5,0],[5,5],[0,5],[0,0]],"orientation":true},{"through":[[6,0],[11,0],[11,5],[6,5],[6,0]],"orientation":true},{"through":[[12,0],[17,0],[17,5],[12,5],[12,0]],"orientation":true},{"through":[[6,6],[11,6],[11,11],[6,11],[6,6]],"orientation":true},{"through":[[6,-6],[11,-6],[11,-1],[6,-1],[6,-6]],"orientation":true}],"texts":[{"at":[2.5,2.2],"text":"F","italic":true,"anchor":"middle"},{"at":[4.6,3.1],"text":"F_{r}","italic":true,"anchor":"end"},{"at":[8.5,2.2],"text":"E","italic":true,"anchor":"middle"},{"at":[6.45,1.45],"text":"E_{l}","italic":true,"anchor":"start"},{"at":[10.6,3.1],"text":"E_{r}","italic":true,"anchor":"end"},{"at":[7.9,3.95],"text":"E_{u}","italic":true,"anchor":"middle"},{"at":[9.2,0.65],"text":"E_{d}","italic":true,"anchor":"middle"},{"at":[14.5,2.2],"text":"H","italic":true,"anchor":"middle"},{"at":[12.45,1.45],"text":"H_{l}","italic":true,"anchor":"start"},{"at":[8.5,8.2],"text":"G","italic":true,"anchor":"middle"},{"at":[9.2,6.65],"text":"G_{d}","italic":true,"anchor":"middle"},{"at":[8.5,-3.8],"text":"I","italic":true,"anchor":"middle"},{"at":[7.9,-2.05],"text":"I_{u}","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*(b) The line integral along any of the sides of $E$ cancels out with the line integral along a side of an adjacent approximating square.*

Let’s now look at a rigorous proof of the theorem in the special case that $S$ is the graph of function $z=g(x,y),$ where $x$ and $y$ vary over a bounded, simply connected region $D$ of finite area (see the figure below). Furthermore, assume that $g$ has continuous second-order partial derivatives. Let $C$ denote the boundary of $S$ and let $C'$ denote the boundary of $D.$ Then, $D$ is the “shadow” of $S$ in the plane and $C'$ is the “shadow” of $C.$ Suppose that $S$ is oriented upward. The counterclockwise orientation of $C$ is positive, as is the counterclockwise orientation of $C'.$ Let $\mathbf{F}(x,y,z)=\langle P,Q,R\rangle$ be a vector field with component functions that have continuous partial derivatives.

{{< apfigure kind="space" >}}
{"ariaLabel":"A wavy surface S, labeled z = g(x, y), above a flat oval region D in the xy-plane. Dashed vertical segments join the boundary C of S to the boundary C′ of D. Both curves are traced counterclockwise when viewed from above. A normal vector N points up from the surface.","projection":{"x":[214,0.75],"y":[-11,1],"z":[90,1]},"unit":62,"axes":{"x":[0,3],"y":[0,5.6],"z":[0,4]},"surfaces":[{"x":"1.3+0.95v*cos(u)","y":"2.5+2.1v*sin(u)","z":"2.7-0.38sin(pi*(2.1v*sin(u))/2.4)","u":[0,"2pi"],"v":[0,1],"samples":[60,10],"fill":0.16}],"circles":[{"at":[1.3,2.5,0],"u":[0.95,0,0],"v":[0,2.1,0],"fill":0.1,"orientation":[20,200]}],"curves":[{"x":"1.3+0.95cos(t)","y":"2.5+2.1sin(t)","z":"2.7-0.38sin(pi*2.1sin(t)/2.4)","from":0,"to":"2pi","orientation":[5.883185307179586,3.5]}],"segments":[{"from":[1.5137,0.4538,2.8698],"to":[1.5137,0.4538,0],"dashed":true},{"from":[0.439,1.6125,3.0486],"to":[0.439,1.6125,0],"dashed":true},{"from":[2.161,3.3875,2.3514],"to":[2.161,3.3875,0],"dashed":true},{"from":[1.0863,4.5462,2.5302],"to":[1.0863,4.5462,0],"dashed":true,"hidden":"omit"},{"from":[1.0,3.75,3.75],"to":[1.2,3.3,2.3709],"arrows":"end"}],"vectors":[{"from":[1.3,1.3,3.08],"to":[1.3,1.3,4.0],"label":"N","labelAt":1}],"texts":[{"at":[1.0,3.75,3.75],"text":"\\mathit{z} = \\mathit{g}(\\mathit{x}, \\mathit{y})","dy":-6,"dx":-6},{"at":[1.3,2.4,2.7],"text":"S","italic":true,"dy":4},{"at":[1.3,2.5,0],"text":"D","italic":true,"dy":5},{"at":[2.2,2.1,2.7],"text":"C","italic":true,"dy":22},{"at":[2.25,2.5,0],"text":"C′","italic":true,"dy":20},{"at":[0,0,0],"text":"0","dx":-6,"dy":-4,"anchor":"end"}]}
{{< /apfigure >}}

*$D$ is the “shadow,” or projection, of $S$ in the plane and $C'$ is the projection of $C.$*

We take the standard parameterization of $S\text{: }x=x,\ y=y,\ z=g(x,y).$ The tangent vectors are $\mathbf{t}_x=\langle1,0,g_x\rangle$ and $\mathbf{t}_y=\langle0,1,g_y\rangle,$ and therefore, $\mathbf{t}_x\times\mathbf{t}_y=\langle-g_x,-g_y,1\rangle.$ By the formula for the surface integral of a vector field in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/),

$$\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\iint_D\left[-(R_y-Q_z)z_x-(P_z-R_x)z_y+(Q_x-P_y)\right]dA,$$

where the partial derivatives are all evaluated at $(x,y,g(x,y)),$ making the integrand depend on $x$ and $y$ only. Suppose $\langle x(t),y(t)\rangle,$ $a\le t\le b$ is a parameterization of $C'.$ Then, a parameterization of $C$ is $\langle x(t),y(t),g(x(t),y(t))\rangle,$ $a\le t\le b.$ Armed with these parameterizations, the Chain rule, and Green’s theorem, and keeping in mind that $P,$ $Q,$ and $R$ are all functions of $x$ and $y,$ we can evaluate line integral $\int_C\mathbf{F}\cdot d\mathbf{r}\text{:}$

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_a^b\left(Px'(t)+Qy'(t)+Rz'(t)\right)dt\\[4pt]&=\int_a^b\left[Px'(t)+Qy'(t)+R\left(\tfrac{\partial z}{\partial x}\tfrac{dx}{dt}+\tfrac{\partial z}{\partial y}\tfrac{dy}{dt}\right)\right]dt\\[4pt]&=\int_a^b\left[\left(P+R\tfrac{\partial z}{\partial x}\right)x'(t)+\left(Q+R\tfrac{\partial z}{\partial y}\right)y'(t)\right]dt\\[4pt]&=\int_{C'}\left(P+R\tfrac{\partial z}{\partial x}\right)dx+\left(Q+R\tfrac{\partial z}{\partial y}\right)dy\\[4pt]&=\iint_D\left[\tfrac{\partial}{\partial x}\left(Q+R\tfrac{\partial z}{\partial y}\right)-\tfrac{\partial}{\partial y}\left(P+R\tfrac{\partial z}{\partial x}\right)\right]dA\\[4pt]&=\iint_D\Big[\left(\tfrac{\partial Q}{\partial x}+\tfrac{\partial Q}{\partial z}\tfrac{\partial z}{\partial x}+\tfrac{\partial R}{\partial x}\tfrac{\partial z}{\partial y}+\tfrac{\partial R}{\partial z}\tfrac{\partial z}{\partial x}\tfrac{\partial z}{\partial y}+R\tfrac{\partial^2z}{\partial x\partial y}\right)\\[4pt]&\qquad\quad-\left(\tfrac{\partial P}{\partial y}+\tfrac{\partial P}{\partial z}\tfrac{\partial z}{\partial y}+\tfrac{\partial R}{\partial y}\tfrac{\partial z}{\partial x}+\tfrac{\partial R}{\partial z}\tfrac{\partial z}{\partial y}\tfrac{\partial z}{\partial x}+R\tfrac{\partial^2z}{\partial y\partial x}\right)\Big]\,dA.\end{aligned}$$

By Clairaut’s theorem, $\tfrac{\partial^2z}{\partial x\partial y}=\tfrac{\partial^2z}{\partial y\partial x}.$ Therefore, four of the terms disappear from this double integral, and we are left with

$$\iint_D\left[-(R_y-Q_z)z_x-(P_z-R_x)z_y+(Q_x-P_y)\right]dA,$$

which equals $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$ $\square$

We have shown that Stokes’ theorem is true in the case of a function with a domain that is a simply connected region of finite area. We can quickly confirm this theorem for another important case: when vector field $\mathbf{F}$ is conservative. If $\mathbf{F}$ is conservative, the curl of $\mathbf{F}$ is zero, so $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=0.$ Since the boundary of $S$ is a closed curve, $\int_C\mathbf{F}\cdot d\mathbf{r}$ is also zero.

### Example: Verifying Stokes’ Theorem for a Specific Case

Verify that Stokes’ theorem is true for vector field $\mathbf{F}(x,y,z)=\langle y,2z,x^2\rangle$ and surface $S,$ where $S$ is the paraboloid $z=4-x^2-y^2.$ Assume the surface is outward oriented and $z\ge0.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The paraboloid z = 4 − x² − y² above the xy-plane, opening downward from its vertex (0, 0, 4). Its boundary is the circle of radius 2 in the xy-plane, traced counterclockwise when viewed from above.","projection":{"azimuth":45,"elevation":26},"unit":58,"axes":{"x":[-3.4,4],"y":[-3.4,4],"z":[-1.6,5.3]},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"c":-1,"at":[0,0,4],"to":0,"fill":0.14,"samples":[36,9]}],"circles":[{"r":2,"plane":"xy","orientation":[15,75,135,195,255,315]}],"points":[],"texts":[{"at":[0,0,4],"text":"(0, 0, 4)","dx":7,"dy":-9},{"at":[-2.2,2.3,2.11],"text":"\\mathit{z} = 4 − \\mathit{x}^{2} − \\mathit{y}^{2}","dx":4,"dy":4}],"segments":[{"from":[-2.2,2.3,2.11],"to":[-0.92,1.02,2.11],"arrows":"end"}]}
{{< /apfigure >}}

*Verifying Stokes’ theorem for a paraboloid in a vector field.*

*Source note:* The source’s caption calls this surface a hemisphere. The small arrows around the rim of its drawing run counterclockwise, which is the positive orientation of the boundary but not the direction of $\mathbf{F};$ here the arrowheads stand on the boundary itself.

**Solution**

As a surface integral, you have $g(x,y)=4-x^2-y^2,$ $g_x=-2x,$ and $g_y=-2y.$

$$\operatorname{curl}\mathbf{F}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]\tfrac{\partial}{\partial x}&\tfrac{\partial}{\partial y}&\tfrac{\partial}{\partial z}\\[4pt]y&2z&x^2\end{vmatrix}=\langle-2,-2x,-1\rangle.$$

By the formula for the surface integral of a vector field in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/),

$$\begin{aligned}\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}&=\iint_D\operatorname{curl}\mathbf{F}(\mathbf{r}(x,y))\cdot(\mathbf{t}_x\times\mathbf{t}_y)\,dA\\[4pt]&=\iint_D\langle-2,-2x,-1\rangle\cdot\langle2x,2y,1\rangle\,dA\\[4pt]&=\int_{-2}^2\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}(-4x-4xy-1)\,dy\,dx\\[4pt]&=\int_{-2}^2\left(-8x\sqrt{4-x^2}-2\sqrt{4-x^2}\right)dx\\[4pt]&=-4\pi.\end{aligned}$$

As a line integral, you can parameterize $C$ by $\mathbf{r}(t)=\langle2\cos t,2\sin t,0\rangle,$ $0\le t\le2\pi.$ By the formula for a vector line integral in [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/),

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\int_0^{2\pi}\langle2\sin t,0,4\cos^2t\rangle\cdot\langle-2\sin t,2\cos t,0\rangle\,dt\\[4pt]&=\int_0^{2\pi}-4\sin^2t\,dt=-4\pi.\end{aligned}$$

Therefore, we have verified Stokes’ theorem for this example.

*Source note:* In the surface integral, the source names the parameters $\phi$ and $\theta,$ although the calculation uses $x$ and $y,$ and it prints the lower limit for $y$ without its minus sign. For the line integral, it refers to the formula for surface integrals.

{{< fillin
  question="Verify that Stokes’ theorem is true for vector field $\mathbf{F}(x,y,z)=\langle y,x,-z\rangle$ and surface $S,$ where $S$ is the upwardly oriented portion of the graph of $f(x,y)=x^2y$ over a triangle in the $xy$-plane with vertices $(0,0),$ $(2,0),$ and $(0,2).$ Enter the common value of the two integrals."
  answer="0"
  answerForm="decimal"
  hint="Calculate the double integral and line integral separately."
>}}

## Applying Stokes’ Theorem

Stokes’ theorem translates between the flux integral of surface $S$ to a line integral around the boundary of $S.$ Therefore, the theorem allows us to compute surface integrals or line integrals that would ordinarily be quite difficult by translating the line integral into a surface integral or vice versa. We now study some examples of each kind of translation.

### Example: Calculating a Surface Integral

Calculate surface integral $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $S$ is the surface, oriented outward, in the figure below and $\mathbf{F}=\langle z,2xy,x+y\rangle.$

{{< apfigure kind="space" >}}
{"ariaLabel":"A bent tube S in a box of arrows on x-, y-, and z-axes. The tube is open at one end, where its rim is the circle C of radius 1 in the xz-plane that touches the x-axis at the origin. From there it runs toward negative y, bends sideways and back, and ends in a rounded, closed end. The arrows all have one length, and their directions change from place to place.","projection":{"azimuth":60,"elevation":26},"unit":31,"axes":{"x":{"from":-4.2,"to":7.95,"tickStep":1},"y":{"from":-10.6,"to":5.97,"tickStep":1,"hidden":"show"},"z":{"from":-3.6,"to":7,"tickStep":1}},"boxes":[{"from":[-3.5,-10.5,-3],"to":[5.5,3.5,5],"faint":true}],"surfaces":[{"x":"1.4-1.4cos(0.7u)+sqrt(1-(u/9)^12)*cos(v)/sqrt(1+0.9604sin(0.7u)^2)","y":"-u+0.98sqrt(1-(u/9)^12)*cos(v)*sin(0.7u)/sqrt(1+0.9604sin(0.7u)^2)","z":"1+sqrt(1-(u/9)^12)*sin(v)","u":[0,9],"v":[0,"2pi"],"samples":[48,16],"fill":0.4,"inside":0.16}],"circles":[{"at":[0,0,1],"r":1,"normal":[0,-1,0]}],"vectorField":{"P":"z","Q":"2x*y","R":"x+y","xFrom":-3,"xTo":5.001,"xStep":2.667,"yFrom":-9.7,"yTo":2.6,"yStep":4.1,"zFrom":-2.4,"zTo":4.4,"zStep":1.7,"unitLength":0.95,"exclude":[{"at":[-3.0,-5.6,-2.4],"r":0.05},{"at":[-3.0,-5.6,-0.7],"r":0.05},{"at":[-3.0,-5.6,1.0],"r":0.05},{"at":[-3.0,-5.6,2.7],"r":0.05},{"at":[-3.0,-5.6,4.4],"r":0.05},{"at":[-3.0,-1.5,-0.7],"r":0.05},{"at":[-3.0,2.6,1.0],"r":0.05},{"at":[-0.333,-5.6,-2.4],"r":0.05},{"at":[-0.333,-1.5,-2.4],"r":0.05},{"at":[-0.333,-1.5,-0.7],"r":0.05},{"at":[-0.333,-1.5,1.0],"r":0.05},{"at":[-0.333,2.6,-0.7],"r":0.05},{"at":[-0.333,2.6,1.0],"r":0.05},{"at":[2.334,-1.5,-0.7],"r":0.05},{"at":[2.334,-1.5,2.7],"r":0.05},{"at":[2.334,2.6,1.0],"r":0.05},{"at":[2.334,2.6,2.7],"r":0.05},{"at":[2.334,2.6,4.4],"r":0.05},{"at":[5.001,-1.5,-0.7],"r":0.05},{"at":[5.001,2.6,4.4],"r":0.05},{"at":[-0.333,-5.6,1.0],"r":0.05},{"at":[-0.333,-5.6,2.7],"r":0.05},{"at":[2.334,-5.6,4.4],"r":0.05}]},"texts":[{"at":[-1,0,1.2],"text":"C","italic":true,"dx":8,"dy":-4},{"at":[2.8,-4.5,2],"text":"S","italic":true,"dx":26,"dy":52}]}
{{< /apfigure >}}

*A complicated surface in a vector field.*

**Solution**

Note that to calculate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ without using Stokes’ theorem, we would need to use the formula for the surface integral of a vector field in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/). Use of this equation requires a parameterization of $S.$ Surface $S$ is complicated enough that it would be extremely difficult to find a parameterization. Therefore, the methods we have learned in previous sections are not useful for this problem. Instead, we use Stokes’ theorem, noting that the boundary $C$ of the surface is merely a single circle with radius 1.

By Stokes’ theorem,

$$\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\int_C\mathbf{F}\cdot d\mathbf{r},$$

where $C$ has parameterization $\mathbf{r}(t)=\langle\sin t,0,1-\cos t\rangle,$ $0\le t<2\pi.$ By the formula for a vector line integral in [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/),

$$\begin{aligned}\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}&=\int_C\mathbf{F}\cdot d\mathbf{r}\\[4pt]&=\int_0^{2\pi}\langle1-\cos t,0,\sin t\rangle\cdot\langle\cos t,0,\sin t\rangle\,dt\\[4pt]&=\int_0^{2\pi}(\cos t-\cos^2t+\sin^2t)\,dt\\[4pt]&=\int_0^{2\pi}(\cos t-\cos2t)\,dt\\[4pt]&=\left[\sin t-\tfrac{1}{2}\sin2t\right]_0^{2\pi}\\[4pt]&=\left[\sin2\pi-\tfrac{1}{2}\sin4\pi\right]-\left[\sin0-\tfrac{1}{2}\sin0\right]\\[4pt]&=0.\end{aligned}$$

An amazing consequence of Stokes’ theorem is that if $S'$ is any other smooth surface with boundary $C$ and the same orientation as $S,$ then $\iint_{S'}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\int_C\mathbf{F}\cdot d\mathbf{r}=0$ because Stokes’ theorem says the surface integral depends on the line integral around the boundary only.

*Source note:* The source writes this integral over $S.$ The sentence is about the other surface, $S'.$

In the example on calculating a surface integral, we calculated a surface integral simply by using information about the boundary of the surface. In general, let $S_1$ and $S_2$ be smooth surfaces with the same boundary $C$ and the same orientation. By Stokes’ theorem,

$$\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$$

Therefore, if $\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ is difficult to calculate but $\iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ is easy to calculate, Stokes’ theorem allows us to calculate the easier surface integral. In the example on calculating a surface integral, we could have calculated $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ by calculating $\iint_{S'}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $S'$ is the disk enclosed by boundary curve $C$ (a much more simple surface with which to work).

The equation for $S_1$ and $S_2$ shows that flux integrals of curl vector fields are **surface independent** in the same way that line integrals of gradient fields are path independent. Recall that if $\mathbf{F}$ is a two-dimensional conservative vector field defined on a simply connected domain, $f$ is a potential function for $\mathbf{F},$ and $C$ is a curve in the domain of $\mathbf{F},$ then $\int_C\mathbf{F}\cdot d\mathbf{r}$ depends only on the endpoints of $C.$ Therefore if $C'$ is any other curve with the same starting point and endpoint as $C$ (that is, $C'$ has the same orientation as $C$), then $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_{C'}\mathbf{F}\cdot d\mathbf{r}.$ In other words, the value of the integral depends on the boundary of the path only; it does not really depend on the path itself.

Analogously, suppose that $S$ and $S'$ are surfaces with the same boundary and same orientation, and suppose that $\mathbf{G}$ is a three-dimensional vector field that can be written as the curl of another vector field $\mathbf{F}$ (so that $\mathbf{F}$ is like a “potential field” of $\mathbf{G}$). By the equation for $S_1$ and $S_2,$

$$\iint_S\mathbf{G}\cdot d\mathbf{S}=\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_{S'}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\iint_{S'}\mathbf{G}\cdot d\mathbf{S}.$$

Therefore, the flux integral of $\mathbf{G}$ does not depend on the surface, only on the boundary of the surface. Flux integrals of vector fields that can be written as the curl of a vector field are surface independent in the same way that line integrals of vector fields that can be written as the gradient of a scalar function are path independent.

{{< apfigure kind="space" >}}
{"ariaLabel":"A surface shaped like a vase lying along the positive y-axis. Its open end is a circle labeled r = 1, centered at the origin in the xz-plane. Going along the y-axis, the surface narrows, widens into a large round body, narrows again, and ends in a smaller round body that is closed.","projection":{"azimuth":-26,"elevation":15},"unit":64,"axes":{"x":[0,2.6],"y":[0,7.3],"z":[0,1.9]},"surfaces":[{"x":"sqrt((1-(u/6.4)^10)*(0.03+0.97(sin(0.98175(u-1.05))/sin(1.0308375))^2))*cos(v)","y":"u","z":"sqrt((1-(u/6.4)^10)*(0.03+0.97(sin(0.98175(u-1.05))/sin(1.0308375))^2))*sin(v)","u":[0,6.4],"v":[0,"2pi"],"mesh":[16,12],"samples":[44,18],"fill":0.12,"inside":0.32}],"circles":[{"r":1,"plane":"xz"}],"segments":[{"from":[0,0,0],"to":[0,0,-1],"dashed":true}],"texts":[{"at":[0,0,-0.5],"text":"\\mathit{r} = 1","anchor":"end","dx":-34,"dy":4}]}
{{< /apfigure >}}

{{< fillin
  question="Use Stokes’ theorem to calculate surface integral $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}=\langle z,x,y\rangle$ and $S$ is the surface shown in the figure above. The boundary curve, $C,$ is the unit circle in the $xz$-plane, oriented clockwise as seen from a point on the negative $y$-axis looking in the direction of the positive $y$-axis. Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Parameterize the boundary of $S$ and translate to a line integral."
>}}

*Source note:* The source says only “clockwise when looking along the positive $y$-axis,” which does not say where the viewer stands; the viewer’s place is stated here.

### Example: Calculating a Line Integral

Calculate the line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}=\langle xy,x^2+y^2+z^2,yz\rangle$ and $C$ is the boundary of the parallelogram with vertices $(0,0,1),$ $(0,1,0),$ $(2,1,-2),$ and $(2,0,-1),$ oriented counterclockwise when viewed from above.

*Source note:* The source gives $C$ no orientation, and the order in which it lists the vertices is clockwise when viewed from above. The value it finds is that for the counterclockwise orientation, which is stated here.

**Solution**

To calculate the line integral directly, we need to parameterize each side of the parallelogram separately, calculate four separate line integrals, and add the result. This is not overly complicated, but it is time-consuming.

By contrast, let’s calculate the line integral using Stokes’ theorem. Let $S$ denote the surface of the parallelogram. Note that $S$ is the portion of the graph of $z=1-x-y$ for $(x,y)$ varying over the rectangular region with vertices $(0,0),$ $(0,1),$ $(2,0),$ and $(2,1)$ in the $xy$-plane. Therefore, a parameterization of $S$ is $\langle x,y,1-x-y\rangle,$ $0\le x\le2,$ $0\le y\le1.$ The curl of $\mathbf{F}$ is $\langle-z,0,x\rangle,$ and Stokes’ theorem and the formula for the surface integral of a vector field in [Surface Integrals](/math/calculus-volume-3/06-vector-calculus/06-surface-integrals/) give

$$\begin{aligned}\int_C\mathbf{F}\cdot d\mathbf{r}&=\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}\\[4pt]&=\int_0^2\int_0^1\operatorname{curl}\mathbf{F}(x,y)\cdot(\mathbf{t}_x\times\mathbf{t}_y)\,dy\,dx\\[4pt]&=\int_0^2\int_0^1\langle-(1-x-y),0,x\rangle\cdot(\langle1,0,-1\rangle\times\langle0,1,-1\rangle)\,dy\,dx\\[4pt]&=\int_0^2\int_0^1\langle x+y-1,0,x\rangle\cdot\langle1,1,1\rangle\,dy\,dx\\[4pt]&=\int_0^2\int_0^1(2x+y-1)\,dy\,dx\\[4pt]&=3.\end{aligned}$$

{{< fillin
  question="Use Stokes’ theorem to calculate line integral $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}=\langle z,x,y\rangle$ and $C$ is oriented counterclockwise when viewed from above and is the boundary of a triangle with vertices $(0,0,1),$ $(3,0,-2),$ and $(0,1,2).$"
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  hint="This triangle lies in plane $z=1-x+y.$"
>}}

*Source note:* The source says only that $C$ is oriented clockwise, without saying from where it is viewed. The orientation stated here is the one that the source’s answer requires.

## Interpretation of Curl

In addition to translating between line integrals and flux integrals, Stokes’ theorem can be used to justify the physical interpretation of curl that we have learned. Here we investigate the relationship between curl and circulation, and we use Stokes’ theorem to state Faraday’s law—an important law in electricity and magnetism that relates the curl of an electric field to the rate of change of a magnetic field.

Recall that if $C$ is a closed curve and $\mathbf{F}$ is a vector field defined on $C,$ then the circulation of $\mathbf{F}$ around $C$ is line integral $\int_C\mathbf{F}\cdot d\mathbf{r}.$ If $\mathbf{F}$ represents the velocity field of a fluid in space, then the circulation measures the tendency of the fluid to move in the direction of $C.$

Let $\mathbf{F}$ be a vector field with component functions that have continuous partial derivatives, and let $D_r$ be a small disk of radius $r$ with center $P_0$ (see the figure below). If $D_r$ is small enough, then $(\operatorname{curl}\mathbf{F})(P)\approx(\operatorname{curl}\mathbf{F})(P_0)$ for all points $P$ in $D_r$ because the curl is continuous. Let $C_r$ be the boundary circle of $D_r.$ By Stokes’ theorem,

$$\int_{C_r}\mathbf{F}\cdot d\mathbf{r}=\iint_{D_r}\operatorname{curl}\mathbf{F}\cdot\mathbf{N}\,dS\approx\iint_{D_r}(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)\,dS.$$

{{< apfigure kind="space" >}}
{"ariaLabel":"A disk labeled D sub r in a box of arrows on x-, y-, and z-axes. Its center is labeled P sub 0 and a radius is labeled r. All the arrows point toward negative y and upward, more steeply the higher they are.","projection":{"azimuth":35,"elevation":20},"unit":64,"axes":{"x":[-2.8,3.4],"y":[-2.8,3],"z":[-2.8,3.1]},"boxes":[{"from":[-2,-2,-2],"to":[2,2,2],"faint":true}],"circles":[{"at":[0,-0.45,0],"r":0.8,"normal":[0.8539,0.1583,0.4957],"fill":0.2}],"points":[{"at":[0,-0.45,0],"label":"P_{0}","italic":true,"labelOffset":[-9,-14]}],"segments":[{"from":[0,-0.45,0],"to":[-0.3725,0.0763,0.4736],"hidden":"show","label":"r","italic":true,"labelOffset":[-7,-5]}],"texts":[{"at":[0,-0.45,0.8],"text":"D_{r}","italic":true,"dx":-14,"dy":-10}],"vectorField":{"P":"0.2","Q":"-1","R":"0.5+0.2z","xFrom":-1.6,"xTo":1.6,"xStep":0.8,"yFrom":-1.6,"yTo":1.6,"yStep":0.8,"zFrom":-1.6,"zTo":1.6,"zStep":0.8,"scale":0.38,"centered":true,"exclude":[{"at":[0.0,-0.45,0.0],"r":0.95},{"at":[0.6158,-0.0188,0.2736],"r":0.95},{"at":[1.2316,0.4124,0.5472],"r":0.95},{"at":[1.8474,0.8436,0.8208],"r":0.95},{"at":[-1.6,-1.6,-1.6],"r":0.05},{"at":[-1.6,-1.6,-0.8],"r":0.05},{"at":[-1.6,-1.6,0.0],"r":0.05},{"at":[-1.6,-0.8,-0.8],"r":0.05},{"at":[-1.6,-0.8,0.0],"r":0.05},{"at":[-1.6,0.0,-0.8],"r":0.05},{"at":[-1.6,0.0,0.0],"r":0.05},{"at":[-1.6,0.8,-0.8],"r":0.05},{"at":[-1.6,1.6,-0.8],"r":0.05},{"at":[-0.8,-1.6,-0.8],"r":0.05},{"at":[-0.8,-1.6,0.0],"r":0.05},{"at":[-0.8,-0.8,-1.6],"r":0.05},{"at":[-0.8,-0.8,-0.8],"r":0.05},{"at":[-0.8,-0.8,0.0],"r":0.05},{"at":[-0.8,-0.8,0.8],"r":0.05},{"at":[-0.8,-0.8,1.6],"r":0.05},{"at":[-0.8,0.0,0.0],"r":0.05},{"at":[-0.8,0.8,0.8],"r":0.05},{"at":[-0.8,1.6,0.8],"r":0.05},{"at":[0.0,-1.6,-0.8],"r":0.05},{"at":[0.0,-1.6,0.0],"r":0.05},{"at":[0.0,-0.8,-0.8],"r":0.05},{"at":[0.0,-0.8,0.0],"r":0.05},{"at":[0.0,-0.8,0.8],"r":0.05},{"at":[0.0,0.0,-1.6],"r":0.05},{"at":[0.0,0.0,-0.8],"r":0.05},{"at":[0.0,0.0,0.0],"r":0.05},{"at":[0.0,0.0,0.8],"r":0.05},{"at":[0.0,0.0,1.6],"r":0.05},{"at":[0.0,0.8,0.0],"r":0.05},{"at":[0.0,0.8,0.8],"r":0.05},{"at":[0.0,1.6,0.0],"r":0.05},{"at":[0.0,1.6,0.8],"r":0.05},{"at":[0.8,-1.6,-0.8],"r":0.05},{"at":[0.8,-0.8,0.0],"r":0.05},{"at":[0.8,-0.8,0.8],"r":0.05},{"at":[0.8,0.0,0.0],"r":0.05},{"at":[0.8,0.8,-1.6],"r":0.05},{"at":[0.8,0.8,-0.8],"r":0.05},{"at":[0.8,0.8,0.0],"r":0.05},{"at":[0.8,0.8,0.8],"r":0.05},{"at":[0.8,0.8,1.6],"r":0.05},{"at":[0.8,1.6,0.8],"r":0.05},{"at":[1.6,-1.6,0.8],"r":0.05},{"at":[1.6,-0.8,0.8],"r":0.05},{"at":[1.6,0.0,0.0],"r":0.05},{"at":[1.6,0.0,0.8],"r":0.05},{"at":[1.6,0.8,0.0],"r":0.05},{"at":[1.6,0.8,0.8],"r":0.05},{"at":[1.6,0.8,1.6],"r":0.05},{"at":[1.6,1.6,0.8],"r":0.05},{"at":[0,-0.8,1.6],"r":0.05},{"at":[0,0.8,-0.8],"r":0.05},{"at":[0,0.8,1.6],"r":0.05},{"at":[0.8,-0.8,1.6],"r":0.05},{"at":[-0.8,0.8,1.6],"r":0.05},{"at":[0,1.6,-0.8],"r":0.05},{"at":[-0.8,-1.6,-1.6],"r":0.05},{"at":[0.8,1.6,-0.8],"r":0.05},{"at":[0,-1.6,-1.6],"r":0.05},{"at":[1.6,-0.8,1.6],"r":0.05},{"at":[0,-0.8,-1.6],"r":0.05},{"at":[-0.8,0,1.6],"r":0.05},{"at":[-0.8,1.6,1.6],"r":0.05},{"at":[0,1.6,1.6],"r":0.05},{"at":[0.8,1.6,0],"r":0.05},{"at":[1.6,1.6,-0.8],"r":0.05},{"at":[1.6,1.6,0],"r":0.05}]}}
{{< /apfigure >}}

*Disk $D_r$ is a small disk in a continuous vector field.*

*Source note:* The source asks only that $\mathbf{F}$ be continuous. Stokes’ theorem, and the continuity of the curl, need continuous partial derivatives. In the source’s drawing, the $x$- and $y$-axes stand in each other’s places, so that the axes are left-handed; they are right-handed here.

The quantity $(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)$ is constant, and therefore

$$\iint_{D_r}(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)\,dS=\pi r^2\left[(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)\right].$$

Thus

$$\int_{C_r}\mathbf{F}\cdot d\mathbf{r}\approx\pi r^2\left[(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)\right],$$

and the approximation gets arbitrarily close as the radius shrinks to zero. Therefore Stokes’ theorem implies that

$$(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}(P_0)=\lim_{r\to0^+}\frac{1}{\pi r^2}\int_{C_r}\mathbf{F}\cdot d\mathbf{r}.$$

This equation relates the curl of a vector field to the circulation. Since the area of the disk is $\pi r^2,$ this equation says we can view the curl (in the limit) as the circulation per unit area. Recall that if $\mathbf{F}$ is the velocity field of a fluid, then circulation $\int_{C_r}\mathbf{F}\cdot d\mathbf{r}=\int_{C_r}\mathbf{F}\cdot\mathbf{T}\,ds$ is a measure of the tendency of the fluid to move around $C_r.$ The reason for this is that $\mathbf{F}\cdot\mathbf{T}$ is a component of $\mathbf{F}$ in the direction of $\mathbf{T},$ and the closer the direction of $\mathbf{F}$ is to $\mathbf{T},$ the larger the value of $\mathbf{F}\cdot\mathbf{T}$ (remember that if $\mathbf{a}$ and $\mathbf{b}$ are vectors and $\mathbf{b}$ is fixed, then the dot product $\mathbf{a}\cdot\mathbf{b}$ is maximal when $\mathbf{a}$ points in the same direction as $\mathbf{b}$). Therefore, if $\mathbf{F}$ is the velocity field of a fluid, then $\operatorname{curl}\mathbf{F}\cdot\mathbf{N}$ is a measure of how the fluid rotates about axis $\mathbf{N}.$ The effect of the curl is largest about the axis that points in the direction of $\operatorname{curl}\mathbf{F},$ because in this case $\operatorname{curl}\mathbf{F}\cdot\mathbf{N}$ is as large as possible.

*Source note:* In the last sentence, the source has the axis point in the direction of $\mathbf{N}.$ Every axis $\mathbf{N}$ does; the product is largest when $\mathbf{N}$ has the direction of the curl, as the next paragraph says.

To see this effect in a more concrete fashion, imagine placing a tiny paddlewheel at point $P_0$ (see the figure below). The paddlewheel achieves its maximum speed when the axis of the wheel points in the direction of $\operatorname{curl}\mathbf{F}.$ This justifies the interpretation of the curl we have learned: curl is a measure of the rotation in the vector field about the axis that points in the direction of the normal vector $\mathbf{N},$ and Stokes’ theorem justifies this interpretation.

{{< apfigure kind="space" >}}
{"ariaLabel":"A paddlewheel with four blades on an upright axis. An arrow along the axis points up and is labeled curl F. Curved arrows around the wheel show it turning counterclockwise when viewed from above.","projection":{"azimuth":35,"elevation":36},"unit":72,"quadrics":[{"kind":"cylinder","r":0.25,"from":-0.4,"to":0.32,"fill":0.25},{"kind":"cylinder","r":0.05,"from":0.32,"to":2.0,"fill":0.4}],"polygons":[{"points":[[0.253039156,0.008437162,0.3],[1.921805368,0.332812454,0.3],[1.921805368,0.332812454,-0.42],[0.989259543,0.151543908,-0.42],[0.989259543,0.151543908,0.12],[0.253039156,0.008437162,0.12]],"opaque":true,"fill":0.1},{"points":[[0.237774436,0.086967336,0.3],[1.906540648,0.411342628,0.3],[1.906540648,0.411342628,-0.42],[0.973994824,0.230074083,-0.42],[0.973994824,0.230074083,0.12],[0.237774436,0.086967336,0.12]],"opaque":true,"fill":0.1},{"points":[[0.253039156,0.008437162,0.3],[1.921805368,0.332812454,0.3],[1.906540648,0.411342628,0.3],[0.237774436,0.086967336,0.3]],"opaque":true,"fill":0.25},{"points":[[1.921805368,0.332812454,0.3],[1.906540648,0.411342628,0.3],[1.906540648,0.411342628,-0.42],[1.921805368,0.332812454,-0.42]],"opaque":true,"fill":0.2},{"points":[[0.989259543,0.151543908,0.12],[0.973994824,0.230074083,0.12],[0.973994824,0.230074083,-0.42],[0.989259543,0.151543908,-0.42]],"opaque":true,"fill":0.2},{"points":[[0.989259543,0.151543908,-0.42],[1.921805368,0.332812454,-0.42],[1.906540648,0.411342628,-0.42],[0.973994824,0.230074083,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.008437162,0.253039156,0.3],[-0.332812454,1.921805368,0.3],[-0.332812454,1.921805368,-0.42],[-0.151543908,0.989259543,-0.42],[-0.151543908,0.989259543,0.12],[-0.008437162,0.253039156,0.12]],"opaque":true,"fill":0.1},{"points":[[-0.086967336,0.237774436,0.3],[-0.411342628,1.906540648,0.3],[-0.411342628,1.906540648,-0.42],[-0.230074083,0.973994824,-0.42],[-0.230074083,0.973994824,0.12],[-0.086967336,0.237774436,0.12]],"opaque":true,"fill":0.1},{"points":[[-0.008437162,0.253039156,0.3],[-0.332812454,1.921805368,0.3],[-0.411342628,1.906540648,0.3],[-0.086967336,0.237774436,0.3]],"opaque":true,"fill":0.25},{"points":[[-0.332812454,1.921805368,0.3],[-0.411342628,1.906540648,0.3],[-0.411342628,1.906540648,-0.42],[-0.332812454,1.921805368,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.151543908,0.989259543,0.12],[-0.230074083,0.973994824,0.12],[-0.230074083,0.973994824,-0.42],[-0.151543908,0.989259543,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.151543908,0.989259543,-0.42],[-0.332812454,1.921805368,-0.42],[-0.411342628,1.906540648,-0.42],[-0.230074083,0.973994824,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.253039156,-0.008437162,0.3],[-1.921805368,-0.332812454,0.3],[-1.921805368,-0.332812454,-0.42],[-0.989259543,-0.151543908,-0.42],[-0.989259543,-0.151543908,0.12],[-0.253039156,-0.008437162,0.12]],"opaque":true,"fill":0.1},{"points":[[-0.237774436,-0.086967336,0.3],[-1.906540648,-0.411342628,0.3],[-1.906540648,-0.411342628,-0.42],[-0.973994824,-0.230074083,-0.42],[-0.973994824,-0.230074083,0.12],[-0.237774436,-0.086967336,0.12]],"opaque":true,"fill":0.1},{"points":[[-0.253039156,-0.008437162,0.3],[-1.921805368,-0.332812454,0.3],[-1.906540648,-0.411342628,0.3],[-0.237774436,-0.086967336,0.3]],"opaque":true,"fill":0.25},{"points":[[-1.921805368,-0.332812454,0.3],[-1.906540648,-0.411342628,0.3],[-1.906540648,-0.411342628,-0.42],[-1.921805368,-0.332812454,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.989259543,-0.151543908,0.12],[-0.973994824,-0.230074083,0.12],[-0.973994824,-0.230074083,-0.42],[-0.989259543,-0.151543908,-0.42]],"opaque":true,"fill":0.2},{"points":[[-0.989259543,-0.151543908,-0.42],[-1.921805368,-0.332812454,-0.42],[-1.906540648,-0.411342628,-0.42],[-0.973994824,-0.230074083,-0.42]],"opaque":true,"fill":0.2},{"points":[[0.008437162,-0.253039156,0.3],[0.332812454,-1.921805368,0.3],[0.332812454,-1.921805368,-0.42],[0.151543908,-0.989259543,-0.42],[0.151543908,-0.989259543,0.12],[0.008437162,-0.253039156,0.12]],"opaque":true,"fill":0.1},{"points":[[0.086967336,-0.237774436,0.3],[0.411342628,-1.906540648,0.3],[0.411342628,-1.906540648,-0.42],[0.230074083,-0.973994824,-0.42],[0.230074083,-0.973994824,0.12],[0.086967336,-0.237774436,0.12]],"opaque":true,"fill":0.1},{"points":[[0.008437162,-0.253039156,0.3],[0.332812454,-1.921805368,0.3],[0.411342628,-1.906540648,0.3],[0.086967336,-0.237774436,0.3]],"opaque":true,"fill":0.25},{"points":[[0.332812454,-1.921805368,0.3],[0.411342628,-1.906540648,0.3],[0.411342628,-1.906540648,-0.42],[0.332812454,-1.921805368,-0.42]],"opaque":true,"fill":0.2},{"points":[[0.151543908,-0.989259543,0.12],[0.230074083,-0.973994824,0.12],[0.230074083,-0.973994824,-0.42],[0.151543908,-0.989259543,-0.42]],"opaque":true,"fill":0.2},{"points":[[0.151543908,-0.989259543,-0.42],[0.332812454,-1.921805368,-0.42],[0.411342628,-1.906540648,-0.42],[0.230074083,-0.973994824,-0.42]],"opaque":true,"fill":0.2}],"vectors":[{"from":[0,0,2.0],"to":[0,0,2.8],"label":"curl \\mathbf{F}","bold":false,"labelAt":1}],"circles":[{"r":1.35,"plane":"xy","at":[0,0,-0.05],"from":16,"to":94,"arrows":"end","hidden":"omit"},{"r":1.7,"plane":"xy","at":[0,0,-0.05],"from":16,"to":94,"arrows":"end","hidden":"omit"},{"r":1.35,"plane":"xy","at":[0,0,-0.05],"from":106,"to":184,"arrows":"end","hidden":"omit"},{"r":1.7,"plane":"xy","at":[0,0,-0.05],"from":106,"to":184,"arrows":"end","hidden":"omit"},{"r":1.35,"plane":"xy","at":[0,0,0.3],"from":196,"to":255,"arrows":"end","hidden":"omit"},{"r":1.7,"plane":"xy","at":[0,0,0.3],"from":196,"to":261,"arrows":"end","hidden":"omit"},{"r":1.35,"plane":"xy","at":[0,0,-0.05],"from":286,"to":349,"arrows":"end","hidden":"omit"},{"r":1.7,"plane":"xy","at":[0,0,-0.05],"from":286,"to":361,"arrows":"end","hidden":"omit"}]}
{{< /apfigure >}}

*To visualize curl at a point, imagine placing a tiny paddlewheel at that point in the vector field.*

*Source note:* The source’s drawing labels the arrow $\operatorname{curl}\mathbf{v}.$ The field is $\mathbf{F}$ in the text, and it has that name here.

Now that we have learned about Stokes’ theorem, we can discuss applications in the area of electromagnetism. In particular, we examine how we can use Stokes’ theorem to translate between two equivalent forms of Faraday’s law. Before stating the two forms of Faraday’s law, we need some background terminology.

Let $C$ be a closed curve that models a thin wire. In the context of electric fields, the wire may be moving over time, so we write $C(t)$ to represent the wire. At a given time $t,$ curve $C(t)$ may be different from original curve $C$ because of the movement of the wire, but we assume that $C(t)$ is a closed curve for all times $t.$ Let $D(t)$ be a surface with $C(t)$ as its boundary, and orient $C(t)$ so that $D(t)$ has positive orientation. Suppose that $C(t)$ is in a magnetic field $\mathbf{B}(t)$ that can also change over time. In other words, $\mathbf{B}$ has the form

$$\mathbf{B}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle,$$

where $P,$ $Q,$ and $R$ can all vary continuously over time. We can produce current along the wire by changing field $\mathbf{B}(t)$ (this is a consequence of Faraday’s law). Flux $\phi(t)=\iint_{D(t)}\mathbf{B}(t)\cdot d\mathbf{S}$ creates electric field $\mathbf{E}(t)$ that does work. The integral form of Faraday’s law states that

$$\text{Work}=\int_{C(t)}\mathbf{E}(t)\cdot d\mathbf{r}=-\frac{\partial\phi}{\partial t}.$$

In other words, the work done by $\mathbf{E}$ is the line integral around the boundary, which is also equal to the negative of the rate of change of the flux with respect to time. The differential form of Faraday’s law states that

$$\operatorname{curl}\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}.$$

*Source note:* The source credits the current produced by a changing magnetic field to Ampere’s law, which describes the magnetic field that a current produces. It also leaves out the words “the negative of,” which the minus sign in the integral form requires.

Using Stokes’ theorem, we can show that the differential form of Faraday’s law is a consequence of the integral form. By Stokes’ theorem, we can convert the line integral in the integral form into surface integral

$$-\frac{\partial\phi}{\partial t}=\int_{C(t)}\mathbf{E}(t)\cdot d\mathbf{r}=\iint_{D(t)}\operatorname{curl}\mathbf{E}(t)\cdot d\mathbf{S}.$$

Since $\phi(t)=\iint_{D(t)}\mathbf{B}(t)\cdot d\mathbf{S},$ then as long as the surface of integration does not vary with time we also have

$$-\frac{\partial\phi}{\partial t}=\iint_{D(t)}-\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S}.$$

Therefore,

$$\iint_{D(t)}-\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S}=\iint_{D(t)}\operatorname{curl}\mathbf{E}\cdot d\mathbf{S}.$$

To derive the differential form of Faraday’s law, we would like to conclude that $\operatorname{curl}\mathbf{E}=-\tfrac{\partial\mathbf{B}}{\partial t}.$ In general, the equation

$$\iint_{D(t)}-\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S}=\iint_{D(t)}\operatorname{curl}\mathbf{E}\cdot d\mathbf{S}$$

is not enough to conclude that $\operatorname{curl}\mathbf{E}=-\tfrac{\partial\mathbf{B}}{\partial t}.$ The integral symbols do not simply “cancel out,” leaving equality of the integrands. To see why the integral symbol does not just cancel out in general, consider the two single-variable integrals $\int_0^1x\,dx$ and $\int_0^1f(x)\,dx,$ where

$$f(x)=\begin{cases}1,&0\le x\le\tfrac{1}{2}\\[4pt]0,&\tfrac{1}{2}<x\le1.\end{cases}$$

Both of these integrals equal $\tfrac{1}{2},$ so $\int_0^1x\,dx=\int_0^1f(x)\,dx.$ However, $x\ne f(x).$ Analogously, with our equation $\iint_{D(t)}-\tfrac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S}=\iint_{D(t)}\operatorname{curl}\mathbf{E}\cdot d\mathbf{S},$ we cannot simply conclude that $\operatorname{curl}\mathbf{E}=-\tfrac{\partial\mathbf{B}}{\partial t}$ just because their integrals are equal. However, in our context, equation $\iint_{D(t)}-\tfrac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{S}=\iint_{D(t)}\operatorname{curl}\mathbf{E}\cdot d\mathbf{S}$ is true for *any* region, however small (this is in contrast to the single-variable integrals just discussed). If $\mathbf{F}$ and $\mathbf{G}$ are three-dimensional vector fields such that $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_S\mathbf{G}\cdot d\mathbf{S}$ for any surface $S,$ then it is possible to show that $\mathbf{F}=\mathbf{G}$ by shrinking the area of $S$ to zero by taking a limit (the smaller the area of $S,$ the closer the value of $\iint_S\mathbf{F}\cdot d\mathbf{S},$ divided by that area, to the value of $\mathbf{F}\cdot\mathbf{N}$ at a point inside $S$). Therefore, we can let area $D(t)$ shrink to zero by taking a limit and obtain the differential form of Faraday’s law:

$$\operatorname{curl}\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}.$$

*Source note:* The source gives $f$ two values at $x=\tfrac{1}{2}.$ In the last parentheses, it says that the integral itself comes close to the value of $\mathbf{F}.$ The integral goes to zero with the area; it is the integral per unit area that has a limit, and the limit is $\mathbf{F}\cdot\mathbf{N}.$

In the context of electric fields, the curl of the electric field can be interpreted as the negative of the rate of change of the corresponding magnetic field with respect to time.

### Example: Using Faraday’s Law

Calculate the curl of electric field $\mathbf{E}$ if the corresponding magnetic field is constant field $\mathbf{B}(t)=\langle1,-4,2\rangle.$

**Solution**

Since the magnetic field does not change with respect to time, $-\tfrac{\partial\mathbf{B}}{\partial t}=\mathbf{0}.$ By Faraday’s law, the curl of the electric field is therefore also zero.

**Analysis**

A consequence of Faraday’s law is that the curl of the electric field corresponding to a constant magnetic field is always zero.

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Calculate the curl of electric field $\mathbf{E}$ if the corresponding magnetic field is $\mathbf{B}(t)=\langle tx,ty,-2tz\rangle,$ $0\le t<\infty.$ Enter $\operatorname{curl}\mathbf{E}$ as a vector."
  answer="\langle-x,-y,2z\rangle"
  hint="Use the differential form of Faraday’s law. Notice that the curl of the electric field does not change over time, although the magnetic field does change over time."
>}}

*Source note:* The answer printed in the source leaves out the minus sign of Faraday’s law. The answer checked here includes it.

## Key concepts

- Stokes’ theorem relates a flux integral over a surface to a line integral around the boundary of the surface. Stokes’ theorem is a higher dimensional version of Green’s theorem, and therefore is another version of the Fundamental Theorem of Calculus in higher dimensions.
- Stokes’ theorem can be used to transform a difficult surface integral into an easier line integral, or a difficult line integral into an easier surface integral.
- Through Stokes’ theorem, line integrals can be evaluated using the simplest surface with boundary $C.$
- Faraday’s law relates the curl of an electric field to the rate of change of the corresponding magnetic field. Stokes’ theorem can be used to derive Faraday’s law.

## Key equations

| Name | Equation |
|---|---|
| Stokes’ theorem | $\int_C\mathbf{F}\cdot d\mathbf{r}=\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ |

## Key terms

- **Stokes’ theorem** — relates the flux integral over a surface $S$ to a line integral around the boundary $C$ of the surface $S$
- **surface independent** — flux integrals of curl vector fields are surface independent if their evaluation does not depend on the surface but only on the boundary of the surface

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Explain the meaning of Stokes’ theorem

{{< fillin
  question="Without using Stokes’ theorem, calculate directly both the flux of $\operatorname{curl}\mathbf{F}\cdot\mathbf{N}$ over the given surface and the circulation integral around its boundary: $\mathbf{F}(x,y,z)=z\mathbf{i}+x\mathbf{j}+y\mathbf{k};$ $S$ is hemisphere $z=(a^2-x^2-y^2)^{1/2},$ oriented upward, where $a>0.$ Enter their common value in terms of $a.$"
  answer="\pi a^2"
  answerForm="single-term"
  hint="The boundary is a circle in the $xy$-plane. Parameterize it for the circulation, and use the components of $\operatorname{curl}\mathbf{F}$ and the symmetry of the hemisphere for the flux."
>}}

{{< fillin
  question="Without using Stokes’ theorem, calculate directly both the flux of $\operatorname{curl}\mathbf{F}\cdot\mathbf{N}$ over the given surface and the circulation integral around its boundary: $\mathbf{F}(x,y,z)=z\mathbf{i}+2x\mathbf{j}+3y\mathbf{k};$ $S$ is upper hemisphere $z=\sqrt{9-x^2-y^2},$ oriented upward. The two integrals have a common value. Enter the exact value."
  answer="18\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find $\operatorname{curl}\mathbf{F}$ first. For the circulation, set $z=0$ and trace the boundary in the direction that the orientation of $S$ induces."
>}}

{{< fillin
  question="Without using Stokes’ theorem, calculate directly both the flux of $\operatorname{curl}\mathbf{F}\cdot\mathbf{N}$ over the given surface and the circulation integral around its boundary: $\mathbf{F}(x,y,z)=2y\mathbf{i}-6z\mathbf{j}+3x\mathbf{k};$ $S$ is a portion of paraboloid $z=4-x^2-y^2$ and is above the $xy$-plane, oriented upward. The two integrals have a common value. Enter the exact value."
  answer="-8\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Write the flux as a double integral over the disk below the paraboloid, with $\mathbf{t}_x\times\mathbf{t}_y=\langle-g_x,-g_y,1\rangle.$"
>}}

{{< fillin
  question="Let $S$ be ellipsoid $\tfrac{x^2}{4}+\tfrac{y^2}{9}+z^2=1$ oriented outward and let $\mathbf{F}$ be a vector field with component functions that have continuous partial derivatives. Compute $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$ Enter the exact value."
  answer="0"
  answerForm="decimal"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

### Use Stokes’ theorem to evaluate a line integral

{{< apfigure kind="space" >}}
{"ariaLabel":"A long, narrow closed curve, slanted, with its center at the origin, in a box of arrows on x-, y-, and z-axes. Above the xy-plane most arrows point down, below it most point up, and toward the vertical edges of the box they are longer and turn sideways.","projection":{"x":[208,0.75],"y":[-9,1],"z":[90,1]},"unit":96,"axes":{"x":[0,2.7],"y":[0,2.2],"z":[0,2.5]},"boxes":[{"from":[-1.6,-1.6,-1.6],"to":[1.6,1.6,1.6],"faint":true}],"curves":[{"x":"cos(t)","y":"sin(t)","z":"sin(t)","from":0,"to":"2pi"}],"vectorField":{"P":"2x*y^2*z","Q":"2x^2*y*z","R":"x^2*y^2-2z","xFrom":-1.2,"xTo":1.2,"xStep":0.8,"yFrom":-1.2,"yTo":1.2,"yStep":0.8,"zFrom":-1.4,"zTo":1.4,"zStep":0.56,"scale":0.09,"exclude":[{"at":[-1.2,-1.2,-0.84],"r":0.05},{"at":[-1.2,-0.4,-0.28],"r":0.05},{"at":[-1.2,-0.4,0.28],"r":0.05},{"at":[-1.2,0.4,-0.28],"r":0.05},{"at":[-1.2,0.4,0.28],"r":0.05},{"at":[-0.4,-1.2,-1.4],"r":0.05},{"at":[-0.4,-1.2,-0.84],"r":0.05},{"at":[-0.4,-1.2,-0.28],"r":0.05},{"at":[-0.4,-1.2,0.28],"r":0.05},{"at":[-0.4,-1.2,0.84],"r":0.05},{"at":[-0.4,-0.4,-0.28],"r":0.05},{"at":[-0.4,-0.4,0.28],"r":0.05},{"at":[-0.4,0.4,-0.28],"r":0.05},{"at":[-0.4,0.4,0.28],"r":0.05},{"at":[-0.4,1.2,-0.28],"r":0.05},{"at":[-0.4,1.2,0.28],"r":0.05},{"at":[0.4,-1.2,-0.84],"r":0.05},{"at":[0.4,-1.2,-0.28],"r":0.05},{"at":[0.4,-1.2,0.28],"r":0.05},{"at":[0.4,-0.4,-0.28],"r":0.05},{"at":[0.4,-0.4,0.28],"r":0.05},{"at":[0.4,0.4,-0.28],"r":0.05},{"at":[0.4,0.4,0.28],"r":0.05},{"at":[0.4,1.2,-0.28],"r":0.05},{"at":[0.4,1.2,0.28],"r":0.05},{"at":[0.4,1.2,1.4],"r":0.05},{"at":[1.2,-1.2,-0.84],"r":0.05},{"at":[1.2,-0.4,-0.28],"r":0.05},{"at":[1.2,-0.4,0.28],"r":0.05},{"at":[1.2,0.4,-0.28],"r":0.05},{"at":[1.2,0.4,0.28],"r":0.05},{"at":[1.2,1.2,0.28],"r":0.05},{"at":[1.2,1.2,0.84],"r":0.05},{"at":[1.2,1.2,1.4],"r":0.05},{"at":[-0.4,1.2,-0.84],"r":0.05},{"at":[1.2,-1.2,-1.4],"r":0.05},{"at":[1.2,0.4,0.84],"r":0.05},{"at":[1.2,0.4,1.4],"r":0.05},{"at":[1.2,1.2,-0.28],"r":0.05}]}}
{{< /apfigure >}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\int_C\left[2xy^2z\,dx+2x^2yz\,dy+(x^2y^2-2z)\,dz\right],$ where $C$ is the curve shown in the figure above, given by $x=\cos t,$ $y=\sin t,$ $z=\sin t,$ $0\le t\le2\pi,$ traversed in the direction of increasing $t.$ Enter the exact value."
  answer="0"
  answerForm="decimal"
  hint="Find the curl first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< fillin
  question="Use Stokes’ theorem to evaluate line integral $\int_C(3y\,dx+2z\,dy-5x\,dz),$ where $C$ is the intersection of the $xy$-plane and hemisphere $z=\sqrt{1-x^2-y^2},$ traversed counterclockwise viewed from the top—that is, from the positive $z$-axis toward the $xy$-plane. Enter the exact value."
  answer="-3\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find the curl first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"An ellipsoid centered at the origin, cut by a slanted plane. The part of the ellipsoid behind the plane is drawn, and a closed curve shows where it meets the plane.","projection":{"azimuth":40,"elevation":24},"unit":100,"axes":{"x":[0,2.5],"y":[0,2.1],"z":[0,1.9]},"boxes":[{"from":[-1.4,-1.4,-1.4],"to":[1.4,1.4,1.4],"faint":true}],"surfaces":[{"x":"(cos(u)+sin(u)*cos(v))/sqrt(2)","y":"sin(u)*sin(v)/sqrt(2)","z":"(cos(u)-sin(u)*cos(v))/sqrt(2)","u":["pi/4","pi"],"v":[0,"2pi"],"samples":[20,36],"fill":0.16,"inside":0.3}],"polygons":[{"points":[[-0.4,-1.4,1.4],[1.4,-1.4,-0.4],[1.4,1.4,-0.4],[-0.4,1.4,1.4]],"opaque":"glass","fill":0.08}],"circles":[{"at":[0.5,0,0.5],"u":[0.5,0,-0.5],"v":[0,0.5,0]}]}
{{< /apfigure >}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\int_C\left(\tfrac{1}{2}y^2\,dx+z\,dy+x\,dz\right),$ where $C$ is the curve shown in the figure above, the intersection of plane $x+z=1$ and ellipsoid $x^2+2y^2+z^2=1,$ oriented clockwise when viewed from the origin. Enter the exact value."
  answer="-\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Use the part of the plane inside $C$ as the surface. Decide which of its two normal vectors fits the orientation, and describe its shadow in the $xy$-plane."
>}}

*Source note:* The source says only “clockwise from the origin.” That the curve is viewed from the origin is stated here.

{{< fillin
  question="A certain closed path $C$ in plane $2x+2y+z=1$ is known to project onto unit circle $x^2+y^2=1$ in the $xy$-plane. It is oriented counterclockwise when viewed from above. Let $c$ be a constant and let $\mathbf{R}(x,y,z)=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}.$ Use Stokes’ theorem to evaluate $\int_C(c\mathbf{k}\times\mathbf{R})\cdot d\mathbf{r}.$ Enter the exact value in terms of $c.$"
  answer="2\pi c"
  answerForm="single-term"
  hint="Work out the cross product, then find its curl. Integrate over the part of the plane inside $C$ by way of its projection."
>}}

*Source note:* The source does not give this path an orientation. The sign of the integral depends on it, so the question states the orientation that the source’s answer requires.

{{< fillin
  question="Use Stokes’ theorem to evaluate $\int_C\mathbf{F}\cdot d\mathbf{r},$ where $\mathbf{F}(x,y,z)=y\mathbf{i}+z\mathbf{j}+x\mathbf{k}$ and $C$ is a triangle with vertices $(0,0,0),$ $(2,0,0)$ and $(0,-2,2)$ oriented counterclockwise when viewed from above. Enter the exact value."
  answer="-4"
  answerForm="decimal"
  hint="Find the curl first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< fillin
  question="Let $\mathbf{F}(x,y,z)=xy\mathbf{i}+2z\mathbf{j}-2y\mathbf{k}$ and let $C$ be the intersection of plane $x+z=5$ and cylinder $x^2+y^2=9,$ which is oriented counterclockwise when viewed from the top. Compute the line integral of $\mathbf{F}$ over $C$ using Stokes’ theorem. Enter the exact value."
  answer="-36\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Write the plane as the graph of a function of $x$ and $y,$ and integrate over the disk inside the cylinder. Use symmetry on the term that has a variable."
>}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\int_C\mathbf{F}\cdot d\mathbf{r}$ if $\mathbf{F}(x,y,z)=(3z-\sin x)\mathbf{i}+(x^2+e^y)\mathbf{j}+(y^3-\cos z)\mathbf{k},$ where $C$ is the curve given by $x=\cos t,$ $y=\sin t,$ $z=1;$ $0\le t\le2\pi.$ Enter the exact value."
  answer="0"
  answerForm="decimal"
  hint="Find the curl first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

*To enter $\varphi,$ type phi.*

{{< fillin
  question="Let $S$ be the disk enclosed by curve $C\text{: }\mathbf{r}(t)=\langle\cos\varphi\cos t,\sin t,\sin\varphi\cos t\rangle,$ for $0\le t\le2\pi,$ where $0\le\varphi\le\tfrac{\pi}{2}$ is a fixed angle. What is the circulation around $C$ of vector field $\mathbf{F}=\langle-y,-z,x\rangle$ as a function of $\varphi$? Enter the exact value in terms of $\varphi,$ for $C$ traversed in the direction of increasing $t.$"
  answer="\pi(\cos(\varphi)-\sin(\varphi))"
  hint="The curve is a circle. Find the unit normal vector of its disk from two perpendicular radii, and take its dot product with the curl."
>}}

*Source note:* The source does not say in which direction $C$ is traversed. The direction of increasing $t$ is supplied here.

{{< fillin
  question="Circle $C$ in plane $x+y+z=8$ has radius $4$ and center $(2,3,3).$ Evaluate $\int_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=\langle0,-z,2y\rangle,$ where $C$ has a counterclockwise orientation when viewed from above. Enter the exact value."
  answer="16\sqrt{3}\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Use the disk inside $C$ as the surface, and give its normal vector length 1 before you take the dot product with the curl. After typing a square root, press the right-arrow key before typing what follows it."
>}}

*Source note:* The value printed in the source uses the normal vector $\langle1,1,1\rangle$ with the area of the disk. That vector does not have length 1. The answer checked here uses the unit normal vector.

### Use Stokes’ theorem to calculate a surface integral

{{< fillin
  question="Use Stokes’ theorem to evaluate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=e^{xy}\cos z\,\mathbf{i}+x^2z\mathbf{j}+xy\mathbf{k},$ and $S$ is half of sphere $x=\sqrt{1-y^2-z^2},$ oriented out toward the positive $x$-axis. Enter the exact value."
  answer="0"
  answerForm="decimal"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=\left(\sin(y+z)-yx^2-\tfrac{y^3}{3}\right)\mathbf{i}+x\cos(y+z)\,\mathbf{j}+\cos(2y)\,\mathbf{k}$ and $S$ consists of the top and the four sides but not the bottom of the cube with vertices $(\pm1,\pm1,\pm1),$ oriented outward. Round to four decimal places."
  answer="2.6667"
  answerForm="decimal"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\iint_S(\operatorname{curl}\mathbf{F}\cdot\mathbf{N})\,dS,$ where $\mathbf{F}(x,y,z)=z^2\mathbf{i}+y^2\mathbf{j}+x\mathbf{k}$ and $S$ is a triangle with vertices $(1,0,0),$ $(0,1,0)$ and $(0,0,1)$ with upward orientation. Enter the exact value."
  answer="-\frac{1}{6}"
  answerForm="decimal-or-fraction"
  hint="You can parameterize the three sides, or write the plane as $z=1-x-y$ and integrate over the triangle below it."
>}}

{{< fillin
  question="Use Stokes’ theorem to evaluate $\iint_S(\operatorname{curl}\mathbf{F}\cdot\mathbf{N})\,dS,$ for vector field $\mathbf{F}(x,y,z)=z\mathbf{i}+3x\mathbf{j}+2z\mathbf{k}$ where $S$ is surface $z=1-x^2-y^2,z\ge0,$ $C$ is boundary circle $x^2+y^2=1,$ and $S$ is oriented in the positive $z$-direction. Enter the exact value."
  answer="3\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

{{< fillin
  question="Evaluate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}(x,y,z)=2z\mathbf{i}+3x\mathbf{j}+5y\mathbf{k}$ and $S$ is the surface given parametrically by $\mathbf{r}(r,\theta)=r\cos\theta\,\mathbf{i}+r\sin\theta\,\mathbf{j}+(4-r^2)\mathbf{k}$ $(0\le\theta\le2\pi,$ $0\le r\le3),$ oriented upward. Round to four decimal places."
  answer="84.8230"
  answerForm="decimal"
  hint="Find the boundary circle by setting $r$ to its largest value. The disk inside that circle is a simpler surface."
>}}

*Source note:* The source does not give this surface an orientation. The sign of the integral depends on it, so the question states the orientation that the source’s answer requires.

{{< apfigure kind="space" >}}
{"ariaLabel":"Half of a paraboloid that opens upward from the origin, on the side where y is positive, in a box of arrows. It is closed by a flat piece in the plane y = 0 and cut off at the top by the plane z = 4, where its edge is a semicircle and a line segment. The rest of the circle of the full paraboloid is drawn in that plane too.","projection":{"azimuth":62,"elevation":18},"unit":62,"axes":{"x":[0,4],"y":[0,4.6],"z":[0,6.4]},"boxes":[{"from":[-2.6,-2.6,-0.4],"to":[2.6,2.6,4.8],"faint":true}],"quadrics":[{"kind":"paraboloid","a":1,"b":1,"c":1,"to":4,"turn":[0,180],"opaque":"glass","fill":0.12,"samples":[36,9]}],"polygons":[{"points":[[-2,0,0],[2,0,0],[2,0,4],[-2,0,4]],"opaque":"glass","fill":0.08},{"points":[[-2.3,-2.3,4],[2.3,-2.3,4],[2.3,2.3,4],[-2.3,2.3,4]],"opaque":"glass","fill":0.06}],"vectorField":{"P":"2z+y","Q":"2x+z","R":"2y+x","xFrom":-2.25,"xTo":2.25,"xStep":1.5,"yFrom":-2.25,"yTo":2.25,"yStep":1.5,"zFrom":0.3,"zTo":4.5,"zStep":1.4,"scale":0.09,"exclude":[{"at":[-2.25,-0.75,3.1],"r":0.05},{"at":[-2.25,-0.75,4.5],"r":0.05},{"at":[-2.25,0.75,4.5],"r":0.05},{"at":[-0.75,-2.25,3.1],"r":0.05},{"at":[-0.75,-2.25,4.5],"r":0.05},{"at":[-0.75,-0.75,0.3],"r":0.05},{"at":[-0.75,-0.75,3.1],"r":0.05},{"at":[-0.75,-0.75,4.5],"r":0.05},{"at":[-0.75,0.75,0.3],"r":0.05},{"at":[0.75,-2.25,3.1],"r":0.05},{"at":[0.75,-0.75,0.3],"r":0.05},{"at":[0.75,-0.75,1.7],"r":0.05},{"at":[0.75,-0.75,4.5],"r":0.05},{"at":[0.75,0.75,0.3],"r":0.05},{"at":[0.75,2.25,0.3],"r":0.05},{"at":[0.75,2.25,1.7],"r":0.05},{"at":[0.75,2.25,3.1],"r":0.05},{"at":[0.75,2.25,4.5],"r":0.05},{"at":[2.25,-0.75,1.7],"r":0.05},{"at":[2.25,0.75,0.3],"r":0.05},{"at":[2.25,0.75,1.7],"r":0.05},{"at":[2.25,0.75,4.5],"r":0.05},{"at":[2.25,2.25,0.3],"r":0.05},{"at":[-0.75,2.25,4.5],"r":0.05}]},"circles":[{"at":[0,0,4],"r":2,"plane":"xy"}]}
{{< /apfigure >}}

{{< fillin
  question="Take paraboloid $z=x^2+y^2,$ for $0\le z\le4,$ and slice it with plane $y=0,$ as shown in the figure above. Let $S$ be the surface that remains for $y\ge0,$ including the planar surface in the $xz$-plane. Let $C$ be the semicircle and line segment that bounded the cap of $S$ in plane $z=4$ with counterclockwise orientation when viewed from above. Let $\mathbf{F}=\langle2z+y,2x+z,2y+x\rangle.$ Evaluate $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}.$ Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

*Source note:* The source calls the orientation of $C$ counterclockwise without saying from where it is viewed. The view from above is supplied here.

{{< fillin
  question="Evaluate integral $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}=-xz\mathbf{i}+yz\mathbf{j}+xye^z\mathbf{k}$ and $S$ is the cap of paraboloid $z=5-x^2-y^2$ above plane $z=3,$ and $\mathbf{n}$ points in the positive $z$-direction on $S.$ Enter the exact value."
  answer="0"
  answerForm="decimal"
  hint="Look at the boundary first, then decide which side of Stokes’ theorem is easier to calculate."
>}}

### Use Stokes’ theorem to calculate a curl

{{< fillin
  question="Calculate the curl of electric field $\mathbf{E}$ if the corresponding magnetic field is $\mathbf{B}(t)=\langle t^2y,tz,3tx\rangle,$ $0\le t<\infty.$ Enter $\operatorname{curl}\mathbf{E}$ as a vector."
  answer="\langle-2ty,-z,-3x\rangle"
  hint="Differentiate each component of $\mathbf{B}$ with respect to $t,$ with $x,$ $y,$ and $z$ held constant, and use the differential form of Faraday’s law."
>}}

{{< fillin
  question="Let $C_r$ be the circle of radius $r$ with center $P_0$ in a plane with unit normal vector $\mathbf{N},$ with positive orientation. The circulation of vector field $\mathbf{F}$ around $C_r$ is $5\pi r^2-2\pi r^4$ for every $r>0.$ Find $(\operatorname{curl}\mathbf{F})(P_0)\cdot\mathbf{N}.$"
  answer="5"
  answerForm="decimal"
  hint="Use the equation that gives the curl as a limit of the circulation per unit area."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.7: Stokes’ Theorem](https://openstax.org/books/calculus-volume-3/pages/6-7-stokes-theorem) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The surfaces that the source draws freehand are redrawn from formulas: the surface cut into squares has a simpler outline and fewer squares, and the twisting tube in the example on a surface integral is replaced by a simpler bent tube with the same boundary circle. The arrows of the vector fields are computed from the fields where the source prints one, although the source’s arrows do not all follow it, and stand on coarser grids, without those that would lie on an axis or the drawn curve, stand against another arrow, or be shorter than an arrowhead; around the tube they show direction only, all with one length. In the figure of the paraboloid, arrowheads on the boundary replace the small arrows around it, with a note in place, and in the figure of the small disk the arrows follow a field chosen to look like the source’s, a dot marks the center, and the axes are changed to right-handed ones, with a note in place. The figure with two panels is drawn as two figures, and the names of its squares are set in italics, as in the text. The paddlewheel stands upright, the water around it is left out, and the arrow along its axis is named for the field in the text, with a note in place. Cross-references to numbered examples, figures, and equations are reworded to name what they point to. Corrections with a note in place are made to the name of a form of Green’s theorem, the caption, the parameters, a limit of integration, and a reference in the example on the paraboloid, the name of a surface in an integral, the hypothesis on the field around the small disk, the axis about which the effect of the curl is largest, two statements on Faraday’s law, a function defined in two pieces, and a statement on the limit of a flux integral. A missing equal sign and parentheses in the example on the parallelogram, and the words for the surface of integration in the derivation of Faraday’s law, are corrected, and all double integrals are written with one sign. An orientation is added to the example on the parallelogram, to the exercise on a path that projects onto the unit circle, and to the exercise on a surface given parametrically, and the orientation in the question on a triangle after the example on a line integral is restated; the question on the surface shaped like a vase and the exercise on the ellipsoid and plane says from where the curve is viewed, the exercise on the sliced paraboloid says that its orientation is seen from above, and the exercise on the tilted circle names the direction in which it is traced, each with a note in place. The questions on hemispheres and on the first paraboloid of the practice say “oriented upward” for the source’s positive orientation. Each checkpoint is an interactive component; the question on the surface shown in a figure also names its boundary, and the figure stands above it. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. Where the source asks for two integrals that Stokes’ theorem makes equal, their common value is asked once. The technology marker and the instruction to use a computer algebra system are dropped, and one integral the source asks to approximate is asked exactly. The answers to the question on Faraday’s law and to the exercise on a circle of radius 4 are corrected, each with a note in place. A sentence on typing after a square root is added to a hint. Two questions are written for this page from the section’s own text. Instructions on the form of an answer, and hints for the practice exercises, are added.</small>
