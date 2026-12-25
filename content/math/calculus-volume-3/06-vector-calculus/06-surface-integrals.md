---
title: Surface Integrals
description: >-
  Parametric surfaces and their area, surface integrals of scalar-valued functions and of vector fields, oriented surfaces, and applications to mass, fluid flow, and heat flow — adapted from OpenStax Calculus Volume 3, Section 6.6.
source_section: "6.6"
weight: 6
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the parametric representations of a cylinder, a cone, and a sphere.
- Describe the surface integral of a scalar-valued function over a parametric surface.
- Use a surface integral to calculate the area of a given surface.
- Explain the meaning of an oriented surface, giving an example.
- Describe the surface integral of a vector field.
- Use surface integrals to solve applied problems.
{{< /callout >}}

We have seen that a line integral is an integral over a path in a plane or in space. However, if we wish to integrate over a surface (a two-dimensional object) rather than a path (a one-dimensional object) in space, then we need a new kind of integral that can handle integration over objects in higher dimensions. We can extend the concept of a line integral to a surface integral to allow us to perform this integration.

Surface integrals are important for the same reasons that line integrals are important. They have many applications to physics and engineering, and they allow us to develop higher dimensional versions of the Fundamental Theorem of Calculus. In particular, surface integrals allow us to generalize Green’s theorem to higher dimensions, and they appear in some important theorems we discuss in later sections.

## Parametric Surfaces

A surface integral is similar to a line integral, except the integration is done over a surface rather than a path. In this sense, surface integrals expand on our study of line integrals. Just as with line integrals, there are two kinds of surface integrals: a surface integral of a scalar-valued function and a surface integral of a vector field.

However, before we can integrate over a surface, we need to consider the surface itself. Recall that to calculate a scalar or vector line integral over curve $C,$ we first need to parameterize $C.$ In a similar way, to calculate a surface integral over surface $S,$ we need to parameterize $S.$ That is, we need a working concept of a **parameterized surface** (or a **parametric surface**), in the same way that we already have a concept of a parameterized curve.

A parameterized surface is given by a description of the form

$$\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle.$$

Notice that this parameterization involves two parameters, $u$ and $v,$ because a surface is two-dimensional, and therefore two variables are needed to trace out the surface. The parameters $u$ and $v$ vary over a region called the parameter domain, or **parameter space**—the set of points in the $uv$-plane that can be substituted into $\mathbf{r}.$ Each choice of $u$ and $v$ in the parameter domain gives a point on the surface, just as each choice of a parameter $t$ gives a point on a parameterized curve. The entire surface is created by making all possible choices of $u$ and $v$ over the parameter domain.

{{< callout type="info" >}}
**Definition.** Given a parameterization of surface $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle,$ the **parameter domain** of the parameterization is the set of points in the $uv$-plane that can be substituted into $\mathbf{r}.$
{{< /callout >}}

### Example: Parameterizing a Cylinder

Describe surface $S$ parameterized by

$$\mathbf{r}(u,v)=\langle\cos u,\sin u,v\rangle,\ -\infty<u<\infty,\ -\infty<v<\infty.$$

**Solution**

To get an idea of the shape of the surface, we first plot some points. Since the parameter domain is all of $\mathbb{R}^2,$ we can choose any value for $u$ and $v$ and plot the corresponding point. If $u=v=0,$ then $\mathbf{r}(0,0)=\langle1,0,0\rangle,$ so point $(1,0,0)$ is on $S.$ Similarly, points $\mathbf{r}(\pi,2)=(-1,0,2)$ and $\mathbf{r}\left(\tfrac{\pi}{2},4\right)=(0,1,4)$ are on $S.$

Although plotting points may give us an idea of the shape of the surface, we usually need quite a few points to see the shape. Since it is time-consuming to plot dozens or hundreds of points, we use another strategy. To visualize $S,$ we visualize two families of curves that lie on $S.$ In the first family of curves we hold $u$ constant; in the second family of curves we hold $v$ constant. This allows us to build a “skeleton” of the surface, thereby getting an idea of its shape.

First, suppose that $u$ is a constant $K.$ Then the curve traced out by the parameterization is $\langle\cos K,\sin K,v\rangle,$ which gives a vertical line that goes through point $(\cos K,\sin K,0)$ in the $xy$-plane.

*Source note:* The source gives this point as $(\cos K,\sin K,v).$ A point in the $xy$-plane has $z=0.$

Now suppose that $v$ is a constant $K.$ Then the curve traced out by the parameterization is $\langle\cos u,\sin u,K\rangle,$ which gives a circle in plane $z=K$ with radius 1 and center $(0,0,K).$

If $u$ is held constant, then we get vertical lines; if $v$ is held constant, then we get circles of radius 1 centered around the vertical line that goes through the origin. Therefore the surface traced out by the parameterization is cylinder $x^2+y^2=1$ (see the figures below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): axes x, y, and z in space with four vertical lines, parallel to the z-axis. They pass through the points (1, 0, 0), (0, 1, 0), (−1, 0, 0), and (0, −1, 0).","projection":{"x":[214,0.45],"y":[-7,1],"z":[90,0.52]},"unit":54,"axes":{"x":{"from":-2.5,"to":3.9,"tickStep":1},"y":{"from":-2.2,"to":2.4},"z":{"from":-4.5,"to":5,"tickStep":1}},"segments":[{"from":[1,0,-4.9],"to":[1,0,5.6]},{"from":[0,1,-4.9],"to":[0,1,5.6]},{"from":[-1,0,-4.9],"to":[-1,0,5.6]},{"from":[0,-1,-4.9],"to":[0,-1,5.6]}]}
{{< /apfigure >}}

*(a) Lines $\langle\cos K,\sin K,v\rangle$ for $K=0,\tfrac{\pi}{2},\pi,$ and $\tfrac{3\pi}{2}.$*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the same axes with four horizontal circles of radius 1 centered on the z-axis, one above another, at the heights z = −2, z = −1, z = 1, and z = 2.","projection":{"x":[214,0.45],"y":[-7,1],"z":[90,0.52]},"unit":54,"axes":{"x":{"from":-2.5,"to":3.9,"tickStep":1},"y":{"from":-2.2,"to":2.4},"z":{"from":-4.5,"to":5,"tickStep":1}},"circles":[{"at":[0,0,-2],"r":1,"plane":"xy"},{"at":[0,0,-1],"r":1,"plane":"xy"},{"at":[0,0,1],"r":1,"plane":"xy"},{"at":[0,0,2],"r":1,"plane":"xy"}]}
{{< /apfigure >}}

*(b) Circles $\langle\cos u,\sin u,K\rangle$ for $K=-2,-1,1,$ and $2.$*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): the four vertical lines and the four circles on one set of axes. The circles run through the lines, and together they outline a cylinder around the z-axis.","projection":{"x":[214,0.45],"y":[-7,1],"z":[90,0.52]},"unit":54,"axes":{"x":{"from":-2.5,"to":3.9,"tickStep":1},"y":{"from":-2.2,"to":2.4},"z":{"from":-4.5,"to":5,"tickStep":1}},"segments":[{"from":[1,0,-4.9],"to":[1,0,5.6]},{"from":[0,1,-4.9],"to":[0,1,5.6]},{"from":[-1,0,-4.9],"to":[-1,0,5.6]},{"from":[0,-1,-4.9],"to":[0,-1,5.6]}],"circles":[{"at":[0,0,-2],"r":1,"plane":"xy"},{"at":[0,0,-1],"r":1,"plane":"xy"},{"at":[0,0,1],"r":1,"plane":"xy"},{"at":[0,0,2],"r":1,"plane":"xy"}]}
{{< /apfigure >}}

*(c) The lines and circles together. As $u$ and $v$ vary, they describe a cylinder.*

Notice that if $x=\cos u$ and $y=\sin u,$ then $x^2+y^2=1,$ so points from $S$ do indeed lie on the cylinder. Conversely, each point on the cylinder is contained in some circle $\langle\cos u,\sin u,k\rangle$ for some $k,$ and therefore each point on the cylinder is contained in the parameterized surface (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A circular cylinder around the z-axis, ruled by vertical lines and by horizontal circles. The axes come out of its wall and its open top.","projection":{"azimuth":38,"elevation":22},"unit":62,"axes":{"x":[0,2.6],"y":[0,2.6],"z":[0,3.2]},"quadrics":[{"kind":"cylinder","r":1.3,"from":-2,"to":2.3,"mesh":[28,14]}]}
{{< /apfigure >}}

*Cylinder $x^2+y^2=r^2$ has parameterization $\mathbf{r}(u,v)=\langle r\cos u,r\sin u,v\rangle,$ $0\le u\le2\pi,$ $-\infty<v<\infty.$*

**Analysis**

Notice that if we change the parameter domain, we could get a different surface. For example, if we restricted the domain to $0\le u\le\pi,$ $0<v<6,$ then the surface would be a half-cylinder of height 6.

{{< multiplechoice
  question="Describe the surface with parameterization $\mathbf{r}(u,v)=\langle2\cos u,2\sin u,v\rangle,$ $0\le u<2\pi,$ $-\infty<v<\infty.$"
  answer="cylinder $x^2+y^2=4$"
  hint="Hold $u$ and $v$ constant, and see what kind of curves result."
>}}
cone $x^2+y^2=4z^2$
cylinder $x^2+y^2=2$
cylinder $x^2+y^2=4$
paraboloid $x^2+y^2=4z$
{{< /multiplechoice >}}

It follows from the example on parameterizing a cylinder that we can parameterize all cylinders of the form $x^2+y^2=R^2.$ If $S$ is a cylinder given by equation $x^2+y^2=R^2,$ then a parameterization of $S$ is

$$\mathbf{r}(u,v)=\langle R\cos u,R\sin u,v\rangle,\ 0\le u<2\pi,\ -\infty<v<\infty.$$

We can also find different types of surfaces given their parameterization, or we can find a parameterization when we are given a surface.

### Example: Describing a Surface

Describe surface $S$ parameterized by

$$\mathbf{r}(u,v)=\langle u\cos v,u\sin v,u^2\rangle,\ 0\le u<\infty,\ 0\le v<2\pi.$$

**Solution**

Notice that if $u$ is held constant, then the resulting curve is a circle of radius $u$ in plane $z=u^2.$ Therefore, as $u$ increases, the radius of the resulting circle increases. If $v$ is held constant, then the resulting curve is a vertical parabola. Therefore, we expect the surface to be an elliptic paraboloid. To confirm this, notice that

$$\begin{aligned}x^2+y^2&=(u\cos v)^2+(u\sin v)^2\\[4pt]&=u^2\cos^2v+u^2\sin^2v\\[4pt]&=u^2\\[4pt]&=z.\end{aligned}$$

Therefore, the surface is elliptic paraboloid $x^2+y^2=z$ (see the figures below).

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): two parabolas that open upward from the origin, one in the xz-plane and one in the yz-plane, and three horizontal circles centered on the z-axis that run through them. The higher a circle stands, the larger it is.","projection":{"azimuth":30,"elevation":16},"unit":34,"axes":{"x":{"from":-4.6,"to":5,"tickStep":1},"y":{"from":-4.6,"to":5,"tickStep":1},"z":{"from":-4.6,"to":7,"tickStep":1}},"curves":[{"x":"t","y":"0","z":"t^2","from":-2.45,"to":2.45},{"x":"0","y":"t","z":"t^2","from":-2.45,"to":2.45}],"circles":[{"at":[0,0,0.25],"r":0.5,"plane":"xy"},{"at":[0,0,1],"r":1,"plane":"xy"},{"at":[0,0,4],"r":2,"plane":"xy"}]}
{{< /apfigure >}}

*(a) Circles arise from holding $u$ constant; the vertical parabolas arise from holding $v$ constant.*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): a bowl-shaped surface, an elliptic paraboloid, that opens upward from the origin around the z-axis, cut off by a circle at its open top.","projection":{"azimuth":30,"elevation":16},"unit":34,"axes":{"x":{"from":-4.6,"to":5,"tickStep":1},"y":{"from":-4.6,"to":5,"tickStep":1},"z":{"from":-4.6,"to":7,"tickStep":1}},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"to":4,"samples":[36,12]}]}
{{< /apfigure >}}

*(b) An elliptic paraboloid results from all choices of $u$ and $v$ in the parameter domain.*

{{< multiplechoice
  question="Describe the surface parameterized by $\mathbf{r}(u,v)=\langle u\cos v,u\sin v,u\rangle,$ $-\infty<u<\infty,$ $0\le v<2\pi.$"
  answer="cone $x^2+y^2=z^2$"
  hint="Hold $u$ constant and see what kind of curves result. Imagine what happens as $u$ increases or decreases."
>}}
paraboloid $x^2+y^2=z$
cone $x^2+y^2=z^2$
sphere $x^2+y^2+z^2=1$
cylinder $x^2+y^2=1$
{{< /multiplechoice >}}

### Example: Finding a Parameterization

Give a parameterization of the cone $x^2+y^2=z^2$ lying on or above the plane $z=-2.$

**Solution**

The horizontal cross-section of the cone at height $z=u$ is circle $x^2+y^2=u^2.$ Therefore, a point on the cone at height $u$ has coordinates $(u\cos v,u\sin v,u)$ for angle $v.$ Hence, a parameterization of the cone is $\mathbf{r}(u,v)=\langle u\cos v,u\sin v,u\rangle.$ Since we are not interested in the entire cone, only the portion on or above plane $z=-2,$ the parameter domain is given by $-2\le u<\infty,$ $0\le v<2\pi$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A double cone around the z-axis with its vertex at the origin. The upper part opens upward and the lower part opens downward, to the same size.","projection":{"azimuth":35,"elevation":18},"unit":46,"axes":{"x":[-2,3.4],"y":[-2,3.4],"z":[-3,3.2]},"quadrics":[{"kind":"cone","a":1,"b":1,"from":-2,"to":2,"mesh":[28,12]}]}
{{< /apfigure >}}

*Cone $x^2+y^2=z^2$ has parameterization $\mathbf{r}(u,v)=\langle u\cos v,u\sin v,u\rangle,$ $-\infty<u<\infty,$ $0\le v\le2\pi.$*

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Give a parameterization for the portion of cone $x^2+y^2=z^2$ lying in the first octant, with $u$ the distance from the $z$-axis and $v$ the polar angle. Enter $\mathbf{r}(u,v)$ as a vector."
  answer="\langle u\cos(v),u\sin(v),u\rangle"
  hint="Consider the parameter domain for this surface."
>}}

We have discussed parameterizations of various surfaces, but two important types of surfaces need a separate discussion: spheres and graphs of two-variable functions. To parameterize a sphere, it is easiest to use spherical coordinates. The sphere of radius $\rho$ centered at the origin is given by the parameterization

$$\begin{aligned}\mathbf{r}(\phi,\theta)&=\langle\rho\cos\theta\sin\phi,\rho\sin\theta\sin\phi,\rho\cos\phi\rangle,\\[4pt]&\quad0\le\theta\le2\pi,\ 0\le\phi\le\pi.\end{aligned}$$

The idea of this parameterization is that as $\phi$ sweeps downward from the positive $z$-axis, a circle of radius $\rho\sin\phi$ is traced out by letting $\theta$ run from 0 to $2\pi.$ To see this, let $\phi$ be fixed. Then

$$\begin{aligned}x^2+y^2&=(\rho\cos\theta\sin\phi)^2+(\rho\sin\theta\sin\phi)^2\\[4pt]&=\rho^2\sin^2\phi(\cos^2\theta+\sin^2\theta)\\[4pt]&=\rho^2\sin^2\phi\\[4pt]&=(\rho\sin\phi)^2.\end{aligned}$$

This results in the desired circle (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere centered at the origin, with the disk where it meets the xy-plane. A radius of the disk along the y-axis is labeled ρ, and the angle between the x-axis and the y-axis is labeled θ.","projection":{"azimuth":32,"elevation":17},"unit":66,"axes":{"x":{"from":0,"to":3.4,"hidden":"show"},"y":{"from":0,"to":2.9,"hidden":"show"},"z":{"from":0,"to":2.8,"hidden":"show"}},"quadrics":[{"kind":"sphere","r":2,"opaque":"glass","fill":0.07,"mesh":[24,16],"samples":[36,18]}],"circles":[{"r":2,"plane":"xy","fill":0.14}],"texts":[{"at":[0,0,0],"text":"θ","italic":true,"dx":2,"dy":17,"anchor":"middle"},{"at":[0,1.15,0],"text":"ρ","italic":true,"dy":-7,"anchor":"middle"}]}
{{< /apfigure >}}

*The sphere of radius $\rho$ has parameterization $\mathbf{r}(\phi,\theta)=\langle\rho\cos\theta\sin\phi,\rho\sin\theta\sin\phi,\rho\cos\phi\rangle,$ $0\le\theta\le2\pi,$ $0\le\phi\le\pi.$*

Finally, to parameterize the graph of a two-variable function, we first let $z=f(x,y)$ be a function of two variables. The simplest parameterization of the graph of $f$ is $\mathbf{r}(x,y)=\langle x,y,f(x,y)\rangle,$ where $x$ and $y$ vary over the domain of $f$ (see the figure below). For example, the graph of $f(x,y)=x^2y$ can be parameterized by $\mathbf{r}(x,y)=\langle x,y,x^2y\rangle,$ where the parameters $x$ and $y$ vary over the domain of $f.$ If we only care about a piece of the graph of $f$—say, the piece of the graph over rectangle $[1,3]\times[2,5]$—then we can restrict the parameter domain to give this piece of the surface:

$$\mathbf{r}(x,y)=\langle x,y,x^2y\rangle,\ 1\le x\le3,\ 2\le y\le5.$$

Similarly, if $S$ is a surface given by equation $x=g(y,z)$ or equation $y=h(x,z),$ then a parameterization of $S$ is $\mathbf{r}(y,z)=\langle g(y,z),y,z\rangle$ or $\mathbf{r}(x,z)=\langle x,h(x,z),z\rangle,$ respectively. For example, the graph of paraboloid $2y=x^2+z^2$ can be parameterized by $\mathbf{r}(x,z)=\left\langle x,\tfrac{x^2+z^2}{2},z\right\rangle,$ $-\infty<x<\infty,$ $-\infty<z<\infty.$ Notice that we do not need to vary over the entire domain of $y$ because $x$ and $z$ are squared.

*Source note:* The source has $x$ and $z$ run from $0$ to $\infty.$ That gives only a quarter of the paraboloid.

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface above a rectangle in the xy-plane. It arches along its edges and droops deep at its corners. A dashed vertical segment joins a point (x, y) of the rectangle to the point of the surface straight above it, labeled z = f(x, y).","projection":{"x":[221,0.9],"y":[-16,1],"z":[90,1]},"unit":52,"axes":{"x":[0,4.4],"y":[0,5.8],"z":[0,5.6]},"surfaces":[{"x":"2.3+1.3u","y":"3+2v","z":"4.2-0.12v^2-2.1u^2*v^2-0.3u*cos(3v)+0.12*sin(4v)+0.08*(1-u)*(1-v)","u":[-1,1],"v":[-1,1],"mesh":[14,20],"samples":[14,20]}],"polygons":[{"points":[[1,1,0],[3.6,1,0],[3.6,5,0],[1,5,0]],"fill":0.12}],"segments":[{"from":[2.6,1.7,0],"to":[2.6,1.7,4.1674],"dashed":true,"width":"thin","hidden":"show"}],"points":[{"at":[2.6,1.7,0],"label":"(\\mathit{x}, \\mathit{y})","labelOffset":[8,5]},{"at":[2.6,1.7,4.1674]}],"texts":[{"at":[2.6,1.7,4.1674],"text":"\\mathit{z} = \\mathit{f}(\\mathit{x}, \\mathit{y})","dx":-52,"dy":4,"anchor":"end"}]}
{{< /apfigure >}}

*The simplest parameterization of the graph of a function is $\mathbf{r}(x,y)=\langle x,y,f(x,y)\rangle.$*

Let’s now generalize the notions of smoothness and regularity to a parametric surface. Recall that curve parameterization $\mathbf{r}(t),$ $a\le t\le b$ is regular if $\mathbf{r}'(t)\ne\mathbf{0}$ for all $t$ in $[a,b].$ For a curve, this condition ensures that the image of $\mathbf{r}$ really is a curve, and not just a point. For example, consider curve parameterization $\mathbf{r}(t)=\langle1,2\rangle,$ $0\le t\le5.$ The image of this parameterization is simply point $(1,2),$ which is not a curve. Notice also that $\mathbf{r}'(t)=\mathbf{0}.$ The fact that the derivative is the zero vector indicates we are not actually looking at a curve.

Analogously, we would like a notion of regularity for surfaces so that a surface parameterization really does trace out a surface. To motivate the definition of regularity of a surface parameterization, consider parameterization

$$\mathbf{r}(u,v)=\langle0,\cos v,1\rangle,\ 0\le u\le1,\ 0\le v\le\pi.$$

Although this parameterization appears to be the parameterization of a surface, notice that the image is actually a line segment (see the figure below). How could we avoid parameterizations such as this? Parameterizations that do not give an actual surface? Notice that $\mathbf{r}_u=\langle0,0,0\rangle$ and $\mathbf{r}_v=\langle0,-\sin v,0\rangle,$ and the corresponding cross product is zero. The analog of the condition $\mathbf{r}'(t)\ne\mathbf{0}$ is that $\mathbf{r}_u\times\mathbf{r}_v$ is not zero for any point $(u,v)$ in the parameter domain, which is a regular parameterization.

{{< apfigure kind="space" >}}
{"ariaLabel":"Axes x, y, and z in space with a tick at every unit. A short line segment, parallel to the y-axis, crosses the z-axis at z = 1. It runs from y = −1 to y = 1.","projection":{"azimuth":56,"elevation":17},"unit":32,"axes":{"x":{"from":-4.5,"to":5.3,"tickStep":1,"tickTo":4},"y":{"from":-4.5,"to":5.3,"tickStep":1,"tickTo":4},"z":{"from":-4.5,"to":5.3,"tickStep":1,"tickTo":4}},"segments":[{"from":[0,-1,1],"to":[0,1,1],"width":"heavy"}]}
{{< /apfigure >}}

*The image of parameterization $\mathbf{r}(u,v)=\langle0,\cos v,1\rangle,$ $0\le u\le1,$ $0\le v\le\pi$ is a line segment.*

*Source note:* The source calls this image a line. Since $\cos v$ runs only from $-1$ to $1,$ it is a segment. The source also writes the condition on the curve as $\mathbf{r}'(t)=0.$ The condition for a regular curve, given above, is that $\mathbf{r}'(t)$ is not zero.

{{< callout type="info" >}}
**Definition.** A surface parameterization $\mathbf{r}(u,v)$ is a **regular parameterization** if the partial derivatives $\mathbf{r}_u$ and $\mathbf{r}_v$ exist and satisfy $\mathbf{r}_u(u,v)\times\mathbf{r}_v(u,v)\ne\mathbf{0}$ at every point $(u,v)$ in the parameter domain.
{{< /callout >}}

If parameterization $\mathbf{r}$ is regular, then the image of $\mathbf{r}$ is a two-dimensional object, as a surface should be. Throughout this chapter, parameterizations $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ are assumed to be regular.

Recall that curve parameterization $\mathbf{r}(t),$ $a\le t\le b$ is smooth if $\mathbf{r}'(t)$ is continuous and $\mathbf{r}'(t)\ne\mathbf{0}$ for all $t$ in $[a,b].$ Informally, a curve parameterization is smooth if the resulting curve has no sharp corners. The definition of a smooth surface parameterization is similar. Informally, a surface parameterization is **smooth** if the resulting surface has no sharp corners.

{{< callout type="info" >}}
**Definition.** A regular surface parameterization $\mathbf{r}(u,v)$ is **smooth** if $\mathbf{r}_u$ and $\mathbf{r}_v$ are continuous throughout the parameter domain.
{{< /callout >}}

A surface may also be **piecewise smooth** if it has smooth faces but also has locations where the directional derivatives do not exist.

### Example: Identifying Smooth and Nonsmooth Surfaces

Which of the figures below is smooth?

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): a torus, the surface of a ring, ruled by circles around the tube and circles around the hole. It has no corner or edge.","projection":{"azimuth":20,"elevation":44},"unit":50,"surfaces":[{"x":"(2+cos(v))*cos(u)","y":"(2+cos(v))*sin(u)","z":"sin(v)","u":[0,"2pi"],"v":[0,"2pi"],"mesh":[20,10],"samples":[40,20]}]}
{{< /apfigure >}}

*(a) This surface is smooth.*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): a pyramid with a square base. Its four triangular sides meet in sharp edges and at a point at the top.","projection":{"azimuth":28,"elevation":20},"unit":100,"polygons":[{"points":[[1,-1,0],[1,1,0],[-1,1,0],[-1,-1,0]],"fill":0.1,"opaque":"glass"},{"points":[[1,-1,0],[1,1,0],[0,0,2.1]],"fill":0.1,"opaque":"glass"},{"points":[[1,1,0],[-1,1,0],[0,0,2.1]],"fill":0.1,"opaque":"glass"},{"points":[[-1,1,0],[-1,-1,0],[0,0,2.1]],"fill":0.1,"opaque":"glass"},{"points":[[-1,-1,0],[1,-1,0],[0,0,2.1]],"fill":0.1,"opaque":"glass"}]}
{{< /apfigure >}}

*(b) This surface is piecewise smooth.*

**Solution**

The surface in figure (a) can be parameterized by

$$\begin{aligned}\mathbf{r}(u,v)&=\langle(2+\cos v)\cos u,(2+\cos v)\sin u,\sin v\rangle,\\[4pt]&\quad0\le u<2\pi,\ 0\le v<2\pi\end{aligned}$$

(we can use technology to verify). Notice that vectors

$$\begin{aligned}\mathbf{r}_u&=\langle-(2+\cos v)\sin u,(2+\cos v)\cos u,0\rangle\quad\text{and}\\[4pt]\mathbf{r}_v&=\langle-\sin v\cos u,-\sin v\sin u,\cos v\rangle\end{aligned}$$

exist for any choice of $u$ and $v$ in the parameter domain, and

$$\begin{aligned}\mathbf{r}_u\times\mathbf{r}_v&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]-(2+\cos v)\sin u&(2+\cos v)\cos u&0\\[4pt]-\sin v\cos u&-\sin v\sin u&\cos v\end{vmatrix}\\[4pt]&=[(2+\cos v)\cos u\cos v]\,\mathbf{i}+[(2+\cos v)\sin u\cos v]\,\mathbf{j}\\[4pt]&\quad+[(2+\cos v)\sin v\sin^2u+(2+\cos v)\sin v\cos^2u]\,\mathbf{k}\\[4pt]&=[(2+\cos v)\cos u\cos v]\,\mathbf{i}+[(2+\cos v)\sin u\cos v]\,\mathbf{j}\\[4pt]&\quad+[(2+\cos v)\sin v]\,\mathbf{k}.\end{aligned}$$

The $\mathbf{k}$ component of this vector is zero only if $v=0$ or $v=\pi.$ If $v=0$ or $v=\pi,$ then the only choices for $u$ that make the $\mathbf{j}$ component zero are $u=0$ or $u=\pi.$ But, these choices of $u$ do not make the $\mathbf{i}$ component zero. Therefore, $\mathbf{r}_u\times\mathbf{r}_v$ is not zero for any choice of $u$ and $v$ in the parameter domain, and the parameterization is smooth. Notice that the corresponding surface has no sharp corners.

In the pyramid in figure (b), the sharpness of the corners ensures that directional derivatives do not exist at those locations. Therefore, the pyramid has no smooth parameterization. However, the pyramid consists of five smooth faces, and thus this surface is piecewise smooth.

{{< multiplechoice
  question="Is the surface parameterization $\mathbf{r}(u,v)=\langle u^{2v},v+1,\sin u\rangle,$ $0\le u\le2,$ $0\le v\le3$ smooth?"
  answer="no"
  hint="Investigate the cross product $\mathbf{r}_u\times\mathbf{r}_v.$"
>}}
yes
no
{{< /multiplechoice >}}

*Source note:* The source’s printed answer to this checkpoint does not agree with the definitions above. The answer checked here follows them.

## Surface Area of a Parametric Surface

Our goal is to define a surface integral, and as a first step we have examined how to parameterize a surface. The second step is to define the surface area of a parametric surface. The notation needed to develop this definition is used throughout the rest of this chapter.

Let $S$ be a surface with parameterization $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ over some parameter domain $D.$ We assume here and throughout that the surface parameterization $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ is continuously differentiable—meaning, each component function has continuous partial derivatives. Assume for the sake of simplicity that $D$ is a rectangle (although the following material can be extended to handle nonrectangular parameter domains). Divide rectangle $D$ into subrectangles $D_{ij}$ with horizontal width $\Delta u$ and vertical length $\Delta v.$ Suppose that $i$ ranges from 1 to $m$ and $j$ ranges from 1 to $n$ so that $D$ is subdivided into $mn$ rectangles. This division of $D$ into subrectangles gives a corresponding division of surface $S$ into pieces $S_{ij}.$ Choose point $P_{ij}$ in each piece $S_{ij}.$ Point $P_{ij}$ corresponds to point $(u_i,v_j)$ in the parameter domain.

Note that we can form a grid with lines that are parallel to the $u$-axis and the $v$-axis in the $uv$-plane. These grid lines correspond to a set of **grid curves** on surface $S$ that is parameterized by $\mathbf{r}(u,v).$ Without loss of generality, we assume that $P_{ij}$ is located at the corner of two grid curves, as in the figures below. If we think of $\mathbf{r}$ as a mapping from the $uv$-plane to $\mathbb{R}^3,$ the grid curves are the image of the grid lines under $\mathbf{r}.$ To be precise, consider the grid lines that go through point $(u_i,v_j).$ One line is given by $u=u_i;$ the other is given by $v=v_j.$ In the first grid line, the horizontal component is held constant, yielding a vertical line through $(u_i,v_j).$ In the second grid line, the vertical component is held constant, yielding a horizontal line through $(u_i,v_j).$ The corresponding grid curves are $\mathbf{r}(u_i,v)$ and $\mathbf{r}(u,v_j),$ and these curves intersect at point $P_{ij}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the uv-plane with a rectangle ruled into nine columns and five rows. One small rectangle, in the fourth column from the left and the third row from the bottom, is shaded and labeled D sub ij. It is Δu wide and Δv high. The point at its lower left corner is labeled (u sub i, v sub j).","xMin":0,"xMax":11.4,"yMin":0,"yMax":9,"unit":30,"grid":false,"xLabel":"u","yLabel":"v","segments":[{"from":[2,2],"to":[2,7],"faint":true},{"from":[3,2],"to":[3,7],"faint":true},{"from":[4,2],"to":[4,7],"faint":true},{"from":[5,2],"to":[5,7],"faint":true},{"from":[6,2],"to":[6,7],"faint":true},{"from":[7,2],"to":[7,7],"faint":true},{"from":[8,2],"to":[8,7],"faint":true},{"from":[9,2],"to":[9,7],"faint":true},{"from":[1,3],"to":[10,3],"faint":true},{"from":[1,4],"to":[10,4],"faint":true},{"from":[1,5],"to":[10,5],"faint":true},{"from":[1,6],"to":[10,6],"faint":true},{"from":[4.5,7.9],"to":[4.5,4.75],"arrows":"end"},{"from":[3,1.25],"to":[3.93,3.8],"arrows":"end"}],"polylines":[{"through":[[1,2],[10,2],[10,7],[1,7],[1,2]]},{"through":[[4,4],[5,4],[5,5],[4,5],[4,4]]},{"through":[[4,3.8],[4,3.65],[5,3.65],[5,3.8]]},{"through":[[5.2,4],[5.35,4],[5.35,5],[5.2,5]]}],"areas":[{"top":7,"bottom":2,"from":1,"to":10},{"top":5,"bottom":4,"from":4,"to":5}],"points":[{"at":[4,4]}],"texts":[{"at":[4.5,8.15],"text":"D_{ij}","italic":true,"anchor":"middle"},{"at":[4.5,3.1],"text":"Δ\\mathit{u}","anchor":"middle"},{"at":[5.5,4.35],"text":"Δ\\mathit{v}"},{"at":[2.9,0.75],"text":"(\\mathit{u}_{\\mathit{i}}, \\mathit{v}_{\\mathit{j}})","anchor":"middle"},{"at":[0,0],"text":"0","dx":-7,"dy":14,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The parameter domain*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): a curved surface above the xy-plane in space, ruled by nine columns and five rows of curved pieces. The piece in the fourth column and the third row is shaded and labeled S sub ij. The point at its corner is labeled P sub ij.","projection":{"x":[222,0.6],"y":[-6,1],"z":[90,1]},"unit":52,"axes":{"x":[0,3.4],"y":[0,6],"z":[0,4.7]},"surfaces":[{"x":"3.2-2.2*v/5+0.35*sin(pi*u/9)","y":"0.5+4.7*u/9+0.35*v/5","z":"1.0+2.3*sin(pi*(0.12+0.8*u/9))+0.75*v/5","u":[0,9],"v":[0,5],"mesh":[9,5],"samples":[27,10]},{"x":"3.2-2.2*v/5+0.35*sin(pi*u/9)","y":"0.5+4.7*u/9+0.35*v/5","z":"1.0+2.3*sin(pi*(0.12+0.8*u/9))+0.75*v/5","u":[3,4],"v":[2,3],"fill":0.35,"samples":[3,2]}],"points":[{"at":[2.6231,2.2067,3.4557]}],"texts":[{"at":[2.6231,2.2067,3.4557],"text":"P_{ij}","italic":true,"dx":-6,"dy":17,"anchor":"end"},{"at":[2.4447,2.7639,3.6682],"text":"S_{ij}","italic":true,"dx":7,"dy":4},{"at":[0,0,0],"text":"0","dx":-8,"dy":-3,"anchor":"end"}]}
{{< /apfigure >}}

*(b) Grid lines on a parameter domain correspond to grid curves on a surface.*

*Source note:* The source writes the equations of the two grid lines with $x$ and $y.$ The coordinates of the parameter domain are $u$ and $v.$

Now consider the vectors that are tangent to these grid curves. For grid curve $\mathbf{r}(u_i,v),$ the tangent vector at $P_{ij}$ is

$$\mathbf{t}_v(P_{ij})=\mathbf{r}_v(u_i,v_j)=\langle x_v(u_i,v_j),y_v(u_i,v_j),z_v(u_i,v_j)\rangle.$$

For grid curve $\mathbf{r}(u,v_j),$ the tangent vector at $P_{ij}$ is

$$\mathbf{t}_u(P_{ij})=\mathbf{r}_u(u_i,v_j)=\langle x_u(u_i,v_j),y_u(u_i,v_j),z_u(u_i,v_j)\rangle.$$

If vector $\mathbf{N}=\mathbf{t}_u(P_{ij})\times\mathbf{t}_v(P_{ij})$ exists and is not zero, then the tangent plane at $P_{ij}$ exists (see the figures below). If piece $S_{ij}$ is small enough, then the tangent plane at point $P_{ij}$ is a good approximation of piece $S_{ij}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the uv-plane with a square in its first quadrant, ruled by grid lines. The vertical line u = u sub 0 and the horizontal line v = v sub 0 are drawn heavier and cross at a marked point.","xMin":0,"xMax":11.6,"yMin":0,"yMax":11.6,"unit":22,"grid":false,"xLabel":"u","yLabel":"v","segments":[{"from":[1,0],"to":[1,10],"faint":true},{"from":[2,0],"to":[2,10],"faint":true},{"from":[3,0],"to":[3,10],"faint":true},{"from":[5,0],"to":[5,10],"faint":true},{"from":[6,0],"to":[6,10],"faint":true},{"from":[7,0],"to":[7,10],"faint":true},{"from":[8,0],"to":[8,10],"faint":true},{"from":[9,0],"to":[9,10],"faint":true},{"from":[0,1],"to":[10,1],"faint":true},{"from":[0,2],"to":[10,2],"faint":true},{"from":[0,3],"to":[10,3],"faint":true},{"from":[0,5],"to":[10,5],"faint":true},{"from":[0,6],"to":[10,6],"faint":true},{"from":[0,7],"to":[10,7],"faint":true},{"from":[0,8],"to":[10,8],"faint":true},{"from":[0,9],"to":[10,9],"faint":true},{"from":[4,0],"to":[4,10]},{"from":[0,4],"to":[10,4]}],"polylines":[{"through":[[0,10],[10,10],[10,0]]}],"areas":[{"top":10,"bottom":0,"from":0,"to":10}],"points":[{"at":[4,4]}],"xMarks":[{"at":4,"label":"u_{0}"}],"yMarks":[{"at":4,"label":"v_{0}"}],"texts":[{"at":[0,0],"text":"0","dx":-7,"dy":14,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The parameter domain*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): a wavy surface in space with two curves on it that cross at a point P: r(u, v sub 0) and r(u sub 0, v). Three arrows start at P. The arrow t sub u is tangent to the first curve, t sub v is tangent to the second, and N stands perpendicular to the surface.","projection":{"azimuth":-62,"elevation":32},"unit":112,"surfaces":[{"x":"u","y":"v","z":"-0.2*sin(2u)-0.18*sin(2v)","u":[-1.2,1.2],"v":[-1.2,1.2],"mesh":[8,8],"samples":[16,16]}],"curves":[{"x":"t","y":"0","z":"-0.2*sin(2t)","from":-1.2,"to":1.2},{"x":"0","y":"t","z":"-0.18*sin(2t)","from":-1.2,"to":1.2}],"vectors":[{"from":[0,0,0],"to":[0.6,0,-0.24],"label":"\\mathbf{t}_{\\mathit{u}}","labelAt":1,"bold":false,"labelOffset":[-8,17],"hidden":"show"},{"from":[0,0,0],"to":[0,0.8,-0.288],"label":"\\mathbf{t}_{\\mathit{v}}","labelAt":1,"bold":false,"labelOffset":[8,0],"hidden":"show"},{"from":[0,0,0],"to":[0.2,0.18,0.5],"label":"N","labelAt":1,"labelOffset":[-6,-6],"hidden":"show"}],"points":[{"at":[0,0,0],"label":"P","italic":true,"labelOffset":[-7,16]}],"texts":[{"at":[-1.2,0,0.1351],"text":"\\mathbf{r}(\\mathit{u}, \\mathit{v}_{0})","dx":-12,"dy":-4,"anchor":"end"},{"at":[0,-1.2,0.1216],"text":"\\mathbf{r}(\\mathit{u}_{0}, \\mathit{v})","dx":-18,"dy":18,"anchor":"middle"}]}
{{< /apfigure >}}

*(b) If the cross product of vectors $\mathbf{t}_u$ and $\mathbf{t}_v$ exists and is not zero, then there is a tangent plane.*

The tangent plane at $P_{ij}$ contains vectors $\mathbf{t}_u(P_{ij})$ and $\mathbf{t}_v(P_{ij}),$ and therefore the parallelogram spanned by $\mathbf{t}_u(P_{ij})$ and $\mathbf{t}_v(P_{ij})$ is in the tangent plane. Since the original rectangle in the $uv$-plane corresponding to $S_{ij}$ has width $\Delta u$ and length $\Delta v,$ the parallelogram that we use to approximate $S_{ij}$ is the parallelogram spanned by $\Delta u\,\mathbf{t}_u(P_{ij})$ and $\Delta v\,\mathbf{t}_v(P_{ij}).$ In other words, we scale the tangent vectors by the constants $\Delta u$ and $\Delta v$ to match the scale of the original division of rectangles in the parameter domain. Therefore, the area of the parallelogram used to approximate the area of $S_{ij}$ is

$$\begin{aligned}\Delta S_{ij}&\approx\lVert(\Delta u\,\mathbf{t}_u(P_{ij}))\times(\Delta v\,\mathbf{t}_v(P_{ij}))\rVert\\[4pt]&=\lVert\mathbf{t}_u(P_{ij})\times\mathbf{t}_v(P_{ij})\rVert\,\Delta u\,\Delta v.\end{aligned}$$

Varying point $P_{ij}$ over all pieces $S_{ij}$ and the previous approximation leads to the following definition of surface area of a parametric surface (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A small curved piece of a surface, labeled S sub ij, with a corner at the point P sub ij. Two arrows start at P sub ij along the edges of the piece, tangent to it: t sub u Δu and t sub v Δv. Dashed segments complete a parallelogram on the two arrows. The curved piece bends away below the parallelogram.","projection":{"azimuth":-35,"elevation":22},"unit":112,"surfaces":[{"x":"u","y":"v","z":"-0.17u^2-0.15v^2","u":[0,1.6],"v":[0,1.6],"samples":[16,16]}],"vectors":[{"from":[0,0,0],"to":[1.6,0,0],"label":"\\mathbf{t}_{\\mathit{u}} Δ\\mathit{u}","labelAt":1,"bold":false,"labelOffset":[12,17],"hidden":"show"},{"from":[0,0,0],"to":[0,1.6,0],"label":"\\mathbf{t}_{\\mathit{v}} Δ\\mathit{v}","labelAt":1,"bold":false,"labelOffset":[4,-13],"hidden":"show"}],"segments":[{"from":[1.6,0,0],"to":[1.6,1.6,0],"dashed":true},{"from":[0,1.6,0],"to":[1.6,1.6,0],"dashed":true}],"texts":[{"at":[0,0,0],"text":"P_{ij}","italic":true,"dx":-8,"dy":5,"anchor":"end"},{"at":[1.2,1.05,-0.41],"text":"S_{ij}","italic":true,"anchor":"middle","dy":5}]}
{{< /apfigure >}}

*The parallelogram spanned by $\Delta u\,\mathbf{t}_u$ and $\Delta v\,\mathbf{t}_v$ approximates the piece of surface $S_{ij}.$*

*Source note:* The source’s caption leaves out the factors $\Delta u$ and $\Delta v,$ which the text and the labels of the drawing have.

{{< callout type="info" >}}
**Definition.** Let $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ with parameter domain $D$ be a smooth parameterization of surface $S.$ Furthermore, assume that $S$ is traced out only once as $(u,v)$ varies over $D.$ The **surface area** of $S$ is

$$\iint_D\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA,$$

where $\mathbf{t}_u=\left\langle\tfrac{\partial x}{\partial u},\tfrac{\partial y}{\partial u},\tfrac{\partial z}{\partial u}\right\rangle$ and $\mathbf{t}_v=\left\langle\tfrac{\partial x}{\partial v},\tfrac{\partial y}{\partial v},\tfrac{\partial z}{\partial v}\right\rangle$ and all partial derivatives are continuous.
{{< /callout >}}

### Example: Calculating Surface Area

Calculate the lateral surface area (the area of the “side,” not including the base) of the right circular cone with height $h$ and radius $r.$

**Solution**

Before calculating the surface area of this cone using the surface area formula, we need a parameterization. We assume this cone is in $\mathbb{R}^3$ with its vertex at the origin (see the figure below). To obtain a parameterization, let $\alpha$ be the angle that is swept out by starting at the positive $z$-axis and ending at the cone, and let $k=\tan\alpha.$ For a height value $v$ with $0\le v\le h,$ the radius of the circle formed by intersecting the cone with plane $z=v$ is $kv.$ Therefore, a parameterization of this cone is

$$\mathbf{s}(u,v)=\langle kv\cos u,kv\sin u,v\rangle,\ 0\le u<2\pi,\ 0\le v\le h.$$

The idea behind this parameterization is that for a fixed $v$ value, the circle swept out by letting $u$ vary is the circle at height $v$ and radius $kv.$ As $v$ increases, the parameterization sweeps out a “stack” of circles, resulting in the desired cone.

{{< apfigure kind="space" >}}
{"ariaLabel":"A cone that opens upward around the z-axis with its vertex at the origin. The angle at the vertex from the z-axis to the side of the cone is labeled α, and k = tan α.","projection":{"azimuth":40,"elevation":18},"unit":62,"axes":{"x":[0,2.2],"y":[0,2.2],"z":[0,4.4]},"quadrics":[{"kind":"cone","a":0.42,"b":0.42,"from":0,"to":3.2}],"angles":[{"from":[0,0,1],"to":[-0.2235,0.3556,1.0],"r":1.25,"label":"α","labelOffset":[1,-8]}],"texts":[{"at":[0,0,1.1],"text":"\\mathit{k} = tan \\mathit{α}","dx":52,"dy":6}]}
{{< /apfigure >}}

*The right circular cone with radius $r=kh$ and height $h$ has parameterization $\mathbf{s}(u,v)=\langle kv\cos u,kv\sin u,v\rangle,$ $0\le u<2\pi,$ $0\le v\le h.$*

With a parameterization in hand, we can calculate the surface area of the cone using the surface area formula. The tangent vectors are $\mathbf{t}_u=\langle-kv\sin u,kv\cos u,0\rangle$ and $\mathbf{t}_v=\langle k\cos u,k\sin u,1\rangle.$ Therefore,

$$\begin{aligned}\mathbf{t}_u\times\mathbf{t}_v&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]-kv\sin u&kv\cos u&0\\[4pt]k\cos u&k\sin u&1\end{vmatrix}\\[4pt]&=\langle kv\cos u,kv\sin u,-k^2v\sin^2u-k^2v\cos^2u\rangle\\[4pt]&=\langle kv\cos u,kv\sin u,-k^2v\rangle.\end{aligned}$$

The magnitude of this vector is

$$\begin{aligned}\lVert\langle kv\cos u,kv\sin u,-k^2v\rangle\rVert&=\sqrt{k^2v^2\cos^2u+k^2v^2\sin^2u+k^4v^2}\\[4pt]&=\sqrt{k^2v^2+k^4v^2}\\[4pt]&=kv\sqrt{1+k^2}.\end{aligned}$$

By the surface area formula, the surface area of the cone is

$$\begin{aligned}\iint_D\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA&=\int_0^h\int_0^{2\pi}kv\sqrt{1+k^2}\,du\,dv\\[4pt]&=2\pi k\sqrt{1+k^2}\int_0^hv\,dv\\[4pt]&=2\pi k\sqrt{1+k^2}\left[\tfrac{v^2}{2}\right]_0^h\\[4pt]&=\pi kh^2\sqrt{1+k^2}.\end{aligned}$$

Since $k=\tan\alpha=r/h,$

$$\begin{aligned}\pi kh^2\sqrt{1+k^2}&=\pi\tfrac{r}{h}h^2\sqrt{1+\tfrac{r^2}{h^2}}\\[4pt]&=\pi rh\sqrt{1+\tfrac{r^2}{h^2}}\\[4pt]&=\pi r\sqrt{h^2+h^2\left(\tfrac{r^2}{h^2}\right)}\\[4pt]&=\pi r\sqrt{h^2+r^2}.\end{aligned}$$

Therefore, the lateral surface area of the cone is $\pi r\sqrt{h^2+r^2}.$

**Analysis**

The surface area of a right circular cone with radius $r$ and height $h$ is usually given as $\pi r^2+\pi r\sqrt{h^2+r^2}.$ The reason for this is that the circular base is included as part of the cone, and therefore the area of the base $\pi r^2$ is added to the lateral surface area $\pi r\sqrt{h^2+r^2}$ that we found.

{{< fillin
  question="Find the surface area of the surface with parameterization $\mathbf{r}(u,v)=\langle u+v,u^2,2v\rangle,$ $0\le u\le3,$ $0\le v\le2.$ Round to two decimal places."
  answer="43.02"
  answerForm="decimal"
  hint="Use the surface area formula above."
>}}

### Example: Calculating Surface Area

Show that the surface area of the sphere $x^2+y^2+z^2=r^2$ is $4\pi r^2.$

**Solution**

The sphere has parameterization

$$\begin{aligned}&\langle r\cos\theta\sin\phi,r\sin\theta\sin\phi,r\cos\phi\rangle,\\[4pt]&\quad0\le\theta<2\pi,\ 0\le\phi\le\pi.\end{aligned}$$

The tangent vectors are

$$\begin{aligned}\mathbf{t}_{\theta}&=\langle-r\sin\theta\sin\phi,r\cos\theta\sin\phi,0\rangle\quad\text{and}\\[4pt]\mathbf{t}_{\phi}&=\langle r\cos\theta\cos\phi,r\sin\theta\cos\phi,-r\sin\phi\rangle.\end{aligned}$$

Therefore,

$$\begin{aligned}\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}&=\langle r^2\cos\theta\sin^2\phi,r^2\sin\theta\sin^2\phi,\\[4pt]&\qquad r^2\sin^2\theta\sin\phi\cos\phi+r^2\cos^2\theta\sin\phi\cos\phi\rangle\\[4pt]&=\langle r^2\cos\theta\sin^2\phi,r^2\sin\theta\sin^2\phi,r^2\sin\phi\cos\phi\rangle.\end{aligned}$$

Now,

$$\begin{aligned}\lVert\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}\rVert&=\sqrt{r^4\sin^4\phi\cos^2\theta+r^4\sin^4\phi\sin^2\theta+r^4\sin^2\phi\cos^2\phi}\\[4pt]&=\sqrt{r^4\sin^4\phi+r^4\sin^2\phi\cos^2\phi}\\[4pt]&=r^2\sqrt{\sin^2\phi}\\[4pt]&=r^2\sin\phi.\end{aligned}$$

Notice that $\sin\phi\ge0$ on the parameter domain because $0\le\phi\le\pi,$ and this justifies equation $\sqrt{\sin^2\phi}=\sin\phi.$ The surface area of the sphere is

$$\int_0^{2\pi}\int_0^{\pi}r^2\sin\phi\,d\phi\,d\theta=r^2\int_0^{2\pi}2\,d\theta=4\pi r^2.$$

We have derived the familiar formula for the surface area of a sphere using surface integrals.

{{< fillin
  question="The surface area of cylinder $x^2+y^2=r^2,$ $0\le z\le h$ is $2\pi rh.$ Notice that this cylinder does not include the top and bottom circles. To show this, take the parameterization $\mathbf{r}(u,v)=\langle r\cos u,r\sin u,v\rangle,$ $0\le u\le2\pi,$ $0\le v\le h.$ With $r>0,$ find $\lVert\mathbf{r}_u\times\mathbf{r}_v\rVert,$ the function that is integrated over the parameter domain."
  answer="r"
  accept="|r|"
  hint="Use the standard parameterization of a cylinder and follow the previous example."
>}}

In addition to parameterizing surfaces given by equations or standard geometric shapes such as cones and spheres, we can also parameterize surfaces of revolution. Therefore, we can calculate the surface area of a surface of revolution by using the same techniques. Let $y=f(x)\ge0$ be a positive single-variable function on the domain $a\le x\le b$ and let $S$ be the surface obtained by rotating $f$ about the $x$-axis (see the figures below). Let $\theta$ be the angle of rotation. Then, $S$ can be parameterized with parameters $x$ and $\theta$ by

$$\mathbf{r}(x,\theta)=\langle x,f(x)\cos\theta,f(x)\sin\theta\rangle,\ a\le x\le b,\ 0\le\theta<2\pi.$$

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (a): axes x, y, and z in space with a curve y = f(x) in the xy-plane, beside the x-axis. At one end of the curve, a segment of length f(x) runs from the x-axis to the curve.","projection":{"x":[240,0.75],"y":[-6,1],"z":[90,1]},"unit":62,"axes":{"x":[0,4.9],"y":[0,3],"z":[0,1.9]},"curves":[{"x":"t","y":"0.3+0.28t+0.1*sin(2.4t)","z":"0","from":1.1,"to":3.7}],"segments":[{"from":[3.7,0,0],"to":[3.7,1.3878,0]}],"texts":[{"at":[3.7,0.6939,0],"text":"\\mathit{f}(\\mathit{x})","anchor":"middle","dy":18},{"at":[2.6,1.0237,0],"text":"\\mathit{y} = \\mathit{f}(\\mathit{x})","dx":9,"dy":2}]}
{{< /apfigure >}}

*(a) The curve $y=f(x)$*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the surface swept out as the curve turns about the x-axis, closed off in front by a disk at x. A radius of the disk, of length f(x), runs from the x-axis to a point (x, y, z) on the rim. It makes the angle θ with the radius that is parallel to the y-axis, also of length f(x). Two bars mark the lengths of the two radii. A dashed segment of height z drops from the point to that radius.","projection":{"x":[240,0.75],"y":[-6,1],"z":[90,1]},"unit":62,"axes":{"x":[0,6],"y":[0,3],"z":[0,1.9]},"surfaces":[{"x":"u","y":"(0.3+0.28u+0.1*sin(2.4u))*cos(v)","z":"(0.3+0.28u+0.1*sin(2.4u))*sin(v)","u":[1.1,3.7],"v":[0,"2pi"],"samples":[16,24],"fill":0.2}],"circles":[{"at":[3.7,0,0],"r":1.3878,"plane":"yz","fill":0.06}],"segments":[{"from":[3.7,0.0,-0.36],"to":[3.7,0.4339,-0.36],"width":"thin","hidden":"show"},{"from":[3.7,0.9539,-0.36],"to":[3.7,1.3878,-0.36],"width":"thin","hidden":"show"},{"from":[3.7,0.0,-0.27],"to":[3.7,0.0,-0.45],"width":"thin","hidden":"show"},{"from":[3.7,1.3878,-0.27],"to":[3.7,1.3878,-0.45],"width":"thin","hidden":"show"},{"from":[3.7,-0.1634,0.2516],"to":[3.7,1.0005,1.0075],"width":"thin","hidden":"show"},{"from":[3.7,-0.1144,0.1761],"to":[3.7,-0.2124,0.3271],"width":"thin","hidden":"show"},{"from":[3.7,1.0496,0.932],"to":[3.7,0.9515,1.0829],"width":"thin","hidden":"show"},{"from":[3.7,0.3604,0.5917],"to":[3.7,-1.05,1.5],"width":"thin","hidden":"show"},{"from":[3.7,0,0],"to":[3.7,1.1639,0.7559]},{"from":[3.7,0,0],"to":[3.7,1.3878,0]},{"from":[3.7,1.1639,0.7559],"to":[3.7,1.1639,0.0],"dashed":true},{"from":[3.7,2.35,1.45],"to":[3.7,1.2539,0.7959],"arrows":"end","width":"thin"},{"from":[3.7,2.35,0.65],"to":[2.75,1.0957,-0.1099],"arrows":"end","width":"thin"}],"angles":[{"at":[3.7,0,0],"from":[0,1,0],"to":[0,0.838670567945424,0.5446390350150271],"r":0.62,"label":"θ","labelOffset":[6,2],"arrows":"end"},{"at":[3.7,1.1639,0.0],"from":[0,-1,0],"to":[0,0,1],"r":0.13,"rightAngle":true}],"points":[{"at":[3.7,1.1639,0.7559]}],"texts":[{"at":[3.7,2.35,1.45],"text":"(\\mathit{x}, \\mathit{y}, \\mathit{z})","dx":5,"dy":4},{"at":[3.7,2.35,0.65],"text":"\\mathit{y} = \\mathit{f}(\\mathit{x})","dx":5,"dy":4},{"at":[3.7,0,0],"text":"x","italic":true,"dx":-13,"dy":5,"anchor":"end"},{"at":[3.7,0.6939,-0.36],"text":"\\mathit{f}(\\mathit{x})","anchor":"middle","dy":4},{"at":[3.7,-1.05,1.5],"text":"\\mathit{f}(\\mathit{x})","anchor":"end","dx":2,"dy":-5},{"at":[3.7,1.1639,0.3779],"text":"z","italic":true,"dx":-6,"dy":2,"anchor":"end"}]}
{{< /apfigure >}}

*(b) We can parameterize a surface of revolution by $\mathbf{r}(x,\theta)=\langle x,f(x)\cos\theta,f(x)\sin\theta\rangle,$ $a\le x\le b,$ $0\le\theta<2\pi.$*

### Example: Calculating Surface Area

Find the area of the surface of revolution obtained by rotating $y=x^2,$ $0\le x\le b$ about the $x$-axis (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface that the curve y = x squared sweeps out as it turns about the x-axis. It starts from a point at the origin and flares out to the right, up to a wide open circle at x = b.","projection":{"x":[0,1],"y":[90,1],"z":[180,0.13]},"unit":116,"axes":{"x":[-0.6,2.05],"y":[-1.95,2.05]},"surfaces":[{"x":"u","y":"u^2*cos(v)","z":"u^2*sin(v)","u":[0,1.35],"v":[0,"2pi"],"samples":[14,24]}],"texts":[{"at":[0,0,0],"text":"0","dx":-8,"dy":14,"anchor":"end"},{"at":[1.35,0,0],"text":"b","italic":true,"dx":0,"dy":20,"anchor":"middle"},{"at":[0.85,0.7225,0],"text":"\\mathit{y} = \\mathit{x}^{2}","dx":-30,"dy":-34,"anchor":"end"}],"segments":[{"from":[1.35,-0.035,0],"to":[1.35,0.035,0],"width":"thin","hidden":"show"},{"from":[0.62,0.96,0],"to":[0.83,0.7225,0],"width":"thin"}]}
{{< /apfigure >}}

*A surface integral can be used to calculate the area of this surface of revolution.*

*Source note:* The source’s drawing labels the right end of the surface $x'$ and marks a point $C$ on the axis. The example uses neither name; the end is at $x=b.$ The source’s caption speaks of the surface area of a solid. The example finds the area of the curved surface only, without the disk that would close it.

**Solution**

This surface has parameterization

$$\mathbf{r}(x,\theta)=\langle x,x^2\cos\theta,x^2\sin\theta\rangle,\ 0\le x\le b,\ 0\le\theta<2\pi.$$

The tangent vectors are $\mathbf{t}_x=\langle1,2x\cos\theta,2x\sin\theta\rangle$ and $\mathbf{t}_{\theta}=\langle0,-x^2\sin\theta,x^2\cos\theta\rangle.$ Therefore,

$$\begin{aligned}\mathbf{t}_x\times\mathbf{t}_{\theta}&=\langle2x^3\cos^2\theta+2x^3\sin^2\theta,-x^2\cos\theta,-x^2\sin\theta\rangle\\[4pt]&=\langle2x^3,-x^2\cos\theta,-x^2\sin\theta\rangle\end{aligned}$$

and

$$\begin{aligned}\lVert\mathbf{t}_x\times\mathbf{t}_{\theta}\rVert&=\sqrt{4x^6+x^4\cos^2\theta+x^4\sin^2\theta}\\[4pt]&=\sqrt{4x^6+x^4}\\[4pt]&=x^2\sqrt{4x^2+1}.\end{aligned}$$

The area of the surface of revolution is

$$\begin{aligned}\int_0^b\int_0^{2\pi}x^2\sqrt{4x^2+1}\,d\theta\,dx&=2\pi\int_0^bx^2\sqrt{4x^2+1}\,dx\\[4pt]&=2\pi\left[\tfrac{1}{64}\left(2\sqrt{4x^2+1}\,(8x^3+x)-\sinh^{-1}(2x)\right)\right]_0^b\\[4pt]&=2\pi\left[\tfrac{1}{64}\left(2\sqrt{4b^2+1}\,(8b^3+b)-\sinh^{-1}(2b)\right)\right].\end{aligned}$$

*Source note:* The source writes $\pi$ for the upper limit of the first inner integral. The angle $\theta$ runs from $0$ to $2\pi,$ as the $2\pi$ in the next step shows.

{{< fillin
  question="Use the surface area formula to find the area of the surface of revolution obtained by rotating curve $y=\sin x,$ $0\le x\le\pi$ about the $x$-axis. Enter the exact value."
  answer="2\pi(\sqrt{2}+\sinh^{-1}(1))"
  answerForm="evaluated-trig radians exact"
  hint="Use the parameterization of surfaces of revolution given before the previous example. After typing a square root, press the right-arrow key before typing what follows it."
>}}

## Surface Integral of a Scalar-Valued Function

Now that we can parameterize surfaces and we can calculate their surface areas, we are able to define surface integrals. First, let’s look at the surface integral of a scalar-valued function. Informally, the surface integral of a scalar-valued function is an analog of a scalar line integral in one higher dimension. The domain of integration of a scalar line integral is a parameterized curve (a one-dimensional object); the domain of integration of a scalar surface integral is a parameterized surface (a two-dimensional object). Therefore, the definition of a surface integral follows the definition of a line integral quite closely. For scalar line integrals, we chopped the domain curve into tiny pieces, chose a point in each piece, computed the function at that point, and took a limit of the corresponding Riemann sum. For scalar surface integrals, we chop the domain *region* (no longer a curve) into tiny pieces and proceed in the same fashion.

Let $S$ be a piecewise smooth surface with parameterization $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ with parameter domain $D$ and let $f(x,y,z)$ be a function with a domain that contains $S.$ For now, assume the parameter domain $D$ is a rectangle, but we can extend the basic logic of how we proceed to any parameter domain (the choice of a rectangle is simply to make the notation more manageable). Divide rectangle $D$ into subrectangles $D_{ij}$ with horizontal width $\Delta u$ and vertical length $\Delta v.$ Suppose that $i$ ranges from 1 to $m$ and $j$ ranges from 1 to $n$ so that $D$ is subdivided into $mn$ rectangles. This division of $D$ into subrectangles gives a corresponding division of $S$ into pieces $S_{ij}.$ Choose point $P_{ij}$ in each piece $S_{ij},$ evaluate $f$ at $P_{ij},$ and multiply by area $\Delta S_{ij}$ to form the Riemann sum

$$\sum_{i=1}^m\sum_{j=1}^nf(P_{ij})\Delta S_{ij}.$$

To define a surface integral of a scalar-valued function, we let the areas of the pieces of $S$ shrink to zero by taking a limit.

{{< callout type="info" >}}
**Definition.** The **surface integral of a scalar-valued function** $f$ over a piecewise smooth surface $S$ is

$$\iint_S f(x,y,z)\,dS=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(P_{ij})\Delta S_{ij}.$$
{{< /callout >}}

Again, notice the similarities between this definition and the definition of a scalar line integral. In the definition of a line integral we chop a curve into pieces, evaluate a function at a point in each piece, and let the length of the pieces shrink to zero by taking the limit of the corresponding Riemann sum. In the definition of a surface integral, we chop a surface into pieces, evaluate a function at a point in each piece, and let the area of the pieces shrink to zero by taking the limit of the corresponding Riemann sum. Thus, a surface integral is similar to a line integral but in one higher dimension.

The definition of a scalar surface integral can be extended to parameter domains that are not rectangles by using the same logic used earlier. The basic idea is to chop the parameter domain into small pieces, choose a sample point in each piece, and so on. The exact shape of each piece in the sample domain becomes irrelevant as the areas of the pieces shrink to zero.

Scalar surface integrals are difficult to compute from the definition, just as scalar line integrals are. To develop a method that makes surface integrals easier to compute, we approximate surface areas $\Delta S_{ij}$ with small pieces of a tangent plane, just as we did in the previous subsection. Recall the definition of vectors $\mathbf{t}_u$ and $\mathbf{t}_v:$

$$\mathbf{t}_u=\left\langle\tfrac{\partial x}{\partial u},\tfrac{\partial y}{\partial u},\tfrac{\partial z}{\partial u}\right\rangle\quad\text{and}\quad \mathbf{t}_v=\left\langle\tfrac{\partial x}{\partial v},\tfrac{\partial y}{\partial v},\tfrac{\partial z}{\partial v}\right\rangle.$$

From the material we have already studied, we know that

$$\Delta S_{ij}\approx\lVert\mathbf{t}_u(P_{ij})\times\mathbf{t}_v(P_{ij})\rVert\,\Delta u\,\Delta v.$$

Therefore,

$$\iint_S f(x,y,z)\,dS\approx\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(P_{ij})\lVert\mathbf{t}_u(P_{ij})\times\mathbf{t}_v(P_{ij})\rVert\,\Delta u\,\Delta v.$$

This approximation becomes arbitrarily close to $\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^nf(P_{ij})\Delta S_{ij}$ as we increase the number of pieces $S_{ij}$ by letting $m$ and $n$ go to infinity. Therefore, we have the following equation to calculate scalar surface integrals:

$$\iint_S f(x,y,z)\,dS=\iint_D f(\mathbf{r}(u,v))\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA.$$

The scalar surface integral formula allows us to calculate a surface integral by transforming it into a double integral. This equation for surface integrals is analogous to the equation for scalar line integrals in [Line Integrals](/math/calculus-volume-3/06-vector-calculus/02-line-integrals/):

$$\int_C f(x,y,z)\,ds=\int_a^bf(\mathbf{r}(t))\lVert\mathbf{r}'(t)\rVert\,dt.$$

In this case, vector $\mathbf{t}_u\times\mathbf{t}_v$ is perpendicular to the surface, whereas vector $\mathbf{r}'(t)$ is tangent to the curve.

### Example: Calculating a Surface Integral

Calculate surface integral $\iint_S 5\,dS,$ where $S$ is the surface with parameterization $\mathbf{r}(u,v)=\langle u,u^2,v\rangle$ for $0\le u\le2$ and $0\le v\le u.$

**Solution**

Notice that this parameter domain $D$ is a triangle, and therefore the parameter domain is not rectangular. This is not an issue though, because the scalar surface integral formula does not place any restrictions on the shape of the parameter domain.

To use this formula to calculate the surface integral, we first find vectors $\mathbf{t}_u$ and $\mathbf{t}_v.$ Note that $\mathbf{t}_u=\langle1,2u,0\rangle$ and $\mathbf{t}_v=\langle0,0,1\rangle.$ Therefore,

$$\mathbf{t}_u\times\mathbf{t}_v=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]1&2u&0\\[4pt]0&0&1\end{vmatrix}=\langle2u,-1,0\rangle$$

and

$$\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert=\sqrt{1+4u^2}.$$

By the scalar surface integral formula,

$$\begin{aligned}\iint_S5\,dS&=5\iint_D\sqrt{1+4u^2}\,dA\\[4pt]&=5\int_0^2\int_0^u\sqrt{1+4u^2}\,dv\,du=5\int_0^2u\sqrt{1+4u^2}\,du\\[4pt]&=5\left[\tfrac{(1+4u^2)^{3/2}}{12}\right]_0^2=\tfrac{5(17^{3/2}-1)}{12}\approx28.79.\end{aligned}$$

*Source note:* The source has $3$ in the denominator of the antiderivative. It is $12,$ as in the value that follows.

### Example: Calculating the Surface Integral of a Cylinder

Calculate surface integral $\iint_S (x+y^2)\,dS,$ where $S$ is cylinder $x^2+y^2=4,$ $0\le z\le3$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A circular cylinder of radius 2 around the z-axis. It stands on the xy-plane and is open at the top, at height 3. The x-axis and the y-axis have ticks one unit apart.","projection":{"azimuth":50,"elevation":20},"unit":44,"axes":{"x":{"from":-3.6,"to":4.6,"tickStep":1},"y":{"from":-3.6,"to":4.6,"tickStep":1},"z":[-1,4.4]},"quadrics":[{"kind":"cylinder","r":2,"from":0,"to":3}]}
{{< /apfigure >}}

*Integrating function $f(x,y,z)=x+y^2$ over a cylinder.*

**Solution**

To calculate the surface integral, we first need a parameterization of the cylinder. Following the example on parameterizing a cylinder, a parameterization is

$$\mathbf{r}(u,v)=\langle2\cos u,2\sin u,v\rangle,\ 0\le u\le2\pi,\ 0\le v\le3.$$

The tangent vectors are $\mathbf{t}_u=\langle-2\sin u,2\cos u,0\rangle$ and $\mathbf{t}_v=\langle0,0,1\rangle.$ Then,

$$\mathbf{t}_u\times\mathbf{t}_v=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]-2\sin u&2\cos u&0\\[4pt]0&0&1\end{vmatrix}=\langle2\cos u,2\sin u,0\rangle$$

and $\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert=\sqrt{4\cos^2u+4\sin^2u}=2.$ By the scalar surface integral formula,

$$\begin{aligned}\iint_S f(x,y,z)\,dS&=\iint_D f(\mathbf{r}(u,v))\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA\\[4pt]&=\int_0^3\int_0^{2\pi}(2\cos u+4\sin^2u)\,2\,du\,dv\\[4pt]&=2\int_0^3\left[2\sin u+2u-\sin(2u)\right]_0^{2\pi}\,dv\\[4pt]&=2\int_0^3 4\pi\,dv=24\pi.\end{aligned}$$

{{< fillin
  question="Calculate $\iint_S(x^2-z)\,dS,$ where $S$ is the surface with parameterization $\mathbf{r}(u,v)=\langle v,u^2+v^2,1\rangle,$ $0\le u\le2,$ $0\le v\le3.$"
  answer="24"
  answerForm="decimal"
  hint="Use the scalar surface integral formula."
>}}

### Example: Calculating the Surface Integral of a Piece of a Sphere

Calculate surface integral $\iint_S f(x,y,z)\,dS,$ where $f(x,y,z)=z^2$ and $S$ is the surface that consists of the piece of sphere $x^2+y^2+z^2=4$ that lies on or above plane $z=1$ and the disk that is enclosed by intersection plane $z=1$ and the given sphere (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"The part of a sphere of radius 2 that lies above the plane z = 1, shaded, with the disk that closes it from below. The disk is centered at (0, 0, 1) and has radius √3. The rest of the upper half of the sphere, down to the xy-plane, is drawn in outline.","projection":{"azimuth":28,"elevation":14},"unit":78,"axes":{"x":[0,3.6],"y":[0,2.7],"z":[0,2.8]},"quadrics":[{"kind":"sphere","r":2,"from":1,"opaque":"glass","fill":0.12,"samples":[36,9],"outline":false}],"circles":[{"at":[0,0,1],"r":"sqrt(3)","plane":"xy","fill":0.22,"dashed":[[118,298]]},{"r":2,"plane":"xy","hidden":"show"},{"u":[-0.9389,1.7659,0.0],"v":[-0.4272,-0.2272,1.9406],"from":31.018,"to":148.982,"hidden":"show"},{"u":[-0.9389,1.7659,0.0],"v":[-0.4272,-0.2272,1.9406],"from":0,"to":31.018,"hidden":"show"},{"u":[-0.9389,1.7659,0.0],"v":[-0.4272,-0.2272,1.9406],"from":148.982,"to":180,"hidden":"show"}],"segments":[{"from":[0,0,1],"to":[-0.8131,1.5293,1.0]},{"from":[-0.7155,1.3458,1.98],"to":[-0.4472,0.8411,1.02],"arrows":"end","width":"thin","hidden":"show"}],"points":[{"at":[0,0,1],"label":"(0, 0, 1)","labelOffset":[-8,5]}],"texts":[{"at":[-0.4066,0.7647,1.0],"text":"\\mathit{r} = √3","dx":62,"dy":-84}]}
{{< /apfigure >}}

*Calculating a surface integral over surface $S.$*

**Solution**

Notice that $S$ is not smooth but is piecewise smooth; $S$ can be written as the union of its base $S_1$ and its spherical top $S_2,$ and both $S_1$ and $S_2$ are smooth. Therefore, to calculate $\iint_S z^2\,dS,$ we write this integral as $\iint_{S_1} z^2\,dS+\iint_{S_2} z^2\,dS$ and we calculate integrals $\iint_{S_1} z^2\,dS$ and $\iint_{S_2} z^2\,dS.$

First, we calculate $\iint_{S_1} z^2\,dS.$ To calculate this integral we need a parameterization of $S_1.$ This surface is a disk in plane $z=1$ centered at $(0,0,1).$ To parameterize this disk, we need to know its radius. Since the disk is formed where plane $z=1$ intersects sphere $x^2+y^2+z^2=4,$ we can substitute $z=1$ into equation $x^2+y^2+z^2=4:$

$$x^2+y^2+1=4\Rightarrow x^2+y^2=3.$$

Therefore, the radius of the disk is $\sqrt{3}$ and a parameterization of $S_1$ is $\mathbf{r}(u,v)=\langle u\cos v,u\sin v,1\rangle,$ $0\le u\le\sqrt{3},$ $0\le v\le2\pi.$ The tangent vectors are $\mathbf{t}_u=\langle\cos v,\sin v,0\rangle$ and $\mathbf{t}_v=\langle-u\sin v,u\cos v,0\rangle,$ and thus

$$\begin{aligned}\mathbf{t}_u\times\mathbf{t}_v&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]\cos v&\sin v&0\\[4pt]-u\sin v&u\cos v&0\end{vmatrix}\\[4pt]&=\langle0,0,u\cos^2v+u\sin^2v\rangle=\langle0,0,u\rangle.\end{aligned}$$

The magnitude of this vector is $u.$ Therefore,

$$\begin{aligned}\iint_{S_1} z^2\,dS&=\int_0^{\sqrt{3}}\int_0^{2\pi}f(\mathbf{r}(u,v))\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dv\,du\\[4pt]&=\int_0^{\sqrt{3}}\int_0^{2\pi}u\,dv\,du\\[4pt]&=2\pi\int_0^{\sqrt{3}}u\,du\\[4pt]&=3\pi.\end{aligned}$$

Now we calculate $\iint_{S_2} z^2\,dS.$ To calculate this integral, we need a parameterization of $S_2.$ The parameterization of full sphere $x^2+y^2+z^2=4$ is

$$\begin{aligned}\mathbf{r}(\phi,\theta)&=\langle2\cos\theta\sin\phi,2\sin\theta\sin\phi,2\cos\phi\rangle,\\[4pt]&\quad0\le\theta\le2\pi,\ 0\le\phi\le\pi.\end{aligned}$$

Since we are only taking the piece of the sphere on or above plane $z=1,$ we have to restrict the domain of $\phi.$ To see how far this angle sweeps, notice that the angle can be located in a right triangle, as shown in the figure below (the $\sqrt{3}$ comes from the fact that the base of $S$ is a disk with radius $\sqrt{3}$). Therefore, the tangent of $\phi$ is $\sqrt{3},$ which implies that $\phi$ is $\tfrac{\pi}{3}.$ We now have a parameterization of $S_2:$

$$\begin{aligned}\mathbf{r}(\phi,\theta)&=\langle2\cos\theta\sin\phi,2\sin\theta\sin\phi,2\cos\phi\rangle,\\[4pt]&\quad0\le\theta\le2\pi,\ 0\le\phi\le\tfrac{\pi}{3}.\end{aligned}$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A right triangle beside the z-axis. One leg runs along the axis from the origin up to the point (0, 0, 1) and has length 1. The other leg runs from there to the right, with length √3, to a point on the sphere. The third side joins that point to the origin, and the angle at the origin, between it and the z-axis, is labeled φ. The point (0, 0, 2) is marked higher on the axis.","axes":false,"xMin":0,"xMax":4.5,"yMin":0.1,"yMax":3,"unit":92,"segments":[{"from":[1,0.4],"to":[1,2.95],"arrows":"end"},{"from":[1,1.4],"to":[2.732050807568877,1.4]},{"from":[1,0.4],"to":[2.732050807568877,1.4]},{"from":[3.06,1.24],"to":[2.79,1.37],"arrows":"end"}],"circles":[{"at":[1,0.4],"r":0.36,"from":30,"to":90}],"points":[{"at":[1,2.4],"label":"(0, 0, 2)","labelSide":"w"},{"at":[1,1.4],"label":"(0, 0, 1)","labelSide":"w"},{"at":[2.732050807568877,1.4]}],"texts":[{"at":[1,2.95],"text":"z","italic":true,"dx":-9,"dy":6,"anchor":"end"},{"at":[1.85,1.48],"text":"√3","anchor":"middle"},{"at":[0.92,0.85],"text":"1","anchor":"end"},{"at":[1.26,0.83],"text":"φ","italic":true},{"at":[3.1,1.17],"text":"Point on sphere"}]}
{{< /apfigure >}}

*The maximum value of $\phi$ has a tangent value of $\sqrt{3}.$*

The tangent vectors are

$$\begin{aligned}\mathbf{t}_{\phi}&=\langle2\cos\theta\cos\phi,2\sin\theta\cos\phi,-2\sin\phi\rangle\quad\text{and}\\[4pt]\mathbf{t}_{\theta}&=\langle-2\sin\theta\sin\phi,2\cos\theta\sin\phi,0\rangle,\end{aligned}$$

and thus

$$\begin{aligned}\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]2\cos\theta\cos\phi&2\sin\theta\cos\phi&-2\sin\phi\\[4pt]-2\sin\theta\sin\phi&2\cos\theta\sin\phi&0\end{vmatrix}\\[4pt]&=\langle4\cos\theta\sin^2\phi,4\sin\theta\sin^2\phi,\\[4pt]&\qquad4\cos^2\theta\cos\phi\sin\phi+4\sin^2\theta\cos\phi\sin\phi\rangle\\[4pt]&=\langle4\cos\theta\sin^2\phi,4\sin\theta\sin^2\phi,4\cos\phi\sin\phi\rangle.\end{aligned}$$

The magnitude of this vector is

$$\begin{aligned}&\lVert\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}\rVert\\[4pt]&\quad=\sqrt{16\cos^2\theta\sin^4\phi+16\sin^2\theta\sin^4\phi+16\cos^2\phi\sin^2\phi}\\[4pt]&\quad=4\sqrt{\sin^4\phi+\cos^2\phi\sin^2\phi}.\end{aligned}$$

Therefore,

$$\begin{aligned}\iint_{S_2} z^2\,dS&=\int_0^{\pi/3}\int_0^{2\pi}f(\mathbf{r}(\phi,\theta))\lVert\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}\rVert\,d\theta\,d\phi\\[4pt]&=\int_0^{\pi/3}\int_0^{2\pi}16\cos^2\phi\sqrt{\sin^4\phi+\cos^2\phi\sin^2\phi}\,d\theta\,d\phi\\[4pt]&=32\pi\int_0^{\pi/3}\cos^2\phi\sqrt{\sin^4\phi+\cos^2\phi\sin^2\phi}\,d\phi\\[4pt]&=32\pi\int_0^{\pi/3}\cos^2\phi\sin\phi\sqrt{\sin^2\phi+\cos^2\phi}\,d\phi\\[4pt]&=32\pi\int_0^{\pi/3}\cos^2\phi\sin\phi\,d\phi\\[4pt]&=32\pi\left[-\tfrac{\cos^3\phi}{3}\right]_0^{\pi/3}=32\pi\left[\tfrac{1}{3}-\tfrac{1}{24}\right]=\tfrac{28\pi}{3}.\end{aligned}$$

*Source note:* The source leaves $z^2$ out of the first mention of this integral and writes $z$ for $z^2$ in the first line of the calculation. It also has $u$ for $2$ in the second component of $\mathbf{t}_{\theta},$ and $\tfrac{\sqrt{3}}{8}$ for $\tfrac{1}{24}$ in the last line. In its drawing the angle is named $\theta.$ The corrected forms stand here; the results are the same.

Therefore, $\iint_S z^2\,dS=\iint_{S_1} z^2\,dS+\iint_{S_2} z^2\,dS=3\pi+\tfrac{28\pi}{3}=\tfrac{37\pi}{3}.$

**Analysis**

In this example we broke a surface integral over a piecewise smooth surface into the sum of surface integrals over smooth subsurfaces. There were only two smooth subsurfaces in this example, but this technique extends to finitely many smooth subsurfaces.

{{< fillin
  question="Calculate surface integral $\iint_S(x-y)\,dS,$ where $S$ is cylinder $x^2+y^2=1,$ $0\le z\le2,$ including the circular top and bottom."
  answer="0"
  answerForm="decimal"
  hint="Break the integral into three separate surface integrals."
>}}

Scalar surface integrals have several real-world applications. Recall that scalar line integrals can be used to compute the mass of a wire given its density function. In a similar fashion, we can use scalar surface integrals to compute the mass of a sheet given its density function. If a thin sheet of metal has the shape of surface $S$ and the density of the sheet at point $(x,y,z)$ is $\rho(x,y,z),$ then mass $m$ of the sheet is $m=\iint_S\rho(x,y,z)\,dS.$

### Example: Calculating the Mass of a Sheet

A flat sheet of metal has the shape of surface $z=1+x+2y$ that lies above rectangle $0\le x\le4$ and $0\le y\le2.$ If the density of the sheet is given by $\rho(x,y,z)=x^2yz,$ what is the mass of the sheet?

**Solution**

Let $S$ be the surface that describes the sheet. Then, the mass of the sheet is given by $m=\iint_S x^2yz\,dS.$ To compute this surface integral, we first need a parameterization of $S.$ Since $S$ is given by the function $f(x,y)=1+x+2y,$ a parameterization of $S$ is $\mathbf{r}(x,y)=\langle x,y,1+x+2y\rangle,$ $0\le x\le4,$ $0\le y\le2.$

The tangent vectors are $\mathbf{t}_x=\langle1,0,1\rangle$ and $\mathbf{t}_y=\langle0,1,2\rangle.$ Therefore, $\mathbf{t}_x\times\mathbf{t}_y=\langle-1,-2,1\rangle$ and $\lVert\mathbf{t}_x\times\mathbf{t}_y\rVert=\sqrt{6}.$ By the scalar surface integral formula,

$$\begin{aligned}m&=\iint_Sx^2yz\,dS\\[4pt]&=\sqrt{6}\int_0^4\int_0^2x^2y(1+x+2y)\,dy\,dx\\[4pt]&=\sqrt{6}\int_0^4\left(\tfrac{22x^2}{3}+2x^3\right)dx\\[4pt]&=\tfrac{2{,}560\sqrt{6}}{9}\\[4pt]&\approx696.74.\end{aligned}$$

*Source note:* The source prints $\mathbf{t}_y$ as $\langle1,0,2\rangle.$ It is $\langle0,1,2\rangle,$ which gives the cross product above.

{{< fillin
  question="A piece of metal has a shape that is modeled by paraboloid $z=x^2+y^2,$ $0\le z\le4,$ and the density of the metal is given by $\rho(x,y,z)=z+1.$ Find the mass of the piece of metal. Round to three decimal places."
  answer="120.640"
  answerForm="decimal"
  hint="The mass of a sheet is given by $m=\iint_S\rho(x,y,z)\,dS.$ A useful parameterization of a paraboloid was given in a previous example."
>}}

## Orientation of a Surface

Recall that when we defined a scalar line integral, we did not need to worry about an orientation of the curve of integration. The same was true for scalar surface integrals: we did not need to worry about an “orientation” of the surface of integration.

On the other hand, when we defined vector line integrals, the curve of integration needed an orientation. That is, we needed the notion of an oriented curve to define a vector line integral without ambiguity. Similarly, when we define a surface integral of a vector field, we need the notion of an oriented surface. An oriented surface is given an “upward” or “downward” orientation or, in the case of surfaces such as a sphere or cylinder, an “outward” or “inward” orientation.

Let $S$ be a smooth surface. For any point $(x,y,z)$ on $S,$ we can identify two unit normal vectors $\mathbf{N}$ and $-\mathbf{N}.$ If it is possible to choose a unit normal vector $\mathbf{N}$ at every point $(x,y,z)$ on $S$ so that $\mathbf{N}$ varies continuously over $S,$ then $S$ is “*orientable*.” Such a choice of unit normal vector at each point gives the **orientation of a surface** $S.$ If you think of the normal field as describing water flow, then the side of the surface that water flows toward is the “negative” side and the side of the surface at which the water flows away is the “positive” side. Informally, a choice of orientation gives $S$ an “outer” side and an “inner” side (or an “upward” side and a “downward” side), just as a choice of orientation of a curve gives the curve “forward” and “backward” directions.

Closed surfaces such as spheres are orientable: if we choose the outward normal vector at each point on the surface of the sphere, then the unit normal vectors vary continuously. This is called the *positive orientation of the closed surface* (see the figure below). We also could choose the inward normal vector at each point to give an “inward” orientation, which is the negative orientation of the surface.

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere ruled by its circles of latitude and longitude. Two arrows stand perpendicular to the surface and point away from the center of the sphere: N sub 2 straight up at the top, and N sub 1 up and to the left at a point on the upper left.","projection":{"azimuth":20,"elevation":34},"unit":66,"quadrics":[{"kind":"sphere","r":2,"mesh":[24,12],"samples":[36,18]}],"vectors":[{"from":[0.8352,-1.3365,1.2313],"to":[1.2945,-2.0716,1.9086],"label":"\\mathbf{N}_{1}","bold":false,"labelAt":1,"labelOffset":[8,-6]},{"from":[0,0,2],"to":[0,0,3.1],"label":"\\mathbf{N}_{2}","bold":false,"labelAt":1,"labelOffset":[8,6]}]}
{{< /apfigure >}}

*An oriented sphere with positive orientation.*

A portion of the graph of any smooth function $z=f(x,y)$ is also orientable. If we choose the unit normal vector that points “above” the surface at each point, then the unit normal vectors vary continuously over the surface. We could also choose the unit normal vector that points “below” the surface at each point. To get the upward orientation, we parameterize the graph of $f$ in the standard way: $\mathbf{r}(x,y)=\langle x,y,f(x,y)\rangle,$ where $x$ and $y$ vary over the domain of $f.$ Then, $\mathbf{t}_x=\langle1,0,f_x\rangle$ and $\mathbf{t}_y=\langle0,1,f_y\rangle,$ and therefore the cross product $\mathbf{t}_x\times\mathbf{t}_y$ (which is normal to the surface at any point on the surface) is $\langle-f_x,-f_y,1\rangle.$ Since the $z$ component of this vector is one, the corresponding unit normal vector points “upward,” and the upward side of the surface is chosen to be the “positive” side.

*Source note:* The source has “such an orientation” after the sentence on the normal vector that points “below” the surface. The standard parameterization gives the upward orientation, as the end of the paragraph says.

Let $S$ be a smooth orientable surface with parameterization $\mathbf{r}(u,v).$ For each point $\mathbf{r}(a,b)$ on the surface, vectors $\mathbf{t}_u$ and $\mathbf{t}_v$ lie in the tangent plane at that point. Vector $\mathbf{t}_u\times\mathbf{t}_v$ is normal to the tangent plane at $\mathbf{r}(a,b)$ and is therefore normal to $S$ at that point. Therefore, the choice of unit normal vector

$$\mathbf{N}=\frac{\mathbf{t}_u\times\mathbf{t}_v}{\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert}$$

gives an orientation of surface $S.$

### Example: Choosing an Orientation

Give an orientation of cylinder $x^2+y^2=r^2,$ $0\le z\le h.$

**Solution**

This surface has parameterization

$$\mathbf{r}(u,v)=\langle r\cos u,r\sin u,v\rangle,\ 0\le u<2\pi,\ 0\le v\le h.$$

The tangent vectors are $\mathbf{t}_u=\langle-r\sin u,r\cos u,0\rangle$ and $\mathbf{t}_v=\langle0,0,1\rangle.$ To get an orientation of the surface, we compute the unit normal vector

$$\mathbf{N}=\frac{\mathbf{t}_u\times\mathbf{t}_v}{\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert}.$$

In this case, $\mathbf{t}_u\times\mathbf{t}_v=\langle r\cos u,r\sin u,0\rangle$ and therefore

$$\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert=\sqrt{r^2\cos^2u+r^2\sin^2u}=r.$$

An orientation of the cylinder is

$$\mathbf{N}(u,v)=\frac{\langle r\cos u,r\sin u,0\rangle}{r}=\langle\cos u,\sin u,0\rangle.$$

Notice that all vectors are parallel to the $xy$-plane, which should be the case with vectors that are normal to the cylinder. Furthermore, all the vectors point outward, and therefore this is an outward orientation of the cylinder (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"A circular cylinder cut by a horizontal plane in a circle. From a point of the circle an arrow in the plane points straight away from the axis of the cylinder. It is labeled outward-pointing normal.","projection":{"azimuth":30,"elevation":24},"unit":58,"quadrics":[{"kind":"cylinder","r":1,"from":-1.3,"to":1.3,"fill":0.15}],"planes":[{"z":0,"within":{"x":[-1.8,1.8],"y":[-1.8,1.8],"z":[-1,1]},"opaque":"glass","fill":0.07}],"circles":[{"r":1,"plane":"xy"}],"vectors":[{"from":[0.309,0.9511,0.0],"to":[0.5408,1.6643,0.0]}],"points":[{"at":[0.309,0.9511,0.0]}],"texts":[{"at":[0.5408,1.6643,0.0],"text":"Outward‐pointing","dx":12,"dy":14},{"at":[0.5408,1.6643,0.0],"text":"normal","dx":12,"dy":29}]}
{{< /apfigure >}}

*If all the vectors normal to a cylinder point outward, then this is an outward orientation of the cylinder.*

{{< fillin
  question="Give the “upward” orientation of the graph of $f(x,y)=xy.$ Enter the unit normal vector $\mathbf{N}(x,y).$"
  answer="\langle\frac{-y}{\sqrt{1+x^2+y^2}},\frac{-x}{\sqrt{1+x^2+y^2}},\frac{1}{\sqrt{1+x^2+y^2}}\rangle"
  hint="Parameterize the surface and use the fact that the surface is the graph of a function. After typing a square root, press the right-arrow key before typing what follows it."
>}}

Since every curve has a “forward” and “backward” direction (or, in the case of a closed curve, a clockwise and counterclockwise direction), it is possible to give an orientation to any curve. Hence, it is possible to think of every curve as an oriented curve. This is not the case with surfaces, however. Some surfaces cannot be oriented; such surfaces are called *nonorientable*. Essentially, a surface can be oriented if the surface has an “inner” side and an “outer” side, or an “upward” side and a “downward” side. Some surfaces are twisted in such a fashion that there is no well-defined notion of an “inner” or “outer” side.

The classic example of a nonorientable surface is the Möbius strip. To create a Möbius strip, take a rectangular strip of paper, give the piece of paper a half-twist, and then glue the ends together (see the figures below). Because of the half-twist in the strip, the surface has no “outer” side or “inner” side. If you imagine placing a normal vector at a point on the strip and having the vector travel all the way around the band, then (because of the half-twist) the vector points in the opposite direction when it gets back to its original position. Therefore, the strip really only has one side.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a long flat rectangular strip. Its left end has the corners B above and A below, and its right end has the corners C above and D below.","axes":false,"xMin":0.4,"xMax":11.6,"yMin":0.6,"yMax":2.5,"unit":30,"polylines":[{"through":[[1,1],[11,1],[11,2],[1,2],[1,1]]}],"areas":[{"top":2,"bottom":1,"from":1,"to":11}],"texts":[{"at":[0.8,2.05],"text":"B","italic":true,"anchor":"end"},{"at":[0.8,0.8],"text":"A","italic":true,"anchor":"end"},{"at":[11.2,2.05],"text":"C","italic":true},{"at":[11.2,0.8],"text":"D","italic":true}]}
{{< /apfigure >}}

*(a) A rectangular strip*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (b): the strip after a half twist in the middle. The left end still has B above and A below, but the right end now has D above and C below.","projection":{"x":[250,0.3],"y":[0,1],"z":[90,1]},"unit":30,"surfaces":[{"x":"v*sin(pi*((u/10)^3*(10-15*u/10+6*(u/10)^2)))","y":"u","z":"v*cos(pi*((u/10)^3*(10-15*u/10+6*(u/10)^2)))","u":[0,10],"v":[-0.5,0.5],"samples":[80,4],"mesh":[20,2]}],"texts":[{"at":[0,-0.2,0.55],"text":"B","italic":true,"anchor":"end"},{"at":[0,-0.2,-0.7],"text":"A","italic":true,"anchor":"end"},{"at":[0,10.2,0.55],"text":"D","italic":true},{"at":[0,10.2,-0.7],"text":"C","italic":true}]}
{{< /apfigure >}}

*(b) The strip after a half-twist*

{{< apfigure kind="space" >}}
{"ariaLabel":"Panel (c): the twisted strip bent into a loop, with its two ends almost meeting at the back. The end with B above and A below faces the end with D above and C below, and arrows show the ends moving together, B to D and A to C.","projection":{"azimuth":180,"elevation":28},"unit":84,"surfaces":[{"x":"(1.7+v*sin(pi*(((u-0.2)/(2pi-0.4))^3*(10-15*((u-0.2)/(2pi-0.4))+6*((u-0.2)/(2pi-0.4))^2))))*cos(u)","y":"(1.7+v*sin(pi*(((u-0.2)/(2pi-0.4))^3*(10-15*((u-0.2)/(2pi-0.4))+6*((u-0.2)/(2pi-0.4))^2))))*sin(u)","z":"v*cos(pi*(((u-0.2)/(2pi-0.4))^3*(10-15*((u-0.2)/(2pi-0.4))+6*((u-0.2)/(2pi-0.4))^2)))","u":[0.2,6.083185307179586],"v":[-0.36,0.36],"samples":[96,6],"mesh":[28,3]}],"segments":[{"from":[1.7,0.30773786235160405,0.36],"to":[1.7,0.05,0.36],"arrows":"end"},{"from":[1.7,0.30773786235160405,-0.36],"to":[1.7,0.05,-0.36],"arrows":"end"},{"from":[1.7,-0.30773786235160405,0.36],"to":[1.7,-0.05,0.36],"arrows":"end"},{"from":[1.7,-0.30773786235160405,-0.36],"to":[1.7,-0.05,-0.36],"arrows":"end"}],"texts":[{"at":[1.6661,0.3377,0.36],"text":"B","italic":true,"dy":-8,"dx":4,"anchor":"middle"},{"at":[1.6661,-0.3377,0.36],"text":"D","italic":true,"dy":-8,"dx":-4,"anchor":"middle"},{"at":[1.6661,0.3377,-0.36],"text":"A","italic":true,"dy":18,"dx":4,"anchor":"middle"},{"at":[1.6661,-0.3377,-0.36],"text":"C","italic":true,"dy":18,"dx":-4,"anchor":"middle"}]}
{{< /apfigure >}}

*(c) The construction of a Möbius strip.*

Since some surfaces are nonorientable, it is not possible to define a vector surface integral on all piecewise smooth surfaces. This is in contrast to vector line integrals, which can be defined on any piecewise smooth curve.

## Surface Integral of a Vector Field

With the idea of orientable surfaces in place, we are now ready to define a **surface integral of a vector field**. The definition is analogous to the definition of the flux of a vector field along a plane curve. Recall that if $\mathbf{F}$ is a two-dimensional vector field and $C$ is a plane curve, then the definition of the flux of $\mathbf{F}$ along $C$ involved chopping $C$ into small pieces, choosing a point inside each piece, and calculating $\mathbf{F}\cdot\mathbf{N}$ at the point (where $\mathbf{N}$ is the unit normal vector at the point). The definition of a surface integral of a vector field proceeds in the same fashion, except now we chop surface $S$ into small pieces, choose a point in the small (two-dimensional) piece, and calculate $\mathbf{F}\cdot\mathbf{N}$ at the point.

To place this definition in a real-world setting, let $S$ be an oriented surface with unit normal vector $\mathbf{N}.$ Let $\mathbf{v}$ be a velocity field of a fluid flowing through $S,$ and suppose the fluid has density $\rho(x,y,z).$ Imagine the fluid flows through $S,$ but $S$ is completely permeable so that it does not impede the fluid flow (see the figure below). The **mass flux** of the fluid is the rate of mass flow per unit area. The mass flux is measured in mass per unit time per unit area. How could we calculate the mass flow rate of the fluid across the whole of $S,$ in mass per unit time?

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface S that stands upright. Twelve parallel arrows of one length, the flow of a fluid, start on it in four rows of three and point up and to the right.","projection":{"x":[196,0.8],"y":[-9,1],"z":[90,1]},"unit":66,"surfaces":[{"x":"0.9*v","y":"0.2+1.5*cos(u)","z":"2.4*sin(u)","u":[-1.15,1.15],"v":[0,2],"samples":[24,2],"opaque":"glass","fill":0.14}],"segments":[{"from":[0.0,0.8127,-2.1906],"to":[-0.2975,1.4927,-1.6381],"arrows":"end"},{"from":[0.9,0.8127,-2.1906],"to":[0.6025,1.4927,-1.6381],"arrows":"end"},{"from":[1.8,0.8127,-2.1906],"to":[1.5025,1.4927,-1.6381],"arrows":"end"},{"from":[0.0,1.5816,-0.9346],"to":[-0.2975,2.2616,-0.3821],"arrows":"end"},{"from":[0.9,1.5816,-0.9346],"to":[0.6025,2.2616,-0.3821],"arrows":"end"},{"from":[1.8,1.5816,-0.9346],"to":[1.5025,2.2616,-0.3821],"arrows":"end"},{"from":[0.0,1.5816,0.9346],"to":[-0.2975,2.2616,1.4871],"arrows":"end"},{"from":[0.9,1.5816,0.9346],"to":[0.6025,2.2616,1.4871],"arrows":"end"},{"from":[1.8,1.5816,0.9346],"to":[1.5025,2.2616,1.4871],"arrows":"end"},{"from":[0.0,0.8127,2.1906],"to":[-0.2975,1.4927,2.7431],"arrows":"end"},{"from":[0.9,0.8127,2.1906],"to":[0.6025,1.4927,2.7431],"arrows":"end"},{"from":[1.8,0.8127,2.1906],"to":[1.5025,1.4927,2.7431],"arrows":"end"}],"texts":[{"at":[0.9,1.7,0.0],"text":"S","italic":true,"anchor":"middle","dy":5}]}
{{< /apfigure >}}

*Fluid flows across a completely permeable surface $S.$*

The rate of flow, measured in mass per unit time per unit area, is $\rho\mathbf{v}.$ To calculate the mass flow rate across $S,$ chop $S$ into small pieces $S_{ij}.$ If $S_{ij}$ is small enough, then it can be approximated by a tangent plane at some point $P$ in $S_{ij}.$ Therefore, the unit normal vector at $P$ can be used to approximate $\mathbf{N}(x,y,z)$ across the entire piece $S_{ij},$ because the normal vector to a plane does not change as we move across the plane. The component of the vector $\rho\mathbf{v}$ at $P$ in the direction of $\mathbf{N}$ is $\rho\mathbf{v}\cdot\mathbf{N}$ at $P.$ Since $S_{ij}$ is small, the dot product $\rho\mathbf{v}\cdot\mathbf{N}$ changes very little as we vary across $S_{ij},$ and therefore $\rho\mathbf{v}\cdot\mathbf{N}$ can be taken as approximately constant across $S_{ij}.$ To approximate the mass of fluid per unit time flowing across $S_{ij}$ (and not just locally at point $P$), we need to multiply $(\rho\mathbf{v}\cdot\mathbf{N})(P)$ by the area of $S_{ij}.$ Therefore, the mass of fluid per unit time flowing across $S_{ij}$ in the direction of $\mathbf{N}$ can be approximated by $(\rho\mathbf{v}\cdot\mathbf{N})\Delta S_{ij},$ where $\mathbf{N},$ $\rho,$ and $\mathbf{v}$ are all evaluated at $P$ (see the figure below). This is analogous to the flux of two-dimensional vector field $\mathbf{F}$ across plane curve $C,$ in which we approximated flux across a small piece of $C$ with the expression $(\mathbf{F}\cdot\mathbf{N})\Delta s.$ To approximate the mass flow rate across $S,$ form the sum $\sum_{i=1}^m\sum_{j=1}^n(\rho\mathbf{v}\cdot\mathbf{N})\Delta S_{ij}.$ As pieces $S_{ij}$ get smaller, the sum $\sum_{i=1}^m\sum_{j=1}^n(\rho\mathbf{v}\cdot\mathbf{N})\Delta S_{ij}$ gets arbitrarily close to the mass flow rate. Therefore, the mass flow rate is

$$\iint_S\rho\mathbf{v}\cdot\mathbf{N}\,dS=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^n(\rho\mathbf{v}\cdot\mathbf{N})\Delta S_{ij}.$$

*Source note:* The source calls this integral the mass flux across $S.$ Mass flux, as defined above, is a rate per unit area. The integral over the whole surface is a mass per unit time, which the example below calls the mass flow rate.

This is a surface integral of a vector field. Letting the vector field $\rho\mathbf{v}$ be an arbitrary vector field $\mathbf{F}$ leads to the following definition.

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface S above the xy-plane in a flow whose arrows are parallel and of one length. A small piece of the surface is labeled S sub ij. Two arrows start at a point of the piece: N, perpendicular to the surface, and F = v, in the direction of the flow.","projection":{"x":[222,0.6],"y":[-6,1],"z":[90,1]},"unit":54,"axes":{"x":[0,3.4],"y":[0,6.2],"z":[0,5]},"surfaces":[{"x":"3.2-2.2*v/5+0.35*sin(pi*u/9)","y":"0.5+4.7*u/9+0.35*v/5","z":"1.0+2.3*sin(pi*(0.12+0.8*u/9))+0.75*v/5","u":[0,9],"v":[0,5],"samples":[27,10]},{"x":"3.2-2.2*v/5+0.35*sin(pi*u/9)","y":"0.5+4.7*u/9+0.35*v/5","z":"1.0+2.3*sin(pi*(0.12+0.8*u/9))+0.75*v/5","u":[5,6],"v":[2,3],"fill":0.35,"samples":[3,2]}],"segments":[{"from":[3.0,-0.9,1.2],"to":[2.525,0.1925,1.865],"arrows":"end"},{"from":[1.0,0.6,3.4],"to":[0.525,1.6925,4.065],"arrows":"end"},{"from":[1.0,2.3,3.75],"to":[0.525,3.3925,4.415],"arrows":"end"},{"from":[1.0,4.7,3.2],"to":[0.525,5.7925,3.865],"arrows":"end"},{"from":[1.0,3.2,4.7],"to":[0.525,4.2925,5.365],"arrows":"end"},{"from":[3.4,0.7,0.0],"to":[2.925,1.7925,0.665],"arrows":"end"},{"from":[3.4,2.4,0.0],"to":[2.925,3.4925,0.665],"arrows":"end"},{"from":[2.6,5.5,1.0],"to":[2.125,6.5925,1.665],"arrows":"end"},{"from":[2.6,4.6,-0.2],"to":[2.125,5.6925,0.465],"arrows":"end"},{"from":[2.4418,2.6288,3.5363],"to":[2.4418,3.3488,3.6113],"arrows":"end","width":"thin","hidden":"show"}],"vectors":[{"from":[2.4289,3.5472,3.5417],"to":[2.7986,3.9472,4.4394],"label":"N","labelAt":0.62,"labelOffset":[-13,3]},{"from":[2.4289,3.5472,3.5417],"to":[1.9539,4.6397,4.2067],"label":"\\mathbf{F} = \\mathbf{v}","bold":false,"labelAt":1,"labelOffset":[7,9]}],"texts":[{"at":[2.4447,3.2861,3.628],"text":"S_{ij}","italic":true,"dx":-42,"dy":5,"anchor":"end"},{"at":[2.5723,4.5949,2.6478],"text":"S","italic":true,"anchor":"middle","dy":5},{"at":[0,0,0],"text":"0","dx":-8,"dy":-3,"anchor":"end"}]}
{{< /apfigure >}}

*The mass of fluid per unit time flowing across $S_{ij}$ in the direction of $\mathbf{N}$ can be approximated by $(\rho\mathbf{v}\cdot\mathbf{N})\Delta S_{ij}.$*

{{< callout type="info" >}}
**Definition.** Let $\mathbf{F}$ be a continuous vector field with a domain that contains oriented surface $S$ with unit normal vector $\mathbf{N}.$ The **surface integral** of $\mathbf{F}$ over $S$ is

$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_S\mathbf{F}\cdot\mathbf{N}\,dS.$$
{{< /callout >}}

Notice the parallel between this definition and the definition of vector line integral $\int_C\mathbf{F}\cdot\mathbf{N}\,ds.$ A surface integral of a vector field is defined in a similar way to a flux line integral across a curve, except the domain of integration is a surface (a two-dimensional object) rather than a curve (a one-dimensional object). Integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ is called the *flux of $\mathbf{F}$ across* $S,$ just as integral $\int_C\mathbf{F}\cdot\mathbf{N}\,ds$ is the flux of $\mathbf{F}$ across curve $C.$ A surface integral over a vector field is also called a **flux integral**.

Just as with vector line integrals, surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ is easier to compute after surface $S$ has been parameterized. Let $\mathbf{r}(u,v)$ be a parameterization of $S$ with parameter domain $D.$ Then, the unit normal vector is given by $\mathbf{N}=\tfrac{\mathbf{t}_u\times\mathbf{t}_v}{\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert}$ and, from the definition above, we have

$$\begin{aligned}\iint_S\mathbf{F}\cdot d\mathbf{S}&=\iint_S\mathbf{F}\cdot\mathbf{N}\,dS\\[4pt]&=\iint_S\mathbf{F}\cdot\tfrac{\mathbf{t}_u\times\mathbf{t}_v}{\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert}\,dS\\[4pt]&=\iint_D\left(\mathbf{F}(\mathbf{r}(u,v))\cdot\tfrac{\mathbf{t}_u\times\mathbf{t}_v}{\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert}\right)\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA\\[4pt]&=\iint_D(\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_u\times\mathbf{t}_v))\,dA.\end{aligned}$$

Therefore, to compute a surface integral over a vector field we can use the equation

$$\iint_S\mathbf{F}\cdot\mathbf{N}\,dS=\iint_D (\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_u\times\mathbf{t}_v))\,dA.$$

### Example: Calculating a Surface Integral

Calculate the surface integral $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS,$ where $\mathbf{F}=\langle-y,x,0\rangle$ and $S$ is the surface with parameterization $\mathbf{r}(u,v)=\langle u,v^2-u,u+v\rangle,$ $0\le u<3,$ $0\le v\le4.$

**Solution**

The tangent vectors are $\mathbf{t}_u=\langle1,-1,1\rangle$ and $\mathbf{t}_v=\langle0,2v,1\rangle.$ Therefore,

$$\mathbf{t}_u\times\mathbf{t}_v=\langle-1-2v,-1,2v\rangle.$$

By the flux integral formula,

$$\begin{aligned}\iint_S\mathbf{F}\cdot d\mathbf{S}&=\int_0^4\int_0^3\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_u\times\mathbf{t}_v)\,du\,dv\\[4pt]&=\int_0^4\int_0^3\langle u-v^2,u,0\rangle\cdot\langle-1-2v,-1,2v\rangle\,du\,dv\\[4pt]&=\int_0^4\int_0^3[(u-v^2)(-1-2v)-u]\,du\,dv\\[4pt]&=\int_0^4\int_0^3(2v^3+v^2-2uv-2u)\,du\,dv\\[4pt]&=\int_0^4\left[2v^3u+v^2u-vu^2-u^2\right]_0^3\,dv\\[4pt]&=\int_0^4(6v^3+3v^2-9v-9)\,dv\\[4pt]&=\left[\tfrac{3v^4}{2}+v^3-\tfrac{9v^2}{2}-9v\right]_0^4\\[4pt]&=340.\end{aligned}$$

Therefore, the flux of $\mathbf{F}$ across $S$ is 340.

{{< fillin
  question="Calculate surface integral $\iint_S\mathbf{F}\cdot d\mathbf{S},$ where $\mathbf{F}=\langle0,-z,y\rangle$ and $S$ is the portion of the unit sphere in the first octant with outward orientation."
  answer="0"
  answerForm="decimal"
  hint="Use the flux integral formula."
>}}

### Example: Calculating Mass Flow Rate

Let $\mathbf{v}(x,y,z)=\langle2x,2y,z\rangle$ represent a velocity field (with units of meters per second) of a fluid with constant density 80 kg/m³. Let $S$ be hemisphere $x^2+y^2+z^2=9$ with $z\ge0$ such that $S$ is oriented outward. Find the mass flow rate of the fluid across $S.$

**Solution**

A parameterization of the surface is

$$\begin{aligned}\mathbf{r}(\phi,\theta)&=\langle3\cos\theta\sin\phi,3\sin\theta\sin\phi,3\cos\phi\rangle,\\[4pt]&\quad0\le\theta\le2\pi,\ 0\le\phi\le\tfrac{\pi}{2}.\end{aligned}$$

As in the example on the surface area of a sphere, the tangent vectors are

$$\begin{aligned}\mathbf{t}_{\theta}&=\langle-3\sin\theta\sin\phi,3\cos\theta\sin\phi,0\rangle\quad\text{and}\\[4pt]\mathbf{t}_{\phi}&=\langle3\cos\theta\cos\phi,3\sin\theta\cos\phi,-3\sin\phi\rangle,\end{aligned}$$

and their cross product is

$$\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}=\langle9\cos\theta\sin^2\phi,9\sin\theta\sin^2\phi,9\sin\phi\cos\phi\rangle.$$

Notice that $\mathbf{t}_{\phi}\times\mathbf{t}_{\theta}=3\sin\phi\,\mathbf{r}(\phi,\theta).$ For $0<\phi\le\tfrac{\pi}{2},$ this vector is a positive multiple of the position vector and so it has an outward orientation. At $\phi=0,$ the cross product vanishes, which does not affect the integral.

By the flux integral formula,

$$\begin{aligned}\iint_S\rho\mathbf{v}\cdot d\mathbf{S}&=80\int_0^{2\pi}\int_0^{\pi/2}\mathbf{v}(\mathbf{r}(\phi,\theta))\cdot(\mathbf{t}_{\phi}\times\mathbf{t}_{\theta})\,d\phi\,d\theta\\[4pt]&=80\int_0^{2\pi}\int_0^{\pi/2}\langle6\cos\theta\sin\phi,6\sin\theta\sin\phi,3\cos\phi\rangle\\[4pt]&\qquad\cdot\langle9\cos\theta\sin^2\phi,9\sin\theta\sin^2\phi,9\sin\phi\cos\phi\rangle\,d\phi\,d\theta\\[4pt]&=80\int_0^{2\pi}\int_0^{\pi/2}(54\sin^3\phi+27\cos^2\phi\sin\phi)\,d\phi\,d\theta\\[4pt]&=80\int_0^{2\pi}\int_0^{\pi/2}(54(1-\cos^2\phi)\sin\phi+27\cos^2\phi\sin\phi)\,d\phi\,d\theta\\[4pt]&=80\int_0^{2\pi}\int_0^{\pi/2}(54\sin\phi-27\cos^2\phi\sin\phi)\,d\phi\,d\theta\\[4pt]&=80\int_0^{2\pi}\left[-54\cos\phi+9\cos^3\phi\right]_{\phi=0}^{\phi=\pi/2}\,d\theta\\[4pt]&=80\int_0^{2\pi}45\,d\theta=7{,}200\pi.\end{aligned}$$

Therefore, the mass flow rate is $7{,}200\pi$ kg/sec.

{{< fillin
  question="Let $\mathbf{v}(x,y,z)=\langle x^2+y^2,z,4y\rangle$ m/sec represent a velocity field of a fluid with constant density 100 kg/m³. Let $S$ be the half-cylinder $\mathbf{r}(u,v)=\langle\cos u,\sin u,v\rangle,$ $0\le u\le\pi,$ $0\le v\le2$ oriented outward. Calculate the mass flow rate of the fluid across $S,$ in kilograms per second."
  answer="400"
  answerForm="decimal"
  hint="Use the definition of the surface integral of a vector field."
>}}

In the example on mass flow rate, we computed the flux of $\rho\mathbf{v},$ which is the rate at which mass flows across $S.$ If we want to find the flow rate (measured in volume per time) instead, we can use flux integral $\iint_S\mathbf{v}\cdot\mathbf{N}\,dS,$ which leaves out the density. Since the flow rate of a fluid is measured in volume per unit time, flow rate does not take mass into account. Therefore, we have the following characterization of the flow rate of a fluid with velocity $\mathbf{v}$ across a surface $S:$

$$\text{Flow rate of fluid across }S=\iint_S\mathbf{v}\cdot d\mathbf{S}.$$

*Source note:* The source calls the result of the example on mass flow rate the mass flux and describes it as a rate per unit area. The integral is taken over the whole surface, so the result is a mass per unit time, as the example says. The question above and the comparison with flow rate below also say mass flow rate where the source says mass flux.

To compute the flow rate of the fluid in that example, we simply remove the density constant, which gives a flow rate of $90\pi$ m³/sec.

Both mass flow rate and flow rate are important in physics and engineering. Mass flow rate measures how much mass is flowing across a surface; flow rate measures how much volume of fluid is flowing across a surface.

In addition to modeling fluid flow, surface integrals can be used to model heat flow. Suppose that the temperature at point $(x,y,z)$ in an object is $T(x,y,z).$ Then the **heat flow** is a vector field proportional to the negative temperature gradient in the object. To be precise, the heat flow is defined as vector field $\mathbf{F}=-k\nabla T,$ where the constant $k$ is the *thermal conductivity* of the substance from which the object is made (this constant is determined experimentally). The rate of heat flow across surface $S$ in the object is given by the flux integral

$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_S-k\nabla T\cdot d\mathbf{S}.$$

### Example: Calculating Heat Flow

A cast-iron solid cylinder is given by inequalities $x^2+y^2\le1,$ $1\le z\le4.$ The temperature at point $(x,y,z)$ in a region containing the cylinder is $T(x,y,z)=(x^2+y^2)z.$ Given that the thermal conductivity of cast iron is 55, find the heat flow across the boundary of the solid if this boundary is oriented outward.

**Solution**

Let $S$ denote the boundary of the object. To find the heat flow, we need to calculate flux integral $\iint_S-k\nabla T\cdot d\mathbf{S}.$ Notice that $S$ is not a smooth surface but is piecewise smooth, since $S$ is the union of three smooth surfaces (the circular top and bottom, and the cylindrical side). Therefore, we calculate three separate integrals, one for each smooth piece of $S.$ Before calculating any integrals, note that the gradient of the temperature is $\nabla T=\langle2xz,2yz,x^2+y^2\rangle.$

First we consider the circular bottom of the object, which we denote $S_1.$ We can see that $S_1$ is a circle of radius 1 centered at point $(0,0,1),$ sitting in plane $z=1.$ This surface has parameterization $\mathbf{r}(u,v)=\langle v\cos u,v\sin u,1\rangle,$ $0\le u<2\pi,$ $0\le v\le1.$ Therefore,

$$\mathbf{t}_u=\langle-v\sin u,v\cos u,0\rangle\quad\text{and}\quad \mathbf{t}_v=\langle\cos u,\sin u,0\rangle,$$

and

$$\mathbf{t}_u\times\mathbf{t}_v=\langle0,0,-v\sin^2u-v\cos^2u\rangle=\langle0,0,-v\rangle.$$

Since the surface is oriented outward and $S_1$ is the bottom of the object, it makes sense that this vector points downward. By the flux integral formula, the heat flow across $S_1$ is

$$\begin{aligned}\iint_{S_1}-k\nabla T\cdot d\mathbf{S}&=-55\int_0^{2\pi}\int_0^1\nabla T(u,v)\cdot(\mathbf{t}_u\times\mathbf{t}_v)\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1\langle2v\cos u,2v\sin u,v^2\cos^2u+v^2\sin^2u\rangle\\[4pt]&\qquad\cdot\langle0,0,-v\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1\langle2v\cos u,2v\sin u,v^2\rangle\cdot\langle0,0,-v\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1-v^3\,dv\,du\\[4pt]&=-55\int_0^{2\pi}-\tfrac{1}{4}\,du=\tfrac{55\pi}{2}.\end{aligned}$$

Now let’s consider the circular top of the object, which we denote $S_2.$ We see that $S_2$ is a circle of radius 1 centered at point $(0,0,4),$ sitting in plane $z=4.$ This surface has parameterization $\mathbf{r}(u,v)=\langle v\cos u,v\sin u,4\rangle,$ $0\le u<2\pi,$ $0\le v\le1.$ Therefore,

$$\mathbf{t}_u=\langle-v\sin u,v\cos u,0\rangle\quad\text{and}\quad \mathbf{t}_v=\langle\cos u,\sin u,0\rangle,$$

and

$$\mathbf{t}_u\times\mathbf{t}_v=\langle0,0,-v\sin^2u-v\cos^2u\rangle=\langle0,0,-v\rangle.$$

Since the surface is oriented outward and $S_2$ is the top of the object, we instead take vector $\mathbf{t}_v\times\mathbf{t}_u=\langle0,0,v\rangle.$ By the flux integral formula, the heat flow across $S_2$ is

$$\begin{aligned}\iint_{S_2}-k\nabla T\cdot d\mathbf{S}&=-55\int_0^{2\pi}\int_0^1\nabla T(u,v)\cdot(\mathbf{t}_v\times\mathbf{t}_u)\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1\langle8v\cos u,8v\sin u,v^2\cos^2u+v^2\sin^2u\rangle\\[4pt]&\qquad\cdot\langle0,0,v\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1\langle8v\cos u,8v\sin u,v^2\rangle\cdot\langle0,0,v\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_0^1v^3\,dv\,du=-\tfrac{55\pi}{2}.\end{aligned}$$

Last, let’s consider the cylindrical side of the object. This surface has parameterization $\mathbf{r}(u,v)=\langle\cos u,\sin u,v\rangle,$ $0\le u<2\pi,$ $1\le v\le4.$ As in the example on choosing an orientation, with $r=1,$ we know that $\mathbf{t}_u\times\mathbf{t}_v=\langle\cos u,\sin u,0\rangle.$ By the flux integral formula,

$$\begin{aligned}\iint_{S_3}-k\nabla T\cdot d\mathbf{S}&=-55\int_0^{2\pi}\int_1^4\nabla T(u,v)\cdot(\mathbf{t}_u\times\mathbf{t}_v)\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_1^4\langle2v\cos u,2v\sin u,\cos^2u+\sin^2u\rangle\\[4pt]&\qquad\cdot\langle\cos u,\sin u,0\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_1^4\langle2v\cos u,2v\sin u,1\rangle\cdot\langle\cos u,\sin u,0\rangle\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_1^4(2v\cos^2u+2v\sin^2u)\,dv\,du\\[4pt]&=-55\int_0^{2\pi}\int_1^4 2v\,dv\,du=-55\int_0^{2\pi}15\,du=-1{,}650\pi.\end{aligned}$$

Therefore, the rate of heat flow across $S$ is $\tfrac{55\pi}{2}-\tfrac{55\pi}{2}-1{,}650\pi=-1{,}650\pi.$

*Source note:* The source’s result is $-110\pi.$ In the integral over the side of the cylinder, it changes the limits of $v$ from $1$ and $4$ to $0$ and $1$ after the second line. The limits belong to $1\le v\le4,$ and the result is corrected here. The source also writes $\mathbf{t}_v\times\mathbf{t}_u$ for the outward vector $\mathbf{t}_u\times\mathbf{t}_v$ on the side, $v\sin u$ for $\sin u$ in $\mathbf{t}_v$ on the bottom and the top, and $S_1$ for $S_2$ at the top.

{{< fillin
  question="A cast-iron solid ball is given by inequality $x^2+y^2+z^2\le1.$ The temperature at a point in a region containing the ball is $T(x,y,z)=\tfrac{1}{3}(x^2+y^2+z^2).$ The thermal conductivity of cast iron is $k=55.$ Find the heat flow across the boundary of the solid if this boundary is oriented outward. Enter the exact value."
  answer="-\frac{440\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="Follow the steps of the example on heat flow."
>}}

*Source note:* The source does not give the conductivity in this checkpoint. It is the value from the example on heat flow, which the source’s answer uses.

## Key concepts

- Surfaces can be parameterized, just as curves can be parameterized. In general, surfaces must be parameterized with two parameters.
- Surfaces can sometimes be oriented, just as curves can be oriented. Some surfaces, such as a Möbius strip, cannot be oriented.
- A surface integral is like a line integral in one higher dimension. The domain of integration of a surface integral is a surface in a plane or space, rather than a curve in a plane or space.
- The integrand of a surface integral can be a scalar function or a vector field. To calculate a surface integral with an integrand that is a function, use the scalar surface integral formula. To calculate a surface integral with an integrand that is a vector field, use the flux integral formula.
- If $S$ is a surface, then the area of $S$ is $\iint_S dS.$

## Key equations

| Name | Equation |
|---|---|
| Scalar surface integral | $\iint_S f(x,y,z)\,dS=\iint_D f(\mathbf{r}(u,v))\lVert\mathbf{t}_u\times\mathbf{t}_v\rVert\,dA$ |
| Flux integral | $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS=\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{t}_u\times\mathbf{t}_v)\,dA$ |

## Key terms

- **flux integral** — another name for a surface integral of a vector field; the preferred term in physics and engineering
- **grid curves** — curves on a surface that are the images, under its parameterization, of the grid lines in the parameter domain
- **heat flow** — a vector field proportional to the negative temperature gradient in an object
- **mass flux** — the rate of mass flow of a fluid per unit area, measured in mass per unit time per unit area
- **orientation of a surface** — if a surface has an “inner” side and an “outer” side, then an orientation is a choice of the inner or the outer side; the surface could also have “upward” and “downward” orientations
- **parameter domain (parameter space)** — the region of the $uv$-plane over which the parameters $u$ and $v$ vary for parameterization $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$
- **parameterized surface (parametric surface)** — a surface given by a description of the form $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle,$ where the parameters $u$ and $v$ vary over a parameter domain in the $uv$-plane
- **regular parameterization** — parameterization $\mathbf{r}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ such that $\mathbf{r}_u\times\mathbf{r}_v$ is not zero for any point $(u,v)$ in the parameter domain
- **surface area** — the area of surface $S$ given by the surface integral $\iint_S dS$
- **surface integral** — an integral of a function over a surface
- **surface integral of a scalar-valued function** — a surface integral in which the integrand is a scalar function
- **surface integral of a vector field** — a surface integral in which the integrand is a vector field

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Find the parametric representations of a cylinder, a cone, and a sphere

{{< multiplechoice
  question="True or false? Surface $\mathbf{r}=\langle v\cos u,v\sin u,v^2\rangle,$ for $0\le u\le\pi,$ $0\le v\le2,$ is the same as surface $\mathbf{r}=\langle\sqrt{v}\cos2u,\sqrt{v}\sin2u,v\rangle,$ for $0\le u\le\tfrac{\pi}{2},$ $0\le v\le4.$"
  answer="true"
  hint="Work out both sides of the statement separately from the parameterizations, then compare them."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Find a parametric description for plane $3x-2y+z=2,$ with $x=u$ and $y=v.$ Enter $\mathbf{r}(u,v)$ as a vector."
  answer="\langle u,v,2-3u+2v\rangle"
  hint="Solve the equation of the plane for $z,$ then write $z$ in terms of the parameters."
>}}

{{< fillin
  question="Find a parametric description for plane $2x-4y+3z=16,$ with $x=u$ and $y=v.$ Enter $\mathbf{r}(u,v)$ as a vector."
  answer="\langle u,v,\frac{16-2u+4v}{3}\rangle"
  hint="The first two components are given. The third comes from solving the equation of the plane for $z.$"
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The part of a circular cylinder around the z-axis that lies in the first octant. It meets the x-axis at x = 3 and the y-axis at y = 3, and it reaches from z = 0 up to z = 3.","projection":{"azimuth":45,"elevation":41.5},"unit":48,"axes":{"x":{"from":0,"to":5.3,"arrows":false,"hidden":"omit","tickStep":0.5,"tickFrom":3,"tickTo":5,"tickLabels":[3,4,5],"tickLabelOffset":[-11,-6]},"y":{"from":0,"to":5.3,"arrows":false,"hidden":"omit","tickStep":0.5,"tickFrom":3,"tickTo":5,"tickLabels":[3,4,5],"tickLabelOffset":[11,-6]},"z":{"from":0,"to":5.3,"arrows":false,"hidden":"omit","tickStep":0.5,"tickTo":5,"tickLabels":[1,2,3,4,5]}},"quadrics":[{"kind":"cylinder","r":3,"from":0,"to":3,"turn":[0,90],"mesh":[9,6],"opaque":"glass","fill":0.12}]}
{{< /apfigure >}}

{{< fillin
  question="Find a parametric description for the portion of cylinder $x^2+y^2=9$ in the first octant, for $0\le z\le3,$ shown in the graph above, with $x=3\cos u$ and $z=v,$ where $u$ is the polar angle. Enter $\mathbf{r}(u,v)$ as a vector."
  answer="\langle3\cos(u),3\sin(u),v\rangle"
  accept="\langle3\cos(u),\sqrt{9-9\cos^2(u)},v\rangle"
  hint="Find $y$ from the equation of the cylinder. In the first octant, no coordinate is negative."
>}}

{{< fillin
  question="Let $x=3\cos u$ and $z=v,$ where $u$ is the polar angle, be used to parameterize the portion of cylinder $x^2+y^2=9$ in the first octant, for $0\le z\le3.$ Find the interval for $u$ that traces out this portion once. Enter it in the form $a\le u\le b.$"
  answer="0\le u\le\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Look straight down on the $xy$-plane, and find the polar angles at the two ends of the arc."
>}}

### Describe the surface integral of a scalar-valued function over a parametric surface

{{< multiplechoice
  question="True or false? If surface $S$ is given by $\{(x,y,z):0\le x\le1,0\le y\le1,z=10\},$ then $\iint_S f(x,y,z)\,dS=\int_0^1\int_0^1f(x,y,10)\,dx\,dy.$"
  answer="true"
  hint="Work out both sides of the statement separately from a parameterization, then compare them."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="Let $S$ be the hemisphere $x^2+y^2+z^2=4,$ with $z\ge0.$ Evaluate $\iint_S z\,dS.$ Enter the exact value."
  answer="8\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Use the parameterization of a sphere by $\phi$ and $\theta,$ and stop $\phi$ at the $xy$-plane."
>}}

{{< fillin
  question="Let $S$ be the hemisphere $x^2+y^2+z^2=4,$ with $z\ge0.$ Evaluate $\iint_S(x^2+y^2)z\,dS.$ Enter the exact value."
  answer="16\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Write $x^2+y^2$ and $z$ in terms of $\phi.$ Then substitute $w=\sin\phi.$"
>}}

{{< fillin
  question="Evaluate surface integral $\iint_S g\,dS,$ where $g(x,y,z)=xz+2x^2-3xy$ and $S$ is the portion of plane $2x-3y+z=6$ that lies over unit square $R:$ $0\le x\le1,$ $0\le y\le1.$ Enter the exact value."
  answer="3\sqrt{14}"
  answerForm="exact"
  hint="Solve the equation of the plane for $z$ and substitute it into $g.$ Several terms cancel."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A curved surface in a box where x, y, and z run from 0 to 1. It rises steeply from the edge x = 0, z = 0 and bends over toward the edge x = 1, z = 1. In the y direction it is straight.","projection":{"azimuth":164,"elevation":30},"unit":190,"boxes":[{"from":[0,0,0],"to":[1,1,1],"hidden":"dashed","ticks":[{"edge":"0*0","step":0.5,"along":"-x","label":"y"},{"edge":"*10","step":0.5,"along":"y","label":"x"},{"edge":"00*","step":0.5,"along":"-y","label":"z"}]}],"surfaces":[{"x":"u^2","y":"v","z":"u","u":[0,1],"v":[0,1],"samples":[30,2],"mesh":[12,12]}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\iint_S(x-y^2+z)\,dS,$ where $S$ is the surface shown in the graph above, defined by $\mathbf{r}(u,v)=u^2\,\mathbf{i}+v\,\mathbf{j}+u\,\mathbf{k},$ $0\le u\le1,$ $0\le v\le1.$ Use a calculator or a computer, and round to four decimal places."
  answer="0.9617"
  answerForm="decimal"
  hint="Integrate with respect to $v$ first. The magnitude of the cross product depends on $u$ only."
>}}

*Source note:* The source’s drawing prints 1.0 at both ends of the edge for $y.$ The edge runs from $0$ to $1,$ and it is numbered that way here.

{{< fillin
  question="Evaluate $\iint_S(x^2+y^2)\,dS,$ where $S$ is the surface of hemisphere $z=\sqrt{1-x^2-y^2},$ and above the plane $z=0.$ Enter the exact value."
  answer="\frac{4\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="In terms of $\phi,$ the integrand and the magnitude of the cross product give an odd power of $\sin\phi.$ Split off one factor and rewrite the rest with $\cos\phi.$"
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The part of a cone around the z-axis between two horizontal planes, z = 1 and z = 4, in a box. The cone opens upward.","projection":{"azimuth":35,"elevation":18},"unit":34,"boxes":[{"from":[-4.5,-4.5,0],"to":[4.5,4.5,4.5],"hidden":"dashed","ticks":[{"edge":"0*1","step":2,"from":-4,"to":4,"along":"-x","label":"y"},{"edge":"*10","step":2,"from":-4,"to":4,"along":"y","label":"x"},{"edge":"01*","step":2,"from":0,"to":4,"along":"y","label":"z"}]}],"quadrics":[{"kind":"cone","a":1,"b":1,"from":1,"to":4,"fill":0.18}],"planes":[{"z":1,"within":{"x":[-4.5,4.5],"y":[-4.5,4.5],"z":[0,5]},"opaque":"glass","fill":0.07},{"z":4,"within":{"x":[-4.5,4.5],"y":[-4.5,4.5],"z":[0,5]},"opaque":"glass","fill":0.07}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\iint_S x^2z\,dS,$ where $S$ is the portion of cone $z^2=x^2+y^2$ that lies between planes $z=1$ and $z=4,$ shown in the graph above. Enter the exact value."
  answer="\frac{1023\sqrt{2}\pi}{5}"
  answerForm="evaluated-trig radians single-term"
  hint="Parameterize the cone by the height $u$ and the polar angle $v,$ and integrate over the angle first. After typing a square root, press the right-arrow key before typing what follows it."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A quarter of a circular cylinder of radius 1 around the y-axis, in a box. It bends down from the height z = 1 above the y-axis to the xy-plane at x = 1, and it runs from the xz-plane to the plane y = 3.","projection":{"x":[-20,1.2],"y":[36,0.32],"z":[90,1]},"unit":190,"boxes":[{"from":[0,0,0],"to":[1.08,3.15,1.15],"hidden":"dashed","ticks":[{"edge":"0*1","step":1,"from":0,"to":3,"along":"-x","label":"y"},{"edge":"*00","step":0.5,"from":0,"to":1,"along":"-y","label":"x"},{"edge":"00*","step":0.5,"from":0,"to":1,"along":"-x","label":"z"}]}],"surfaces":[{"x":"sin(u)","y":"v","z":"cos(u)","u":[0,"pi/2"],"v":[0,3],"samples":[30,2],"mesh":[9,12]}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate $\iint_S(z+y)\,dS,$ where $S$ is the part of the graph of $z=\sqrt{1-x^2}$ in the first octant between the $xz$-plane and plane $y=3,$ shown in the graph above. Use a calculator or a computer, and round to one decimal place."
  answer="10.1"
  answerForm="decimal"
  hint="The surface is a quarter of a circular cylinder around the $y$-axis. Use $y$ and an angle as parameters."
>}}

{{< multiplechoice
  question="Surface $S$ is the portion of the graph of $4x+y=8$ bounded by the coordinate planes and plane $z=6.$ Express surface integral $\iint_S(x^2-2y+z)\,dS$ as an iterated double integral by using a projection of $S$ onto the $yz$-plane."
  answer="$\int_0^8\int_0^6\left(4-3y+\tfrac{1}{16}y^2+z\right)\left(\tfrac{1}{4}\sqrt{17}\right)dz\,dy$"
  hint="Solve the equation of the plane for $x$ and take $y$ and $z$ as the parameters. Find the magnitude of the cross product and the range of each parameter."
>}}
$\int_0^6\int_0^8\left(4-3y+\tfrac{1}{16}y^2+z\right)\left(\tfrac{1}{4}\sqrt{17}\right)dz\,dy$
$\int_0^8\int_0^6\left(4-3y+\tfrac{1}{16}y^2+z\right)dz\,dy$
$\int_0^8\int_0^6\left(4-3y+\tfrac{1}{16}y^2+z\right)\left(\tfrac{1}{4}\sqrt{17}\right)dz\,dy$
$\int_0^6\int_0^8\left(4-3y+\tfrac{1}{16}y^2+z\right)dz\,dy$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Surface $S$ is the portion of the graph of $4x+y=8$ bounded by the coordinate planes and plane $z=6.$ Express surface integral $\iint_S(x^2-2y+z)\,dS$ as an iterated double integral by using a projection of $S$ onto the $xz$-plane."
  answer="$\int_0^2\int_0^6[x^2-2(8-4x)+z]\sqrt{17}\,dz\,dx$"
  hint="Solve the equation of the plane for $y$ and take $x$ and $z$ as the parameters. Find the magnitude of the cross product and the range of each parameter."
>}}
$\int_0^2\int_0^6[x^2-2(8-4x)+z]\sqrt{17}\,dz\,dx$
$\int_0^8\int_0^6[x^2-2(8-4x)+z]\sqrt{17}\,dz\,dx$
$\int_0^2\int_0^6[x^2-2(8-4x)+z]\left(\tfrac{1}{4}\sqrt{17}\right)dz\,dx$
$\int_0^8\int_0^6[x^2-2(8-4x)+z]\left(\tfrac{1}{4}\sqrt{17}\right)dz\,dx$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate surface integral $\iint_S(x^2z+y^2z)\,dS,$ where $S$ is hemisphere $x^2+y^2+z^2=a^2,$ $z\ge0.$ Give your answer in terms of $a.$"
  answer="\frac{\pi a^5}{2}"
  answerForm="single-term"
  hint="Factor $z$ out of the integrand. Count the powers of $a$ in the integrand and in the magnitude of the cross product."
>}}

{{< fillin
  question="Evaluate surface integral $\iint_S x^2yz\,dS,$ where $S$ is the part of plane $z=1+2x+3y$ that lies above rectangle $0\le x\le3$ and $0\le y\le2.$ Enter the exact value."
  answer="171\sqrt{14}"
  answerForm="exact"
  hint="Substitute for $z$ and multiply out before you integrate over the rectangle."
>}}

{{< fillin
  question="Evaluate surface integral $\iint_S yz\,dS,$ where $S$ is the part of plane $z=y+3$ that lies inside cylinder $x^2+y^2=1.$ Enter the exact value."
  answer="\frac{\sqrt{2}\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  hint="Integrate over the unit disk in polar coordinates. One of the two terms contributes nothing. After typing a square root, press the right-arrow key before typing what follows it."
>}}

### Use a surface integral to calculate the area of a given surface

{{< fillin
  question="Find the area of half cylinder $\{(r,\theta,z):r=4,0\le\theta\le\pi,0\le z\le7\}$ using a parametric description of the surface. Enter the exact value."
  answer="28\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Take $\theta$ and $z$ as the parameters, and find the magnitude of the cross product of the two tangent vectors."
>}}

{{< multiplechoice
  question="True or false? The part of plane $z=y$ that lies above the unit square $0\le x\le1,$ $0\le y\le1$ in the $xy$-plane has area $1.$"
  answer="false"
  hint="Work out both sides of the statement separately from a parameterization, then compare them."
>}}
true
false
{{< /multiplechoice >}}

### Explain the meaning of an oriented surface, giving an example

{{< fillin
  question="Evaluate $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS$ for vector field $\mathbf{F}(x,y,z)=x\,\mathbf{i}+y\,\mathbf{j},$ where $S$ is hemisphere $z=\sqrt{1-x^2-y^2}$ and $\mathbf{N}$ is an upward pointing normal vector to surface $S.$ Enter the exact value."
  answer="\frac{4\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  hint="On the unit sphere, the outward unit normal at $(x,y,z)$ is $\langle x,y,z\rangle.$ Check that it points upward on this hemisphere, and use it for $\mathbf{N}.$"
>}}

{{< fillin
  question="Use geometric reasoning to evaluate $\iint_S(x\,\mathbf{i}+y\,\mathbf{j})\cdot d\mathbf{S},$ where $S$ is surface $x^2+y^2=4,$ $1\le z\le3,$ oriented with unit normal vectors pointing outward. Enter the exact value."
  answer="16\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Compare the direction of the field with the direction of $\mathbf{N}$ at a point of the surface. Then $\mathbf{F}\cdot\mathbf{N}$ is constant."
>}}

### Describe the surface integral of a vector field

{{< fillin
  question="Compute $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS,$ where $\mathbf{F}(x,y,z)=xy\,\mathbf{i}+z\,\mathbf{j}+(x+y)\,\mathbf{k}$ and $\mathbf{N}$ is an upward pointing normal vector of $S,$ where $S$ is the triangular region of the plane $x+y+z=1$ in the first octant. Enter the exact value."
  answer="\frac{13}{24}"
  answerForm="decimal-or-fraction"
  hint="Take $x$ and $y$ as the parameters. Substitute for $z$ in $\mathbf{F},$ and integrate over the triangle under $S$ in the $xy$-plane."
>}}

{{< fillin
  question="Compute $\iint_S\mathbf{F}\cdot\mathbf{N}\,dS,$ where $\mathbf{F}(x,y,z)=xyz\,\mathbf{i}+xyz\,\mathbf{j}+xyz\,\mathbf{k}$ and $\mathbf{N}$ is an outward normal vector of $S,$ where $S$ is the surface of the five faces of the unit cube $0\le x\le1,$ $0\le y\le1,$ $0\le z\le1$ missing $z=0.$"
  answer="\frac{3}{4}"
  answerForm="decimal-or-fraction"
  hint="Take the five faces one at a time. On some of them the field is zero."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A smaller sphere inside a larger one, both centered at the origin. The smaller one is labeled A and has radius a; the larger one is labeled B and has radius b. Arrows of the radial field at the larger sphere point straight away from the origin.","projection":{"azimuth":40,"elevation":20},"unit":48,"axes":{"x":[0,5.6],"y":[0,4.3],"z":[0,4]},"quadrics":[{"kind":"sphere","r":2.6,"opaque":"glass","fill":0.07,"samples":[36,18]},{"kind":"sphere","r":1.5,"fill":0.2,"samples":[36,18]}],"segments":[{"from":[0,0,0],"to":[-0.9912,0.6683,0.906],"width":"thin","hidden":"show"},{"from":[0,0,0],"to":[0.4921,-1.6766,1.9253],"width":"thin","hidden":"show"},{"from":[-1.694,1.9706,0.0853],"to":[-2.0849,2.4253,0.1049],"arrows":"end"},{"from":[-1.7364,1.2176,1.5042],"to":[-2.1371,1.4986,1.8513],"arrows":"end"},{"from":[-1.1155,-0.0005,2.3486],"to":[-1.3729,-0.0006,2.8905],"arrows":"end"},{"from":[-0.0685,-1.2183,2.2959],"to":[-0.0843,-1.4995,2.8257],"arrows":"end"},{"from":[1.0046,-1.9708,1.3662],"to":[1.2364,-2.4257,1.6815],"arrows":"end"},{"from":[1.694,-1.9706,-0.0853],"to":[2.0849,-2.4253,-0.1049],"arrows":"end"},{"from":[1.7364,-1.2176,-1.5042],"to":[2.1371,-1.4986,-1.8513],"arrows":"end"},{"from":[1.1155,0.0005,-2.3486],"to":[1.3729,0.0006,-2.8905],"arrows":"end"},{"from":[0.0685,1.2183,-2.2959],"to":[0.0843,1.4995,-2.8257],"arrows":"end"},{"from":[-1.0046,1.9708,-1.3662],"to":[-1.2364,2.4257,-1.6815],"arrows":"end"}],"texts":[{"at":[-0.5617,0.3787,0.5134],"text":"a","italic":true,"dx":4,"dy":14},{"at":[0.3786,-1.2897,1.481],"text":"b","italic":true,"dx":-8,"dy":2,"anchor":"end"},{"at":[0.262,0.2198,-0.9397],"text":"A","italic":true,"anchor":"middle","dy":5},{"at":[0.5371,0.4507,-1.9264],"text":"B","italic":true,"anchor":"middle","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="Consider the radial fields $\mathbf{F}=\tfrac{\langle x,y,z\rangle}{(x^2+y^2+z^2)^{p/2}},$ where $p$ is a real number. Let $S$ consist of spheres $A$ and $B$ centered at the origin with radii $0<a<b,$ shown in the graph above. The total outward flux across $S$ consists of the outward flux across the outer sphere $B$ less the flux into $S$ across inner sphere $A.$ Find the total outward flux across $S$ for $p=3.$"
  answer="0"
  answerForm="decimal"
  hint="On a sphere centered at the origin, $\mathbf{F}\cdot\mathbf{N}$ is constant. Find the flux across a sphere of radius $R,$ then use it for both spheres."
>}}

*Source note:* The arrows of the source’s drawing point toward the origin. The field of the exercise points away from it, and the arrows are drawn that way here.

### Use surface integrals to solve applied problems

{{< fillin
  question="A lamina has the shape of the surface $z=4-x-2y$ with $z\ge0,$ $x\ge0,$ $y\ge0,$ and its density is $\rho=x.$ Use a calculator or a computer to approximate its mass. Round to four decimal places."
  answer="13.0639"
  answerForm="decimal"
  hint="Find the triangle in the $xy$-plane that lies under the surface. The magnitude of the cross product is constant."
>}}

{{< fillin
  question="A lamina has the shape of the surface $x^2+y^2+z^2=5$ with $z\ge1,$ and its density is $\rho=\theta^2,$ where $\theta$ is the polar angle, $0\le\theta\le2\pi.$ Use a calculator or a computer to approximate its mass. Round to four decimal places."
  answer="228.5313"
  answerForm="decimal"
  hint="Use the parameterization of a sphere. The circle where the plane $z=1$ meets the sphere gives the largest value of $\phi,$ and the integral is a product of an integral in $\theta$ and an integral in $\phi.$"
>}}

{{< fillin
  question="Find the mass of a lamina of density $\rho(x,y,z)=z$ in the shape of hemisphere $z=(a^2-x^2-y^2)^{1/2}.$ Give your answer in terms of $a.$"
  answer="\pi a^3"
  answerForm="single-term"
  hint="Parameterize the hemisphere by $\phi$ and $\theta,$ and keep the radius $a$ in every step."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of a sphere centered at the origin, with a cone inside it that opens upward from the origin and comes out through the sphere. The part of the sphere inside the cone is a cap around the z-axis, shaded darker.","projection":{"azimuth":-15,"elevation":16},"unit":92,"axes":{"x":[0,4.2],"y":[0,2.2],"z":[0,2.1]},"quadrics":[{"kind":"cone","a":1,"b":1,"from":0,"to":1.35,"fill":0.1,"opaque":"glass"},{"kind":"sphere","r":1.45,"from":0,"to":1.025305,"opaque":"glass","fill":0.06,"samples":[36,9]},{"kind":"sphere","r":1.45,"from":1.025305,"fill":0.22,"samples":[36,9]}],"texts":[{"at":[0,0,0],"text":"(0, 0, 0)","dx":-6,"dy":19,"anchor":"end"}]}
{{< /apfigure >}}

{{< fillin
  question="A lamina has the shape of the portion of sphere $x^2+y^2+z^2=a^2$ that lies within cone $z=\sqrt{x^2+y^2},$ the cap shown in the graph above. Determine the mass of the lamina if $\rho(x,y,z)=x^2y^2z.$ Give your answer in terms of $a.$"
  answer="\frac{\pi a^7}{192}"
  answerForm="single-term"
  hint="Find the angle between the cone and the $z$-axis for the limit on $\phi.$ The integral is a product of an integral in $\theta$ and an integral in $\phi.$"
>}}

{{< fillin
  question="A paper cup has the shape of an inverted right circular cone of height 6 in. and radius of top 3 in. If the cup is full of water weighing 62.5 lb/ft³, find the total force exerted by the water on the inside surface of the cup, in pounds. Round to two decimal places."
  answer="4.57"
  answerForm="decimal"
  hint="At depth $d$ below the top, the pressure is the weight of the water per unit volume times $d.$ Integrate the pressure over the cone, and use one unit of length throughout."
>}}

{{< fillin
  question="The heat flow vector field for conducting objects is $\mathbf{F}=-k\nabla T,$ where $T(x,y,z)$ is the temperature in the object and $k>0$ is a constant that depends on the material. Find the outward flux of $\mathbf{F}$ across sphere $x^2+y^2+z^2=a^2$ for the temperature distribution $T(x,y,z)=-\ln(x^2+y^2+z^2),$ and assume $k=1.$ Give your answer in terms of $a.$"
  answer="8\pi a"
  answerForm="single-term"
  hint="Find the gradient, and compare its direction with that of $\mathbf{N}$ on the sphere."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 6.6: Surface Integrals](https://openstax.org/books/calculus-volume-3/pages/6-6-surface-integrals) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The surfaces that the source draws without a formula, and the curve that is turned about the $x$-axis, are formulas fitted to its drawings. A source figure with several panels is drawn as separate figures, some with a short caption added; the plus sign, the equals sign, and the arrows labeled $\mathbf{r}$ between panels are left out. In the figure with the grid lines, the point is labeled $(u_i,v_j),$ as in the text, and brackets stand for the braces. In the figure of the tangent plane’s parallelogram, the arrows from the point to the corners of the curved piece are left out. The axes in the figure of the line are given their letters. The end of the surface of revolution of $y=x^2$ and the angle in the right triangle have the names that their examples use, each with a note in place. In the figures for the practice exercises, the frames around the hemisphere with a cone and around the two spheres and the shaded planes at the ends of the quarter cylinder are left out, the cone between two planes is drawn without its tip, the part of the sphere inside the cone is shaded, the ticks without a number on the edges of the boxes are left out, the edge for $y$ in the figure of the surface in a unit box is numbered from $0$ to $1,$ with a note in place, the two spheres have their letters and radii marked, and the arrows of the radial field are drawn at the larger sphere only and point outward, with a note in place. Cross-references to numbered equations, examples, and figures are reworded to name what they point to. Five of them pointed to the wrong equation or example and are corrected: in the example on the mass of a sheet, in the example on mass flow rate, for the side of the cylinder in the example on heat flow, and in the hints of two checkpoints. In the text, a point of the $xy$-plane, the domain of a paraboloid, the condition for a regular curve, the equations of two grid lines, the caption that calls a segment a line, the sides of the parallelogram in a caption, the caption on the area of a surface of revolution, the direction of the standard orientation of a graph, and the name and the description of a mass flow rate are corrected, each with a note in place. The key term on grid curves says that they are images of grid lines, as the text does, where the source calls them parallel to grid lines. In the worked examples, a limit of integration, the denominator of an antiderivative, a missing $z^2,$ two components of tangent vectors, a fraction, and the heat flow across the side of a cylinder with the total that depends on it are corrected, each with a note in place. The zero vector, a velocity in an integral, and a vector in a caption are set in bold, and the area of a piece of surface is not; a letter is moved to the point where a function is evaluated; the word surface stands for line in the sentence on domains that are not rectangles; the range of $\phi$ in the example on a sphere includes $\pi;$ the caption on a tangent plane says that the cross product is not zero; a letter S under an integral sign, a stray word, a missing article, a missing word in the analysis of the example on a piecewise smooth surface, and a few punctuation marks are corrected; the last sentence of the example on a piece of a sphere begins with Therefore in place of Since, which left it unfinished; a bold subscript and an upright product with a cosine are set in italic letters; parentheses are added around integrands that are sums; and long calculations are broken over more lines. Each checkpoint is an interactive component. The answer to the one on a smooth parameterization is corrected, and the one on a cast-iron ball states the conductivity, each with a note in place. The one on the area of a cylinder asks for the magnitude of the cross product in place of a proof, the parameterization of the cone names its parameters and leaves out their ranges, and two ask the reader to choose a description of the surface. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. The $[\mathrm{T}]$ marker and the computer algebra system are dropped; four questions say to use a calculator or a computer. The parameterizations to find name their parameters, and the one of a cylinder is asked in two parts. The two integrals to set up are asked as a choice among integrals. Their instruction, which has a projection on $S$ on a plane, is corrected to a projection of $S$ onto the plane, and the words normal vector $S$ in two exercises are corrected to normal vector of $S.$ The exercise that asks to show that a flux is independent of the radii asks for the flux. The range of $\theta$ is stated for the lamina with density $\theta^2,$ and the lamina within a cone is described in fewer words. One question is written for this page from the section’s own text. Instructions on the form of an answer, hints for the practice exercises, a line on typing a vector, given twice, and, in the hints of four questions, a sentence on typing past a square root are added.</small>
