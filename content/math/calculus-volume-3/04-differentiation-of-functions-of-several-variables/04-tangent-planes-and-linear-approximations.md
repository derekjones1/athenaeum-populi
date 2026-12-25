---
title: Tangent Planes and Linear Approximations
description: >-
  Tangent planes, linear approximations, differentiability, and the total differential — adapted from OpenStax Calculus Volume 3, Section 4.4.
source_section: "4.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the equation of a plane tangent to a given surface at a point.
- Use the tangent plane to approximate a function of two variables at a point.
- Explain when a function of two variables is differentiable.
- Use the total differential to approximate the change in a function of two variables.
{{< /callout >}}

In this section, we consider the problem of finding the tangent plane to a surface, which is analogous to finding the equation of a tangent line to a curve when the curve is defined by the graph of a function of one variable, $y=f(x).$ The slope of the tangent line at the point $x=a$ is given by $m=f'(a);$ what is the slope of a tangent plane? We learned about the equation of a plane in [Equations of Lines and Planes in Space](/math/calculus-volume-3/02-vectors-in-space/05-equations-of-lines-and-planes-in-space/); in this section, we see how it can be applied to the problem at hand.

## Tangent Planes

Intuitively, it seems clear that, in a plane, only one line can be tangent to a curve at a point. However, in three-dimensional space, many lines can be tangent to a given point. If these lines lie in the same plane, they determine the tangent plane at that point. A tangent plane at a regular point contains all of the lines tangent to that point. A more intuitive way to think of a tangent plane is to assume the surface is smooth at that point (no corners). Then, a tangent line to the surface at that point in any direction does not have any abrupt changes in slope because the direction changes smoothly.

{{< callout type="info" >}}
**Definition.** Let $P_0=(x_0,y_0,z_0)$ be a point on a surface $S,$ and let $C$ be any curve passing through $P_0$ and lying entirely in $S.$ If the tangent lines to all such curves $C$ at $P_0$ lie in the same plane, then this plane is called the **tangent plane** to $S$ at $P_0$ (see the figure below).
{{< /callout >}}

{{< apfigure kind="space" >}}
{"ariaLabel":"A dome-shaped surface S with a flat sheet resting on it at the point P0, the tangent plane at P0. Two curves on S cross at P0, and the tangent line to each curve at P0 lies in the sheet.","unit":58,"projection":{"x":[-36.57,2.652],"y":[30.26,1.389],"z":[90,1]},"surfaces":[{"x":"u","y":"v","z":"-1.25u^2-1.1v^2","u":[-1,1],"v":[-1,1],"samples":[80,80]}],"polygons":[{"points":[[-0.993061546,1.152684244,-0.099676213],[0.962644864,0.972972034,-0.083861539],[1.334395979,-1.253552864,0.112072652],[-1.206915951,-0.984390854,0.088386395]],"opaque":false}],"curves":[{"x":"0.35(t-0.04)-0.224(t-0.04)^2","y":"t","z":"-1.25(0.35(t-0.04)-0.224(t-0.04)^2)^2-1.1t^2","from":-1,"to":0.72,"hidden":"show"},{"x":"-0.08(t-0.04)-0.042(t-0.04)^2","y":"t","z":"-1.25(-0.08(t-0.04)-0.042(t-0.04)^2)^2-1.1t^2","from":-1,"to":0.42,"hidden":"show"}],"segments":[{"from":[-0.3395,-0.93,0.0836],"to":[0.2975,0.89,-0.07656],"hidden":"show"},{"from":[0.088,-1.06,0.09504],"to":[-0.08,1.04,-0.08976],"hidden":"show"}],"points":[{"at":[0,0.04,-0.00176]}],"texts":[{"at":[0,0.04,-0.00176],"text":"Tangent plane at","dx":-92,"dy":-66},{"at":[0,0.04,-0.00176],"text":"P_{0}(x_{0}, y_{0}, z_{0})","dx":-92,"dy":-48,"italic":true},{"at":[0,0.04,-0.00176],"text":"Curve \\mathit{C}","dx":-160,"dy":128},{"at":[0,0.04,-0.00176],"text":"passes through","dx":-160,"dy":146},{"at":[0,0.04,-0.00176],"text":"P_{0}(x_{0}, y_{0}, z_{0})","dx":-160,"dy":164,"italic":true},{"at":[0,0.04,-0.00176],"text":"S","dx":62,"dy":205,"italic":true}]}
{{< /apfigure >}}

*The tangent plane to a surface $S$ at a point $P_0$ contains all the tangent lines to curves in $S$ that pass through $P_0.$*

For a tangent plane to a surface to exist at a point on that surface, it is sufficient for the function that defines the surface to be differentiable at that point, defined later in this section. We define the term tangent plane here and then explore the idea intuitively.

{{< callout type="info" >}}
**Definition.** Let $S$ be a surface defined by a differentiable function $z=f(x,y),$ and let $P_0=(x_0,y_0)$ be a point in the domain of $f.$ Then, the equation of the tangent plane to $S$ at $P_0$ is given by

$$z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).$$
{{< /callout >}}

To see why this formula is correct, let’s first find two tangent lines to the surface $S.$ The equation of the tangent line to the curve that is represented by the intersection of $S$ with the vertical trace given by $x=x_0$ is $z=f(x_0,y_0)+f_y(x_0,y_0)(y-y_0).$ Similarly, the equation of the tangent line to the curve that is represented by the intersection of $S$ with the vertical trace given by $y=y_0$ is $z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0).$ A parallel vector to the first tangent line is $\mathbf{a}=\mathbf{j}+f_y(x_0,y_0)\mathbf{k};$ a parallel vector to the second tangent line is $\mathbf{b}=\mathbf{i}+f_x(x_0,y_0)\mathbf{k}.$ We can take the cross product of these two vectors:

$$
\begin{aligned}\mathbf{a}\times\mathbf{b}&=(\mathbf{j}+f_y(x_0,y_0)\mathbf{k})\times(\mathbf{i}+f_x(x_0,y_0)\mathbf{k})\\[4pt]&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\0&1&f_y(x_0,y_0)\\1&0&f_x(x_0,y_0)\end{vmatrix}\\[4pt]&=f_x(x_0,y_0)\mathbf{i}+f_y(x_0,y_0)\mathbf{j}-\mathbf{k}.\end{aligned}
$$

This vector is perpendicular to both lines and is therefore perpendicular to the tangent plane. We can use this vector as a normal vector to the tangent plane, along with the point $P_0=(x_0,y_0,f(x_0,y_0))$ in the equation for a plane:

$$
\begin{aligned}\mathbf{n}\cdot((x-x_0)\mathbf{i}+(y-y_0)\mathbf{j}+(z-f(x_0,y_0))\mathbf{k})&=0\\[4pt](f_x(x_0,y_0)\mathbf{i}+f_y(x_0,y_0)\mathbf{j}-\mathbf{k})\cdot((x-x_0)\mathbf{i}+(y-y_0)\mathbf{j}+(z-f(x_0,y_0))\mathbf{k})&=0\\[4pt]f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)-(z-f(x_0,y_0))&=0.\end{aligned}
$$

Solving this equation for $z$ gives the equation of the tangent plane in the definition above.

### Example: Finding a Tangent Plane

Find an equation of the tangent plane to the surface defined by the function $f(x,y)=2x^2-3xy+8y^2+2x-4y+4$ at point $(2,-1).$

**Solution**

First, we must calculate $f_x(x,y)$ and $f_y(x,y),$ then use the equation of the tangent plane with $x_0=2$ and $y_0=-1\text{:}$

$$
\begin{aligned}f_x(x,y)&=4x-3y+2\\[4pt]f_y(x,y)&=-3x+16y-4\\[4pt]f(2,-1)&=2(2)^2-3(2)(-1)+8(-1)^2+2(2)-4(-1)+4=34\\[4pt]f_x(2,-1)&=4(2)-3(-1)+2=13\\[4pt]f_y(2,-1)&=-3(2)+16(-1)-4=-26.\end{aligned}
$$

Then the equation of the tangent plane becomes

$$
\begin{aligned}z&=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\\[4pt]z&=34+13(x-2)-26(y-(-1))\\[4pt]z&=34+13x-26-26y-26\\[4pt]z&=13x-26y-18.\end{aligned}
$$

(See the following figure).

{{< apfigure kind="space" >}}
{"ariaLabel":"The surface f(x, y) = 2x² − 3xy + 8y² + 2x − 4y + 4 above its tangent plane z = 13x − 26y − 18 in a box with x and y from −3 to 3 and z from −150 to 150. The plane touches the surface from below at the point (2, −1, 34).","unit":46,"projection":{"x":[-19,1.15],"y":[50,0.95],"z":[90,0.0115]},"boxes":[{"from":[-3,-3,-150],"to":[3,3,150],"hidden":"dashed","ticks":[{"edge":"*00","step":2,"from":-2,"to":2,"along":"-y","label":"x"},{"edge":"1*0","step":2,"from":-2,"to":2,"along":"x","label":"y"},{"edge":"00*","step":100,"along":"-x","label":"z"},{"edge":"*00","step":0.5,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":0.5,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":20,"along":"-x","labels":false,"length":2.5}]}],"surfaces":[{"x":"u","y":"v","z":"2u^2-3u*v+8v^2+2u-4v+4","u":[-3,3],"v":[-3,3],"mesh":[14,14]}],"polygons":[{"points":[[-3,-3,21],[3,-3,99],[3,3,-57],[-3,3,-135]],"fill":0.3}],"points":[{"at":[2,-1,34]}],"segments":[{"from":[2,-1,34],"to":[0.8404,-1,-143.6389],"width":"thin","hidden":"show"},{"from":[-2.2,-3,31.4],"to":[-2.9997,-3,-278.19],"width":"thin","hidden":"show"}],"texts":[{"at":[2,-1,34],"text":"(2, −1, 34)","dx":-122,"dy":90},{"at":[-2.2,-3,31.4],"text":"Tangent plane","dx":-98,"dy":166},{"at":[-2.2,-3,31.4],"text":"\\mathit{z} = 13\\mathit{x} − 26\\mathit{y} − 18","dx":-98,"dy":184},{"at":[-3,3,150],"text":"\\mathit{f}(\\mathit{x}, \\mathit{y}) = 2\\mathit{x}² − 3\\mathit{xy} + 8\\mathit{y}² + 2\\mathit{x} − 4\\mathit{y} + 4","dx":40,"dy":-12}]}
{{< /apfigure >}}

*Calculating the equation of a tangent plane to a given surface at a given point.*

{{< fillin
  question="Find an equation of the tangent plane to the surface defined by the function $f(x,y)=x^3-x^2y+y^2-2x+3y-2$ at point $(-1,3).$ Enter an equation of the plane."
  answer="z=7x+8y-3"
  answerDisplay="$z=7x+8y-3$"
  hint="First, calculate $f_x(x,y)$ and $f_y(x,y),$ then use the equation of the tangent plane."
>}}

### Example: Finding Another Tangent Plane

Find an equation of the tangent plane to the surface defined by the function $f(x,y)=\sin(2x)\cos(3y)$ at the point $(\pi/3,\pi/4).$

**Solution**

First, calculate $f_x(x,y)$ and $f_y(x,y),$ then use the equation of the tangent plane with $x_0=\pi/3$ and $y_0=\pi/4\text{:}$

$$
\begin{aligned}f_x(x,y)&=2\cos(2x)\cos(3y)\\[4pt]f_y(x,y)&=-3\sin(2x)\sin(3y)\\[4pt]f\left(\tfrac{\pi}{3},\tfrac{\pi}{4}\right)&=\sin\left(2\left(\tfrac{\pi}{3}\right)\right)\cos\left(3\left(\tfrac{\pi}{4}\right)\right)=\left(\tfrac{\sqrt3}{2}\right)\left(-\tfrac{\sqrt2}{2}\right)=-\tfrac{\sqrt6}{4}\\[4pt]f_x\left(\tfrac{\pi}{3},\tfrac{\pi}{4}\right)&=2\cos\left(2\left(\tfrac{\pi}{3}\right)\right)\cos\left(3\left(\tfrac{\pi}{4}\right)\right)=2\left(-\tfrac12\right)\left(-\tfrac{\sqrt2}{2}\right)=\tfrac{\sqrt2}{2}\\[4pt]f_y\left(\tfrac{\pi}{3},\tfrac{\pi}{4}\right)&=-3\sin\left(2\left(\tfrac{\pi}{3}\right)\right)\sin\left(3\left(\tfrac{\pi}{4}\right)\right)=-3\left(\tfrac{\sqrt3}{2}\right)\left(\tfrac{\sqrt2}{2}\right)=-\tfrac{3\sqrt6}{4}.\end{aligned}
$$

Then the equation of the tangent plane becomes

$$
\begin{aligned}z&=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\\[4pt]z&=-\tfrac{\sqrt6}{4}+\tfrac{\sqrt2}{2}\left(x-\tfrac{\pi}{3}\right)-\tfrac{3\sqrt6}{4}\left(y-\tfrac{\pi}{4}\right)\\[4pt]z&=\tfrac{\sqrt2}{2}x-\tfrac{3\sqrt6}{4}y-\tfrac{\sqrt6}{4}-\tfrac{\pi\sqrt2}{6}+\tfrac{3\pi\sqrt6}{16}.\end{aligned}
$$

A tangent plane to a surface does not always exist at every point on the surface. Consider the function

$$f(x,y)=\begin{cases}\tfrac{xy}{\sqrt{x^2+y^2}}&(x,y)\ne(0,0)\\[4pt]0&(x,y)=(0,0).\end{cases}$$

The graph of this function follows.

{{< apfigure kind="space" >}}
{"ariaLabel":"The graph of the function xy divided by the square root of x² + y², with value 0 at the origin, on x-, y-, and z-axes. The surface contains the x-axis and the y-axis. It rises to the same height at the front and back corners, along the line y = x, with a crease at the origin, and falls below the xy-plane at the left and right corners.","unit":100,"projection":{"x":[217,1.46],"y":[-20.6,1.42],"z":[90,1.34]},"axes":{"x":{"from":0,"to":1.8},"y":{"from":0,"to":2.15},"z":{"from":0,"to":1.85}},"surfaces":[{"x":"u","y":"v","z":"u*v/sqrt(u^2+v^2+0.0000001)","u":[-1,1],"v":[-1,1],"samples":[96,96],"mesh":[24,24]}]}
{{< /apfigure >}}

*Graph of a function that does not have a tangent plane at the origin.*

If either $x=0$ or $y=0,$ then $f(x,y)=0,$ so the value of the function does not change on either the *x*- or *y*-axis. Therefore, $f_x(x,0)=f_y(0,y)=0,$ so as either $x$ or $y$ approaches zero, these partial derivatives stay equal to zero. Substituting them into the equation of the tangent plane gives $z=0$ as the equation of the tangent plane. However, if we approach the origin from a different direction, we get a different story. For example, suppose we approach the origin along the line $y=x.$ If we put $y=x$ into the original function, it becomes

$$f(x,x)=\tfrac{x(x)}{\sqrt{x^2+(x)^2}}=\tfrac{x^2}{\sqrt{2x^2}}=\tfrac{|x|}{\sqrt2}.$$

*Source note:* The source calls $z=0$ here the equation of the tangent line. The equation it comes from is that of a tangent plane, as written here.

When $x>0,$ the slope of this curve is equal to $\sqrt2/2;$ when $x<0,$ the slope of this curve is equal to $-(\sqrt2/2).$ This presents a problem. In the definition of *tangent plane*, we presumed that all tangent lines through point $P$ (in this case, the origin) lay in the same plane. This is clearly not the case here. When we study differentiable functions, we will see that this function is not differentiable at the origin.

## Linear Approximations

Recall from [Linear Approximations and Differentials](/math/calculus-volume-1/04-applications-of-derivatives/02-linear-approximations-and-differentials/) that the formula for the linear approximation of a function $f(x)$ at the point $x=a$ is given by

$$y\approx f(a)+f'(a)(x-a).$$

The diagram for the linear approximation of a function of one variable appears in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that rises from left to right, vertical as it passes through the origin and flattening on both sides, on unnumbered axes. A tangent line touches the curve at one point in the first quadrant, stays above the curve near that point, and is labeled tangent line approximation.","xMin":-4.4,"xMax":4.4,"yMin":-3.5,"yMax":3.5,"unit":40,"grid":false,"tickLabels":false,"xMarks":[{"at":-4},{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4}],"yMarks":[{"at":-3},{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3}],"curves":[{"kind":"cbrt","a":1.5,"from":-4,"to":4,"arrows":false}],"functions":[{"f":"1.79022+0.35102(x-1.7)","from":-4,"to":4,"arrows":false}],"points":[{"at":[1.7,1.7902]}],"texts":[{"at":[-3.1,2.25],"text":"tangent line"},{"at":[-3.4,1.7],"text":"approximation"}]}
{{< /apfigure >}}

*Linear approximation of a function in one variable.*

The tangent line can be used as an approximation to the function $f(x)$ for values of $x$ reasonably close to $x=a.$ When working with a function of two variables, the tangent line is replaced by a tangent plane, but the approximation idea is much the same.

{{< callout type="info" >}}
**Definition.** Given a function $z=f(x,y)$ with continuous partial derivatives that exist at the point $(x_0,y_0),$ the **linear approximation** of $f$ at the point $(x_0,y_0)$ is given by the equation

$$L(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).$$
{{< /callout >}}

Notice that this equation also represents the tangent plane to the surface defined by $z=f(x,y)$ at the point $(x_0,y_0).$ The idea behind using a linear approximation is that, if there is a point $(x_0,y_0)$ at which the precise value of $f(x,y)$ is known, then for values of $(x,y)$ reasonably close to $(x_0,y_0),$ the linear approximation (i.e., tangent plane) yields a value that is also reasonably close to the exact value of $f(x,y)$ (see the figure below). Furthermore the plane that is used to find the linear approximation is also the tangent plane to the surface at the point $(x_0,y_0).$

{{< apfigure kind="space" >}}
{"ariaLabel":"A bowl-shaped surface z = f(x, y) with its lowest point at the origin, and a steep tangent plane touching its right side at the point marked f(x0, y0). A second point, on the tangent plane a little higher, is marked as the linear approximation L(x, y) to f(x, y).","unit":62,"projection":{"x":[225,1.05],"y":[-19,1.2],"z":[90,1.05]},"axes":{"x":{"from":0,"to":2.9,"dashed":[[0,1.184]]},"y":{"from":0,"to":3.2,"dashed":[[0,0.651]]},"z":[0,5.3]},"quadrics":[{"kind":"paraboloid","a":1,"b":1,"c":1,"to":3}],"polygons":[{"points":[[1.24,-0.2355,-0.4094],[-0.6877,0.8248,-0.4094],[-0.013,2.0515,2.7862],[1.9147,0.9912,2.7862]],"opaque":false}],"points":[{"at":[0.55,1.0,1.3025]},{"at":[0.6946,1.2629,1.9873]}],"texts":[{"at":[0.6946,1.2629,1.9873],"text":"Linear approximation","dx":110,"dy":-46},{"at":[0.6946,1.2629,1.9873],"text":"\\mathit{L}(\\mathit{x}, \\mathit{y}) to \\mathit{f}(\\mathit{x}, \\mathit{y})","dx":110,"dy":-28},{"at":[0.55,1.0,1.3025],"text":"f(x_{0}, y_{0})","italic":true,"dx":114,"dy":50},{"at":[-0.0853,1.92,2.4438],"text":"Tangent plane","dx":10,"dy":-50},{"at":[-0.5924,-1.6276,3],"text":"Surface","dx":-50,"dy":-98},{"at":[-0.5924,-1.6276,3],"text":"z = f(x, y)","italic":true,"dx":-50,"dy":-80}],"segments":[{"from":[0.6946,1.2629,1.9873],"to":[-1.5864,1.2629,0.9888],"width":"thin","hidden":"show"},{"from":[0.55,1.0,1.3025],"to":[-1.8396,1.0,-1.0785],"width":"thin","hidden":"show"},{"from":[-0.0853,1.92,2.4438],"to":[-0.5632,1.92,2.7817],"width":"thin","hidden":"show"},{"from":[-0.5924,-1.6276,3],"to":[-0.4186,-1.6276,4.275],"width":"thin","hidden":"show"}]}
{{< /apfigure >}}

*Using a tangent plane for linear approximation at a point.*

*Source note:* In the source’s figure, the label of the second point says that $L(x,y)$ approximates $f(x_0,y_0).$ It approximates $f(x,y)$ for $(x,y)$ near $(x_0,y_0).$

### Example: Using a Tangent Plane Approximation

Given the function $f(x,y)=\sqrt{41-4x^2-y^2},$ approximate $f(2.1,2.9)$ using point $(2,3)$ for $(x_0,y_0).$ What is the approximate value of $f(2.1,2.9)$ to four decimal places?

**Solution**

To apply the linear approximation formula, we first must calculate $f(x_0,y_0),$ $f_x(x_0,y_0),$ and $f_y(x_0,y_0)$ using $x_0=2$ and $y_0=3\text{:}$

$$
\begin{aligned}f(x_0,y_0)&=f(2,3)=\sqrt{41-4(2)^2-(3)^2}=\sqrt{41-16-9}=\sqrt{16}=4\\[4pt]f_x(x,y)&=-\tfrac{4x}{\sqrt{41-4x^2-y^2}}\ \text{so}\ f_x(x_0,y_0)=-\tfrac{4(2)}{\sqrt{41-4(2)^2-(3)^2}}=-2\\[4pt]f_y(x,y)&=-\tfrac{y}{\sqrt{41-4x^2-y^2}}\ \text{so}\ f_y(x_0,y_0)=-\tfrac{3}{\sqrt{41-4(2)^2-(3)^2}}=-\tfrac34.\end{aligned}
$$

Now we substitute these values into the linear approximation formula:

$$
\begin{aligned}L(x,y)&=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\\[4pt]&=4-2(x-2)-\tfrac34(y-3)\\[4pt]&=\tfrac{41}{4}-2x-\tfrac34y.\end{aligned}
$$

Last, we substitute $x=2.1$ and $y=2.9$ into $L(x,y)\text{:}$

$$L(2.1,2.9)=\tfrac{41}{4}-2(2.1)-\tfrac34(2.9)=10.25-4.2-2.175=3.875.$$

The approximate value of $f(2.1,2.9)$ to four decimal places is

$$f(2.1,2.9)=\sqrt{41-4(2.1)^2-(2.9)^2}=\sqrt{14.95}\approx3.8665,$$

which corresponds to a $0.2\%$ error in approximation.

{{< fillin
  question="Given the function $f(x,y)=e^{5-2x+3y},$ approximate $f(4.1,0.9)$ using point $(4,1)$ for $(x_0,y_0).$ Enter the linear approximation $L(x,y).$"
  answer="6-2x+3y"
  answerDisplay="$L(x,y)=6-2x+3y$"
  hint="First calculate $f(x_0,y_0),$ $f_x(x_0,y_0),$ and $f_y(x_0,y_0)$ using $x_0=4$ and $y_0=1,$ then use the linear approximation formula."
>}}

{{< fillin
  question="Given the function $f(x,y)=e^{5-2x+3y},$ approximate $f(4.1,0.9)$ using point $(4,1)$ for $(x_0,y_0).$ Enter the value the linear approximation gives."
  answer="0.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$L(4.1,0.9)=0.5$"
  hint="Substitute $x=4.1$ and $y=0.9$ into the linear approximation at $(4,1).$"
>}}

{{< fillin
  question="Given the function $f(x,y)=e^{5-2x+3y},$ what is the approximate value of $f(4.1,0.9)$ to four decimal places?"
  answer="0.6065"
  answerForm="decimal"
  answerDisplay="$f(4.1,0.9)\approx0.6065$"
  hint="Substitute $x=4.1$ and $y=0.9$ into the function itself, not into its linear approximation."
>}}

## Differentiability

When working with a function $y=f(x)$ of one variable, the function is said to be differentiable at a point $x=a$ if $f'(a)$ exists. Furthermore, if a function of one variable is differentiable at a point, the graph is “smooth” at that point (i.e., no corners exist) and a tangent line is well-defined at that point.

The idea behind differentiability of a function of two variables is connected to the idea of smoothness at that point. In this case, a surface is considered to be smooth at point $P$ if a tangent plane to the surface exists at that point. If a function is differentiable at a point, then a tangent plane to the surface exists at that point. Recall the formula for a tangent plane at a point $(x_0,y_0)$ is given by

$$z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).$$

For a tangent plane to exist at the point $(x_0,y_0),$ the partial derivatives must therefore exist at that point. However, this is not a sufficient condition for smoothness, as was illustrated in the graph of the function that does not have a tangent plane at the origin. In that case, the partial derivatives existed at the origin, but the function also had a corner on the graph at the origin.

{{< callout type="info" >}}
**Definition.** A function $f(x,y)$ is **differentiable** at a point $P(x_0,y_0)$ if, for all points $(x,y)$ in a $\delta$ disk around $P,$ we can write

$$f(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)+E(x,y),$$

where the error term $E$ satisfies

$$\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}=0.$$
{{< /callout >}}

The last term in the first equation of this definition is referred to as the *error term* and it represents how closely the tangent plane comes to the surface in a small neighborhood ($\delta$ disk) of point $P.$ For the function $f$ to be differentiable at $P,$ the function must be smooth—that is, the graph of $f$ must be close to the tangent plane for points near $P.$

### Example: Demonstrating Differentiability

Show that the function $f(x,y)=2x^2-4y$ is differentiable at point $(2,-3).$

**Solution**

First, we calculate $f(x_0,y_0),$ $f_x(x_0,y_0),$ and $f_y(x_0,y_0)$ using $x_0=2$ and $y_0=-3,$ then we use the first equation in the definition of differentiability:

$$
\begin{aligned}f(2,-3)&=2(2)^2-4(-3)=8+12=20\\[4pt]f_x(2,-3)&=4(2)=8\\[4pt]f_y(2,-3)&=-4.\end{aligned}
$$

Therefore $m_1=8$ and $m_2=-4,$ and the equation in the definition becomes

$$
\begin{aligned}f(x,y)&=f(2,-3)+f_x(2,-3)(x-2)+f_y(2,-3)(y+3)+E(x,y)\\[4pt]2x^2-4y&=20+8(x-2)-4(y+3)+E(x,y)\\[4pt]2x^2-4y&=20+8x-16-4y-12+E(x,y)\\[4pt]2x^2-4y&=8x-4y-8+E(x,y)\\[4pt]E(x,y)&=2x^2-8x+8.\end{aligned}
$$

*Source note:* The source does not define $m_1$ and $m_2.$ They are the values $f_x(2,-3)$ and $f_y(2,-3)$ found above.

Next, we calculate $\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}\text{:}$

$$
\begin{aligned}\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}&=\lim_{(x,y)\to(2,-3)}\tfrac{2x^2-8x+8}{\sqrt{(x-2)^2+(y+3)^2}}\\[4pt]&=\lim_{(x,y)\to(2,-3)}\tfrac{2(x^2-4x+4)}{\sqrt{(x-2)^2+(y+3)^2}}\\[4pt]&=\lim_{(x,y)\to(2,-3)}\tfrac{2(x-2)^2}{\sqrt{(x-2)^2+(y+3)^2}}\\[4pt]&\le\lim_{(x,y)\to(2,-3)}\tfrac{2((x-2)^2+(y+3)^2)}{\sqrt{(x-2)^2+(y+3)^2}}\\[4pt]&=\lim_{(x,y)\to(2,-3)}2\sqrt{(x-2)^2+(y+3)^2}\\[4pt]&=0.\end{aligned}
$$

Since $E(x,y)\ge0$ for any value of $x$ or $y,$ the original limit must be equal to zero. Therefore, $f(x,y)=2x^2-4y$ is differentiable at point $(2,-3).$

{{< fillin
  question="Show that the function $f(x,y)=3x-4y^2$ is differentiable at point $(-1,2).$ The proof rests on the error term in the definition. Enter $E(x,y).$"
  answer="-4(y-2)^2"
  answerDisplay="$E(x,y)=-4(y-2)^2$"
  hint="First, calculate $f(x_0,y_0),$ $f_x(x_0,y_0),$ and $f_y(x_0,y_0)$ using $x_0=-1$ and $y_0=2,$ then use the first equation in the definition of differentiability to find $E(x,y).$"
>}}

The function $f(x,y)=\begin{cases}\tfrac{xy}{\sqrt{x^2+y^2}}&(x,y)\ne(0,0)\\0&(x,y)=(0,0)\end{cases}$ is not differentiable at the origin. We can see this by calculating the partial derivatives. This function appeared earlier in the section, where we showed that $f_x(0,0)=f_y(0,0)=0.$ Substituting this information into the first equation in the definition of differentiability using $x_0=0$ and $y_0=0,$ we get

$$
\begin{aligned}f(x,y)&=f(0,0)+f_x(0,0)(x-0)+f_y(0,0)(y-0)+E(x,y)\\[4pt]E(x,y)&=\tfrac{xy}{\sqrt{x^2+y^2}}.\end{aligned}
$$

Calculating $\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}$ gives

$$
\begin{aligned}\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}&=\lim_{(x,y)\to(0,0)}\cfrac{\tfrac{xy}{\sqrt{x^2+y^2}}}{\sqrt{x^2+y^2}}\\[4pt]&=\lim_{(x,y)\to(0,0)}\tfrac{xy}{x^2+y^2}.\end{aligned}
$$

Depending on the path taken toward the origin, this limit takes different values. Therefore, the limit does not exist and the function $f$ is not differentiable at the origin as shown in the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The graph of f in a box with x and y from −1.3 to 1.3 and z from −1 to 2.2. The surface is level along the y-axis, where Path 1 runs from the origin toward the back, and slopes down along Path 2, which runs from the origin to the front corner along the line y = −x.","unit":100,"projection":{"x":[-20,1.3],"y":[54,1.0],"z":[90,0.48]},"boxes":[{"from":[-1.3,-1.3,-1],"to":[1.3,1.3,2.2],"hidden":"dashed","ticks":[{"edge":"*00","step":1,"along":"-y"},{"edge":"1*0","step":1,"along":"x"},{"edge":"00*","step":1,"from":0,"to":2,"along":"-x"},{"edge":"*00","step":0.2,"along":"-y","labels":false,"length":2.5},{"edge":"1*0","step":0.2,"along":"x","labels":false,"length":2.5},{"edge":"00*","step":0.2,"along":"-x","labels":false,"length":2.5}]}],"axes":{"x":{"from":0,"to":1.25},"y":{"from":0,"to":1.4,"labelOffset":[10,-6]},"z":{"from":0,"to":1.95,"labelOffset":[-10,4]}},"surfaces":[{"x":"u","y":"v","z":"u*v/sqrt(u^2+v^2+0.0000001)","u":[-1.15,1.15],"v":[-1.15,1.15],"samples":[96,96],"mesh":[16,16]}],"segments":[{"from":[0,0,0],"to":[0,1.15,0],"width":"heavy","hidden":"show"},{"from":[0,0,0],"to":[1.15,-1.15,-0.8132],"width":"heavy","hidden":"show"},{"from":[0,0.75,0],"to":[0.5894,0.75,1.3376],"width":"thin","hidden":"show"},{"from":[0.62,-0.62,-0.4384],"to":[0.1125,-0.62,-2.5752],"width":"thin","hidden":"show"}],"texts":[{"at":[0,0.75,0],"text":"Path 1","dx":76,"dy":-38},{"at":[0.62,-0.62,-0.4384],"text":"Path 2","dx":-92,"dy":98}]}
{{< /apfigure >}}

*This function $f(x,y)$ is not differentiable at the origin.*

*Source note:* The source’s drawing letters its horizontal axes so that they disagree with the numbers on its box and with the function: between the arrows marked $x$ and $y,$ its surface falls, although $xy$ is positive there. The axes here are lettered to match the numbers.

Differentiability and continuity for functions of two or more variables are connected, the same as for functions of one variable. In fact, with some adjustments of notation, the basic theorem is the same.

{{< callout type="info" >}}
**Differentiability Implies Continuity**

Let $z=f(x,y)$ be a function of two variables with $(x_0,y_0)$ in the domain of $f.$ If $f(x,y)$ is differentiable at $(x_0,y_0),$ then $f(x,y)$ is continuous at $(x_0,y_0).$
{{< /callout >}}

This theorem shows that if a function is differentiable at a point, then it is continuous there. However, if a function is continuous at a point, then it is not necessarily differentiable at that point. For example,

$$f(x,y)=\begin{cases}\tfrac{xy}{\sqrt{x^2+y^2}}&(x,y)\ne(0,0)\\[4pt]0&(x,y)=(0,0)\end{cases}$$

is continuous at the origin, but it is not differentiable at the origin. This observation is also similar to the situation in single-variable calculus.

The next theorem further explores the connection between continuity and differentiability at a point. This theorem says that if the function and its partial derivatives are continuous at a point, the function is differentiable.

{{< callout type="info" >}}
**Continuity of First Partials Implies Differentiability**

Let $z=f(x,y)$ be a function of two variables with $(x_0,y_0)$ in the domain of $f.$ If $f(x,y),$ $f_x(x,y),$ and $f_y(x,y)$ all exist in a neighborhood of $(x_0,y_0)$ and are continuous at $(x_0,y_0),$ then $f(x,y)$ is differentiable there.
{{< /callout >}}

Recall that earlier we showed that the function

$$f(x,y)=\begin{cases}\tfrac{xy}{\sqrt{x^2+y^2}}&(x,y)\ne(0,0)\\[4pt]0&(x,y)=(0,0)\end{cases}$$

was not differentiable at the origin. Let’s calculate the partial derivatives $f_x$ and $f_y\text{:}$

$$\tfrac{\partial f}{\partial x}=\tfrac{y^3}{(x^2+y^2)^{3/2}}\ \text{and}\ \tfrac{\partial f}{\partial y}=\tfrac{x^3}{(x^2+y^2)^{3/2}}.$$

The contrapositive of the preceding theorem states that if a function is not differentiable, then at least one of the hypotheses must be false. Let’s explore the condition that $f_x(0,0)$ must be continuous. For this to be true, it must be true that $\lim_{(x,y)\to(0,0)}f_x(x,y)=f_x(0,0)\text{:}$

$$\lim_{(x,y)\to(0,0)}f_x(x,y)=\lim_{(x,y)\to(0,0)}\tfrac{y^3}{(x^2+y^2)^{3/2}}.$$

*Source note:* In the condition before this equation, the source prints $f_x(0,0)$ inside the limit. The limit is of $f_x(x,y),$ as in the equation itself.

Let $x=ky.$ Then

$$
\begin{aligned}\lim_{(x,y)\to(0,0)}\tfrac{y^3}{(x^2+y^2)^{3/2}}&=\lim_{y\to0}\tfrac{y^3}{((ky)^2+y^2)^{3/2}}\\[4pt]&=\lim_{y\to0}\tfrac{y^3}{(k^2y^2+y^2)^{3/2}}\\[4pt]&=\lim_{y\to0}\tfrac{y^3}{|y|^3(k^2+1)^{3/2}}\\[4pt]&=\tfrac{1}{(k^2+1)^{3/2}}\lim_{y\to0}\tfrac{|y|}{y}.\end{aligned}
$$

If $y>0,$ then this expression equals $1/(k^2+1)^{3/2};$ if $y<0,$ then it equals $-(1/(k^2+1)^{3/2}).$ In either case, the value depends on $k,$ so the limit fails to exist.

## Differentials

In [Linear Approximations and Differentials](/math/calculus-volume-1/04-applications-of-derivatives/02-linear-approximations-and-differentials/) we first studied the concept of differentials. The differential of $y,$ written $dy,$ is defined as $f'(x)\,dx.$ The differential is used to approximate $\Delta y=f(x+\Delta x)-f(x),$ where $\Delta x=dx.$ Extending this idea to the linear approximation of a function of two variables at the point $(x_0,y_0)$ yields the formula for the total differential for a function of two variables.

{{< callout type="info" >}}
**Definition.** Let $z=f(x,y)$ be a function of two variables with $(x_0,y_0)$ in the domain of $f,$ and let $\Delta x$ and $\Delta y$ be chosen so that $(x_0+\Delta x,y_0+\Delta y)$ is also in the domain of $f.$ If $f$ is differentiable at the point $(x_0,y_0),$ then the differentials $dx$ and $dy$ are defined as

$$dx=\Delta x\ \text{and}\ dy=\Delta y.$$

The differential $dz,$ also called the **total differential** of $z=f(x,y)$ at $(x_0,y_0),$ is defined as

$$dz=f_x(x_0,y_0)\,dx+f_y(x_0,y_0)\,dy.$$
{{< /callout >}}

Notice that the symbol $\partial$ is not used to denote the total differential; rather, $d$ appears in front of $z.$ Now, let’s define $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y).$ We use $dz$ to approximate $\Delta z,$ so

$$\Delta z\approx dz=f_x(x_0,y_0)\,dx+f_y(x_0,y_0)\,dy.$$

Therefore, the differential is used to approximate the change in the function $z=f(x_0,y_0)$ at the point $(x_0,y_0)$ for given values of $\Delta x$ and $\Delta y.$ Since $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y),$ this can be used further to approximate $f(x+\Delta x,y+\Delta y)\text{:}$

$$
\begin{aligned}f(x+\Delta x,y+\Delta y)&=f(x,y)+\Delta z\\[4pt]&\approx f(x,y)+f_x(x_0,y_0)\Delta x+f_y(x_0,y_0)\Delta y.\end{aligned}
$$

See the following figure.

{{< apfigure kind="space" >}}
{"ariaLabel":"The graph of f, a dome above the xy-plane, with its tangent plane touching it at the point above (x, y). From a second point (x + Δx, y + Δy) in the xy-plane a dashed vertical line rises to the graph of f and on to the tangent plane. Two vertical arrows at the left measure its heights: up to the graph, f(x + Δx, y + Δy), and up to the tangent plane, the linear approximation, which is a little more.","unit":60,"projection":{"x":[229,0.6],"y":[-12.5,1],"z":[90,1]},"axes":{"x":[0,4.3],"y":[0,4.1],"z":[0,3.9]},"surfaces":[{"x":"0.87+u*cos(v)","y":"2.485+u*sin(v)","z":"2.82-0.138u*cos(v)-0.066u*sin(v)-0.645u^2","u":[0,1.25],"v":[0,"2pi"],"samples":[40,96]}],"polygons":[{"points":[[-0.43,1.235,3.0819],[2.17,1.235,2.7231],[2.17,3.485,2.5746],[-0.43,3.485,2.9334]],"opaque":false}],"points":[{"at":[0.87,2.485,2.82]},{"at":[1.31,1.568,2.1526]},{"at":[1.31,1.568,2.8198]}],"segments":[{"from":[0.87,2.485,0],"to":[0.87,2.485,2.82],"dashed":true,"hidden":"dashed"},{"from":[1.31,1.568,0],"to":[1.31,1.568,2.8198],"dashed":true},{"from":[3.1024,-2.1802,0],"to":[1.31,1.568,0],"dashed":true},{"from":[2.3635,-0.6351,2.1526],"to":[1.31,1.568,2.1526],"dashed":true},{"from":[3.1024,-2.1802,2.8198],"to":[1.31,1.568,2.8198],"dashed":true},{"from":[2.9519,-1.8655,1.6],"to":[2.9519,-1.8655,2.8198],"arrows":"end"},{"from":[2.9519,-1.8655,1.25],"to":[2.9519,-1.8655,0],"arrows":"end"},{"from":[2.213,-0.3204,1.25],"to":[2.213,-0.3204,2.1526],"arrows":"end"},{"from":[2.213,-0.3204,0.9],"to":[2.213,-0.3204,0],"arrows":"end"}],"texts":[{"at":[2.9519,-1.8655,1.425],"text":"Linear approx","dx":0,"dy":5,"anchor":"middle"},{"at":[2.213,-0.3204,1.075],"text":"f(x + Δx, y + Δy)","dx":0,"dy":5,"anchor":"middle","italic":true},{"at":[1.31,1.568,0],"text":"(x + Δx, y + Δy)","dx":-52,"dy":20,"italic":true},{"at":[0.87,2.485,0],"text":"(x, y)","dx":10,"dy":16,"italic":true},{"at":[-0.43,1.235,3.0819],"text":"Tangent plane at (\\mathit{x}, \\mathit{y}, \\mathit{f}(\\mathit{x}, \\mathit{y}))","dx":-20,"dy":-14},{"at":[1.17,3.6849999999999996,1.7126],"text":"Graph of \\mathit{f}","dx":6,"dy":24}]}
{{< /apfigure >}}

*The linear approximation is calculated via the formula $f(x+\Delta x,y+\Delta y)\approx f(x,y)+f_x(x_0,y_0)\Delta x+f_y(x_0,y_0)\Delta y.$*

One such application of this idea is to determine error propagation. For example, if we are manufacturing a gadget and are off by a certain amount in measuring a given quantity, the differential can be used to estimate the error in the total volume of the gadget.

### Example: Approximation by Differentials

Find the differential $dz$ of the function $f(x,y)=3x^2-2xy+y^2$ and use it to approximate $\Delta z$ at point $(2,-3).$ Use $\Delta x=0.1$ and $\Delta y=-0.05.$ What is the exact value of $\Delta z?$

**Solution**

First, we must calculate $f(x_0,y_0),$ $f_x(x_0,y_0),$ and $f_y(x_0,y_0)$ using $x_0=2$ and $y_0=-3\text{:}$

$$
\begin{aligned}f(x_0,y_0)&=f(2,-3)=3(2)^2-2(2)(-3)+(-3)^2=12+12+9=33\\[4pt]f_x(x,y)&=6x-2y\\[4pt]f_y(x,y)&=-2x+2y\\[4pt]f_x(x_0,y_0)&=f_x(2,-3)=6(2)-2(-3)=12+6=18\\[4pt]f_y(x_0,y_0)&=f_y(2,-3)=-2(2)+2(-3)=-4-6=-10.\end{aligned}
$$

Then, we substitute these quantities into the formula for the total differential:

$$
\begin{aligned}dz&=f_x(x_0,y_0)\,dx+f_y(x_0,y_0)\,dy\\[4pt]dz&=18(0.1)-10(-0.05)=1.8+0.5=2.3.\end{aligned}
$$

This is the approximation to $\Delta z=f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0).$ The exact value of $\Delta z$ is given by

$$
\begin{aligned}\Delta z&=f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)\\[4pt]&=f(2+0.1,-3-0.05)-f(2,-3)\\[4pt]&=f(2.1,-3.05)-f(2,-3)\\[4pt]&=2.3425.\end{aligned}
$$

{{< fillin
  question="Find the differential $dz$ of the function $f(x,y)=4y^2+x^2y-2xy$ and use it to approximate $\Delta z$ at point $(1,-1).$ Use $\Delta x=0.03$ and $\Delta y=-0.02.$ Enter the value of $dz.$"
  answer="0.18"
  answerForm="decimal"
  answerDisplay="$dz=0.18$"
  hint="First, calculate $f_x(x_0,y_0)$ and $f_y(x_0,y_0)$ using $x_0=1$ and $y_0=-1,$ then use the formula for the total differential."
>}}

{{< fillin
  question="For the function $f(x,y)=4y^2+x^2y-2xy$ at point $(1,-1),$ use $\Delta x=0.03$ and $\Delta y=-0.02.$ What is the exact value of $\Delta z?$"
  answer="0.180682"
  answerForm="decimal"
  answerDisplay="$\Delta z=f(1.03,-1.02)-f(1,-1)=0.180682$"
  hint="Evaluate the function at the point it moves to and at the point it starts from, keep every decimal place, and subtract."
>}}

## Differentiability of a Function of Three Variables

All of the preceding results for differentiability of functions of two variables can be generalized to functions of three variables. First, the definition:

{{< callout type="info" >}}
**Definition.** A function $f(x,y,z)$ is differentiable at a point $P(x_0,y_0,z_0)$ if for all points $(x,y,z)$ in a $\delta$ ball around $P$ we can write

$$
\begin{aligned}f(x,y,z)&=f(x_0,y_0,z_0)+f_x(x_0,y_0,z_0)(x-x_0)+f_y(x_0,y_0,z_0)(y-y_0)\\[4pt]&\quad+f_z(x_0,y_0,z_0)(z-z_0)+E(x,y,z),\end{aligned}
$$

where the error term $E$ satisfies

$$\lim_{(x,y,z)\to(x_0,y_0,z_0)}\tfrac{E(x,y,z)}{\sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}}=0.$$
{{< /callout >}}

If a function of three variables is differentiable at a point $(x_0,y_0,z_0),$ then it is continuous there. Furthermore, continuity of first partial derivatives at that point guarantees differentiability.

## Key concepts

- The analog of a tangent line to a curve is a tangent plane to a surface for functions of two variables.
- Tangent planes can be used to approximate values of functions near known values.
- A function is differentiable at a point if it is “smooth” at that point (i.e., no corners or discontinuities exist at that point).
- The total differential can be used to approximate the change in a function $z=f(x_0,y_0)$ at the point $(x_0,y_0)$ for given values of $\Delta x$ and $\Delta y.$

## Key equations

| | |
| :--- | :--- |
| **Tangent plane** | $z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)$ |
| **Linear approximation** | $L(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)$ |
| **Total differential** | $dz=f_x(x_0,y_0)\,dx+f_y(x_0,y_0)\,dy$ |
| **Differentiability (two variables)** | $f(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)+E(x,y),$ where the error term $E$ satisfies $\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}=0$ |
| **Differentiability (three variables)** | $f(x,y,z)=f(x_0,y_0,z_0)+f_x(x_0,y_0,z_0)(x-x_0)+f_y(x_0,y_0,z_0)(y-y_0)$ $+f_z(x_0,y_0,z_0)(z-z_0)+E(x,y,z),$ where the error term $E$ satisfies $\lim_{(x,y,z)\to(x_0,y_0,z_0)}\tfrac{E(x,y,z)}{\sqrt{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2}}=0$ |

*Source note:* In the last row, the source prints the left side as $f(x,y).$ The function has three variables, as in the definition above.

## Key terms

- **differentiable** — a function $f(x,y)$ is differentiable at $(x_0,y_0)$ if $f(x,y)$ can be expressed in the form $f(x,y)=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)+E(x,y),$ where the error term $E(x,y)$ satisfies $\lim_{(x,y)\to(x_0,y_0)}\tfrac{E(x,y)}{\sqrt{(x-x_0)^2+(y-y_0)^2}}=0$
- **linear approximation** — given a function $f(x,y)$ and a tangent plane to the function at a point $(x_0,y_0),$ we can approximate $f(x,y)$ for points near $(x_0,y_0)$ using the tangent plane formula
- **tangent plane** — given a function $f(x,y)$ that is differentiable at a point $(x_0,y_0),$ the equation of the tangent plane to the surface $z=f(x,y)$ is given by $z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)$
- **total differential** — the total differential of the function $f(x,y)$ at $(x_0,y_0)$ is given by the formula $dz=f_x(x_0,y_0)\,dx+f_y(x_0,y_0)\,dy$

*Source note:* The source begins the entry for “differentiable” with a function $f(x,y,z).$ The rest of the entry is about a function of two variables, as written here.

## Practice

### Determine the equation of a plane tangent to a given surface at a point

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find a unit normal vector to the surface $z=f(x,y)=x^3$ at the point $(2,-1,8).$ Enter exact components."
  answer="\langle\frac{12}{\sqrt{145}},0,-\frac{1}{\sqrt{145}}\rangle"
  accept="\langle-\frac{12}{\sqrt{145}},0,\frac{1}{\sqrt{145}}\rangle"
  answerForm="exact"
  answerDisplay="$\tfrac{\sqrt{145}}{145}(12\mathbf{i}-\mathbf{k})$"
  hint="Find a normal vector to the tangent plane at the point, then divide it by its length."
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the curve $x^2+xy+y^2=3$ at point $P(-1,-1).$ Let $F(x,y)$ be the left side. Enter the normal vector $\langle F_x(P),F_y(P)\rangle.$"
  answer="\langle-3,-3\rangle"
  answerForm="decimal"
  answerDisplay="$\langle-3,-3\rangle$"
  hint="Differentiate the left side with respect to each variable in turn, and evaluate both results at $P.$"
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the curve $x^2+xy+y^2=3$ at point $P(-1,-1).$ Enter the tangent vector whose first component is $1.$"
  answer="\langle1,-1\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{i}-\mathbf{j}$"
  hint="A tangent vector is perpendicular to a normal vector, so their dot product is zero."
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the curve $xy^2-2x^2+y+5x=6$ at point $P(4,2).$ Let $F(x,y)$ be the left side. Enter the normal vector $\langle F_x(P),F_y(P)\rangle.$"
  answer="\langle-7,17\rangle"
  answerForm="decimal"
  answerDisplay="$\langle-7,17\rangle$"
  hint="Differentiate the left side with respect to each variable in turn, and evaluate both results at $P.$"
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the curve $xy^2-2x^2+y+5x=6$ at point $P(4,2).$ Enter the tangent vector whose first component is $17.$"
  answer="\langle17,7\rangle"
  answerForm="decimal"
  answerDisplay="$17\mathbf{i}+7\mathbf{j}$"
  hint="A tangent vector is perpendicular to a normal vector, so their dot product is zero."
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the surface $ze^{x^2-y^2}-3=0$ at point $P(2,2,3).$ Let $F(x,y,z)$ be the left side. Enter the normal vector $\langle F_x(P),F_y(P),F_z(P)\rangle.$"
  answer="\langle12,-12,1\rangle"
  answerForm="decimal"
  answerDisplay="$\langle12,-12,1\rangle$"
  hint="Differentiate the left side with respect to each of the three variables. At $P,$ the exponent $x^2-y^2$ is easy to evaluate."
>}}

{{< fillin
  question="Find a normal vector and a tangent vector to the surface $ze^{x^2-y^2}-3=0$ at point $P(2,2,3).$ The vector $\langle0,1,c\rangle$ is tangent to the surface at $P.$ Find $c.$"
  answer="12"
  answerForm="decimal"
  answerDisplay="$c=12$"
  hint="A tangent vector is perpendicular to a normal vector, so their dot product is zero."
>}}

*Source note:* The normal vectors printed in the source for the three exercises that ask for a normal vector and a tangent vector are other multiples of the ones asked here. Every nonzero multiple of a normal vector is also normal. For the surface, the source prints two tangent vectors, and one of them is not perpendicular to its normal vector.

{{< fillin
  question="Find the equation for the tangent plane to the surface $z=-9x^2-3y^2$ at the point $P(2,1,-39).$ Enter an equation of the plane."
  answer="-36x-6y-z=-39"
  answerDisplay="$-36x-6y-z=-39$"
  hint="Evaluate both partial derivatives at $x=2,$ $y=1,$ then use the equation of the tangent plane."
>}}

{{< fillin
  question="Find the equation for the tangent plane to the surface $z=\ln(10x^2+2y^2+1)$ at the point $P(0,0,0).$ Enter an equation of the plane."
  answer="z=0"
  answerForm="solved:z decimal"
  answerDisplay="$z=0$"
  hint="Use the chain rule for each partial derivative, and evaluate both at the origin."
>}}

{{< fillin
  question="Find the equation for the tangent plane to the surface $xy+yz+zx=11$ at the point $P(1,2,3).$ Enter an equation of the plane."
  answer="5x+4y+3z-22=0"
  answerDisplay="$5x+4y+3z-22=0$"
  hint="Solve for $z$ in terms of $x$ and $y.$"
>}}

{{< fillin
  question="Find the equation for the tangent plane to the surface $x^3+y^3=3xyz$ at the point $P\left(1,2,\tfrac32\right).$ Enter an equation of the plane."
  answer="4x-5y+4z=0"
  answerDisplay="$4x-5y+4z=0$"
  hint="Solve for $z$ in terms of $x$ and $y.$"
>}}

{{< fillin
  question="Find the equation for the tangent plane to the surface $z=\sin x+\sin y+\sin(x+y)$ at the point $P(0,0,0).$ Enter an equation of the plane."
  answer="2x+2y-z=0"
  answerDisplay="$2x+2y-z=0$"
  hint="Two of the three terms contribute to each partial derivative."
>}}

{{< fillin
  question="Find the equation for the tangent plane to the surface $z=x^2-2xy+y^2$ at the point $P(1,2,1).$ Enter an equation of the plane."
  answer="-2(x-1)+2(y-2)-(z-1)=0"
  answerDisplay="$-2(x-1)+2(y-2)-(z-1)=0$"
  hint="Evaluate both partial derivatives at $x=1,$ $y=2,$ then use the equation of the tangent plane."
>}}

{{< fillin
  question="Find parametric equations for the normal line to the surface $z=5x^2-2y^2$ at the point $P(2,1,18).$ Enter the three equations, separated by commas, with the point $P$ at $t=0$ and the coefficient of $t$ in $z$ equal to $-1.$"
  answer="x=20t+2,y=-4t+1,z=-t+18"
  answerMode="unordered"
  answerDisplay="$x=20t+2,$ $y=-4t+1,$ $z=-t+18$"
  hint="Recall that to find the equation of a line in space, you need a point on the line, $P_0(x_0,y_0,z_0),$ and a vector $\mathbf{n}=\langle a,b,c\rangle$ that is parallel to the line. Then the equation of the line is $x-x_0=at,$ $y-y_0=bt,$ $z-z_0=ct.$"
>}}

{{< fillin
  question="Find parametric equations for the normal line to the surface $z=\ln(3x^2+7y^2+1)$ at the point $P(0,0,0).$ Enter the three equations, separated by commas, with the point $P$ at $t=0$ and the coefficient of $t$ in $z$ equal to $1.$"
  answer="x=0,y=0,z=t"
  answerMode="unordered"
  answerDisplay="$x=0,$ $y=0,$ $z=t$"
  hint="The normal line is parallel to a normal vector of the tangent plane at $P.$ A component of that vector may be zero."
>}}

{{< fillin
  question="Find parametric equations for the normal line to the surface $z=x^2-2xy+y^2$ at the point $P(1,2,1).$ Enter the three equations, separated by commas, with the point $P$ at $t=0$ and the coefficient of $t$ in $z$ equal to $1.$"
  answer="x=2t+1,y=-2t+2,z=t+1"
  answerMode="unordered"
  answerDisplay="$x-1=2t,$ $y-2=-2t,$ $z-1=t$"
  hint="Find a normal vector to the tangent plane at $P,$ and scale it so that its third component is the coefficient the question asks for."
>}}

### Use the tangent plane to approximate a function of two variables at a point

{{< fillin
  question="Find the linear approximation of the function $f(x,y)=x\sqrt{y}$ at the point $P(1,4).$ Enter $L(x,y).$"
  answer="2x+\frac{1}{4}y-1"
  answerDisplay="$L(x,y)=2x+\tfrac14y-1$"
  hint="Find the function’s value and both partial derivatives at $P,$ then use the linear approximation formula."
>}}

{{< fillin
  question="Find the linear approximation of the function $f(x,y)=\arctan(x+2y)$ at the point $P(1,0).$ Enter $L(x,y)$ with exact coefficients."
  answer="\frac{1}{2}x+y+\frac{1}{4}\pi-\frac{1}{2}"
  answerDisplay="$L(x,y)=\tfrac12x+y+\tfrac14\pi-\tfrac12$"
  hint="Use the chain rule on the arctangent; the inner function has a different derivative in each variable."
>}}

{{< fillin
  question="Find the linear approximation of the function $f(x,y,z)=\sqrt{x^2+y^2+z^2}$ at the point $P(3,2,6).$ Enter $L(x,y,z)$ with exact coefficients."
  answer="\frac{3}{7}x+\frac{2}{7}y+\frac{6}{7}z"
  answerDisplay="$L(x,y,z)=\tfrac37x+\tfrac27y+\tfrac67z$"
  hint="For a function of three variables, the formula has one more term, $f_z(x_0,y_0,z_0)(z-z_0).$"
>}}

### Explain when a function of two variables is differentiable

{{< fillin
  question="Show that $f(x,y)=e^{xy}x$ is differentiable at point $(1,0).$ As a first step, find the linear approximation of $f$ at $(1,0).$ Enter $L(x,y).$"
  answer="x+y"
  answerDisplay="$e^{xy}x\approx x+y$"
  hint="The factor $x$ outside the exponential calls for the product rule in one of the partial derivatives."
>}}

{{< selfcheck question="Show that $f(x,y)=x^2+3y$ is differentiable at every point. In other words, show that $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y)=f_x\Delta x+f_y\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y,$ where both $\varepsilon_1$ and $\varepsilon_2$ approach zero as $(\Delta x,\Delta y)$ approaches $(0,0).$" hint="Expand $f(x+\Delta x,y+\Delta y),$ subtract $f(x,y),$ and match what remains with the form in the question." >}}
$\Delta z=2x\Delta x+3\Delta y+(\Delta x)^2.$ $(\Delta x)^2\to0$ for small $\Delta x$ and $z$ satisfies the definition of differentiability. In the form of the question, the first two terms are the partial derivatives times the changes in $x$ and $y,$ $f_x\Delta x+f_y\Delta y,$ and the last term gives both epsilons, $\varepsilon_1=\Delta x$ and $\varepsilon_2=0,$ which approach zero.
===CHECKS===
the first two terms are the partial derivatives times the changes in x and y
the last term gives both epsilons, which approach zero
{{< /selfcheck >}}

*Source note:* The source’s solution does not say what $\varepsilon_1$ and $\varepsilon_2$ are. The last sentence of the model answer, which names them, is added.

### Use the total differential to approximate the change in a function of two variables

{{< apfigure kind="space" >}}
{"ariaLabel":"A bowl-shaped surface z = f(x, y) above the xy-plane and its tangent plane at the point (x0, y0, z0). Below that point, (x0, y0) is marked in the xy-plane, and a segment joins it to D, the point (x0 + Δx, y0 + Δy). A vertical line rises from D through C, which is at the height z0, through B on the tangent plane, to A on the surface. A segment joins (x0, y0, z0) to C.","unit":50,"projection":{"x":[229,1],"y":[0,1],"z":[90,1]},"axes":{"x":[0,2.7],"y":[0,6.2],"z":[0,6]},"surfaces":[{"x":"1.0203+1.7439u*cos(v)-1.9504u*sin(v)","y":"3.0994+2.8241u*cos(v)-1.2796u*sin(v)","z":"3.4900+2.5561u*cos(v)-0.7920u*sin(v)+1.6854u^2","u":[0,1],"v":[0,"2pi"],"samples":[40,96]}],"polygons":[{"points":[[2.113052594,5.926287233,6.254741036],[7.445077324,9.1144102,8.078871182],[1.295609319,1.239996191,1.357808765],[-4.122462072,-2.104578464,-0.61126162]],"fill":0.08}],"points":[{"at":[3.18,5.6063,6.744],"label":"A","italic":true,"labelOffset":[14,-3]},{"at":[3.180031184,5.606288171,5.566],"label":"B","italic":true,"labelOffset":[-9,4]},{"at":[3.18,5.6063,3.49],"label":"C","italic":true,"labelOffset":[-9,8]},{"at":[3.18,5.6063,0],"label":"D","italic":true,"labelOffset":[9,4]},{"at":[1.020260005,3.099350788,3.49],"label":"(x_{0}, y_{0}, z_{0})","italic":true,"labelOffset":[-7,29]},{"at":[1.0203,3.0994,0],"label":"(x_{0}, y_{0})","italic":true,"labelOffset":[-9,4]}],"segments":[{"from":[3.18,5.6063,0],"to":[3.18,5.6063,6.744],"hidden":"show"},{"from":[1.020260005,3.099350788,3.49],"to":[1.0203,3.0994,0],"hidden":"show"},{"from":[1.0203,3.0994,0],"to":[3.18,5.6063,0],"hidden":"show"},{"from":[1.020260005,3.099350788,3.49],"to":[3.18,5.6063,3.49],"hidden":"show"}],"texts":[{"at":[3.18,5.6063,0],"text":"(x_{0} + Δx, y_{0} + Δy)","italic":true,"dx":-70,"dy":24},{"at":[2.7641,5.9234,7.7315],"text":"z = f(x, y)","italic":true,"dx":8,"dy":4}]}
{{< /apfigure >}}

{{< multiplechoice
  question="In the figure above, the length of line segment $BC$ is equal to what mathematical expression?"
  answer="$f_x\,dx+f_y\,dy$"
  hint="Decide which surface or height each endpoint lies on: $C$ is at the height of $(x_0,y_0,z_0).$"
>}}
$f(x_0,y_0)$
$f_x\,dx+f_y\,dy$
$\Delta z$
$\Delta z-dz$
{{< /multiplechoice >}}

{{< fillin
  question="Let $z=f(x,y)=xe^y.$ Compute $\Delta z$ from $P(1,2)$ to $Q(1.05,2.1).$ Recall $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y).$ Enter $\Delta z,$ rounded to six decimal places."
  answer="1.185422"
  answerForm="decimal"
  answerDisplay="$\Delta z\approx1.185422$"
  hint="Evaluate the function at $Q$ and at $P,$ and round only after subtracting."
>}}

{{< fillin
  question="Let $z=f(x,y)=xe^y.$ Find the approximate change in $z$ from point $P(1,2)$ to point $Q(1.05,2.1),$ recalling that $dz$ and $\Delta z$ are approximately equal. Enter $dz,$ rounded to three decimal places."
  answer="1.108"
  answerForm="decimal"
  answerDisplay="$dz\approx1.108$"
  hint="Evaluate both partial derivatives at $P,$ and take $dx$ and $dy$ from the change in the coordinates."
>}}

{{< fillin
  question="The volume of a right circular cylinder is given by $V(r,h)=\pi r^2h.$ Use differentials to estimate the volume of aluminum in an enclosed aluminum can with diameter $8.0\text{ cm}$ and height $12\text{ cm}$ if the aluminum is $0.04$ cm thick on the side, the top, and the bottom. Enter the volume in cubic centimeters, rounded to the nearest whole number."
  answer="16"
  answerForm="decimal"
  answerDisplay="$16\text{ cm}^3$"
  hint="The aluminum’s volume is about $dV.$ Consider how much the thickness adds to the radius and how much it adds to the height."
>}}

*Source note:* The source gives only the thickness of the aluminum. The question here also states where the aluminum lies.

{{< fillin
  question="Let $z=f(x,y)=x^2+3xy-y^2.$ Find the exact change in the function as $x$ changes from $2.00$ to $2.05$ and $y$ changes from $3.00$ to $2.96.$ Enter the exact value of $\Delta z.$"
  answer="0.6449"
  answerForm="decimal"
  answerDisplay="$\Delta z=0.6449$"
  hint="Subtract the function’s value at the starting point from its value at the final point."
>}}

{{< fillin
  question="Let $z=f(x,y)=x^2+3xy-y^2.$ Find the approximate change in the function as $x$ changes from $2.00$ to $2.05$ and $y$ changes from $3.00$ to $2.96.$ Enter the value of $dz.$"
  answer="0.65"
  answerForm="decimal"
  answerDisplay="$dz=0.65$"
  hint="Evaluate both partial derivatives at the starting point, then use the formula for the total differential."
>}}

{{< fillin
  question="The radius $r$ and height $h$ of a right circular cylinder are measured with possible errors of $4\%$ and $5\%,$ respectively. Approximate the maximum possible percentage error in measuring the volume. (Recall that the percentage error is the ratio of the amount of error over the original amount. So, in this case, the percentage error in $V$ is given by $\tfrac{dV}{V}.$) Enter the answer as a percent."
  answer="13\%"
  answerForm="percent"
  answerDisplay="$13\%$"
  hint="Divide $dV$ by $V=\pi r^2h$ and simplify, so that the result is written in terms of $\tfrac{dr}{r}$ and $\tfrac{dh}{h}.$"
>}}

{{< fillin
  question="The **electrical resistance** $R$ produced by wiring resistors $R_1$ and $R_2$ in parallel can be calculated from the formula $\tfrac1R=\tfrac{1}{R_1}+\tfrac{1}{R_2}.$ If $R_1$ and $R_2$ are measured to be $7\,\Omega$ and $6\,\Omega,$ respectively, and if these measurements are accurate to within $0.05\,\Omega,$ estimate the maximum possible error in computing $R.$ (The symbol $\Omega$ represents an ohm, the unit of electrical resistance.) Enter the error in ohms, rounded to three decimal places."
  answer="0.025"
  answerForm="decimal"
  answerDisplay="$0.025\,\Omega$"
  hint="Solve the formula for $R,$ find its two partial derivatives, and use the total differential with the largest error in each resistor."
>}}

{{< fillin
  question="The period $T$ of a **simple pendulum** with small oscillations is calculated from the formula $T=2\pi\sqrt{\tfrac{L}{g}},$ where $L$ is the length of the pendulum and $g$ is the acceleration resulting from gravity. Suppose that $L$ and $g$ have errors of, at most, $0.5\%$ and $0.1\%,$ respectively. Use differentials to approximate the maximum percentage error in the calculated value of $T.$ Enter the answer as a percent."
  answer="0.3\%"
  answerForm="percent"
  answerDisplay="$0.3\%$"
  hint="Write $\tfrac{dT}{T}$ in terms of $\tfrac{dL}{L}$ and $\tfrac{dg}{g}.$ The largest error occurs when the two errors do not offset each other."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 4.4: Tangent Planes and Linear Approximations](https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color, and those in space are redrawn in parallel projection. The surfaces that the source draws without a formula, and the curve in the figure for one variable, are formulas fitted to its drawings. In the figure labels, the coordinates of $P_0$ stand in parentheses where the source has braces, and the label of the bowl-shaped surface reads $z=f(x,y)$ where the source omits the $f.$ The formula printed beside each graph of the function without a tangent plane is left to the text, and the *z*-axis in the first of those graphs is solid where it stands in front of the surface. The label of the second point in the figure for linear approximation is corrected, with a note in place. In the second graph of the function without a tangent plane, the horizontal axes are relettered to agree with the function, with a note in place. Cross-references to numbered equations, theorems, and figures are reworded to name what they point to. The equation $z=0$ is called that of the tangent plane, the condition for $f_x$ to be continuous has $f_x(x,y)$ inside the limit, and the last row of the key equations and the first key term name the right number of variables, each with a note in place. A comma after the repeated tangent plane formula is a period, a period after the value 34 in the first example is dropped, a period is added before the parenthesis in the exercise on the measured cylinder, a quotation mark in the key concepts is turned the right way, “approach” is “approaches” after “either $x$ or $y$,” and the definition for three variables has a $\delta$ ball where the source has a disk. Each checkpoint is an interactive component: the one on linear approximation is asked in three parts, the one on differentiability asks the error term and not the rest of the proof, so its hint leaves out the last step, the limit, and the one on differentials asks for the two numbers and not for the expression for $dz.$ Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with two answers are asked in two parts. The exercise on the unit normal vector accepts either direction. The exercises on normal and tangent vectors say which vector to enter, and the one on a surface asks for one component of a tangent vector, with a note in place. The exercises on normal lines say which parametric equations to enter. The figure with the points $A,$ $B,$ $C,$ and $D$ is drawn without the brace and label beside segment $BC,$ and its question is asked as multiple choice. The exercise on $f(x,y)=e^{xy}x$ asks for the linear approximation and not for a proof, and a sentence is added to the model answer for $f(x,y)=x^2+3y,$ with a note in place. A note says what the undefined symbols $m_1$ and $m_2$ stand for in the example on differentiability. The exercise on the aluminum can includes the volume formula from the exercise before it and states that the side, the top, and the bottom all have the given thickness, with a note in place. The repeated exercise on the tangent plane to $z=\ln(10x^2+2y^2+1)$ with a graph is omitted. The line on how to enter a vector, instructions on the form of an answer, and hints for the practice exercises are added.</small>
