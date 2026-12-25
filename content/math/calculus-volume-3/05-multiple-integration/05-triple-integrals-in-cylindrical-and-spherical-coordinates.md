---
title: Triple Integrals in Cylindrical and Spherical Coordinates
description: >-
  Triple integrals over regions with circular or spherical symmetry, set up and evaluated in cylindrical and spherical coordinates, with the volumes of spheres, ellipsoids, and other solids — adapted from OpenStax Calculus Volume 3, Section 5.5.
source_section: "5.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Evaluate a triple integral by changing to cylindrical coordinates.
- Evaluate a triple integral by changing to spherical coordinates.
{{< /callout >}}

Earlier in this chapter we showed how to convert a double integral in rectangular coordinates into a double integral in polar coordinates in order to deal more conveniently with problems involving circular symmetry. A similar situation occurs with triple integrals, but here we need to distinguish between cylindrical symmetry and spherical symmetry. In this section we convert triple integrals in rectangular coordinates into a triple integral in either cylindrical or spherical coordinates.

Also recall the chapter opener, which showed the opera house l’Hemisfèric in Valencia, Spain. It has four sections with one of the sections being a theater in a five-story-high sphere (ball) under an oval roof as long as a football field. Inside is an IMAX screen that changes the sphere into a planetarium with a sky full of $9{,}000$ twinkling stars. Using triple integrals in spherical coordinates, we can find the volumes of different geometric shapes like these.

## Review of Cylindrical Coordinates

As we have seen earlier, in two-dimensional space $\mathbb{R}^2,$ a point with rectangular coordinates $(x,y)$ can be identified with $(r,\theta)$ in polar coordinates and vice versa, where $x=r\cos\theta,$ $y=r\sin\theta,$ $r^2=x^2+y^2$ and $\tan\theta=\left(\tfrac{y}{x}\right)$ are the relationships between the variables.

In three-dimensional space $\mathbb{R}^3,$ a point with rectangular coordinates $(x,y,z)$ can be identified with cylindrical coordinates $(r,\theta,z)$ and vice versa. We can use these same conversion relationships, adding $z$ as the vertical distance to the point from the $xy$-plane as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The point P(x, y, z), also P(r, θ, z), above the xy‐plane. A dashed vertical line of length z drops from P to the plane. From there a line of length r runs to the origin, making the angle θ with the x-axis. In the plane, r is the hypotenuse of a right triangle with legs x, along the x-axis, and y.","unit":42,"projection":{"x":[241,0.9],"y":[-3.5,1],"z":[90,1]},"axes":{"x":[0,2.7],"y":[0,6.9],"z":[0,5.8]},"segments":[{"from":[0,0,0],"to":[2.4,0,0],"width":"heavy","label":"x","italic":true,"labelOffset":[-13,0]},{"from":[2.4,0,0],"to":[2.4,6.2,0],"label":"y","italic":true,"labelOffset":[0,17]},{"from":[0,0,0],"to":[2.4,6.2,0],"dashed":true,"label":"r","italic":true,"labelOffset":[4,-8]},{"from":[2.4,6.2,0],"to":[2.4,6.2,4.6],"dashed":true,"label":"z","italic":true,"labelOffset":[10,8]}],"points":[{"at":[2.4,6.2,4.6]}],"texts":[{"at":[2.4,6.2,4.6],"text":"\\mathit{P}(\\mathit{x}, \\mathit{y}, \\mathit{z})","dx":-4,"dy":-28},{"at":[2.4,6.2,4.6],"text":"\\mathit{P}(\\mathit{r}, \\mathit{θ}, \\mathit{z})","dx":-4,"dy":-11}],"angles":[{"from":[1,0,0],"to":[2.4,6.2,0],"r":0.75,"label":"θ","arrows":"end","labelOffset":[1,14],"italic":true},{"at":[2.4,0,0],"from":[-1,0,0],"to":[0,1,0],"r":0.38,"rightAngle":true},{"at":[2.4,6.2,0],"from":[-2.4,-6.2,0],"to":[0,0,1],"r":0.38,"rightAngle":true}]}
{{< /apfigure >}}

*Cylindrical coordinates are similar to polar coordinates with a vertical $z$ coordinate added.*

To convert from rectangular to cylindrical coordinates, we use the conversion $x=r\cos\theta$ and $y=r\sin\theta.$ To convert from cylindrical to rectangular coordinates, we use $r^2=x^2+y^2$ and $\tan\theta=\tfrac{y}{x}.$ The $z$-coordinate remains the same in both cases.

In the two-dimensional plane with a rectangular coordinate system, when we say $x=k$ (constant) we mean an unbounded vertical line parallel to the $y$-axis and when $y=l$ (constant) we mean an unbounded horizontal line parallel to the $x$-axis. With the polar coordinate system, when we say $r=c$ (constant), we mean a circle of radius $c$ units and when $\theta=\alpha$ (constant) we mean an infinite ray making an angle $\alpha$ with the positive $x$-axis.

Similarly, in three-dimensional space with rectangular coordinates $(x,y,z),$ the equations $x=k,\,y=l,$ and $z=m,$ where $k,l,$ and $m$ are constants, represent unbounded planes parallel to the $yz$-plane, $xz$-plane and $xy$-plane, respectively. With cylindrical coordinates $(r,\theta,z),$ by $r=c,\,\theta=\alpha,$ and $z=m,$ where $c,\alpha,$ and $m$ are constants, we mean an unbounded vertical cylinder with the $z$-axis as its radial axis; a half-plane with its edge on the $z$-axis, making a constant angle $\alpha$ with the $xz$-plane; and an unbounded horizontal plane parallel to the $xy$-plane, respectively. This means that the circular cylinder $x^2+y^2=c^2$ in rectangular coordinates can be represented simply as $r=c$ in cylindrical coordinates. (Refer to [Cylindrical and Spherical Coordinates](/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/) for more review.)

*Source note:* The source says that $\theta=\alpha$ is a plane. It is a half-plane that starts at the $z$-axis, as $\theta=\alpha$ in the plane is a ray.

## Integration in Cylindrical Coordinates

Triple integrals can often be more readily evaluated by using cylindrical coordinates instead of rectangular coordinates. Some common equations of surfaces in rectangular coordinates along with corresponding equations in cylindrical coordinates are listed in the following table. These equations will become handy as we proceed with solving problems using triple integrals.

| | Circular cylinder | Circular cone | Sphere | Paraboloid |
| --- | --- | --- | --- | --- |
| Rectangular | $x^2+y^2=c^2$ | $z^2=c^2(x^2+y^2)$ | $x^2+y^2+z^2=c^2$ | $z=c(x^2+y^2)$ |
| Cylindrical | $r=c$ | $z^2=c^2r^2$ | $r^2+z^2=c^2$ | $z=cr^2$ |

*Equations of Some Common Shapes*

*Source note:* The source gives the cone as $z=cr$ in cylindrical coordinates. With $c>0$ and $r\ge0,$ that is only the upper half of the cone $z^2=c^2(x^2+y^2).$

As before, we start with the simplest bounded region $B$ in $\mathbb{R}^3,$ to describe in cylindrical coordinates, in the form of a cylindrical box, $B=\{(r,\theta,z)\mid a\le r\le b,\,\alpha\le\theta\le\beta,\,c\le z\le d\}$ (see the following figure). Suppose we divide each interval into $l,m,$ and $n$ subdivisions such that $\Delta r=\tfrac{b-a}{l},\,\Delta\theta=\tfrac{\beta-\alpha}{m},$ and $\Delta z=\tfrac{d-c}{n}.$ Then we can state the following definition for a triple integral in cylindrical coordinates.

{{< apfigure kind="space" >}}
{"ariaLabel":"A cylindrical box B with a grid on its faces. It lies between the heights z = c and z = d and between the angles θ = α and θ = β. Below it in the xy‐plane is the shaded region between the circles of radius a and b and between those two angles. One subbox is labeled B with subscript ijk = [r sub i−1, r sub i] × [θ sub j−1, θ sub j] × [z sub k−1, z sub k]. A sample point (r*, θ*, z*) with subscript ijk is marked on top.","unit":44,"projection":{"x":[240,0.8],"y":[-4,1],"z":[90,1]},"axes":{"x":[0,6],"y":{"from":0,"to":6.9,"hidden":"show"},"z":[0,6.3]},"quadrics":[{"kind":"cylinder","r":4.9,"from":1.7,"to":4.2,"turn":[50,84],"mesh":[4,3],"fill":0.2}],"surfaces":[{"x":"u*cos(50pi/180)","y":"u*sin(50pi/180)","z":"v","u":[1.7,4.9],"v":[1.7,4.2],"mesh":[5,3],"samples":[2,2],"fill":0.15}],"circles":[{"at":[0,0,4.2],"r":4.9,"inner":1.7,"plane":"xy","from":50,"to":84,"fill":0.1,"mesh":[4,5]},{"r":4.9,"inner":1.7,"plane":"xy","from":50,"to":84,"fill":0.3},{"r":4.9,"plane":"xy","from":30,"to":50},{"at":[0,0,1.7],"r":1.7,"plane":"xy","from":50,"to":84,"dashed":true,"hidden":"show"}],"segments":[{"from":[0,0,1.7],"to":[1.093,1.302,1.7],"dashed":true,"width":"thin"},{"from":[0,0,1.7],"to":[0.178,1.691,1.7],"dashed":true,"width":"thin"},{"from":[0,0,4.2],"to":[1.093,1.302,4.2],"dashed":true,"width":"thin"},{"from":[0,0,4.2],"to":[0.178,1.691,4.2],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[1.093,1.302,0],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[0.178,1.691,0],"dashed":true,"width":"thin"},{"from":[1.093,1.302,0],"to":[1.093,1.302,1.7],"dashed":true,"width":"thin"},{"from":[3.15,3.754,0],"to":[3.15,3.754,1.7],"dashed":true,"width":"thin"},{"from":[0.512,4.873,0],"to":[0.512,4.873,1.7],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[0.232,0.575,0],"width":"thin"},{"from":[0.412,1.02,0],"to":[0.637,1.576,0],"arrows":"end","width":"thin"},{"from":[0,0,0],"to":[3.754,3.15,0],"arrows":"end","width":"thin"},{"from":[3.15,3.754,0],"to":[3.632,4.328,0],"width":"thin"},{"from":[0.512,4.873,0],"to":[0.596,5.669,0],"width":"thin"},{"from":[0,1.6,5.3],"to":[1.824,3.504,4.2],"hidden":"show","width":"thin"},{"from":[0,6.4,3.3],"to":[2.115,3.77,4.155],"hidden":"show","arrows":"end","width":"thin"}],"points":[{"at":[2.226,3.632,4.2]}],"texts":[{"at":[0,0,1.7],"text":"c","italic":true,"anchor":"end","dx":-7,"dy":4},{"at":[0,0,4.2],"text":"d","italic":true,"anchor":"end","dx":-7,"dy":4},{"at":[0,0,0],"text":"0","anchor":"end","dx":-7,"dy":0},{"at":[0.341,0.844,0],"text":"a","italic":true,"anchor":"middle","dy":3},{"at":[2.068,1.736,0],"text":"b","italic":true,"anchor":"end","dx":-6,"dy":8},{"at":[3.632,4.328,0],"text":"\\mathit{θ} = \\mathit{α}","anchor":"middle","dy":15},{"at":[0.596,5.669,0],"text":"\\mathit{θ} = \\mathit{β}","anchor":"middle","dx":6,"dy":15},{"at":[0,1.6,5.3],"text":"\\mathit{B}_{\\mathit{ijk}} = [\\mathit{r}_{\\mathit{i}−1}, \\mathit{r}_{\\mathit{i}}] × [\\mathit{θ}_{\\mathit{j}−1}, \\mathit{θ}_{\\mathit{j}}] × [\\mathit{z}_{\\mathit{k}−1}, \\mathit{z}_{\\mathit{k}}]","dx":-40,"dy":-8},{"at":[0,6.4,3.3],"text":"(\\mathit{r}_{\\mathit{ijk}}^{*}, \\mathit{θ}_{\\mathit{ijk}}^{*}, \\mathit{z}_{\\mathit{ijk}}^{*})","dx":4,"dy":5}]}
{{< /apfigure >}}

*A cylindrical box $B$ described by cylindrical coordinates.*

{{< callout type="info" >}}
**Definition.** Consider the cylindrical box (expressed in cylindrical coordinates)

$$
B=\{(r,\theta,z)\mid a\le r\le b,\,\alpha\le\theta\le\beta,\,c\le z\le d\}.
$$

If the function $f(r,\theta,z)$ is continuous on $B$ and if $(r_{ijk}^*,\theta_{ijk}^*,z_{ijk}^*)$ is any sample point in the cylindrical subbox $B_{ijk}=[r_{i-1},r_i]\times[\theta_{j-1},\theta_j]\times[z_{k-1},z_k]$ (see the figure above), then we can define the **triple integral in cylindrical coordinates** as the limit of a triple Riemann sum, provided the following limit exists:

$$
\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(r_{ijk}^*,\theta_{ijk}^*,z_{ijk}^*)r_{ijk}^*\Delta r\Delta\theta\Delta z.
$$
{{< /callout >}}

Note that if $g(x,y,z)$ is the function in rectangular coordinates and the box $B$ is expressed in rectangular coordinates, then the triple integral $\iiint_B g(x,y,z)\,dV$ is equal to the triple integral $\iiint_B g(r\cos\theta,r\sin\theta,z)r\,dr\,d\theta\,dz$ and we have

$$
\iiint_B g(x,y,z)\,dV=\iiint_B g(r\cos\theta,r\sin\theta,z)r\,dr\,d\theta\,dz=\iiint_B f(r,\theta,z)r\,dr\,d\theta\,dz.
$$

As mentioned in the preceding section, all the properties of a double integral work well in triple integrals, whether in rectangular coordinates or cylindrical coordinates. They also hold for iterated integrals. To reiterate, in cylindrical coordinates, Fubini’s theorem takes the following form:

{{< callout type="info" >}}
**Fubini’s Theorem in Cylindrical Coordinates**

Suppose that $g(x,y,z)$ is continuous on a portion of a circular cylinder $B,$ which when described in cylindrical coordinates looks like $B=\{(r,\theta,z)\mid a\le r\le b,\,\alpha\le\theta\le\beta,\,c\le z\le d\}.$

Then $g(x,y,z)=g(r\cos\theta,r\sin\theta,z)=f(r,\theta,z)$ and

$$
\iiint_B g(x,y,z)\,dV=\int_c^d\int_\alpha^\beta\int_a^b f(r,\theta,z)r\,dr\,d\theta\,dz.
$$
{{< /callout >}}

The iterated integral may be replaced equivalently by any one of the other five iterated integrals obtained by integrating with respect to the three variables in other orders.

Cylindrical coordinate systems work well for solids that are symmetric around an axis, such as cylinders and cones. Let us look at some examples before we define the triple integral in cylindrical coordinates on general cylindrical regions.

### Example: Evaluating a Triple Integral over a Cylindrical Box

Evaluate the triple integral $\iiint_B(zr\sin\theta)r\,dr\,d\theta\,dz$ where the cylindrical box $B$ is $B=\{(r,\theta,z)\mid0\le r\le2,\,0\le\theta\le\pi/2,\,0\le z\le4\}.$

**Solution**

As stated in Fubini’s theorem, we can write the triple integral as the iterated integral

$$
\iiint_B(zr\sin\theta)r\,dr\,d\theta\,dz=\int_{\theta=0}^{\theta=\pi/2}\int_{r=0}^{r=2}\int_{z=0}^{z=4}(zr\sin\theta)r\,dz\,dr\,d\theta.
$$

The evaluation of the iterated integral is straightforward. Each variable in the integral is independent of the others, so we can integrate each variable separately and multiply the results together. This makes the computation much easier:

$$
\begin{aligned}
&\int_{\theta=0}^{\theta=\pi/2}\int_{r=0}^{r=2}\int_{z=0}^{z=4}(zr\sin\theta)r\,dz\,dr\,d\theta\\[4pt]
&\quad=\left(\int_0^{\pi/2}\sin\theta\,d\theta\right)\left(\int_0^2r^2\,dr\right)\left(\int_0^4z\,dz\right)\\[4pt]
&\quad=\left(-\cos\theta\Big|_0^{\pi/2}\right)\left(\tfrac{r^3}{3}\Big|_0^2\right)\left(\tfrac{z^2}{2}\Big|_0^4\right)=\tfrac{64}{3}.
\end{aligned}
$$

{{< fillin
  question="Evaluate the triple integral $\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=1}\int_{z=0}^{z=4}(rz\sin\theta)r\,dz\,dr\,d\theta.$ Enter the exact value."
  answer="\frac{16}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{16}{3}$"
  hint="Follow the same steps as in the previous example."
>}}

If the cylindrical region over which we have to integrate is a general solid, we look at the projections onto the coordinate planes. Hence the triple integral of a continuous function $f(r,\theta,z)$ over a general solid region $E=\{(r,\theta,z)\mid(r,\theta)\in D,\,u_1(r,\theta)\le z\le u_2(r,\theta)\}$ in $\mathbb{R}^3,$ where $D$ is the projection of $E$ onto the $r\theta$-plane, is

$$
\iiint_E f(r,\theta,z)r\,dr\,d\theta\,dz=\iint_D\left[\int_{u_1(r,\theta)}^{u_2(r,\theta)}f(r,\theta,z)\,dz\right]r\,dr\,d\theta.
$$

In particular, if $D=\{(r,\theta)\mid g_1(\theta)\le r\le g_2(\theta),\,\alpha\le\theta\le\beta\},$ then we have

$$
\iiint_E f(r,\theta,z)r\,dr\,d\theta\,dz=\int_{\theta=\alpha}^{\theta=\beta}\int_{r=g_1(\theta)}^{r=g_2(\theta)}\int_{z=u_1(r,\theta)}^{z=u_2(r,\theta)}f(r,\theta,z)r\,dz\,dr\,d\theta.
$$

Similar formulas exist for projections onto the other coordinate planes. We can use polar coordinates in those planes if necessary.

### Example: Setting up a Triple Integral in Cylindrical Coordinates over a General Region

Consider the region $E$ inside the right circular cylinder with equation $r=2\sin\theta,$ bounded below by the $r\theta$-plane and bounded above by the sphere with radius $4$ centered at the origin (see the following figure). Set up a triple integral over this region with a function $f(r,\theta,z)$ in cylindrical coordinates.

{{< apfigure kind="space" >}}
{"ariaLabel":"The sphere r² + z² = 16, which passes through the points (4, 0, 0), (0, 4, 0), and (0, 0, 4). Inside it, the cylinder r = 2 sin θ rises from the xy‐plane to the sphere. The z-axis runs along the side of the cylinder.","unit":32,"projection":{"azimuth":35,"elevation":15},"axes":{"x":[0,9.5],"y":[0,7],"z":[0,7]},"quadrics":[{"kind":"sphere","r":4,"fill":0.08,"opaque":"glass","samples":[36,18]}],"surfaces":[{"x":"sin(2*u)","y":"2*sin(u)^2","z":"v*sqrt(16-4*sin(u)^2)","u":[0,"pi"],"v":[0,1],"fill":0.25,"samples":[48,2]}],"circles":[{"at":[0,1,0],"r":1,"plane":"xy","hidden":"dashed"}],"segments":[{"from":[-2.819,2.176,3.96],"to":[-1.389,0.675,2.801],"hidden":"show","arrows":"end","width":"thin"},{"from":[-3.211,3.367,2.608],"to":[-2.16,2.272,1.739],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[-2.898,2.244,4.057],"text":"\\mathit{r} = 2 sin \\mathit{θ}","dx":2,"dy":4},{"at":[-3.289,3.434,2.705],"text":"\\mathit{r}^{2} + \\mathit{z}^{2} = 16","dx":2,"dy":4},{"at":[4,0,0],"text":"(4, 0, 0)","dx":2,"dy":18},{"at":[0,4,0],"text":"(0, 4, 0)","anchor":"end","dx":4,"dy":20},{"at":[0,0,4],"text":"(0, 0, 4)","anchor":"end","dx":-8,"dy":-10}],"points":[{"at":[4,0,0]},{"at":[0,4,0]},{"at":[0,0,4]}]}
{{< /apfigure >}}

*Setting up a triple integral in cylindrical coordinates over a cylindrical region.*

**Solution**

First, identify that the equation for the sphere is $r^2+z^2=16.$ We can see that the limits for $z$ are from $0$ to $z=\sqrt{16-r^2}.$ Then the limits for $r$ are from $0$ to $r=2\sin\theta.$ Finally, the limits for $\theta$ are from $0$ to $\pi.$ Hence the region is

$$
E=\{(r,\theta,z)\mid0\le\theta\le\pi,\,0\le r\le2\sin\theta,\,0\le z\le\sqrt{16-r^2}\}.
$$

Therefore, the triple integral is

$$
\iiint_E f(r,\theta,z)r\,dz\,dr\,d\theta=\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=\sqrt{16-r^2}}f(r,\theta,z)r\,dz\,dr\,d\theta.
$$

{{< multiplechoice
  question="Consider the region $E$ inside the right circular cylinder with equation $r=2\sin\theta,$ bounded below by the $r\theta$-plane and bounded above by $z=4-y.$ Set up a triple integral with a function $f(r,\theta,z)$ in cylindrical coordinates."
  answer="$\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\sin\theta}\allowbreak f(r,\theta,z)r\,dz\,dr\,d\theta$"
  hint="Analyze the region, and draw a sketch."
>}}
$\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\cos\theta}\allowbreak f(r,\theta,z)r\,dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\cos\theta}\allowbreak f(r,\theta,z)\,dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\sin\theta}\allowbreak f(r,\theta,z)r\,dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=\pi}\int_{r=0}^{r=2\sin\theta}\int_{z=0}^{z=4-r\sin\theta}\allowbreak f(r,\theta,z)\,dz\,dr\,d\theta$
{{< /multiplechoice >}}

### Example: Setting up a Triple Integral in Two Ways

Let $E$ be the region bounded below by the cone $z=\sqrt{x^2+y^2}$ and above by the paraboloid $z=2-x^2-y^2$ (see the following figure). Set up a triple integral in cylindrical coordinates to find the volume of the region, using the following orders of integration:

a. $dz\,dr\,d\theta$

b. $dr\,dz\,d\theta.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The paraboloid z = 2 − x² − y² above the xy‐plane, with its highest point at (0, 0, 2). Inside it is the cone z = √(x² + y²), with its tip at the origin. The two surfaces meet in a circle around the z-axis.","unit":90,"projection":{"azimuth":20,"elevation":10},"axes":{"x":[0,4.6],"y":[0,3],"z":[0,3]},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"at":[0,0,2],"c":-1,"to":0,"fill":0.08,"opaque":"glass","samples":[36,12]},{"kind":"cone","a":1,"b":1,"from":0,"to":1,"fill":0.2}],"segments":[{"from":[0.442,-1.595,0.739],"to":[0.049,-0.514,0.739],"hidden":"show","arrows":"end","width":"thin"},{"from":[-0.679,1.562,0.591],"to":[-0.447,0.923,0.591],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[0.442,-1.595,0.739],"text":"\\mathit{z} = √(\\mathit{x}^{2} + \\mathit{y}^{2})","anchor":"end","dx":-4,"dy":4},{"at":[-0.679,1.562,0.591],"text":"\\mathit{z} = 2 − \\mathit{x}^{2} − \\mathit{y}^{2}","dx":4,"dy":4},{"at":[0,0,2],"text":"(0, 0, 2)","dx":6,"dy":-10}]}
{{< /apfigure >}}

*Setting up a triple integral in cylindrical coordinates over a conical region.*

**Solution**

a. The cone is of radius $1$ where it meets the paraboloid. Since $z=2-x^2-y^2=2-r^2$ and $z=\sqrt{x^2+y^2}=r$ (assuming $r$ is nonnegative), we have $2-r^2=r.$ Solving, we have $r^2+r-2=(r+2)(r-1)=0.$ Since $r\ge0,$ we have $r=1.$ Therefore $z=1.$ So the intersection of these two surfaces is a circle of radius $1$ in the plane $z=1.$ The cone is the lower bound for $z$ and the paraboloid is the upper bound. The projection of the region onto the $xy$-plane is the circle of radius $1$ centered at the origin.

Thus, we can describe the region as

$$
E=\{(r,\theta,z)\mid0\le\theta\le2\pi,\,0\le r\le1,\,r\le z\le2-r^2\}.
$$

Hence the integral for the volume is

$$
V=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=1}\int_{z=r}^{z=2-r^2}r\,dz\,dr\,d\theta.
$$

b. We can also write the cone surface as $r=z$ and the paraboloid as $r^2=2-z.$ The lower bound for $r$ is zero, but the upper bound is sometimes the cone and the other times it is the paraboloid. The plane $z=1$ divides the region into two regions. Then the region can be described as

$$
\begin{aligned}
E&=\{(r,\theta,z)\mid0\le\theta\le2\pi,\,0\le z\le1,\,0\le r\le z\}\\[4pt]
&\quad\cup\{(r,\theta,z)\mid0\le\theta\le2\pi,\,1\le z\le2,\,0\le r\le\sqrt{2-z}\}.
\end{aligned}
$$

Now the integral for the volume becomes

$$
V=\int_{\theta=0}^{\theta=2\pi}\int_{z=0}^{z=1}\int_{r=0}^{r=z}r\,dr\,dz\,d\theta+\int_{\theta=0}^{\theta=2\pi}\int_{z=1}^{z=2}\int_{r=0}^{r=\sqrt{2-z}}r\,dr\,dz\,d\theta.
$$

{{< multiplechoice
  question="Redo the previous example with the order of integration $d\theta\,dz\,dr.$"
  answer="$V=\int_{r=0}^{r=1}\int_{z=r}^{z=2-r^2}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$"
  hint="Note that $\theta$ is independent of $r$ and $z.$"
>}}
$V=\int_{r=0}^{r=1}\int_{z=r}^{z=2-r^2}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=r}^{z=2-r^2}\int_{\theta=0}^{\theta=2\pi}d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=0}^{z=2-r^2}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=0}^{z=2-r^2}\int_{\theta=0}^{\theta=2\pi}d\theta\,dz\,dr$
{{< /multiplechoice >}}

### Example: Finding a Volume with Triple Integrals in Two Ways

Let $E$ be the region bounded below by the $r\theta$-plane, above by the sphere $x^2+y^2+z^2=4,$ and on the sides by the cylinder $x^2+y^2=1$ (see the following figure). Set up a triple integral in cylindrical coordinates to find the volume of the region using the following orders of integration, and in each case find the volume and check that the answers are the same:

a. $dz\,dr\,d\theta$

b. $dr\,dz\,d\theta.$

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of the sphere x² + y² + z² = 4, which passes through the points (2, 0, 0), (0, 2, 0), and (0, 0, 2). Inside it, the cylinder x² + y² = 1 rises around the z-axis from the xy‐plane to the sphere.","unit":74,"projection":{"azimuth":35,"elevation":15},"axes":{"x":[0,4.4],"y":[0,4],"z":[0,3.3]},"quadrics":[{"kind":"sphere","r":2,"from":0,"fill":0.08,"opaque":"glass","samples":[36,9]},{"kind":"cylinder","r":1,"from":0,"to":"sqrt(3)","fill":0.2}],"segments":[{"from":[0.418,-1.477,1.884],"to":[0.011,-0.603,1.256],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.364,1.181,1.642],"to":[-0.925,0.756,1.207],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[0.418,-1.477,1.884],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 1","anchor":"end","dx":-3,"dy":0},{"at":[-1.364,1.181,1.642],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} + \\mathit{z}^{2} = 4","dx":4,"dy":2},{"at":[0,0,2],"text":"(0, 0, 2)","dx":7,"dy":-12},{"at":[2,0,0],"text":"(2, 0, 0)","dx":-6,"dy":25},{"at":[0,2,0],"text":"(0, 2, 0)","anchor":"middle","dx":-6,"dy":30}],"points":[{"at":[2,0,0]},{"at":[0,2,0]},{"at":[0,0,2]}]}
{{< /apfigure >}}

*Finding a cylindrical volume with a triple integral in cylindrical coordinates.*

**Solution**

a. Note that the equation for the sphere is

$$
x^2+y^2+z^2=4\text{ or }r^2+z^2=4
$$

and the equation for the cylinder is

$$
x^2+y^2=1\text{ or }r^2=1.
$$

Thus, we have for the region $E$

$$
E=\{(r,\theta,z)\mid0\le z\le\sqrt{4-r^2},\,0\le r\le1,\,0\le\theta\le2\pi\}.
$$

Hence the integral for the volume is

$$
\begin{aligned}
V(E)&=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=1}\int_{z=0}^{z=\sqrt{4-r^2}}r\,dz\,dr\,d\theta\\[4pt]
&=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=1}\left[rz\Big|_{z=0}^{z=\sqrt{4-r^2}}\right]dr\,d\theta=\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=1}\left(r\sqrt{4-r^2}\right)dr\,d\theta\\[4pt]
&=\int_0^{2\pi}\left(\tfrac{8}{3}-\sqrt{3}\right)d\theta=2\pi\left(\tfrac{8}{3}-\sqrt{3}\right)\text{ cubic units.}
\end{aligned}
$$

b. Since the sphere is $x^2+y^2+z^2=4,$ which is $r^2+z^2=4,$ and the cylinder is $x^2+y^2=1,$ which is $r^2=1,$ we have $1+z^2=4,$ that is, $z^2=3.$ Thus we have two regions, since the sphere and the cylinder intersect at $(1,\sqrt{3})$ in the $rz$-plane

$$
E_1=\{(r,\theta,z)\mid0\le r\le\sqrt{4-z^2},\,\sqrt{3}\le z\le2,\,0\le\theta\le2\pi\}
$$

and

$$
E_2=\{(r,\theta,z)\mid0\le r\le1,\,0\le z\le\sqrt{3},\,0\le\theta\le2\pi\}.
$$

Hence the integral for the volume is

$$
\begin{aligned}
V(E)&=\int_{\theta=0}^{\theta=2\pi}\int_{z=\sqrt{3}}^{z=2}\int_{r=0}^{r=\sqrt{4-z^2}}r\,dr\,dz\,d\theta+\int_{\theta=0}^{\theta=2\pi}\int_{z=0}^{z=\sqrt{3}}\int_{r=0}^{r=1}r\,dr\,dz\,d\theta\\[4pt]
&=\left(\tfrac{16}{3}-3\sqrt{3}\right)\pi+\sqrt{3}\pi=2\pi\left(\tfrac{8}{3}-\sqrt{3}\right)\text{ cubic units.}
\end{aligned}
$$

*Source note:* The source prints the upper limit of $r$ in the first integral of part b as $\sqrt{4-r^2}.$ The limit here is the one in its own description of $E_1.$ The source also prints the values of the two integrals in the opposite order.

{{< multiplechoice
  question="Redo the previous example with the order of integration $d\theta\,dz\,dr.$"
  answer="$V=\int_{r=0}^{r=1}\int_{z=0}^{z=\sqrt{4-r^2}}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$"
  hint="A figure can be helpful. Note that $\theta$ is independent of $r$ and $z.$"
>}}
$V=\int_{r=0}^{r=1}\int_{z=r}^{z=\sqrt{4-r^2}}\int_{\theta=0}^{\theta=2\pi}d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=r}^{z=\sqrt{4-r^2}}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=0}^{z=\sqrt{4-r^2}}\int_{\theta=0}^{\theta=2\pi}d\theta\,dz\,dr$
$V=\int_{r=0}^{r=1}\int_{z=0}^{z=\sqrt{4-r^2}}\int_{\theta=0}^{\theta=2\pi}r\,d\theta\,dz\,dr$
{{< /multiplechoice >}}

*Source note:* The source’s answer to this checkpoint is written for a different region. The answer here is worked out from the region $E$ of the example.

## Review of Spherical Coordinates

In three-dimensional space $\mathbb{R}^3$ in the spherical coordinate system, we specify a point $P$ by its distance $\rho$ from the origin, the polar angle $\theta$ from the positive $x$-axis (same as in the cylindrical coordinate system), and the angle $\varphi$ between the positive $z$-axis and the line $OP$ (see the following figure). Note that $\rho\ge0$ and $0\le\varphi\le\pi.$ (Refer to [Cylindrical and Spherical Coordinates](/math/calculus-volume-3/02-vectors-in-space/07-cylindrical-and-spherical-coordinates/) for a review.) Spherical coordinates are useful for triple integrals over regions that are symmetric with respect to the origin.

{{< apfigure kind="space" >}}
{"ariaLabel":"The point P(x, y, z), also P(ρ, θ, φ), above the xy‐plane. A solid line of length ρ joins the origin to P and makes the angle φ with the z-axis. A dashed vertical line of length z drops from P to the plane, and a dashed line of length r joins its foot to the origin at a right angle to it. The angle from the x-axis to the line of length r is θ.","unit":42,"projection":{"x":[241,0.9],"y":[-3.5,1],"z":[90,1]},"axes":{"x":[0,2.7],"y":[0,6.9],"z":[0,5.5]},"segments":[{"from":[0,0,0],"to":[2,5.9,4.9],"label":"ρ","italic":true,"labelOffset":[-6,-9]},{"from":[0,0,0],"to":[2,5.9,0],"dashed":true,"label":"r","italic":true,"labelOffset":[-4,16]},{"from":[2,5.9,0],"to":[2,5.9,4.9],"dashed":true,"label":"z","italic":true,"labelOffset":[11,4]}],"points":[{"at":[2,5.9,4.9]}],"texts":[{"at":[2,5.9,4.9],"text":"\\mathit{P}(\\mathit{x}, \\mathit{y}, \\mathit{z})","dx":-4,"dy":-28},{"at":[2,5.9,4.9],"text":"\\mathit{P}(\\mathit{ρ}, \\mathit{θ}, \\mathit{φ})","dx":-4,"dy":-11}],"angles":[{"from":[0,0,1],"to":[2,5.9,4.9],"r":1,"label":"φ","arrows":"end","labelOffset":[2,-8],"italic":true},{"from":[1,0,0],"to":[2,5.9,0],"r":0.75,"label":"θ","arrows":"end","labelOffset":[1,14],"italic":true},{"at":[2,5.9,0],"from":[-2,-5.9,0],"to":[0,0,1],"r":0.38,"rightAngle":true}]}
{{< /apfigure >}}

*The spherical coordinate system locates points with two angles and a distance from the origin.*

Recall the relationships that connect rectangular coordinates with spherical coordinates.

From spherical coordinates to rectangular coordinates:

$$
x=\rho\sin\varphi\cos\theta,\,y=\rho\sin\varphi\sin\theta,\,\text{ and }z=\rho\cos\varphi.
$$

From rectangular coordinates to spherical coordinates:

$$
\rho^2=x^2+y^2+z^2,\,\tan\theta=\tfrac{y}{x},\,\varphi=\arccos\left(\tfrac{z}{\sqrt{x^2+y^2+z^2}}\right).
$$

Other relationships that are important to know for conversions are

- $r=\rho\sin\varphi$
- $\theta=\theta$
- $z=\rho\cos\varphi$

These equations are used to convert from spherical coordinates to cylindrical coordinates

and

- $\rho=\sqrt{r^2+z^2}$
- $\theta=\theta$
- $\varphi=\arccos\left(\tfrac{z}{\sqrt{r^2+z^2}}\right)$

These equations are used to convert from cylindrical coordinates to spherical coordinates.

The following figures show a few solid regions that are convenient to express in spherical coordinates.

{{< apfigure kind="space" >}}
{"ariaLabel":"A sphere centered at the origin, with its equator and one meridian drawn. The x-, y-, and z-axes come out of it.","projection":{"azimuth":42,"elevation":16},"unit":44,"axes":{"x":[0,3.6],"y":[0,3.1],"z":[0,3]},"quadrics":[{"kind":"sphere","r":2,"fill":0.12,"opaque":"glass","samples":[36,18]}],"circles":[{"r":2,"plane":"xy","from":-48,"to":132,"hidden":"show"},{"r":2,"plane":"xy","from":132,"to":312,"dashed":true,"hidden":"show"},{"r":2,"plane":"xz","from":-69,"to":111,"hidden":"show"},{"r":2,"plane":"xz","from":111,"to":291,"dashed":true,"hidden":"show"}],"texts":[{"at":[0,0,0],"text":"0","anchor":"end","dx":-6,"dy":-4}]}
{{< /apfigure >}}

*Sphere $\rho=c$ (constant)*

{{< apfigure kind="space" >}}
{"ariaLabel":"A flat vertical sheet with one edge along the z-axis. The sheet meets the xy‐plane in a line from the origin, and the angle from the positive x-axis to that line is c.","projection":{"azimuth":42,"elevation":16},"unit":44,"axes":{"x":[0,3.6],"y":[0,3.1],"z":{"from":0,"to":3}},"polygons":[{"points":[[0,0,2.5],[1.2,2.53,2.5],[1.2,2.53,-1.2],[0,0,-1.2]],"fill":0.18}],"segments":[{"from":[0,0,0],"to":[1.2,2.53,0],"width":"thin"}],"angles":[{"from":[1,0,0],"to":[1.2,2.53,0],"r":0.95,"label":"c","italic":true,"arrows":"end","labelOffset":[-6,14]}],"texts":[{"at":[0,0,0],"text":"0","anchor":"end","dx":-6,"dy":-4}]}
{{< /apfigure >}}

*Half plane $\theta=c$ (constant)*

{{< apfigure kind="space" >}}
{"ariaLabel":"A half cone that opens upward from its tip at the origin, around the positive z-axis. The angle from the positive z-axis to the side of the cone is c, less than a right angle.","projection":{"azimuth":42,"elevation":16},"unit":44,"axes":{"x":[0,3.6],"y":[0,3.1],"z":[0,3.2]},"quadrics":[{"kind":"cone","a":0.62,"b":0.62,"from":0,"to":2.3,"fill":0.18}],"angles":[{"from":[0,0,1],"to":[-0.415,0.461,1],"r":1.1,"arrows":"end","hidden":"show","label":"c","italic":true,"labelOffset":[2,-7]}],"texts":[{"at":[0,0,0],"text":"0","anchor":"middle","dx":0,"dy":19}]}
{{< /apfigure >}}

*Half cone $\varphi=c$ (constant), $0<c<\tfrac{\pi}{2}$*

{{< apfigure kind="space" >}}
{"ariaLabel":"A half cone that opens downward from its tip at the origin, around the negative z-axis. The angle from the positive z-axis to the side of the cone is c, greater than a right angle.","projection":{"azimuth":42,"elevation":16},"unit":44,"axes":{"x":[0,3.6],"y":[0,3.1],"z":[0,3]},"quadrics":[{"kind":"cone","a":0.62,"b":0.62,"from":-2.3,"to":0,"fill":0.18}],"segments":[{"from":[0,0,-2.3],"to":[0,0,0],"dashed":true,"width":"thin","hidden":"show"}],"angles":[{"from":[0,0,1],"to":[-0.415,0.461,-1],"r":0.75,"arrows":"end","hidden":"show","label":"c","italic":true,"labelOffset":[4,-4]}],"texts":[{"at":[0,0,0],"text":"0","anchor":"end","dx":-6,"dy":-4}]}
{{< /apfigure >}}

*Half cone $\varphi=c$ (constant), $\tfrac{\pi}{2}<c<\pi$*

*Spherical coordinates are especially convenient for working with solids bounded by these types of surfaces. (The letter $c$ indicates a constant.)*

## Integration in Spherical Coordinates

We now establish a triple integral in the spherical coordinate system, as we did before in the cylindrical coordinate system. Let the function $f(\rho,\theta,\varphi)$ be continuous in a bounded spherical box, $B=\{(\rho,\theta,\varphi)\mid a\le\rho\le b,\,\alpha\le\theta\le\beta,\,\gamma\le\varphi\le\psi\}.$ We then divide each interval into $l,m,$ and $n$ subdivisions such that $\Delta\rho=\tfrac{b-a}{l},\,\Delta\theta=\tfrac{\beta-\alpha}{m},\,\Delta\varphi=\tfrac{\psi-\gamma}{n}.$

Now we can state the following definition for triple integrals in spherical coordinates with $(\rho_{ijk}^*,\theta_{ijk}^*,\varphi_{ijk}^*)$ being any sample point in the spherical subbox $B_{ijk}.$ For the volume element of the subbox $\Delta V$ in spherical coordinates, we have $\Delta V=(\Delta\rho)(\rho\Delta\varphi)(\rho\sin\varphi\Delta\theta),$ as shown in the following figures.

{{< apfigure kind="space" >}}
{"ariaLabel":"A small box in spherical coordinates. Two of its faces lie on spheres around the origin that are Δρ apart, two are Δφ apart in the angle from the z-axis, and two are Δθ apart in the angle around it. Its upward edge is labeled ρ*Δφ, and its sideways edge and the arc below it in the xy‐plane are labeled ρ* sin(φ*)Δθ. The dashed lines from the origin to that arc are labeled ρ* sin(φ*). One corner is marked as the sample point (ρ*, θ*, φ*). Each starred letter has subscript ijk.","unit":78,"projection":{"azimuth":25,"elevation":20},"axes":{"x":[0,5],"y":[0,5.6],"z":[0,5]},"quadrics":[{"kind":"sphere","r":4,"from":"4cos(1.17)","to":"4cos(0.82)","turn":[52,76],"fill":0.2,"samples":[16,8],"hidden":"dashed"},{"kind":"sphere","r":3,"from":"3cos(1.17)","to":"3cos(0.82)","turn":[52,76],"fill":0.2,"samples":[16,8],"hidden":"dashed"},{"kind":"cone","a":"tan(0.82)","b":"tan(0.82)","from":"3cos(0.82)","to":"4cos(0.82)","turn":[52,76],"fill":0.12,"inside":0.12,"hidden":"dashed"},{"kind":"cone","a":"tan(1.17)","b":"tan(1.17)","from":"3cos(1.17)","to":"4cos(1.17)","turn":[52,76],"fill":0.12}],"surfaces":[{"x":"v*sin(u)*cos(52pi/180)","y":"v*sin(u)*sin(52pi/180)","z":"v*cos(u)","u":[0.82,1.17],"v":[3,4],"fill":0.28,"samples":[16,2],"hidden":"dashed"},{"x":"v*sin(u)*cos(76pi/180)","y":"v*sin(u)*sin(76pi/180)","z":"v*cos(u)","u":[0.82,1.17],"v":[3,4],"fill":0.28,"samples":[16,2],"hidden":"dashed"}],"circles":[{"r":"4sin(1.17)","plane":"xy","from":52,"to":76}],"curves":[{"x":"(-0.471)*(1-t)^2+(-0.734)*2*t*(1-t)+(-0.281)*t^2","y":"(0.2)*(1-t)^2+(0.927)*2*t*(1-t)+(0.36)*t^2","z":"(0.94)*(1-t)^2+(0.752)*2*t*(1-t)+(0.282)*t^2","from":0,"to":1,"arrows":"end","hidden":"show"},{"x":"3*sin(t)*cos(52pi/180)","y":"3*sin(t)*sin(52pi/180)","z":"3*cos(t)","from":0,"to":0.82,"dashed":true},{"x":"3*sin(t)*cos(76pi/180)","y":"3*sin(t)*sin(76pi/180)","z":"3*cos(t)","from":0,"to":0.82,"dashed":true},{"x":"4*sin(t)*cos(52pi/180)","y":"4*sin(t)*sin(52pi/180)","z":"4*cos(t)","from":0,"to":0.82,"dashed":true},{"x":"4*sin(t)*cos(76pi/180)","y":"4*sin(t)*sin(76pi/180)","z":"4*cos(t)","from":0,"to":0.82,"dashed":true}],"segments":[{"from":[0,0,0],"to":[1.35,1.728,2.047],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[0.531,2.128,2.047],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[1.701,2.177,1.17],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[0.668,2.68,1.17],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[2.267,2.902,0],"dashed":true,"width":"thin"},{"from":[2.267,2.902,1.561],"to":[2.267,2.902,0],"dashed":true,"width":"thin"},{"from":[0,0,0],"to":[0.891,3.574,0],"dashed":true,"width":"thin"},{"from":[0.891,3.574,1.561],"to":[0.891,3.574,0],"dashed":true,"width":"thin"},{"from":[-0.663,-0.861,2.649],"to":[-0.874,-0.407,2.649],"hidden":"show","width":"thin"},{"from":[-0.954,-0.996,3.532],"to":[-1.165,-0.543,3.532],"hidden":"show","width":"thin"},{"from":[-0.747,-0.679,2.649],"to":[-0.847,-0.726,2.951],"hidden":"show","width":"thin"},{"from":[-0.933,-0.766,3.214],"to":[-1.038,-0.815,3.532],"hidden":"show","width":"thin"},{"from":[-1.78,2.543,1.479],"to":[-1.512,2.171,1.244],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.36,2.86,0.064],"to":[-1.13,2.029,0.459],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.36,2.86,0.064],"to":[1.615,3.31,0],"hidden":"show","arrows":"end","width":"thin"},{"from":[0.411,-0.561,-0.372],"to":[-0.238,0.791,-0.325],"hidden":"show","arrows":"end","width":"thin"},{"from":[0.318,0.24,-1.07],"to":[1.97,2.522,0],"hidden":"show","arrows":"end","width":"thin"},{"from":[0.318,0.24,-1.07],"to":[0.46,1.844,0],"hidden":"show","arrows":"end","width":"thin"}],"angles":[{"from":[0.45,0.576,0.682],"to":[0.567,0.726,0.39],"r":1.15},{"from":[0.616,0.788,0],"to":[0.242,0.97,0],"r":1.3},{"at":[2.267,2.902,0],"from":[-0.616,-0.788,0],"to":[0,0,1],"r":0.22,"rightAngle":true},{"at":[0.891,3.574,0],"from":[-0.242,-0.97,0],"to":[0,0,1],"r":0.22,"rightAngle":true}],"points":[{"at":[0.891,3.574,1.561]}],"texts":[{"at":[-0.893,-0.747,3.092],"text":"Δ\\mathit{ρ}","anchor":"middle","dy":4},{"at":[-1.78,2.543,1.479],"text":"\\mathit{ρ}_{\\mathit{ijk}}^{*}Δ\\mathit{φ}","dx":4,"dy":2},{"at":[0.891,3.574,1.561],"text":"(\\mathit{ρ}_{\\mathit{ijk}}^{*}, \\mathit{θ}_{\\mathit{ijk}}^{*}, \\mathit{φ}_{\\mathit{ijk}}^{*})","dx":8,"dy":4},{"at":[-1.36,2.86,0.064],"text":"\\mathit{ρ}_{\\mathit{ijk}}^{*} sin(\\mathit{φ}_{\\mathit{ijk}}^{*}) Δ\\mathit{θ}","dx":4,"dy":8},{"at":[-0.468,0.179,0.958],"text":"Δ\\mathit{φ}","anchor":"middle","dy":-5},{"at":[0.411,-0.561,-0.372],"text":"Δ\\mathit{θ}","anchor":"end","dx":-4,"dy":4},{"at":[0.318,0.24,-1.07],"text":"\\mathit{ρ}_{\\mathit{ijk}}^{*} sin(\\mathit{φ}_{\\mathit{ijk}}^{*})","anchor":"end","dx":-4,"dy":5}]}
{{< /apfigure >}}

*The volume element of a box in spherical coordinates.*

{{< apfigure kind="space" >}}
{"ariaLabel":"The same small box enlarged. Its edges are labeled Δρ, ρ*Δφ, and ρ* sin(φ*)Δθ, and below it is written ΔV = (ρ*)² sin(φ*) Δρ Δφ Δθ. Each starred letter has subscript ijk.","unit":120,"projection":{"azimuth":25,"elevation":20},"quadrics":[{"kind":"sphere","r":4,"from":"4cos(1.17)","to":"4cos(0.82)","turn":[52,76],"fill":0.2,"samples":[16,8],"hidden":"dashed"},{"kind":"sphere","r":3,"from":"3cos(1.17)","to":"3cos(0.82)","turn":[52,76],"fill":0.2,"samples":[16,8],"hidden":"dashed"},{"kind":"cone","a":"tan(0.82)","b":"tan(0.82)","from":"3cos(0.82)","to":"4cos(0.82)","turn":[52,76],"fill":0.12,"inside":0.12,"hidden":"dashed"},{"kind":"cone","a":"tan(1.17)","b":"tan(1.17)","from":"3cos(1.17)","to":"4cos(1.17)","turn":[52,76],"fill":0.12}],"surfaces":[{"x":"v*sin(u)*cos(52pi/180)","y":"v*sin(u)*sin(52pi/180)","z":"v*cos(u)","u":[0.82,1.17],"v":[3,4],"fill":0.28,"samples":[16,2],"hidden":"dashed"},{"x":"v*sin(u)*cos(76pi/180)","y":"v*sin(u)*sin(76pi/180)","z":"v*cos(u)","u":[0.82,1.17],"v":[3,4],"fill":0.28,"samples":[16,2],"hidden":"dashed"}],"segments":[{"from":[-0.817,0.405,1.564],"to":[-0.945,0.842,1.376],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.722,2.46,1.432],"to":[-1.512,2.171,1.244],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.154,2.404,0.083],"to":[-1.13,2.029,0.459],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[-0.817,0.405,1.564],"text":"Δ\\mathit{ρ}","anchor":"end","dx":-4,"dy":2},{"at":[-1.722,2.46,1.432],"text":"\\mathit{ρ}_{\\mathit{ijk}}^{*}Δ\\mathit{φ}","dx":4,"dy":2},{"at":[-1.154,2.404,0.083],"text":"\\mathit{ρ}_{\\mathit{ijk}}^{*} sin(\\mathit{φ}_{\\mathit{ijk}}^{*}) Δ\\mathit{θ}","dx":4,"dy":8},{"at":[-0.741,1.892,-0.351],"text":"Δ\\mathit{V} = (\\mathit{ρ}_{\\mathit{ijk}}^{*})^{2} sin(\\mathit{φ}_{\\mathit{ijk}}^{*}) Δ\\mathit{ρ} Δ\\mathit{φ} Δ\\mathit{θ}","anchor":"middle"}]}
{{< /apfigure >}}

*The same volume element, enlarged.*

*Source note:* The source’s drawing prints the volume of the box without the square on $\rho_{ijk}^*.$ The square is supplied here, as in the formula for $\Delta V$ above.

{{< callout type="info" >}}
**Definition.** The **triple integral in spherical coordinates** is the limit of a triple Riemann sum,

$$
\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(\rho_{ijk}^*,\theta_{ijk}^*,\varphi_{ijk}^*)(\rho_{ijk}^*)^2\sin\varphi_{ijk}^*\Delta\rho\Delta\theta\Delta\varphi
$$

provided the limit exists.
{{< /callout >}}

As with the other multiple integrals we have examined, all the properties work similarly for a triple integral in the spherical coordinate system, and so do the iterated integrals. Fubini’s theorem takes the following form.

{{< callout type="info" >}}
**Fubini’s Theorem for Spherical Coordinates**

If $f(\rho,\theta,\varphi)$ is continuous on a spherical solid box $B=[a,b]\times[\alpha,\beta]\times[\gamma,\psi],$ then

$$
\iiint_B f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{\varphi=\gamma}^{\varphi=\psi}\int_{\rho=a}^{\rho=b}f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.
$$

This iterated integral may be replaced by other iterated integrals by integrating with respect to the three variables in other orders.
{{< /callout >}}

As stated before, spherical coordinate systems work well for solids that are symmetric around a point, such as spheres and cones. Let us look at some examples before we consider triple integrals in spherical coordinates on general spherical regions.

### Example: Evaluating a Triple Integral in Spherical Coordinates

Evaluate the iterated triple integral $\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/2}\int_{\rho=0}^{\rho=1}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.$

**Solution**

As before, in this case the variables in the iterated integral are actually independent of each other and hence we can integrate each piece and multiply:

$$
\begin{aligned}
\int_0^{2\pi}\int_0^{\pi/2}\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta&=\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\,d\varphi\int_0^1\rho^2\,d\rho\\[4pt]
&=(2\pi)(1)\left(\tfrac{1}{3}\right)=\tfrac{2\pi}{3}.
\end{aligned}
$$

The concept of triple integration in spherical coordinates can be extended to integration over a general solid, using the projections onto the coordinate planes. Note that $dV$ and $dA$ mean the increments in volume and area, respectively. The variables $V$ and $A$ are used as the variables for integration to express the integrals.

The triple integral of a continuous function $f(\rho,\theta,\varphi)$ over a general solid region

$$
E=\{(\rho,\theta,\varphi)\mid(\rho,\theta)\in D,\,u_1(\rho,\theta)\le\varphi\le u_2(\rho,\theta)\}
$$

in $\mathbb{R}^3,$ where $D$ is the projection of $E$ onto the $\rho\theta$-plane, is

$$
\iiint_E f(\rho,\theta,\varphi)\,dV=\iint_D\left[\int_{u_1(\rho,\theta)}^{u_2(\rho,\theta)}f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\varphi\right]d\rho\,d\theta.
$$

*Source note:* The source leaves the factor $\rho^2\sin\varphi$ of the volume element out of this formula and ends it with $dA.$ The factor stands inside the inner integral, since $\sin\varphi$ depends on its variable.
In particular, if $D=\{(\rho,\theta)\mid g_1(\theta)\le\rho\le g_2(\theta),\,\alpha\le\theta\le\beta\},$ then we have

$$
\iiint_E f(\rho,\theta,\varphi)\,dV=\int_\alpha^\beta\int_{g_1(\theta)}^{g_2(\theta)}\int_{u_1(\rho,\theta)}^{u_2(\rho,\theta)}f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\varphi\,d\rho\,d\theta.
$$

Similar formulas occur for projections onto the other coordinate planes.

### Example: Setting up a Triple Integral in Spherical Coordinates

Set up an integral for the volume of the region bounded by the cone $z=\sqrt{3(x^2+y^2)}$ and the hemisphere $z=\sqrt{4-x^2-y^2}$ (see the figure below).

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of a sphere, z = √(4 − x² − y²), with its highest point at (0, 0, 2). Inside it is the cone z = √(3(x² + y²)), which opens upward from its tip at the origin and meets the half sphere in a circle around the z-axis.","unit":78,"projection":{"azimuth":20,"elevation":10},"axes":{"x":[0,6],"y":[0,4.2],"z":[0,3.5]},"quadrics":[{"kind":"cone","a":"1/sqrt(3)","b":"1/sqrt(3)","from":0,"to":"sqrt(3)","fill":0.2},{"kind":"sphere","r":2,"from":0,"fill":0.08,"opaque":"glass","samples":[36,9]}],"segments":[{"from":[-1.025,2.181,1.231],"to":[-0.392,0.443,1.231],"hidden":"show","arrows":"end","width":"thin"},{"from":[-0.919,2.22,0.591],"to":[-0.652,1.487,0.591],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[-1.025,2.181,1.231],"text":"\\mathit{z} = √(3(\\mathit{x}^{2} + \\mathit{y}^{2}))","dx":4,"dy":4},{"at":[-0.919,2.22,0.591],"text":"\\mathit{z} = √(4 − \\mathit{x}^{2} − \\mathit{y}^{2})","dx":4,"dy":4},{"at":[0,0,2],"text":"(0, 0, 2)","dx":6,"dy":-10}]}
{{< /apfigure >}}

*A region bounded below by a cone and above by a hemisphere.*

**Solution**

Using the conversion formulas from rectangular coordinates to spherical coordinates, we have:

For the cone: $z=\sqrt{3(x^2+y^2)}$ or $\rho\cos\varphi=\sqrt{3}\rho\sin\varphi$ or $\tan\varphi=\tfrac{1}{\sqrt{3}}$ or $\varphi=\tfrac{\pi}{6}.$

For the sphere: $z=\sqrt{4-x^2-y^2}$ or $x^2+y^2+z^2=4$ or $\rho^2=4$ or $\rho=2.$

*Source note:* The source prints the second equation for the sphere as $z^2=x^2+y^2=4,$ with an equals sign in the wrong place.

Thus, the triple integral for the volume is

$$
V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/6}\int_{\rho=0}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.
$$

{{< multiplechoice
  question="Set up a triple integral for the volume of the solid region bounded above by the sphere $\rho=2$ and bounded below by the cone $\varphi=\pi/3.$"
  answer="$V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/3}\int_{\rho=0}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$"
  hint="Follow the steps of the previous example."
>}}
$V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/6}\int_{\rho=0}^{\rho=2}\rho\sin\varphi\,d\rho\,d\varphi\,d\theta$
$V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/3}\int_{\rho=0}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$
$V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/6}\int_{\rho=0}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$
$V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/3}\int_{\rho=0}^{\rho=2}\rho\sin\varphi\,d\rho\,d\varphi\,d\theta$
{{< /multiplechoice >}}

### Example: Interchanging Order of Integration in Spherical Coordinates

Let $E$ be the region bounded below by the cone $z=\sqrt{x^2+y^2}$ and above by the sphere $z=x^2+y^2+z^2$ (see the following figure). Set up a triple integral in spherical coordinates and find the volume of the region using the following orders of integration:

a. $d\rho\,d\varphi\,d\theta,$

b. $d\varphi\,d\rho\,d\theta.$

*Source note:* The source prints the first order as $d\rho\,d\theta\,d\theta.$ Its solution integrates in the order given here.

{{< apfigure kind="space" >}}
{"ariaLabel":"The sphere z = x² + y² + z², which rests on the xy‐plane at the origin, and the cone z = √(x² + y²), which opens upward from its tip at the origin and meets the sphere in the circle halfway up it.","unit":220,"projection":{"azimuth":20,"elevation":10},"axes":{"x":[0,2.2],"y":[0,1.2],"z":[0,1.35]},"quadrics":[{"kind":"cone","a":1,"b":1,"from":0,"to":0.5,"fill":0.2},{"kind":"sphere","at":[0,0,0.5],"r":0.5,"fill":0.08,"opaque":"glass","samples":[36,18]}],"segments":[{"from":[-0.296,0.275,1.044],"to":[-0.179,0.105,0.748],"hidden":"show","arrows":"end","width":"thin"},{"from":[-0.35,0.575,0.748],"to":[-0.229,0.374,0.492],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[-0.296,0.275,1.044],"text":"Sphere \\mathit{z} = \\mathit{x}^{2} + \\mathit{y}^{2} + \\mathit{z}^{2}","dx":-30,"dy":-8},{"at":[-0.35,0.575,0.748],"text":"Cone \\mathit{z} = √(\\mathit{x}^{2} + \\mathit{y}^{2})","dx":4,"dy":2}]}
{{< /apfigure >}}

*A region bounded below by a cone and above by a sphere.*

**Solution**

a. Use the conversion formulas to write the equations of the sphere and cone in spherical coordinates.

For the sphere:

$$
\begin{aligned}
x^2+y^2+z^2&=z\\[4pt]
\rho^2&=\rho\cos\varphi\\[4pt]
\rho&=\cos\varphi.
\end{aligned}
$$

For the cone:

$$
\begin{aligned}
z&=\sqrt{x^2+y^2}\\[4pt]
\rho\cos\varphi&=\sqrt{\rho^2\sin^2\varphi\cos^2\theta+\rho^2\sin^2\varphi\sin^2\theta}\\[4pt]
\rho\cos\varphi&=\sqrt{\rho^2\sin^2\varphi(\cos^2\theta+\sin^2\theta)}\\[4pt]
\rho\cos\varphi&=\rho\sin\varphi\\[4pt]
\cos\varphi&=\sin\varphi\\[4pt]
\varphi&=\pi/4.
\end{aligned}
$$

Hence the integral for the volume of the solid region $E$ becomes

$$
V(E)=\int_{\theta=0}^{\theta=2\pi}\int_{\varphi=0}^{\varphi=\pi/4}\int_{\rho=0}^{\rho=\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.
$$

b. Consider the $\varphi\rho$-plane. Note that the ranges for $\varphi$ and $\rho$ (from part a.) are

$$
\begin{aligned}
&0\le\varphi\le\pi/4\\[4pt]
&0\le\rho\le\cos\varphi.
\end{aligned}
$$

The curve $\rho=\cos\varphi$ meets the line $\varphi=\pi/4$ at the point $(\pi/4,\sqrt{2}/2).$ Thus, to change the order of integration, we need to use two pieces:

$$
\begin{aligned}
&0\le\rho\le\sqrt{2}/2\\[4pt]
&0\le\varphi\le\pi/4
\end{aligned}
\qquad\text{and}\qquad
\begin{aligned}
&\sqrt{2}/2\le\rho\le1\\[4pt]
&0\le\varphi\le\cos^{-1}\rho.
\end{aligned}
$$

Hence the integral for the volume of the solid region $E$ becomes

$$
\begin{aligned}
V(E)&=\int_{\theta=0}^{\theta=2\pi}\int_{\rho=0}^{\rho=\sqrt{2}/2}\int_{\varphi=0}^{\varphi=\pi/4}\rho^2\sin\varphi\,d\varphi\,d\rho\,d\theta\\[4pt]
&\quad+\int_{\theta=0}^{\theta=2\pi}\int_{\rho=\sqrt{2}/2}^{\rho=1}\int_{\varphi=0}^{\varphi=\cos^{-1}\rho}\rho^2\sin\varphi\,d\varphi\,d\rho\,d\theta.
\end{aligned}
$$

In each case, the integration results in $V(E)=\tfrac{\pi}{8}.$

Before we end this section, we present a couple of examples that can illustrate the conversion from rectangular coordinates to cylindrical coordinates and from rectangular coordinates to spherical coordinates.

### Example: Converting from Rectangular Coordinates to Cylindrical Coordinates

Convert the following integral into cylindrical coordinates:

$$
\int_{y=-1}^{y=1}\int_{x=0}^{x=\sqrt{1-y^2}}\int_{z=x^2+y^2}^{z=\sqrt{x^2+y^2}}xyz\,dz\,dx\,dy.
$$

**Solution**

The ranges of the variables are

$$
\begin{aligned}
-1&\le y\le1\\[4pt]
0&\le x\le\sqrt{1-y^2}\\[4pt]
x^2+y^2&\le z\le\sqrt{x^2+y^2}.
\end{aligned}
$$

The first two inequalities describe the right half of a circle of radius $1.$ Therefore, the ranges for $\theta$ and $r$ are

$$
-\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}\text{ and }0\le r\le1.
$$

The limits of $z$ are $r^2\le z\le r,$ hence

$$
\begin{aligned}
&\int_{y=-1}^{y=1}\int_{x=0}^{x=\sqrt{1-y^2}}\int_{z=x^2+y^2}^{z=\sqrt{x^2+y^2}}xyz\,dz\,dx\,dy\\[4pt]
&\quad=\int_{\theta=-\pi/2}^{\theta=\pi/2}\int_{r=0}^{r=1}\int_{z=r^2}^{z=r}r(r\cos\theta)(r\sin\theta)z\,dz\,dr\,d\theta.
\end{aligned}
$$

### Example: Converting from Rectangular Coordinates to Spherical Coordinates

Convert the following integral into spherical coordinates:

$$
\int_{y=0}^{y=3}\int_{x=0}^{x=\sqrt{9-y^2}}\int_{z=\sqrt{x^2+y^2}}^{z=\sqrt{18-x^2-y^2}}(x^2+y^2+z^2)\,dz\,dx\,dy.
$$

**Solution**

The ranges of the variables are

$$
\begin{aligned}
0&\le y\le3\\[4pt]
0&\le x\le\sqrt{9-y^2}\\[4pt]
\sqrt{x^2+y^2}&\le z\le\sqrt{18-x^2-y^2}.
\end{aligned}
$$

The first two ranges of variables describe a quarter disk in the first quadrant of the $xy$-plane. Hence the range for $\theta$ is $0\le\theta\le\tfrac{\pi}{2}.$

The lower bound $z=\sqrt{x^2+y^2}$ is the upper half of a cone and the upper bound $z=\sqrt{18-x^2-y^2}$ is the upper half of a sphere. Therefore, we have $0\le\rho\le\sqrt{18},$ which is $0\le\rho\le3\sqrt{2}.$

For the ranges of $\varphi,$ we need to find where the cone and the sphere intersect, so solve the equation

$$
\begin{aligned}
r^2+z^2&=18\\[4pt]
\left(\sqrt{x^2+y^2}\right)^2+z^2&=18\\[4pt]
z^2+z^2&=18\\[4pt]
2z^2&=18\\[4pt]
z^2&=9\\[4pt]
z&=3.
\end{aligned}
$$

This gives

$$
\begin{aligned}
3\sqrt{2}\cos\varphi&=3\\[4pt]
\cos\varphi&=\tfrac{1}{\sqrt{2}}\\[4pt]
\varphi&=\tfrac{\pi}{4}.
\end{aligned}
$$

Putting this together, we obtain

$$
\begin{aligned}
&\int_{y=0}^{y=3}\int_{x=0}^{x=\sqrt{9-y^2}}\int_{z=\sqrt{x^2+y^2}}^{z=\sqrt{18-x^2-y^2}}(x^2+y^2+z^2)\,dz\,dx\,dy\\[4pt]
&\quad=\int_{\varphi=0}^{\varphi=\pi/4}\int_{\theta=0}^{\theta=\pi/2}\int_{\rho=0}^{\rho=3\sqrt{2}}\rho^4\sin\varphi\,d\rho\,d\theta\,d\varphi.
\end{aligned}
$$

{{< apfigure kind="space" >}}
{"ariaLabel":"The sphere x² + y² + z² = 4 with its equator, and the cylinder x² + y² = 1, which runs through the sphere along the z-axis and comes out at the top and at the bottom.","unit":62,"projection":{"azimuth":35,"elevation":11},"axes":{"x":{"from":-4,"to":4.6,"tickStep":1,"tickFrom":-2,"tickTo":2,"tickLabels":false,"hidden":"show","dashed":[[-3.37,2]]},"y":{"from":-3.6,"to":4,"tickStep":1,"tickFrom":-2,"tickTo":2,"tickLabels":false,"hidden":"show","dashed":[[-2.42,2]]},"z":{"from":-3,"to":3.5,"tickStep":1,"tickFrom":-2,"tickTo":2,"tickLabels":false,"hidden":"show","dashed":[[-2,2]]}},"quadrics":[{"kind":"sphere","r":2,"fill":0.08,"opaque":"glass","samples":[36,18]},{"kind":"cylinder","r":1,"from":-2.25,"to":2.25,"fill":0.2}],"circles":[{"r":2,"inner":1,"plane":"xy","fill":0.12,"hidden":"dashed"},{"at":[0,0,"sqrt(3)"],"r":1,"plane":"xy"},{"at":[0,0,"-sqrt(3)"],"r":1,"plane":"xy"}],"segments":[{"from":[0.785,-1.587,1.374],"to":[0.219,-0.579,0.785],"hidden":"show","arrows":"end","width":"thin"},{"from":[-1.478,1.529,1.718],"to":[-0.962,0.975,1.178],"hidden":"show","arrows":"end","width":"thin"}],"texts":[{"at":[0.785,-1.587,1.374],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} = 1","anchor":"end","dx":-4,"dy":2},{"at":[-1.478,1.529,1.718],"text":"\\mathit{x}^{2} + \\mathit{y}^{2} + \\mathit{z}^{2} = 4","dx":4,"dy":2}]}
{{< /apfigure >}}

*The sphere and the cylinder of the next two questions.*

{{< multiplechoice
  question="Use cylindrical coordinates to set up a triple integral for finding the volume of the region inside the sphere $x^2+y^2+z^2=4$ but outside the cylinder $x^2+y^2=1.$"
  answer="$\int_{\theta=0}^{\theta=2\pi}\int_{r=1}^{r=2}\int_{z=-\sqrt{4-r^2}}^{z=\sqrt{4-r^2}}r\,dz\,dr\,d\theta$"
  hint="Look along the $z$-axis at the region, and find the smallest and the largest distance of its points from that axis."
>}}
$\int_{\theta=0}^{\theta=2\pi}\int_{r=1}^{r=2}\int_{z=-\sqrt{4-r^2}}^{z=\sqrt{4-r^2}}dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=2\pi}\int_{r=1}^{r=2}\int_{z=-\sqrt{4-r^2}}^{z=\sqrt{4-r^2}}r\,dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=2}\int_{z=-\sqrt{4-r^2}}^{z=\sqrt{4-r^2}}dz\,dr\,d\theta$
$\int_{\theta=0}^{\theta=2\pi}\int_{r=0}^{r=2}\int_{z=-\sqrt{4-r^2}}^{z=\sqrt{4-r^2}}r\,dz\,dr\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use spherical coordinates to set up a triple integral for finding the volume of the region inside the sphere $x^2+y^2+z^2=4$ but outside the cylinder $x^2+y^2=1.$"
  answer="$\int_{\varphi=\pi/6}^{\varphi=5\pi/6}\int_{\theta=0}^{\theta=2\pi}\int_{\rho=\csc\varphi}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$"
  hint="Write the equation of the cylinder in terms of $\rho$ and $\varphi,$ and find the angles $\varphi$ at which the cylinder meets the sphere."
>}}
$\int_{\varphi=\pi/3}^{\varphi=2\pi/3}\int_{\theta=0}^{\theta=2\pi}\int_{\rho=1}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\varphi=\pi/3}^{\varphi=2\pi/3}\int_{\theta=0}^{\theta=2\pi}\int_{\rho=\csc\varphi}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\varphi=\pi/6}^{\varphi=5\pi/6}\int_{\theta=0}^{\theta=2\pi}\int_{\rho=1}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\varphi=\pi/6}^{\varphi=5\pi/6}\int_{\theta=0}^{\theta=2\pi}\int_{\rho=\csc\varphi}^{\rho=2}\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
{{< /multiplechoice >}}

Now that we are familiar with the spherical coordinate system, let’s find the volume of some known geometric figures, such as spheres and ellipsoids.

### Example: Chapter Opener: Finding the Volume of l’Hemisfèric

Find the volume of the spherical planetarium in l’Hemisfèric in Valencia, Spain, which is five stories tall and has a radius of approximately $50$ ft, using the equation $x^2+y^2+z^2=r^2.$

**Solution**

We calculate the volume of the ball in the first octant, where $x\ge0,\,y\ge0,$ and $z\ge0,$ using spherical coordinates, and then multiply the result by $8$ for symmetry. Since we consider the region $D$ as the first octant in the integral, the ranges of the variables are

$$
0\le\varphi\le\tfrac{\pi}{2},\,0\le\rho\le r,\,0\le\theta\le\tfrac{\pi}{2}.
$$

Therefore,

$$
\begin{aligned}
V&=\iiint_D dx\,dy\,dz=8\int_{\varphi=0}^{\varphi=\pi/2}\int_{\rho=0}^{\rho=r}\int_{\theta=0}^{\theta=\pi/2}\rho^2\sin\varphi\,d\theta\,d\rho\,d\varphi\\[4pt]
&=8\int_{\theta=0}^{\theta=\pi/2}d\theta\int_{\rho=0}^{\rho=r}\rho^2\,d\rho\int_{\varphi=0}^{\varphi=\pi/2}\sin\varphi\,d\varphi\\[4pt]
&=8\left(\tfrac{\pi}{2}\right)\left(\tfrac{r^3}{3}\right)(1)\\[4pt]
&=\tfrac{4}{3}\pi r^3.
\end{aligned}
$$

This exactly matches with what we knew. So for a sphere with a radius of approximately $50$ ft, the volume is $\tfrac{4}{3}\pi(50)^3\approx523{,}600\text{ ft}^3.$

*Source note:* In this example and the next, the source exchanges the letters $\theta$ and $\varphi$: its integrals use $\theta$ for the angle from the positive $z$-axis. The letters here are those of the rest of the section. The values do not change.

For the next example we find the volume of an ellipsoid.

### Example: Finding the Volume of an Ellipsoid

Find the volume of the ellipsoid $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1.$

**Solution**

We again use symmetry and evaluate the volume of the ellipsoid using spherical coordinates. As before, we use the first octant $x\ge0,\,y\ge0,$ and $z\ge0$ and then multiply the result by $8.$

In this case the ranges of the variables are

$$
0\le\varphi\le\tfrac{\pi}{2},\,0\le\rho\le1,\,\text{ and }0\le\theta\le\tfrac{\pi}{2}.
$$

Also, we need to change the rectangular to spherical coordinates in this way:

$$
x=a\rho\cos\theta\sin\varphi,\,y=b\rho\sin\theta\sin\varphi,\,\text{ and }z=c\rho\cos\varphi.
$$

Then the volume of the ellipsoid becomes

$$
\begin{aligned}
V&=\iiint_D dx\,dy\,dz\\[4pt]
&=8\int_{\varphi=0}^{\varphi=\pi/2}\int_{\rho=0}^{\rho=1}\int_{\theta=0}^{\theta=\pi/2}abc\rho^2\sin\varphi\,d\theta\,d\rho\,d\varphi\\[4pt]
&=8abc\int_{\theta=0}^{\theta=\pi/2}d\theta\int_{\rho=0}^{\rho=1}\rho^2\,d\rho\int_{\varphi=0}^{\varphi=\pi/2}\sin\varphi\,d\varphi\\[4pt]
&=8abc\left(\tfrac{\pi}{2}\right)\left(\tfrac{1}{3}\right)(1)\\[4pt]
&=\tfrac{4}{3}\pi abc.
\end{aligned}
$$

### Example: Finding the Volume of the Space Inside an Ellipsoid and Outside a Sphere

Find the volume of the space inside the ellipsoid $\tfrac{x^2}{75^2}+\tfrac{y^2}{80^2}+\tfrac{z^2}{90^2}=1$ and outside the sphere $x^2+y^2+z^2=50^2.$

**Solution**

This problem is directly related to the l’Hemisfèric structure. The volume of space inside the ellipsoid and outside the sphere might be useful to find the expense of heating or cooling that space. We can use the preceding two examples for the volume of the sphere and ellipsoid and then subtract.

First we find the volume of the ellipsoid using $a=75\text{ ft},$ $b=80\text{ ft},$ and $c=90\text{ ft}$ in the result from the example on the ellipsoid. Hence the volume of the ellipsoid is

$$
V_{\text{ellipsoid}}=\tfrac{4}{3}\pi(75)(80)(90)\approx2{,}262{,}000\text{ ft}^3.
$$

From the example on l’Hemisfèric, the volume of the sphere is

$$
V_{\text{sphere}}\approx523{,}600\text{ ft}^3.
$$

Therefore, the volume of the space inside the ellipsoid $\tfrac{x^2}{75^2}+\tfrac{y^2}{80^2}+\tfrac{z^2}{90^2}=1$ and outside the sphere $x^2+y^2+z^2=50^2$ is approximately

$$
V_{\text{Hemisfèric}}=V_{\text{ellipsoid}}-V_{\text{sphere}}=1{,}738{,}400\text{ ft}^3.
$$

### Student Project: Hot air balloons

Hot air ballooning is a relaxing, peaceful pastime that many people enjoy. Many balloonist gatherings take place around the world, such as the Albuquerque International Balloon Fiesta. The Albuquerque event is the largest hot air balloon festival in the world, with over $500$ balloons participating each year.

As the name implies, hot air balloons use hot air to generate lift. (Hot air is less dense than cooler air, so the balloon floats as long as the hot air stays hot.) The heat is generated by a propane burner suspended below the opening of the basket. Once the balloon takes off, the pilot controls the altitude of the balloon, either by using the burner to heat the air and ascend or by using a vent near the top of the balloon to release heated air and descend. The pilot has very little control over where the balloon goes, however—balloons are at the mercy of the winds. The uncertainty over where we will end up is one of the reasons balloonists are attracted to the sport.

In this project we use triple integrals to learn more about hot air balloons. We model the balloon in two pieces. The top of the balloon is modeled by a half sphere of radius $28$ feet. The bottom of the balloon is modeled by a frustum of a cone (think of an ice cream cone with the pointy end cut off). The radius of the large end of the frustum is $28$ feet and the radius of the small end of the frustum is $6$ feet. A graph of our balloon model and a cross-sectional diagram showing the dimensions are shown in the following figures.

{{< apfigure kind="space" >}}
{"ariaLabel":"A solid balloon shape on x-, y-, and z-axes marked in tens. The top is the upper half of a sphere of radius 28 centered at the origin. The bottom is a cone with its tip cut off: it narrows from radius 28 at z = 0 to radius 6 at z = −44.","unit":3.6,"projection":{"azimuth":-42,"elevation":10},"axes":{"x":{"from":-45,"to":62,"tickStep":10,"tickFrom":30,"tickTo":50,"tickLabels":[30,40,50],"tickLabelOffset":[5,17]},"y":{"from":-58,"to":62,"tickStep":10,"tickFrom":-50,"tickTo":50,"tickLabels":[-50,-40,-30,40,50],"tickLabelOffset":[7,17]},"z":{"from":-56,"to":58,"tickStep":10,"tickFrom":-50,"tickTo":50,"tickLabels":[-50,30,40,50],"tickLabelOffset":[-14,1]}},"quadrics":[{"kind":"sphere","r":28,"from":0,"samples":[36,9]},{"kind":"cone","at":[0,0,-56],"a":0.5,"b":0.5,"from":-44,"to":0,"fill":0.2}]}
{{< /apfigure >}}

*(a) Use a half sphere to model the top part of the balloon and a frustum of a cone to model the bottom part of the balloon.*

{{< apfigure kind="figure" >}}
{"ariaLabel":"Cross section of the balloon on x- and z-axes. A half circle stands on the x-axis, and two straight sides slope inward from its ends to a flat bottom opening. The half circle is 28 feet high, the lower part is 44 feet high, and the opening is 12 feet wide.","unit":3.9,"padding":24,"segments":[{"from":[-45,0],"to":[80,0],"arrow":true},{"from":[0,-68],"to":[0,55],"arrow":true,"gapTexts":true},{"from":[-28,0],"to":[-6,-44]},{"from":[28,0],"to":[6,-44]},{"from":[4,28],"to":[63,28],"dashed":true},{"from":[-47,-44],"to":[80,-44],"dashed":true},{"from":[57,28],"to":[57,0],"arrow":"both","gapTexts":true},{"from":[47,0],"to":[47,-44],"arrow":"both","gapTexts":true},{"from":[-6,-48.5],"to":[6,-48.5],"arrow":"both"},{"from":[-6,-45.5],"to":[-6,-52]},{"from":[6,-45.5],"to":[6,-52]}],"circles":[{"at":[0,0],"r":28,"from":0,"to":180}],"texts":[{"at":[57,14],"anchor":"middle","dy":4,"text":"28 ft"},{"at":[47,-24],"anchor":"middle","dy":4,"text":"44 ft"},{"at":[0,-57],"anchor":"middle","dy":4,"text":"12 ft"},{"at":[78,-5],"text":"\\mathit{x}"},{"at":[-4.5,53],"text":"\\mathit{z}"}]}
{{< /apfigure >}}

*(b) A cross section of the balloon showing its dimensions.*

We first want to find the volume of the balloon. If we look at the top part and the bottom part of the balloon separately, we see that they are geometric solids with known volume formulas. However, it is still worthwhile to set up and evaluate the integrals we would need to find the volume. If we calculate the volume using integration, we can use the known volume formulas to check our answers. This will help ensure that we have the integrals set up correctly for the later, more complicated stages of the project.

1. Find the volume of the balloon in two ways.

   a. Use triple integrals to calculate the volume. Consider each part of the balloon separately. (Consider using spherical coordinates for the top part and cylindrical coordinates for the bottom part.)

   b. Verify the answer using the formulas for the volume of a sphere, $V=\tfrac{4}{3}\pi r^3,$ and for the volume of a cone, $V=\tfrac{1}{3}\pi r^2h.$

In reality, calculating the temperature at a point inside the balloon is a tremendously complicated endeavor. In fact, an entire branch of physics (thermodynamics) is devoted to studying heat and temperature. For the purposes of this project, however, we are going to make some simplifying assumptions about how temperature varies from point to point within the balloon. Assume that just prior to liftoff, the temperature (in degrees Fahrenheit) of the air inside the balloon varies according to the function

$$
T_0(r,\theta,z)=\tfrac{z-r}{10}+210.
$$

2. What is the average temperature of the air in the balloon just prior to liftoff? (Again, look at each part of the balloon separately, and do not forget to convert the function into spherical coordinates when looking at the top part of the balloon.)

Now the pilot activates the burner for $10$ seconds. This action affects the temperature in a $12$-foot-wide column $20$ feet high, directly above the burner. A cross section of the balloon depicting this column is shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"The same cross section with a rectangular column drawn on the bottom opening. The column is 12 feet wide, as wide as the opening, and 20 feet high. The half circle is 28 feet high and the lower part is 44 feet high.","unit":3.9,"padding":24,"segments":[{"from":[-45,0],"to":[80,0],"arrow":true},{"from":[0,-68],"to":[0,55],"arrow":true,"gapTexts":true},{"from":[-28,0],"to":[-6,-44]},{"from":[28,0],"to":[6,-44]},{"from":[4,28],"to":[63,28],"dashed":true},{"from":[-47,-44],"to":[80,-44],"dashed":true},{"from":[57,28],"to":[57,0],"arrow":"both","gapTexts":true},{"from":[47,0],"to":[47,-44],"arrow":"both","gapTexts":true},{"from":[-6,-48.5],"to":[6,-48.5],"arrow":"both"},{"from":[-6,-45.5],"to":[-6,-52]},{"from":[6,-45.5],"to":[6,-52]},{"from":[-6,-44],"to":[-6,-24]},{"from":[6,-44],"to":[6,-24]},{"from":[-6,-24],"to":[6,-24]},{"from":[-6,-44],"to":[6,-44]},{"from":[-47,-24],"to":[-6,-24],"dashed":true},{"from":[-34,-44],"to":[-34,-24],"arrow":"both","gapTexts":true}],"circles":[{"at":[0,0],"r":28,"from":0,"to":180}],"texts":[{"at":[57,14],"anchor":"middle","dy":4,"text":"28 ft"},{"at":[47,-24],"anchor":"middle","dy":4,"text":"44 ft"},{"at":[0,-57],"anchor":"middle","dy":4,"text":"12 ft"},{"at":[78,-5],"text":"\\mathit{x}"},{"at":[-4.5,53],"text":"\\mathit{z}"},{"at":[-34,-35],"anchor":"middle","dy":4,"text":"20 ft"}]}
{{< /apfigure >}}

*Activating the burner heats the air in a $20$-foot-high, $12$-foot-wide column directly above the burner.*

Assume that after the pilot activates the burner for $10$ seconds, the temperature of the air in the column described above *increases* according to the formula

$$
H(r,\theta,z)=-2z-48.
$$

Then the temperature of the air in the column is given by

$$
T_1(r,\theta,z)=\tfrac{z-r}{10}+210+(-2z-48),
$$

while the temperature in the remainder of the balloon is still given by

$$
T_0(r,\theta,z)=\tfrac{z-r}{10}+210.
$$

3. Find the average temperature of the air in the balloon after the pilot has activated the burner for $10$ seconds.

## Key concepts

- To evaluate a triple integral in cylindrical coordinates, use the iterated integral

  $$
  \int_{\theta=\alpha}^{\theta=\beta}\int_{r=g_1(\theta)}^{r=g_2(\theta)}\int_{z=u_1(r,\theta)}^{z=u_2(r,\theta)}f(r,\theta,z)r\,dz\,dr\,d\theta.
  $$

- To evaluate a triple integral in spherical coordinates, use the iterated integral

  $$
  \int_{\theta=\alpha}^{\theta=\beta}\int_{\rho=g_1(\theta)}^{\rho=g_2(\theta)}\int_{\varphi=u_1(\rho,\theta)}^{\varphi=u_2(\rho,\theta)}f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\varphi\,d\rho\,d\theta.
  $$

## Key equations

| Name | Equation |
| --- | --- |
| Triple integral in cylindrical coordinates | $\iiint_B g(x,y,z)\,dV=\iiint_B g(r\cos\theta,r\sin\theta,z)r\,dr\,d\theta\,dz=\iiint_B f(r,\theta,z)r\,dr\,d\theta\,dz$ |
| Triple integral in spherical coordinates | $\iiint_B f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\int_{\theta=\alpha}^{\theta=\beta}\int_{\varphi=\gamma}^{\varphi=\psi}\int_{\rho=a}^{\rho=b}f(\rho,\theta,\varphi)\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ |

## Key terms

- **triple integral in cylindrical coordinates** — the limit of a triple Riemann sum, provided the following limit exists: $\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}\allowbreak f(r_{ijk}^*,\theta_{ijk}^*,z_{ijk}^*)r_{ijk}^*\allowbreak\Delta r\Delta\theta\Delta z$
- **triple integral in spherical coordinates** — the limit of a triple Riemann sum, provided the following limit exists: $\lim_{l,m,n\to\infty}\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}\allowbreak f(\rho_{ijk}^*,\theta_{ijk}^*,\varphi_{ijk}^*)\allowbreak(\rho_{ijk}^*)^2\sin\varphi_{ijk}^*\allowbreak\Delta\rho\Delta\theta\Delta\varphi$

## Practice

*To enter $\rho,$ $\theta,$ or $\varphi,$ type rho, theta, or phi.*

### Evaluate a triple integral by changing to cylindrical coordinates

{{< apfigure kind="space" >}}
{"ariaLabel":"A quarter of a solid cylinder of radius 3 around the z-axis, in a box with x and y from 0 to 3 and z from 0 to 1. It has flat faces at x = 0 and y = 0, and flat top and bottom at z = 1 and z = 0.","unit":96,"projection":{"x":[231.5,0.7],"y":[-13.8,1],"z":[90,2.65]},"boxes":[{"from":[0,0,0],"to":[3,3,1],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.1,"along":"-z","labels":false},{"edge":"1*0","step":1,"along":"-z","labels":true,"label":"y"},{"edge":"*10","step":0.1,"along":"y","labels":false},{"edge":"*10","step":1,"along":"y","labels":true,"label":"x"},{"edge":"10*","step":0.05,"along":"-y","labels":false},{"edge":"10*","step":0.25,"along":"-y","labels":true,"label":"z"}]}],"quadrics":[{"kind":"cylinder","r":3,"from":0,"to":1,"turn":[0,90]}],"circles":[{"at":[0,0,1],"r":3,"plane":"xy","from":0,"to":90,"fill":0.1}],"polygons":[{"points":[[0,0,0],[3,0,0],[3,0,1],[0,0,1]],"fill":0.2}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate the triple integral $\iiint_B f(x,y,z)\,dV$ over the solid $B,$ where $f(x,y,z)=z$ and $B=\{(x,y,z)\mid x^2+y^2\le9,\,x\ge0,\,y\ge0,\,0\le z\le1\},$ shown above. Enter the exact value."
  answer="\frac{9\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{9\pi}{8}$"
  hint="Write $x^2+y^2$ in terms of $r,$ and find the angles $\theta$ of the first quadrant. The variables separate."
>}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A wedge cut from a solid cylinder of radius 1 around the z-axis, standing in a box with x from 0 to about 0.7, y from 0 to 1, and z from −1 to 1. One flat side lies in the plane x = 0 and the other in the plane y = x.","unit":250,"projection":{"x":[228,0.75],"y":[-7.7,1],"z":[90,0.477]},"boxes":[{"from":[0,0,-1],"to":["sqrt(2)/2",1,1],"hidden":"dashed","ticks":[{"edge":"1*0","step":0.05,"along":"-z","labels":false},{"edge":"1*0","step":0.25,"along":"-z","labels":true,"label":"y"},{"edge":"*10","step":0.05,"along":"y","labels":false},{"edge":"*10","step":0.2,"along":"y","labels":true,"label":"x"},{"edge":"10*","step":0.1,"along":"-y","labels":false},{"edge":"10*","step":0.5,"along":"-y","labels":true,"label":"z"}]}],"quadrics":[{"kind":"cylinder","r":1,"from":-1,"to":1,"turn":[45,90],"fill":0.2}],"circles":[{"at":[0,0,1],"r":1,"plane":"xy","from":45,"to":90,"fill":0.1}],"polygons":[{"points":[[0,0,-1],["sqrt(2)/2","sqrt(2)/2",-1],["sqrt(2)/2","sqrt(2)/2",1],[0,0,1]],"fill":0.15}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate the triple integral $\iiint_B f(x,y,z)\,dV$ over the solid $B,$ where $f(x,y,z)=xy$ and $B=\{(x,y,z)\mid x^2+y^2\le1,\,x\ge0,\,y\ge0,\,x\le y,\,-1\le z\le1\},$ shown above. Enter the exact value."
  answer="\frac{1}{8}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{8}$"
  hint="Find the angle $\theta$ of the ray on which $x=y,$ and decide on which side of it $x\le y.$"
>}}

{{< fillin
  question="Evaluate the triple integral $\iiint_B f(x,y,z)\,dV$ over the solid $B,$ where $f(x,y,z)=e^{\sqrt{x^2+y^2}}$ and $B=\{(x,y,z)\mid 1\le x^2+y^2\le4,\,y\le0,\,x\le y\sqrt{3},\,2\le z\le3\}.$ Enter the exact value."
  answer="\frac{\pi e^{2}}{6}"
  answerForm="single-term"
  answerDisplay="$\tfrac{\pi e^{2}}{6}$"
  hint="Sketch the part of the ring in the $xy$-plane where $y\le0$ and $x\le y\sqrt3$ to find the range of $\theta.$ Integrate over $r$ by parts."
>}}

{{< multiplechoice
  question="The solid $E$ is inside the right circular cylinder $r=4\sin\theta,$ above the $r\theta$-plane, and inside the sphere $r^2+z^2=16.$ Let $f(r,\theta,z)$ be the function in cylindrical coordinates that corresponds to $g(x,y,z).$ Convert the integral $\iiint_E g(x,y,z)\,dV$ to cylindrical coordinates."
  answer="$\int_0^{\pi}\int_0^{4\sin\theta}\int_0^{\sqrt{16-r^2}}f(r,\theta,z)r\,dz\,dr\,d\theta$"
  hint="For a fixed $\theta,$ follow a ray from the $z$-axis until it leaves the cylinder. Then write the volume element in cylindrical coordinates."
>}}
$\int_0^{\pi}\int_0^{4}\int_0^{\sqrt{16-r^2}}f(r,\theta,z)r\,dz\,dr\,d\theta$
$\int_0^{\pi}\int_0^{4\sin\theta}\int_0^{\sqrt{16-r^2}}f(r,\theta,z)\,dz\,dr\,d\theta$
$\int_0^{\pi}\int_0^{4\sin\theta}\int_0^{\sqrt{16-r^2}}f(r,\theta,z)r\,dz\,dr\,d\theta$
$\int_0^{\pi}\int_0^{4}\int_0^{\sqrt{16-r^2}}f(r,\theta,z)\,dz\,dr\,d\theta$
{{< /multiplechoice >}}

{{< fillin
  question="The solid $E$ is located in the first octant and is bounded by the circular paraboloid $z=9-3r^2,$ the cylinder $r=\sqrt{3},$ and the plane $r(\cos\theta+\sin\theta)=20-z.$ Define the region in cylindrical coordinates: enter the inequality for $\theta$ in the form $a\le\theta\le b.$"
  answer="0\le\theta\le\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$0\le\theta\le\tfrac{\pi}{2}$"
  hint="In the first octant, $x\ge0$ and $y\ge0.$"
>}}

{{< fillin
  question="The solid $E$ is located in the first octant and is bounded by the circular paraboloid $z=9-3r^2,$ the cylinder $r=\sqrt{3},$ and the plane $r(\cos\theta+\sin\theta)=20-z.$ Define the region in cylindrical coordinates: enter the inequality for $z$ in terms of $r$ and $\theta,$ in the form $a\le z\le b.$"
  answer="9-3r^{2}\le z\le20-r(\cos\theta+\sin\theta)"
  answerForm="no-like-terms"
  answerDisplay="$9-3r^{2}\le z\le20-r(\cos\theta+\sin\theta)$"
  hint="Solve the equation of the plane for $z,$ and decide which of the two surfaces is lower over the disk."
>}}

{{< fillin
  question="Let $g(x,y,z)=\tfrac{1}{x+3}$ and $E=\{(x,y,z)\mid0\le x^2+y^2\le9,\,x\ge0,\,y\ge0,\,0\le z\le x+3\}.$ Express the function $g$ in cylindrical coordinates. Enter $f(r,\theta,z).$"
  answer="\frac{1}{r\cos\theta+3}"
  answerDisplay="$\tfrac{1}{r\cos\theta+3}$"
  hint="Replace $x$ by its expression in $r$ and $\theta.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=\tfrac{1}{x+3}$ and $E=\{(x,y,z)\mid0\le x^2+y^2\le9,\,x\ge0,\,y\ge0,\,0\le z\le x+3\}.$ Express the region $E$ in cylindrical coordinates: enter the inequality for $z$ in terms of $r$ and $\theta,$ in the form $a\le z\le b.$"
  answer="0\le z\le r\cos\theta+3"
  answerForm="no-like-terms"
  answerDisplay="$0\le z\le r\cos\theta+3$"
  hint="Replace $x$ by its expression in $r$ and $\theta.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=\tfrac{1}{x+3}$ and $E=\{(x,y,z)\mid0\le x^2+y^2\le9,\,x\ge0,\,y\ge0,\,0\le z\le x+3\}.$ Convert the integral $\iiint_E g(x,y,z)\,dV$ to cylindrical coordinates and evaluate it. Enter the exact value."
  answer="\frac{9\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{9\pi}{4}$"
  hint="Integrate first with respect to $z.$ The function is constant along each vertical line."
>}}

{{< fillin
  question="Let $g(x,y,z)=x$ and $E=\{(x,y,z)\mid1\le y^2+z^2\le9,\,0\le x\le9-y^2-z^2\}.$ Use cylindrical coordinates around the $x$-axis, with $y=r\cos\theta$ and $z=r\sin\theta.$ Express the region $E$ in these coordinates: enter the inequality for $x$ in terms of $r,$ in the form $a\le x\le b.$"
  answer="0\le x\le9-r^{2}"
  answerForm="no-like-terms"
  answerDisplay="$0\le x\le9-r^{2}$"
  hint="Write $y^2+z^2$ in terms of $r.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=x$ and $E=\{(x,y,z)\mid1\le y^2+z^2\le9,\,0\le x\le9-y^2-z^2\}.$ Use cylindrical coordinates around the $x$-axis, with $y=r\cos\theta$ and $z=r\sin\theta.$ Convert the integral $\iiint_E g(x,y,z)\,dV$ to these coordinates and evaluate it. Enter the exact value."
  answer="\frac{256\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{256\pi}{3}$"
  hint="Integrate first with respect to $x.$ The volume element has the factor $r.$"
>}}

*Source note:* The source’s answer to this exercise renames the coordinate along the axis $z,$ a letter that already stands for $r\sin\theta.$ Here that coordinate keeps the letter $x.$

{{< fillin
  question="Find the volume of the solid $E.$ $E$ is above the $xy$-plane, inside the cylinder $x^2+y^2=1,$ and below the plane $z=1.$ Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="All three variables have constant limits in cylindrical coordinates."
>}}

{{< fillin
  question="Find the volume of the solid $E.$ $E$ is bounded by the circular cone $z=\sqrt{x^2+y^2}$ and $z=1.$ Enter the exact value."
  answer="\frac{\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{3}$"
  hint="Write the cone as an equation in $z$ and $r.$ It is the lower surface."
>}}

{{< fillin
  question="Find the volume of the solid $E.$ $E$ is located inside the circular cone $x^2+y^2=(z-1)^2$ and between the planes $z=0$ and $z=2.$ Enter the exact value."
  answer="\frac{2\pi}{3}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{2\pi}{3}$"
  hint="Find where the vertex of the cone is, and use symmetry about the horizontal plane through it."
>}}

{{< fillin
  question="The volume $V$ of a solid is given by the iterated integral in cylindrical coordinates $\int_{-\pi/2}^{\pi/2}\int_0^1\int_{r^2}^r r\,dz\,dr\,d\theta.$ Find $V.$ Round your answer to four decimal places."
  answer="0.2618"
  answerForm="decimal"
  answerDisplay="$0.2618$"
  hint="Integrate with respect to $z$ first, then multiply by the length of the interval of $\theta.$"
>}}

{{< multiplechoice
  question="Convert the integral $\int_0^1\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}\int_{x^2+y^2}^{\sqrt{x^2+y^2}}xz\,dz\,dx\,dy$ into an integral in cylindrical coordinates."
  answer="$\int_0^1\int_{0}^{\pi}\int_{r^2}^r zr^2\cos\theta\,dz\,d\theta\,dr$"
  hint="Sketch the region in the $xy$-plane that the limits of $x$ and $y$ describe, and note which half of the disk it is."
>}}
$\int_0^1\int_{-\pi/2}^{\pi/2}\int_{r^2}^r zr^2\cos\theta\,dz\,d\theta\,dr$
$\int_0^1\int_{0}^{\pi}\int_{r^2}^r zr^2\cos\theta\,dz\,d\theta\,dr$
$\int_0^1\int_{0}^{\pi/2}\int_{r^2}^r zr^2\cos\theta\,dz\,d\theta\,dr$
$\int_0^1\int_{-\pi/2}^{\pi/2}\int_{r^2}^r zr\cos\theta\,dz\,d\theta\,dr$
{{< /multiplechoice >}}

{{< fillin
  question="Evaluate the integral $\iiint_E(x^2+y^2)\,dV$ where $E$ lies above the paraboloid $z=x^2+y^2$ and below the plane $z=3y.$ Enter the exact value."
  answer="\frac{243\pi}{32}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{243\pi}{32}$"
  hint="Set the two expressions for $z$ equal to find the boundary of the projection onto the $xy$-plane, and write that boundary in polar coordinates."
>}}

{{< multiplechoice
  question="Express the volume of the solid inside the sphere $x^2+y^2+z^2=16$ and outside the cylinder $x^2+y^2=4$ as a triple integral in cylindrical coordinates."
  answer="$\int_0^{2\pi}\int_2^4\int_{-\sqrt{16-r^2}}^{\sqrt{16-r^2}}r\,dz\,dr\,d\theta$"
  hint="Find the smallest and the largest distance of the points of the solid from the $z$-axis."
>}}
$\int_0^{2\pi}\int_0^4\int_{-\sqrt{16-r^2}}^{\sqrt{16-r^2}}r\,dz\,dr\,d\theta$
$\int_0^{2\pi}\int_0^4\int_{-\sqrt{16-r^2}}^{\sqrt{16-r^2}}dz\,dr\,d\theta$
$\int_0^{2\pi}\int_2^4\int_{-\sqrt{16-r^2}}^{\sqrt{16-r^2}}r\,dz\,dr\,d\theta$
$\int_0^{2\pi}\int_2^4\int_{-\sqrt{16-r^2}}^{\sqrt{16-r^2}}dz\,dr\,d\theta$
{{< /multiplechoice >}}

### Evaluate a triple integral by changing to spherical coordinates

{{< apfigure kind="space" >}}
{"ariaLabel":"The upper half of a ball centered at the origin, with a radius between 9 and 10, in a box with x and y from about −9.5 to 9.5. Its flat bottom lies in the plane z = 0.","unit":15.5,"projection":{"azimuth":28,"elevation":16},"boxes":[{"from":[-9.5,-9.5,0],"to":[9.5,9.5,9.5],"hidden":"dashed","ticks":[{"edge":"1*0","step":1,"along":"-z","labels":false,"from":-9,"to":9},{"edge":"1*0","step":5,"from":-5,"to":5,"along":"-z","length":7,"labels":true,"label":"y"},{"edge":"*10","step":1,"along":"y","labels":false,"from":-9,"to":9},{"edge":"*10","step":5,"from":-5,"to":5,"along":"y","length":7,"labels":true,"label":"x"},{"edge":"10*","step":0.5,"along":"-y","labels":false},{"edge":"10*","step":5,"along":"-y","labels":true,"label":"z","from":0,"to":5,"length":7}]}],"quadrics":[{"kind":"sphere","r":"sqrt(90)","from":0,"samples":[36,9]}],"circles":[{"r":"sqrt(90)","plane":"xy","from":118,"to":298,"dashed":true,"hidden":"show"}]}
{{< /apfigure >}}

{{< fillin
  question="Evaluate the triple integral $\iiint_B f(x,y,z)\,dV$ over the solid $B,$ where $f(x,y,z)=1$ and $B=\{(x,y,z)\mid x^2+y^2+z^2\le90,\,z\ge0\},$ shown above. Enter the exact value."
  answer="180\pi\sqrt{10}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$180\pi\sqrt{10}$"
  hint="The function is $1,$ so only the volume element is left to integrate. Find the radius of the half ball, and simplify the cube of its square root."
>}}

{{< fillin
  question="Evaluate the triple integral $\iiint_B f(x,y,z)\,dV$ over the solid $B,$ where $f(x,y,z)=\sqrt{x^2+y^2}$ and $B$ is bounded above by the half-sphere $x^2+y^2+z^2=9$ with $z\ge0$ and below by the cone $z^2=x^2+y^2.$ Enter the exact value."
  answer="\frac{81\pi(\pi-2)}{16}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{81\pi(\pi-2)}{16}$"
  hint="Write $\sqrt{x^2+y^2}$ in terms of $\rho$ and $\varphi.$ With the volume element, the integrand has a squared sine, so use a half-angle identity."
>}}

{{< fillin
  question="Let $g(x,y,z)=x+y$ and $E=\{(x,y,z)\mid1\le x^2+y^2+z^2\le4,\,z\ge0,\,y\ge0\}.$ Express the function $g$ in spherical coordinates. Enter $f(\rho,\theta,\varphi).$"
  answer="\rho\sin\varphi(\cos\theta+\sin\theta)"
  answerDisplay="$\rho\sin\varphi(\cos\theta+\sin\theta)$"
  hint="Replace $x$ and $y$ by their expressions in $\rho,$ $\theta,$ and $\varphi.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=x+y$ and $E=\{(x,y,z)\mid1\le x^2+y^2+z^2\le4,\,z\ge0,\,y\ge0\}.$ Express the region $E$ in spherical coordinates: enter the inequality for $\theta$ in the form $a\le\theta\le b.$"
  answer="0\le\theta\le\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$0\le\theta\le\pi$"
  hint="Only the condition $y\ge0$ limits $\theta.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=x+y$ and $E=\{(x,y,z)\mid1\le x^2+y^2+z^2\le4,\,z\ge0,\,y\ge0\}.$ Convert the integral $\iiint_E g(x,y,z)\,dV$ to spherical coordinates and evaluate it. Enter the exact value."
  answer="\frac{15\pi}{8}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{15\pi}{8}$"
  hint="The variables separate. Do not forget the factor that the volume element brings."
>}}

{{< fillin
  question="Let $g(x,y,z)=z$ and $E=\{(x,y,z)\mid x^2+y^2+z^2-2z\le0,\,\sqrt{x^2+y^2}\le z\}.$ Express the function $g$ in spherical coordinates. Enter $f(\rho,\theta,\varphi).$"
  answer="\rho\cos\varphi"
  answerDisplay="$\rho\cos\varphi$"
  hint="Replace $z$ by its expression in $\rho$ and $\varphi.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=z$ and $E=\{(x,y,z)\mid x^2+y^2+z^2-2z\le0,\,\sqrt{x^2+y^2}\le z\}.$ Express the region $E$ in spherical coordinates: enter the inequality for $\rho$ in terms of $\varphi,$ in the form $a\le\rho\le b.$"
  answer="0\le\rho\le2\cos\varphi"
  answerForm="no-like-terms"
  answerDisplay="$0\le\rho\le2\cos\varphi$"
  hint="Write the first inequality in terms of $\rho$ and $\varphi,$ and divide by $\rho.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=z$ and $E=\{(x,y,z)\mid x^2+y^2+z^2-2z\le0,\,\sqrt{x^2+y^2}\le z\}.$ Express the region $E$ in spherical coordinates: enter the inequality for $\varphi$ in the form $a\le\varphi\le b.$"
  answer="0\le\varphi\le\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$0\le\varphi\le\tfrac{\pi}{4}$"
  hint="Write $\sqrt{x^2+y^2}\le z$ in terms of $\rho$ and $\varphi.$"
>}}

{{< fillin
  question="Let $g(x,y,z)=z$ and $E=\{(x,y,z)\mid x^2+y^2+z^2-2z\le0,\,\sqrt{x^2+y^2}\le z\}.$ Convert the integral $\iiint_E g(x,y,z)\,dV$ to spherical coordinates and evaluate it. Enter the exact value."
  answer="\frac{7\pi}{6}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{7\pi}{6}$"
  hint="Integrate over $\rho$ first. Then substitute for the cosine."
>}}

{{< fillin
  question="Find the volume of the solid $E=\{(x,y,z)\mid x^2+y^2+z^2-2z\le0,\,\sqrt{x^2+y^2}\le z\}.$ Enter the exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\pi$"
  hint="Complete the square to see which sphere bounds the solid, and write the sphere and the cone in spherical coordinates."
>}}

{{< fillin
  question="Use spherical coordinates to find the volume of the ball $\rho\le3$ that is situated between the cones $\varphi=\tfrac{\pi}{4}$ and $\varphi=\tfrac{\pi}{3}.$ Enter the exact value."
  answer="9\pi(\sqrt{2}-1)"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$9\pi(\sqrt{2}-1)$"
  hint="The three variables have constant limits, so integrate each one separately."
>}}

{{< multiplechoice
  question="Convert the integral $\int_0^4\int_0^{\sqrt{16-x^2}}\int_{-\sqrt{16-x^2-y^2}}^{\sqrt{16-x^2-y^2}}(x^2+y^2+z^2)^2\,dz\,dy\,dx$ into an integral in spherical coordinates."
  answer="$\int_0^{\pi/2}\int_0^{\pi}\int_0^4\rho^6\sin\varphi\,d\rho\,d\varphi\,d\theta$"
  hint="Note the signs that $x,$ $y,$ and $z$ take in the region. Then write the integrand and the volume element in terms of $\rho$ and $\varphi.$"
>}}
$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^4\rho^6\sin\varphi\,d\rho\,d\varphi\,d\theta$
$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^4\rho^4\sin\varphi\,d\rho\,d\varphi\,d\theta$
$\int_0^{\pi/2}\int_0^{\pi}\int_0^4\rho^6\sin\varphi\,d\rho\,d\varphi\,d\theta$
$\int_0^{\pi/2}\int_0^{\pi}\int_0^4\rho^4\sin\varphi\,d\rho\,d\varphi\,d\theta$
{{< /multiplechoice >}}

{{< fillin
  question="The volume $V$ of a solid is given by the iterated integral in spherical coordinates $\int_{\pi/2}^{\pi}\int_{\pi/6}^{5\pi/6}\int_0^2\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.$ Find $V.$ Round your answer to three decimal places."
  answer="7.255"
  answerForm="decimal"
  answerDisplay="$7.255$"
  hint="The limits are constant, so integrate each variable separately and round only at the end."
>}}

*Source note:* The source prints the limits of $\varphi$ in this exercise in the opposite order, which would make the integral negative.

{{< multiplechoice
  question="Express the volume of the solid inside the sphere $x^2+y^2+z^2=16$ and outside the cylinder $x^2+y^2=4$ as a triple integral in spherical coordinates."
  answer="$\int_{\pi/6}^{5\pi/6}\int_0^{2\pi}\int_{2\csc\varphi}^4\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$"
  hint="Write the equation of the cylinder in terms of $\rho$ and $\varphi,$ and find the angles $\varphi$ at which the cylinder meets the sphere."
>}}
$\int_{\pi/6}^{5\pi/6}\int_0^{2\pi}\int_{2\csc\varphi}^4\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\pi/3}^{2\pi/3}\int_0^{2\pi}\int_{2}^4\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\pi/3}^{2\pi/3}\int_0^{2\pi}\int_{2\csc\varphi}^4\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
$\int_{\pi/6}^{5\pi/6}\int_0^{2\pi}\int_{2}^4\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$
{{< /multiplechoice >}}

{{< fillin
  question="The power emitted by an antenna has a power density per unit volume given in spherical coordinates by $p(\rho,\theta,\varphi)=\tfrac{P_0}{\rho^2}\cos^2\theta\sin^4\varphi,$ where $P_0$ is a constant with units in watts. The total power within a sphere $B$ of radius $r$ meters is defined as $P=\iiint_B p(\rho,\theta,\varphi)\,dV.$ Find the total power $P$ within a sphere of radius $20$ meters, in watts, in terms of $P_0.$ Enter the exact value."
  answer="\frac{64\pi P_{0}}{3}"
  answerForm="single-term"
  answerDisplay="$\tfrac{64\pi P_{0}}{3}$"
  hint="The volume element cancels the $\rho^2$ in the density. Write $\sin^5\varphi$ as $(1-\cos^2\varphi)^2\sin\varphi.$"
>}}

{{< fillin
  question="A charge cloud contained in a sphere $B$ of radius $r$ centimeters centered at the origin has its charge density given by $q(x,y,z)=k\sqrt{x^2+y^2+z^2}\,\tfrac{\mu\text{C}}{\text{cm}^3},$ where $k>0.$ The total charge contained in $B$ is given by $Q=\iiint_B q(x,y,z)\,dV.$ Find the total charge $Q$ in microcoulombs, in terms of $k$ and $r.$"
  answer="k\pi r^{4}"
  answerForm="single-term"
  answerDisplay="$k\pi r^{4}$"
  hint="Write the density in terms of $\rho,$ and integrate over the whole sphere."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 5.5: Triple Integrals in Cylindrical and Spherical Coordinates](https://openstax.org/books/calculus-volume-3/pages/5-5-triple-integrals-in-cylindrical-and-spherical-coordinates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and the solids are redrawn in parallel projection. A source figure with more than one panel is drawn as separate figures, one under another, without the arrow between the two views of the spherical box; the label of the enlarged box is given the square that its volume needs, its $\Delta\rho$ is printed without the sample index and star of the art, and a caption is added to that view. Points are marked where a sphere or a half sphere meets the axes, and whole numbers on the tick labels are printed without a decimal point. The two photographs, of l’Hemisfèric and of balloons at a festival, are omitted. Cross-references to figures, the table, and examples are reworded to name what they point to. Some long calculations are broken over more lines, one inline integral is set as a display, and small slips of punctuation, spelling, and wording are corrected. The missing $dz$ in the formula for an integral over a general region in cylindrical coordinates is supplied, as is the letter $\rho$ in the limit of one integral. The letters $\theta$ and $\varphi$ are exchanged in two examples, with a note in place, and a stray $0$ is dropped from the ranges in the second of them. The limits in the key concept and the key equation for spherical coordinates are put in the variables and the order of their integrals. The key term for spherical coordinates is given the sample angle in its sine, as in the definition. Corrected formulas in three other examples have notes in place. Each checkpoint is an interactive component: those that ask for a triple integral offer four, and the one on the region between a sphere and a cylinder is asked in two parts, without the integral in rectangular coordinates, with a caption for its figure and with hints added. Notes in place say where the answer to one checkpoint and the limits in one exercise differ from the source’s. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question. Exercises that ask for a region and an integral ask for some of the bounds, the function, the integral, or its value: the exercise on the cylinder $r=4\sin\theta$ asks for the integral and not the region, and the one on the paraboloid $z=9-3r^2$ asks for the bounds of $\theta$ and $z$ and not the bounds of $r$ or the integral. A note in place says which letter one exercise keeps for the coordinate along its axis. The $[\mathrm{T}]$ marker is dropped, and the graphs that its exercises ask for are not asked. The exercise on a sphere and a cylinder is asked in two parts, one under each objective. Instructions on the form of an answer, a line on how to type Greek letters, and hints for the practice exercises are added. The surface $\theta=\alpha,$ the cylindrical equation of the cone, the order of two values in the example on a sphere and a cylinder, and the volume element in one formula in spherical coordinates are corrected, each with a note in place. The name of l’Hemisfèric is spelled in one way, and the box around the half ball is numbered at $-5,$ $0,$ and $5.$</small>
