---
title: Arc Length and Curvature
description: >-
  Arc length and the arc-length function, curvature, and the normal and
  binormal vectors of a curve — adapted from
  OpenStax Calculus Volume 3, Section 3.3.
source_section: "3.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the length of a particle’s path in space by using the arc-length function.
- Explain the meaning of the curvature of a curve in space and state its formula.
- Describe the meaning of the normal and binormal vectors of a curve in space.
{{< /callout >}}

In this section, we study formulas related to curves in both two and three dimensions, and see how they are related to various properties of the same curve. For example, suppose a vector-valued function describes the motion of a particle in space. We would like to determine how far the particle has traveled over a given time interval, which can be described by the arc length of the path it follows. Or, suppose that the vector-valued function describes a road we are building and we want to determine how sharply the road curves at a given point. This is described by the curvature of the function at that point. We explore each of these concepts in this section.

## Arc Length for Vector Functions

We have seen how a vector-valued function describes a curve in either two or three dimensions. Recall the theorem on the arc length of a parametric curve in [Calculus of Parametric Curves](/math/calculus-volume-3/01-parametric-equations-and-polar-coordinates/02-calculus-of-parametric-curves/), which states that the formula for the arc length of a curve defined by the parametric functions $x=x(t),$ $y=y(t),$ $t_1\le t\le t_2$ is given by

$$s=\int_{t_1}^{t_2}\sqrt{(x'(t))^2+(y'(t))^2}\,dt.$$

In a similar fashion, if we define a smooth curve using a vector-valued function $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j},$ where $a\le t\le b,$ the arc length is given by the formula

$$s=\int_a^b\sqrt{(f'(t))^2+(g'(t))^2}\,dt.$$

In three dimensions, if the vector-valued function is described by $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k}$ over the same interval $a\le t\le b,$ the arc length is given by

$$s=\int_a^b\sqrt{(f'(t))^2+(g'(t))^2+(h'(t))^2}\,dt.$$

{{< callout type="info" >}}
**Arc-Length Formulas**

*Plane curve*: Given a smooth curve $C$ defined by the function $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j},$ where $t$ lies within the interval $[a,b],$ the arc length of $C$ over the interval is

$$s=\int_a^b\sqrt{[f'(t)]^2+[g'(t)]^2}\,dt=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt.$$

*Space curve*: Given a smooth curve $C$ defined by the function $\mathbf{r}(t)=f(t)\mathbf{i}+g(t)\mathbf{j}+h(t)\mathbf{k},$ where $t$ lies within the interval $[a,b],$ the arc length of $C$ over the interval is

$$s=\int_a^b\sqrt{[f'(t)]^2+[g'(t)]^2+[h'(t)]^2}\,dt=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt.$$
{{< /callout >}}

The two formulas are very similar; they differ only in the fact that a space curve has three component functions instead of two. Note that the formulas are defined for smooth curves: curves where the vector-valued function $\mathbf{r}(t)$ is continuously differentiable with a non-zero derivative. The smoothness condition guarantees that the curve has no cusps (or corners) that could make the formula problematic.

### Example: Finding the Arc Length

Calculate the arc length for each of the following vector-valued functions:

a. $\mathbf{r}(t)=(3t-2)\mathbf{i}+(4t+5)\mathbf{j},$ $1\le t\le5$

b. $\mathbf{r}(t)=\langle t\cos t,t\sin t,2t\rangle,$ $0\le t\le2\pi$

**Solution**

a. Using the arc-length formula for a plane curve, $\mathbf{r}'(t)=3\mathbf{i}+4\mathbf{j},$ so

$$
\begin{aligned}s&=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt\\[4pt]&=\int_1^5\sqrt{3^2+4^2}\,dt\\[4pt]&=\int_1^55\,dt=5t\Big|_1^5=20.\end{aligned}
$$

*Source note:* The source prints the lower limit of the second integral as $a.$ The interval starts at $1,$ as written here.

b. Using the arc-length formula for a space curve, $\mathbf{r}'(t)=\langle\cos t-t\sin t,\sin t+t\cos t,2\rangle,$ so

$$
\begin{aligned}s&=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt\\[4pt]&=\int_0^{2\pi}\sqrt{(\cos t-t\sin t)^2+(\sin t+t\cos t)^2+2^2}\,dt\\[4pt]&=\int_0^{2\pi}\sqrt{\begin{aligned}&(\cos^2t-2t\sin t\cos t+t^2\sin^2t)\\&\quad+(\sin^2t+2t\sin t\cos t+t^2\cos^2t)+4\end{aligned}}\,dt\\[4pt]&=\int_0^{2\pi}\sqrt{\cos^2t+\sin^2t+t^2(\cos^2t+\sin^2t)+4}\,dt\\[4pt]&=\int_0^{2\pi}\sqrt{t^2+5}\,dt.\end{aligned}
$$

Here we can use a table integration formula

$$\int\sqrt{u^2+a^2}\,du=\tfrac{u}{2}\sqrt{u^2+a^2}+\tfrac{a^2}{2}\ln\left|u+\sqrt{u^2+a^2}\right|+C,$$

so we obtain

$$
\begin{aligned}\int_0^{2\pi}\sqrt{t^2+5}\,dt&=\tfrac12\left(t\sqrt{t^2+5}+5\ln\left|t+\sqrt{t^2+5}\right|\right)\Big|_0^{2\pi}\\[4pt]&=\tfrac12\left(2\pi\sqrt{4\pi^2+5}+5\ln\left(2\pi+\sqrt{4\pi^2+5}\right)\right)-\tfrac52\ln\sqrt5\\[4pt]&\approx25.343.\end{aligned}
$$

{{< fillin
  question="Calculate the arc length of the parameterized curve $\mathbf{r}(t)=\langle2t^2+1,2t^2-1,t^3\rangle,$ $0\le t\le3.$ Enter the exact value."
  answer="\frac{1}{27}(113^{3/2}-32^{3/2})"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{27}(113^{3/2}-32^{3/2})\approx37.785$"
  hint="Use the arc-length formula for a space curve."
>}}

We now return to the helix introduced earlier in this chapter. A vector-valued function that describes a helix can be written in the form

$$\mathbf{r}(t)=R\cos\left(\tfrac{2\pi Nt}{h}\right)\mathbf{i}+R\sin\left(\tfrac{2\pi Nt}{h}\right)\mathbf{j}+t\mathbf{k},\quad0\le t\le h,$$

where $R$ represents the radius of the helix, $h$ represents its height, and the helix completes $N$ turns. Let’s derive a formula for the arc length of this helix using the arc-length formula for a space curve. First of all,

$$\mathbf{r}'(t)=-\tfrac{2\pi NR}{h}\sin\left(\tfrac{2\pi Nt}{h}\right)\mathbf{i}+\tfrac{2\pi NR}{h}\cos\left(\tfrac{2\pi Nt}{h}\right)\mathbf{j}+\mathbf{k}.$$

Therefore,

$$
\begin{aligned}s&=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt\\[4pt]&=\int_0^h\sqrt{\left(-\tfrac{2\pi NR}{h}\sin\left(\tfrac{2\pi Nt}{h}\right)\right)^2+\left(\tfrac{2\pi NR}{h}\cos\left(\tfrac{2\pi Nt}{h}\right)\right)^2+1^2}\,dt\\[4pt]&=\int_0^h\sqrt{\tfrac{4\pi^2N^2R^2}{h^2}\left(\sin^2\left(\tfrac{2\pi Nt}{h}\right)+\cos^2\left(\tfrac{2\pi Nt}{h}\right)\right)+1}\,dt\\[4pt]&=\int_0^h\sqrt{\tfrac{4\pi^2N^2R^2}{h^2}+1}\,dt\\[4pt]&=\left[t\sqrt{\tfrac{4\pi^2N^2R^2}{h^2}+1}\right]_0^h\\[4pt]&=h\sqrt{\tfrac{4\pi^2N^2R^2+h^2}{h^2}}\\[4pt]&=\sqrt{4\pi^2N^2R^2+h^2}.\end{aligned}
$$

This gives a formula for the length of a wire needed to form a helix with $N$ turns that has radius $R$ and height $h.$

*Source note:* The source describes $h$ as the distance between two consecutive turns. The function completes all $N$ turns as $t$ runs from $0$ to $h,$ so $h$ is the height of the whole helix, and consecutive turns are $h/N$ apart.

## Arc-Length Parameterization

We now have a formula for the arc length of a curve defined by a vector-valued function. Let’s take this one step further and examine what an **arc-length function** is.

If a vector-valued function represents the position of a particle in space as a function of time, then the arc-length function measures how far that particle travels as a function of time. The formula for the arc-length function follows directly from the formula for arc length:

$$s(t)=\int_a^t\sqrt{(f'(u))^2+(g'(u))^2+(h'(u))^2}\,du.$$

If the curve is in two dimensions, then only two terms appear under the square root inside the integral. The reason for using the independent variable $u$ is to distinguish between time and the variable of integration. Since $s(t)$ measures distance traveled as a function of time, $s'(t)$ measures the speed of the particle at any given time. Since we have a formula for $s(t)$ in the equation above, we can differentiate both sides of the equation:

$$
\begin{aligned}s'(t)&=\tfrac{d}{dt}\left[\int_a^t\sqrt{(f'(u))^2+(g'(u))^2+(h'(u))^2}\,du\right]\\[4pt]&=\tfrac{d}{dt}\left[\int_a^t\lVert\mathbf{r}'(u)\rVert\,du\right]\\[4pt]&=\lVert\mathbf{r}'(t)\rVert.\end{aligned}
$$

If we assume that $\mathbf{r}(t)$ defines a smooth curve, then the arc length is always increasing, so $s'(t)>0$ for $t>a.$ Last, if $\mathbf{r}(t)$ is a curve on which $\lVert\mathbf{r}'(t)\rVert=1$ for all $t,$ then

$$s(t)=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du=\int_a^t1\,du=t-a,$$

which means that $t$ represents the arc length as long as $a=0.$

{{< callout type="info" >}}
**Arc-Length Function**

Let $\mathbf{r}(t)$ describe a smooth curve for $t\ge a.$ Then the arc-length function is given by

$$s(t)=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du.$$

Furthermore, $\tfrac{ds}{dt}=\lVert\mathbf{r}'(t)\rVert>0.$ If $\lVert\mathbf{r}'(t)\rVert=1$ for all $t\ge a,$ then $s(t)=t-a,$ so when $a=0$ the parameter $t$ represents the arc length from the starting point at $t=0.$
{{< /callout >}}

*Source note:* The source says that $t$ represents the arc length from the starting point at $t=a$ for any $a.$ That is true only for $a=0,$ as the paragraph above the definition says.

A useful application of this theorem is to find an alternative parameterization of a given curve, called an **arc-length parameterization**. Recall that any vector-valued function can be reparameterized via a change of variables. For example, if we have a function $\mathbf{r}(t)=\langle3\cos t,3\sin t\rangle,$ $0\le t\le2\pi$ that parameterizes a circle of radius $3,$ we can change the parameter from $t$ to $4t,$ obtaining a new parameterization $\mathbf{r}(t)=\langle3\cos4t,3\sin4t\rangle.$ The new parameterization still defines a circle of radius $3,$ but now we need only use the values $0\le t\le\pi/2$ to traverse the circle once.

Suppose that we find the arc-length function $s(t)$ and are able to solve this function for $t$ as a function of $s.$ We can then reparameterize the original function $\mathbf{r}(t)$ by substituting the expression for $t$ back into $\mathbf{r}(t).$ The vector-valued function is now written in terms of the parameter $s.$ Since the variable $s$ represents the arc length, we call this an *arc-length parameterization* of the original function $\mathbf{r}(t).$ One advantage of finding the arc-length parameterization is that the distance traveled along the curve starting from $s=0$ is now equal to the parameter $s.$ The arc-length parameterization also appears in the context of curvature (which we examine later in this section) and line integrals, which we study in [Vector Calculus](/math/calculus-volume-3/06-vector-calculus/).

### Example: Finding an Arc-Length Parameterization

Find the arc-length parameterization for each of the following curves:

a. $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j},$ $t\ge0$

b. $\mathbf{r}(t)=\langle t+3,2t-4,2t\rangle,$ $t\ge3$

**Solution**

a. First we find the arc-length function using the theorem on the arc-length function:

$$
\begin{aligned}s(t)&=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du\\[4pt]&=\int_0^t\lVert\langle-4\sin u,4\cos u\rangle\rVert\,du\\[4pt]&=\int_0^t\sqrt{(-4\sin u)^2+(4\cos u)^2}\,du\\[4pt]&=\int_0^t\sqrt{16\sin^2u+16\cos^2u}\,du\\[4pt]&=\int_0^t4\,du=4t,\end{aligned}
$$

which gives the relationship between the arc length $s$ and the parameter $t$ as $s=4t;$ so, $t=s/4.$ Next we replace the variable $t$ in the original function $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j}$ with the expression $s/4$ to obtain

$$\mathbf{r}(s)=4\cos\left(\tfrac{s}{4}\right)\mathbf{i}+4\sin\left(\tfrac{s}{4}\right)\mathbf{j}.$$

*Source note:* The source prints this function as $\mathbf{r}(t).$ Its variable is $s,$ so it is written $\mathbf{r}(s)$ here.

This is the arc-length parameterization of $\mathbf{r}(t).$ Since the original restriction on $t$ was given by $t\ge0,$ the restriction on $s$ becomes $s/4\ge0,$ or $s\ge0.$

b. The arc-length function is given by the same theorem:

$$
\begin{aligned}s(t)&=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du\\[4pt]&=\int_3^t\lVert\langle1,2,2\rangle\rVert\,du\\[4pt]&=\int_3^t\sqrt{1^2+2^2+2^2}\,du\\[4pt]&=\int_3^t3\,du\\[4pt]&=3t-9.\end{aligned}
$$

Therefore, the relationship between the arc length $s$ and the parameter $t$ is $s=3t-9,$ so $t=\tfrac{s}{3}+3.$ Substituting this into the original function $\mathbf{r}(t)=\langle t+3,2t-4,2t\rangle$ yields

$$\mathbf{r}(s)=\left\langle\left(\tfrac{s}{3}+3\right)+3,2\left(\tfrac{s}{3}+3\right)-4,2\left(\tfrac{s}{3}+3\right)\right\rangle=\left\langle\tfrac{s}{3}+6,\tfrac{2s}{3}+2,\tfrac{2s}{3}+6\right\rangle.$$

This is an arc-length parameterization of $\mathbf{r}(t).$ The original restriction on the parameter $t$ was $t\ge3,$ so the restriction on $s$ is $(s/3)+3\ge3,$ or $s\ge0.$

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

{{< fillin
  question="Find the arc-length function for the helix $\mathbf{r}(t)=\langle3\cos t,3\sin t,4t\rangle,$ $t\ge0.$ Then, use the relationship between the arc length and the parameter $t$ to find an arc-length parameterization of $\mathbf{r}(t).$ Enter the arc-length function $s(t).$"
  answer="5t"
  answerDisplay="$s(t)=5t$"
  hint="Start by finding the arc-length function."
>}}

{{< fillin
  question="Find the arc-length function for the helix $\mathbf{r}(t)=\langle3\cos t,3\sin t,4t\rangle,$ $t\ge0.$ Then, use the relationship between the arc length and the parameter $t$ to find an arc-length parameterization of $\mathbf{r}(t).$ Enter $\mathbf{r}(s)$ as a vector."
  answer="\langle3\cos\frac{s}{5},3\sin\frac{s}{5},\frac{4s}{5}\rangle"
  answerDisplay="$\mathbf{r}(s)=\left\langle3\cos\left(\tfrac{s}{5}\right),3\sin\left(\tfrac{s}{5}\right),\tfrac{4s}{5}\right\rangle,$ $s\ge0$"
  hint="Start by finding the arc-length function."
>}}

## Curvature

An important topic related to arc length is curvature. The concept of curvature provides a way to measure how sharply a smooth curve turns. A circle has constant curvature. The smaller the radius of the circle, the greater the curvature.

Think of driving down a road. Suppose the road lies on an arc of a large circle. In this case you would barely have to turn the wheel to stay on the road. Now suppose the radius is smaller. In this case you would need to turn more sharply to stay on the road. In the case of a curve other than a circle, it is often useful first to inscribe a circle to the curve at a given point so that it is tangent to the curve at that point and “hugs” the curve as closely as possible in a neighborhood of the point (see the figure below). The curvature of the graph at that point is then defined to be the same as the curvature of the inscribed circle.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A smooth curve on unnumbered axes. It falls to a low point, rises to a small peak, dips, rises to a high sharp peak, and falls again. A circle of radius r sits inside the curve at the first low point and touches it there; a much smaller circle, also with a radius drawn, sits inside the sharp peak.","xMin":-0.5,"xMax":7.9,"yMin":-0.5,"yMax":4.2,"unit":40,"grid":false,"tickLabels":false,"functions":[{"f":"0.65-0.(x-1.55)+0.6666667(x-1.55)^2-0.2097055(x-1.55)^3-0.07337091(x-1.55)^4","from":-0.425,"to":1.55,"arrows":false},{"f":"3.4125-0.(x-5.8)-2.(x-5.8)^2-2.725239(x-5.8)^3+13.15482(x-5.8)^4-21.02074(x-5.8)^5+17.35121(x-5.8)^6-7.130338(x-5.8)^7+1.146982(x-5.8)^8","from":5.8,"to":7.475,"arrows":false}],"polynomials":[{"coeffs":[-997.65513161392,3953.7218643643,-6907.2672772367,7022.8256038194,-4615.9291452829,2059.2815975888,-636.4508462585,136.3669618269,-19.87367587538,1.8790807976781,-0.103923315375,0.002551547],"from":1.55,"to":5.8,"arrows":false}],"circles":[{"at":[1.55,1.4],"r":0.7501},{"at":[5.8,3.1625],"r":0.25}],"segments":[{"from":[1.55,0.65],"to":[1.55,1.4]},{"from":[5.8,3.4125],"to":[5.8,3.1625]}],"texts":[{"at":[1.75,0.95],"text":"r","italic":true}]}
{{< /apfigure >}}

*The graph represents the curvature of a function $y=f(x).$ The sharper the turn in the graph, the greater the curvature, and the smaller the radius of the inscribed circle.*

{{< callout type="info" >}}
**Definition.** Let $C$ be a smooth curve in the plane or in space given by $\mathbf{r}(s),$ where $s$ is the arc-length parameter. The **curvature** $\kappa$ at $s$ is

$$\kappa=\left\lVert\tfrac{d\mathbf{T}}{ds}\right\rVert=\lVert\mathbf{T}'(s)\rVert.$$
{{< /callout >}}

Visit this [website](http://www.openstax.org/l/20_spacecurve) for more information about the curvature of a space curve.

The formula in the definition of curvature is not very useful in terms of calculation. In particular, recall that $\mathbf{T}(t)$ represents the unit tangent vector to a given vector-valued function $\mathbf{r}(t),$ and the formula for $\mathbf{T}(t)$ is $\mathbf{T}(t)=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}.$ To use the formula for curvature, it is first necessary to express $\mathbf{r}(t)$ in terms of the arc-length parameter $s,$ then find the unit tangent vector $\mathbf{T}(s)$ for the function $\mathbf{r}(s),$ then take the derivative of $\mathbf{T}(s)$ with respect to $s.$ This is a tedious process. Fortunately, there are equivalent formulas for curvature.

{{< callout type="info" >}}
**Alternative Formulas for Curvature**

If $C$ is a smooth curve given by $\mathbf{r}(t),$ then the curvature $\kappa$ of $C$ at $t$ is given by

$$\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}.$$

If $C$ is a three-dimensional curve, then the curvature can be given by the formula

$$\kappa=\tfrac{\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert}{\lVert\mathbf{r}'(t)\rVert^3}.$$

If $C$ is the graph of a function $y=f(x)$ and both $y'$ and $y''$ exist, then the curvature $\kappa$ at point $(x,y)$ is given by

$$\kappa=\tfrac{|y''|}{[1+(y')^2]^{3/2}}.$$
{{< /callout >}}

**Proof**

The first formula follows directly from the chain rule:

$$\tfrac{d\mathbf{T}}{dt}=\tfrac{d\mathbf{T}}{ds}\,\tfrac{ds}{dt},$$

where $s$ is the arc length along the curve $C.$ Dividing both sides by $ds/dt,$ and taking the magnitude of both sides gives

$$\left\lVert\tfrac{d\mathbf{T}}{ds}\right\rVert=\left\lVert\cfrac{\mathbf{T}'(t)}{\tfrac{ds}{dt}}\right\rVert.$$

Since $ds/dt=\lVert\mathbf{r}'(t)\rVert,$ this gives the formula for the curvature $\kappa$ of a curve $C$ in terms of any parameterization of $C$:

$$\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}.$$

In the case of a three-dimensional curve, we start with the formulas $\mathbf{T}(t)=(\mathbf{r}'(t))/\lVert\mathbf{r}'(t)\rVert$ and $ds/dt=\lVert\mathbf{r}'(t)\rVert.$ Therefore, $\mathbf{r}'(t)=(ds/dt)\mathbf{T}(t).$ We can take the derivative of this function using the scalar product formula:

$$\mathbf{r}''(t)=\tfrac{d^2s}{dt^2}\mathbf{T}(t)+\tfrac{ds}{dt}\mathbf{T}'(t).$$

Using these last two equations we get

$$
\begin{aligned}\mathbf{r}'(t)\times\mathbf{r}''(t)&=\tfrac{ds}{dt}\mathbf{T}(t)\times\left(\tfrac{d^2s}{dt^2}\mathbf{T}(t)+\tfrac{ds}{dt}\mathbf{T}'(t)\right)\\[4pt]&=\tfrac{ds}{dt}\,\tfrac{d^2s}{dt^2}\mathbf{T}(t)\times\mathbf{T}(t)+\left(\tfrac{ds}{dt}\right)^2\mathbf{T}(t)\times\mathbf{T}'(t).\end{aligned}
$$

Since $\mathbf{T}(t)\times\mathbf{T}(t)=\mathbf{0},$ this reduces to

$$\mathbf{r}'(t)\times\mathbf{r}''(t)=\left(\tfrac{ds}{dt}\right)^2\mathbf{T}(t)\times\mathbf{T}'(t).$$

Because $\mathbf{T}(t)$ is a unit vector, $\lVert\mathbf{T}(t)\rVert=1$ for all values of $t.$ So, $\mathbf{T}(t)\cdot\mathbf{T}(t)=\lVert\mathbf{T}(t)\rVert^2=1.$

By the property for the derivative of a dot product, we have

$$0=\tfrac{d}{dt}(\mathbf{T}(t)\cdot\mathbf{T}(t))=\mathbf{T}'(t)\cdot\mathbf{T}(t)+\mathbf{T}(t)\cdot\mathbf{T}'(t)=2\mathbf{T}'(t)\cdot\mathbf{T}(t).$$

Therefore, $\mathbf{T}'\cdot\mathbf{T}=0,$ showing that $\mathbf{T}$ and $\mathbf{T}'$ are perpendicular. This means that $\lVert\mathbf{T}\times\mathbf{T}'\rVert=\lVert\mathbf{T}\rVert\cdot\lVert\mathbf{T}'\rVert\sin\tfrac{\pi}{2}=\lVert\mathbf{T}'\rVert,$ so

$$\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert=\left(\tfrac{ds}{dt}\right)^2\lVert\mathbf{T}'(t)\rVert.$$

Now we solve this equation for $\lVert\mathbf{T}'(t)\rVert$ and use the fact that $ds/dt=\lVert\mathbf{r}'(t)\rVert\text{:}$

$$\lVert\mathbf{T}'(t)\rVert=\tfrac{\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert}{\lVert\mathbf{r}'(t)\rVert^2}.$$

Then, we divide both sides by $\lVert\mathbf{r}'(t)\rVert.$ This gives

$$\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}=\tfrac{\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert}{\lVert\mathbf{r}'(t)\rVert^3}.$$

This proves the formula for a three-dimensional curve. To prove the formula for the graph of a function, we start with the assumption that curve $C$ is defined by the function $y=f(x).$ Then, we can define $\mathbf{r}(t)=x\mathbf{i}+f(x)\mathbf{j}+0\mathbf{k}.$ Using the previous formula for curvature:

$$
\begin{aligned}\mathbf{r}'(t)&=\mathbf{i}+f'(x)\mathbf{j}\\[4pt]\mathbf{r}''(t)&=f''(x)\mathbf{j}\\[4pt]\mathbf{r}'(t)\times\mathbf{r}''(t)&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&f'(x)&0\\0&f''(x)&0\end{vmatrix}=f''(x)\mathbf{k}.\end{aligned}
$$

Therefore,

$$\kappa=\tfrac{\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert}{\lVert\mathbf{r}'(t)\rVert^3}=\tfrac{|f''(x)|}{\left(1+[f'(x)]^2\right)^{3/2}}.$$

□

### Example: Finding Curvature

Find the curvature for each of the following curves at the given point:

a. $\mathbf{r}(t)=4\cos t\,\mathbf{i}+4\sin t\,\mathbf{j}+3t\mathbf{k},$ $t=\tfrac{4\pi}{3}$

b. $f(x)=\sqrt{4x-x^2},$ $x=2$

**Solution**

a. This function describes a helix.

{{< apfigure kind="space" >}}
{"ariaLabel":"The helix r(t) = 4cos t i + 4sin t j + 3t k on x-, y-, and z-axes. It winds three times around the z-axis at distance 4, with arrowheads pointing in the direction of increasing z.","unit":10,"projection":{"x":[203.6,1.7],"y":[-13.6,2.2],"z":[90,0.65]},"axes":{"x":{"from":-6.6,"to":7,"tickStep":2,"tickLabels":[-4,4],"tickAlong":"z"},"y":{"from":-6.6,"to":7,"tickStep":2,"tickLabels":[-4,4],"tickAlong":"z"},"z":{"from":-33,"to":36,"tickStep":6,"tickLabels":[-24,-12,12,24],"tickLabelOffset":[8,4]}},"curves":[{"x":"4cos(t)","y":"4sin(t)","z":"3t","from":"-3pi","to":"3pi","orientation":[-4.53,1.75,8.03]}]}
{{< /apfigure >}}

The curvature of the helix at $t=(4\pi)/3$ can be found by using $\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}.$ First, calculate $\mathbf{T}(t)\text{:}$

$$
\begin{aligned}\mathbf{T}(t)&=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}\\[4pt]&=\tfrac{\langle-4\sin t,4\cos t,3\rangle}{\sqrt{(-4\sin t)^2+(4\cos t)^2+3^2}}\\[4pt]&=\left\langle-\tfrac45\sin t,\tfrac45\cos t,\tfrac35\right\rangle.\end{aligned}
$$

Next, calculate $\mathbf{T}'(t)\text{:}$

$$\mathbf{T}'(t)=\left\langle-\tfrac45\cos t,-\tfrac45\sin t,0\right\rangle.$$

Last, apply the formula:

$$
\begin{aligned}\kappa&=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}=\cfrac{\left\lVert\left\langle-\tfrac45\cos t,-\tfrac45\sin t,0\right\rangle\right\rVert}{\lVert\langle-4\sin t,4\cos t,3\rangle\rVert}\\[4pt]&=\cfrac{\sqrt{\left(-\tfrac45\cos t\right)^2+\left(-\tfrac45\sin t\right)^2+0^2}}{\sqrt{(-4\sin t)^2+(4\cos t)^2+3^2}}\\[4pt]&=\tfrac{4/5}{5}=\tfrac{4}{25}.\end{aligned}
$$

The curvature of this helix is constant at all points on the helix.

b. This function describes a semicircle.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(4x − x²), a semicircle above the x-axis from (0, 0) to (4, 0) with its highest point at (2, 2).","xMin":-1.5,"xMax":5.5,"yMin":-1.5,"yMax":5.5,"unit":40,"grid":false,"tickLabels":true,"functions":[{"f":"sqrt(4x-x^2)","from":0,"to":4,"arrows":false}],"texts":[{"at":[1.0,2.3],"text":"f(x) = √(4x − x²)","italic":true}]}
{{< /apfigure >}}

To find the curvature of this graph, we must use the formula for the graph of a function. First, we calculate $y'$ and $y''\text{:}$

$$
\begin{aligned}y&=\sqrt{4x-x^2}=(4x-x^2)^{1/2}\\[4pt]y'&=\tfrac12(4x-x^2)^{-1/2}(4-2x)=(2-x)(4x-x^2)^{-1/2}\\[4pt]y''&=-(4x-x^2)^{-1/2}+(2-x)\left(-\tfrac12\right)(4x-x^2)^{-3/2}(4-2x)\\[4pt]&=-\tfrac{4x-x^2}{(4x-x^2)^{3/2}}-\tfrac{(2-x)^2}{(4x-x^2)^{3/2}}\\[4pt]&=\tfrac{x^2-4x-(4-4x+x^2)}{(4x-x^2)^{3/2}}\\[4pt]&=-\tfrac{4}{(4x-x^2)^{3/2}}.\end{aligned}
$$

Then, we apply the formula:

$$
\begin{aligned}\kappa&=\tfrac{|y''|}{[1+(y')^2]^{3/2}}\\[4pt]&=\cfrac{\left|-\tfrac{4}{(4x-x^2)^{3/2}}\right|}{\left[1+\left((2-x)(4x-x^2)^{-1/2}\right)^2\right]^{3/2}}=\cfrac{\left|\tfrac{4}{(4x-x^2)^{3/2}}\right|}{\left[1+\tfrac{(2-x)^2}{4x-x^2}\right]^{3/2}}\\[4pt]&=\cfrac{\left|\tfrac{4}{(4x-x^2)^{3/2}}\right|}{\left[\tfrac{4x-x^2+x^2-4x+4}{4x-x^2}\right]^{3/2}}=\left|\tfrac{4}{(4x-x^2)^{3/2}}\right|\cdot\tfrac{(4x-x^2)^{3/2}}{8}\\[4pt]&=\tfrac12.\end{aligned}
$$

The curvature of this circle is equal to the reciprocal of its radius.

{{< fillin
  question="Find the curvature of the curve defined by the function $y=3x^2-2x+4$ at the point $x=2.$ Enter the exact value."
  answer="\frac{6}{101^{3/2}}"
  answerForm="exact"
  answerDisplay="$\kappa=\tfrac{6}{101^{3/2}}\approx0.0059$"
  hint="Use the curvature formula for the graph of a function $y=f(x).$"
>}}

## The Normal and Binormal Vectors

We have seen that the derivative $\mathbf{r}'(t)$ of a vector-valued function is a tangent vector to the curve defined by $\mathbf{r}(t),$ and the unit tangent vector $\mathbf{T}(t)$ can be calculated by dividing $\mathbf{r}'(t)$ by its magnitude. When studying motion in three dimensions, two other vectors are useful in describing the motion of a particle along a path in space: the **principal unit normal vector** and the **binormal vector**.

{{< callout type="info" >}}
**Definition.** Let $C$ be a three-dimensional **smooth** curve represented by $\mathbf{r}$ over an open interval $I.$ If $\mathbf{T}'(t)\ne\mathbf{0},$ then the principal unit normal vector at $t$ is defined to be

$$\mathbf{N}(t)=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}.$$

The binormal vector at $t$ is defined as

$$\mathbf{B}(t)=\mathbf{T}(t)\times\mathbf{N}(t),$$

where $\mathbf{T}(t)$ is the unit tangent vector.
{{< /callout >}}

Note that, by definition, the binormal vector is orthogonal to both the unit tangent vector and the normal vector. Furthermore, $\mathbf{B}(t)$ is always a unit vector. This can be shown using the formula for the magnitude of a cross product

$$\lVert\mathbf{B}(t)\rVert=\lVert\mathbf{T}(t)\times\mathbf{N}(t)\rVert=\lVert\mathbf{T}(t)\rVert\lVert\mathbf{N}(t)\rVert\sin\theta,$$

where $\theta$ is the angle between $\mathbf{T}(t)$ and $\mathbf{N}(t).$ Since $\mathbf{N}(t)$ is a positive multiple of $\mathbf{T}'(t),$ the derivative of a unit vector, property vii. of the derivative of a vector-valued function tells us that $\mathbf{T}(t)$ and $\mathbf{N}(t)$ are orthogonal to each other, so $\theta=\pi/2.$ Furthermore, they are both unit vectors, so their magnitude is $1.$ Therefore, $\lVert\mathbf{T}(t)\rVert\lVert\mathbf{N}(t)\rVert\sin\theta=(1)(1)\sin(\pi/2)=1$ and $\mathbf{B}(t)$ is a unit vector.

*Source note:* The source calls $\mathbf{N}(t)$ itself the derivative of a unit vector. It is that derivative divided by its magnitude, so the two have the same direction.

The principal unit normal vector can be challenging to calculate because the unit tangent vector involves a quotient, and this quotient often has a square root in the denominator. In the three-dimensional case, finding the cross product of the unit tangent vector and the unit normal vector can be even more cumbersome. Fortunately, we have alternative formulas for finding these two vectors, and they are presented in [Motion in Space](/math/calculus-volume-3/03-vector-valued-functions/04-motion-in-space/).

### Example: Finding the Principal Unit Normal Vector and Binormal Vector

For each of the following vector-valued functions, find the principal unit normal vector. Then, if possible, find the binormal vector.

a. $\mathbf{r}(t)=4\cos t\,\mathbf{i}-4\sin t\,\mathbf{j}$

b. $\mathbf{r}(t)=(6t+2)\mathbf{i}+5t^2\mathbf{j}-8t\mathbf{k}$

**Solution**

a. This function describes a circle.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A circle of radius 4 centered at the origin, labeled r(t) = 4cos t i − 4sin t j, with arrowheads showing that it is traced clockwise.","xMin":-5.5,"xMax":5.5,"yMin":-5.5,"yMax":5.5,"unit":32,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"xMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"yMarks":[{"at":-5},{"at":-3},{"at":-1},{"at":1},{"at":3},{"at":5}],"parametric":[{"x":"4cos(t)","y":"-4sin(t)","from":0,"to":"2pi","orientation":[0.847,3.99]}],"texts":[{"at":[1.3,4.75],"text":"\\mathbf{r}(t) = 4cos t \\mathbf{i} − 4sin t \\mathbf{j}","italic":true}]}
{{< /apfigure >}}

To find the principal unit normal vector, we first must find the unit tangent vector $\mathbf{T}(t)\text{:}$

$$
\begin{aligned}\mathbf{T}(t)&=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}\\[4pt]&=\tfrac{-4\sin t\,\mathbf{i}-4\cos t\,\mathbf{j}}{\sqrt{(-4\sin t)^2+(-4\cos t)^2}}\\[4pt]&=\tfrac{-4\sin t\,\mathbf{i}-4\cos t\,\mathbf{j}}{\sqrt{16\sin^2t+16\cos^2t}}\\[4pt]&=\tfrac{-4\sin t\,\mathbf{i}-4\cos t\,\mathbf{j}}{\sqrt{16(\sin^2t+\cos^2t)}}\\[4pt]&=\tfrac{-4\sin t\,\mathbf{i}-4\cos t\,\mathbf{j}}{4}\\[4pt]&=-\sin t\,\mathbf{i}-\cos t\,\mathbf{j}.\end{aligned}
$$

Next, we use the definition of the principal unit normal vector:

$$
\begin{aligned}\mathbf{N}(t)&=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}\\[4pt]&=\tfrac{-\cos t\,\mathbf{i}+\sin t\,\mathbf{j}}{\sqrt{(-\cos t)^2+(\sin t)^2}}\\[4pt]&=\tfrac{-\cos t\,\mathbf{i}+\sin t\,\mathbf{j}}{\sqrt{\cos^2t+\sin^2t}}\\[4pt]&=-\cos t\,\mathbf{i}+\sin t\,\mathbf{j}.\end{aligned}
$$

Notice that the unit tangent vector and the principal unit normal vector are orthogonal to each other for all values of $t$:

$$
\begin{aligned}\mathbf{T}(t)\cdot\mathbf{N}(t)&=\langle-\sin t,-\cos t\rangle\cdot\langle-\cos t,\sin t\rangle\\[4pt]&=\sin t\cos t-\cos t\sin t\\[4pt]&=0.\end{aligned}
$$

Furthermore, the principal unit normal vector points toward the center of the circle from every point on the circle. Since $\mathbf{r}(t)$ defines a curve in two dimensions, we cannot calculate the binormal vector.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle r(t) = 4cos t i − 4sin t j of radius 4 centered at the origin. A short arrow labeled principal unit normal vector starts at a dot at a first-quadrant point of the circle and points inward toward the origin.","xMin":-7,"xMax":7,"yMin":-7,"yMax":7,"unit":22,"grid":false,"tickLabels":true,"xTickStep":2,"yTickStep":2,"circles":[{"at":[0,0],"r":4}],"segments":[{"from":[2.8284,2.8284],"to":[2.1213,2.1213],"arrows":"end"}],"points":[{"at":[2.8284,2.8284]}],"texts":[{"at":[3.35,3.85],"text":"Principal unit"},{"at":[3.35,3.05],"text":"normal vector"},{"at":[-6.9,5.2],"text":"\\mathbf{r}(t) = 4cos t \\mathbf{i} − 4sin t \\mathbf{j}","italic":true}]}
{{< /apfigure >}}

b. This function looks like this:

{{< apfigure kind="space" >}}
{"ariaLabel":"The space curve r(t) = (6t + 2) i + 5t² j − 8t k inside a faint box, with x-, y-, and z-axes from a point on the back edge of the box. The curve runs from the bottom front corner, bends toward the x-axis, and ends at the top right corner.","unit":30,"projection":{"x":[212.6,1.1],"y":[-17.1,11.4],"z":[90,1.505]},"axes":{"x":[0,4.67],"y":[0,0.612],"z":[0,3.2]},"boxes":[{"from":[0,0,-2.6666667],"to":[4,0.5555556,2.6666667],"faint":true}],"curves":[{"x":"6t+2","y":"5t^2","z":"-8t","from":"-1/3","to":"1/3"}],"texts":[{"at":[0,0,0],"text":"\\mathbf{r}(t) = (6t + 2) \\mathbf{i} + 5t² \\mathbf{j} − 8t \\mathbf{k}","italic":true,"dx":14,"dy":-7}]}
{{< /apfigure >}}

To find the principal unit normal vector, we first find the unit tangent vector $\mathbf{T}(t)\text{:}$

$$
\begin{aligned}\mathbf{T}(t)&=\tfrac{\mathbf{r}'(t)}{\lVert\mathbf{r}'(t)\rVert}\\[4pt]&=\tfrac{6\mathbf{i}+10t\mathbf{j}-8\mathbf{k}}{\sqrt{6^2+(10t)^2+(-8)^2}}\\[4pt]&=\tfrac{6\mathbf{i}+10t\mathbf{j}-8\mathbf{k}}{\sqrt{36+100t^2+64}}\\[4pt]&=\tfrac{6\mathbf{i}+10t\mathbf{j}-8\mathbf{k}}{\sqrt{100(t^2+1)}}\\[4pt]&=\tfrac{3\mathbf{i}+5t\mathbf{j}-4\mathbf{k}}{5\sqrt{t^2+1}}\\[4pt]&=\tfrac35(t^2+1)^{-1/2}\mathbf{i}+t(t^2+1)^{-1/2}\mathbf{j}-\tfrac45(t^2+1)^{-1/2}\mathbf{k}.\end{aligned}
$$

Next, we calculate $\mathbf{T}'(t)$ and $\lVert\mathbf{T}'(t)\rVert\text{:}$

$$
\begin{aligned}\mathbf{T}'(t)&=\tfrac35\left(-\tfrac12\right)(t^2+1)^{-3/2}(2t)\mathbf{i}\\[4pt]&\quad+\left((t^2+1)^{-1/2}-t\left(\tfrac12\right)(t^2+1)^{-3/2}(2t)\right)\mathbf{j}\\[4pt]&\quad-\tfrac45\left(-\tfrac12\right)(t^2+1)^{-3/2}(2t)\mathbf{k}\\[4pt]&=-\tfrac{3t}{5(t^2+1)^{3/2}}\mathbf{i}+\tfrac{1}{(t^2+1)^{3/2}}\mathbf{j}+\tfrac{4t}{5(t^2+1)^{3/2}}\mathbf{k}\\[4pt]\lVert\mathbf{T}'(t)\rVert&=\sqrt{\left(-\tfrac{3t}{5(t^2+1)^{3/2}}\right)^2+\left(\tfrac{1}{(t^2+1)^{3/2}}\right)^2+\left(\tfrac{4t}{5(t^2+1)^{3/2}}\right)^2}\\[4pt]&=\sqrt{\tfrac{9t^2}{25(t^2+1)^3}+\tfrac{1}{(t^2+1)^3}+\tfrac{16t^2}{25(t^2+1)^3}}\\[4pt]&=\sqrt{\tfrac{25t^2+25}{25(t^2+1)^3}}\\[4pt]&=\sqrt{\tfrac{1}{(t^2+1)^2}}\\[4pt]&=\tfrac{1}{t^2+1}.\end{aligned}
$$

Therefore, according to the definition of the principal unit normal vector:

$$
\begin{aligned}\mathbf{N}(t)&=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}\\[4pt]&=\left(-\tfrac{3t}{5(t^2+1)^{3/2}}\mathbf{i}+\tfrac{1}{(t^2+1)^{3/2}}\mathbf{j}+\tfrac{4t}{5(t^2+1)^{3/2}}\mathbf{k}\right)(t^2+1)\\[4pt]&=-\tfrac{3t}{5(t^2+1)^{1/2}}\mathbf{i}+\tfrac{5}{5(t^2+1)^{1/2}}\mathbf{j}+\tfrac{4t}{5(t^2+1)^{1/2}}\mathbf{k}\\[4pt]&=-\tfrac{3t\mathbf{i}-5\mathbf{j}-4t\mathbf{k}}{5\sqrt{t^2+1}}.\end{aligned}
$$

Once again, the unit tangent vector and the principal unit normal vector are orthogonal to each other for all values of $t$:

$$
\begin{aligned}\mathbf{T}(t)\cdot\mathbf{N}(t)&=\left(\tfrac{3\mathbf{i}+5t\mathbf{j}-4\mathbf{k}}{5\sqrt{t^2+1}}\right)\cdot\left(-\tfrac{3t\mathbf{i}-5\mathbf{j}-4t\mathbf{k}}{5\sqrt{t^2+1}}\right)\\[4pt]&=\tfrac{3(-3t)-5t(-5)-4(4t)}{25(t^2+1)}\\[4pt]&=\tfrac{-9t+25t-16t}{25(t^2+1)}\\[4pt]&=0.\end{aligned}
$$

Last, since $\mathbf{r}(t)$ represents a three-dimensional curve, we can calculate the binormal vector using its definition:

$$
\begin{aligned}\mathbf{B}(t)&=\mathbf{T}(t)\times\mathbf{N}(t)\\[4pt]&=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[4pt]\tfrac{3}{5\sqrt{t^2+1}}&\tfrac{5t}{5\sqrt{t^2+1}}&-\tfrac{4}{5\sqrt{t^2+1}}\\[12pt]-\tfrac{3t}{5\sqrt{t^2+1}}&\tfrac{5}{5\sqrt{t^2+1}}&\tfrac{4t}{5\sqrt{t^2+1}}\end{vmatrix}\\[8pt]&=\left(\left(\tfrac{5t}{5\sqrt{t^2+1}}\right)\left(\tfrac{4t}{5\sqrt{t^2+1}}\right)-\left(-\tfrac{4}{5\sqrt{t^2+1}}\right)\left(\tfrac{5}{5\sqrt{t^2+1}}\right)\right)\mathbf{i}\\[8pt]&\quad-\left(\left(\tfrac{3}{5\sqrt{t^2+1}}\right)\left(\tfrac{4t}{5\sqrt{t^2+1}}\right)-\left(-\tfrac{4}{5\sqrt{t^2+1}}\right)\left(-\tfrac{3t}{5\sqrt{t^2+1}}\right)\right)\mathbf{j}\\[8pt]&\quad+\left(\left(\tfrac{3}{5\sqrt{t^2+1}}\right)\left(\tfrac{5}{5\sqrt{t^2+1}}\right)-\left(\tfrac{5t}{5\sqrt{t^2+1}}\right)\left(-\tfrac{3t}{5\sqrt{t^2+1}}\right)\right)\mathbf{k}\\[8pt]&=\left(\tfrac{20t^2+20}{25(t^2+1)}\right)\mathbf{i}+\left(\tfrac{15+15t^2}{25(t^2+1)}\right)\mathbf{k}\\[8pt]&=20\left(\tfrac{t^2+1}{25(t^2+1)}\right)\mathbf{i}+15\left(\tfrac{t^2+1}{25(t^2+1)}\right)\mathbf{k}\\[8pt]&=\tfrac45\mathbf{i}+\tfrac35\mathbf{k}.\end{aligned}
$$

*Source note:* The source prints $5\sqrt{t^2+1}$ as the denominator in the last two fractions of the dot product, and in the cross product it prints $+$ before the $\mathbf{j}$ component and $-15-15t^2$ in the $\mathbf{k}$ component. The denominators multiply to $25(t^2+1),$ and the expansion of the determinant gives the signs written here. The results are the same.

{{< fillin
  question="Find the unit normal vector for the vector-valued function $\mathbf{r}(t)=(t^2-3t)\mathbf{i}+(4t+1)\mathbf{j}$ and evaluate it at $t=2.$ Enter exact components."
  answer="\langle\frac{4}{\sqrt{17}},-\frac{1}{\sqrt{17}}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{N}(2)=\tfrac{4}{\sqrt{17}}\mathbf{i}-\tfrac{1}{\sqrt{17}}\mathbf{j}$"
  hint="First, find $\mathbf{T}(t),$ then use the definition of the principal unit normal vector."
>}}

*Source note:* The source’s printed answer to this checkpoint is the value of $\mathbf{N}(t)$ at $t=\tfrac72,$ not at $t=2.$ The answer checked here is the value at $t=2.$

For any smooth curve in three dimensions that is defined by a vector-valued function, we now have formulas for the unit tangent vector $\mathbf{T},$ the unit normal vector $\mathbf{N},$ and the binormal vector $\mathbf{B}.$ The unit normal vector and the binormal vector form a plane that is perpendicular to the curve at any point on the curve, called the **normal plane**. In addition, these three vectors form a frame of reference in three-dimensional space called the **Frenet frame of reference** (also called the **TNB** frame) (see the figure below). Last, the plane determined by the vectors $\mathbf{T}$ and $\mathbf{N}$ forms the osculating plane of $C$ at any point $P$ on the curve.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that rises from its left endpoint to a peak, falls to a low point, and rises to its right endpoint. At four points on it, three arrows start: T along the curve’s tangent, N toward the concave side of the curve, and B in a third direction.","xMin":0.1,"xMax":14,"yMin":0.1,"yMax":6.9,"unit":32,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"functions":[{"f":"3.434693-0.9326781(x-6.8)-0.02510695(x-6.8)^2+0.06467364(x-6.8)^3+0.0008225689(x-6.8)^4-0.001121298(x-6.8)^5-0.0000231007(x-6.8)^6+0.0000078064(x-6.8)^7+0.0000002246(x-6.8)^8","from":0.28,"to":13.38,"arrows":false}],"points":[{"at":[0.28,0.27]},{"at":[13.38,5.43]}],"segments":[{"from":[1.46,2.0352],"to":[2.2531,3.1889],"arrows":"end"},{"from":[1.46,2.0352],"to":[2.6137,1.2421],"arrows":"end"},{"from":[1.46,2.0352],"to":[0.8668,3.3033],"arrows":"end"},{"from":[4.36,4.739],"to":[5.7499,4.9072],"arrows":"end"},{"from":[4.36,4.739],"to":[4.8516,3.4281],"arrows":"end"},{"from":[4.36,4.739],"to":[4.36,6.139],"arrows":"end"},{"from":[8.22,2.2416],"to":[9.4064,1.4984],"arrows":"end"},{"from":[8.22,2.2416],"to":[8.9632,3.428],"arrows":"end"},{"from":[8.22,2.2416],"to":[7.6758,0.9517],"arrows":"end"},{"from":[12.22,4.0588],"to":[13.1322,5.1209],"arrows":"end"},{"from":[12.22,4.0588],"to":[11.1579,4.971],"arrows":"end"},{"from":[12.22,4.0588],"to":[13.4061,3.315],"arrows":"end"}],"texts":[{"at":[1.8331,3.2389],"text":"T","bold":true},{"at":[2.7337,0.9921],"text":"N","bold":true},{"at":[0.5668,3.4533],"text":"B","bold":true},{"at":[5.8999,4.7872],"text":"T","bold":true},{"at":[4.8016,2.9281],"text":"N","bold":true},{"at":[4.21,6.309],"text":"B","bold":true},{"at":[9.5264,1.1984],"text":"T","bold":true},{"at":[9.0132,3.578],"text":"N","bold":true},{"at":[7.4258,0.4317],"text":"B","bold":true},{"at":[13.4322,4.7009],"text":"T","bold":true},{"at":[10.7579,5.091],"text":"N","bold":true},{"at":[13.5561,3.115],"text":"B","bold":true}]}
{{< /apfigure >}}

*This figure depicts a Frenet frame of reference. At every point $P$ on a three-dimensional curve, the unit tangent, unit normal, and binormal vectors form a three-dimensional frame of reference.*

Suppose we form a circle in the osculating plane of $C$ at point $P$ on the curve. Assume that the circle has the same curvature as the curve does at point $P$ and let the circle have radius $r.$ Then, the curvature of the circle is given by $1/r.$ We call $r$ the **radius of curvature** of the curve, and it is equal to the reciprocal of the curvature. If this circle lies on the concave side of the curve and is tangent to the curve at point $P,$ then this circle is called the **osculating circle** of $C$ at $P,$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve C with a low point P. A circle above the curve touches it at P. An arrow labeled r runs from P straight up to the center of the circle, and a square mark shows that it is perpendicular to the horizontal tangent segment through P.","xMin":0.1,"xMax":14.7,"yMin":0.05,"yMax":6.1,"unit":32,"grid":false,"tickLabels":false,"xAxis":false,"yAxis":false,"functions":[{"f":"0.454+0.(x-7.58)+0.1811594(x-7.58)^2+0.1238009(x-7.58)^3+0.1740206(x-7.58)^4+0.07623243(x-7.58)^5+0.0146306(x-7.58)^6+0.001322323(x-7.58)^7+0.0000460626(x-7.58)^8","from":0.28,"to":7.58,"arrows":false},{"f":"0.454-0.(x-7.58)+0.1811594(x-7.58)^2-0.07382546(x-7.58)^3+0.136824(x-7.58)^4-0.07000202(x-7.58)^5+0.01492903(x-7.58)^6-0.001463475(x-7.58)^7+0.0000547361(x-7.58)^8","from":7.58,"to":14.6,"arrows":false}],"circles":[{"at":[7.58,3.214],"r":2.76}],"points":[{"at":[7.58,0.454]}],"segments":[{"from":[7.58,0.454],"to":[7.58,3.214],"arrows":"end"},{"from":[4.74,0.454],"to":[10.42,0.454]},{"from":[7.58,0.874],"to":[8.0,0.874]},{"from":[8.0,0.874],"to":[8.0,0.454]}],"texts":[{"at":[7.23,1.754],"text":"r","italic":true},{"at":[7.43,-0.146],"text":"P","italic":true},{"at":[2.68,3.5846],"text":"C","italic":true}]}
{{< /apfigure >}}

*In this osculating circle, the circle is tangent to curve $C$ at point $P$ and shares the same curvature.*

For more information on osculating circles, see this [demonstration on curvature and torsion](http://www.openstax.org/l/20_OsculCircle1), this [article on osculating circles](http://www.openstax.org/l/20_OsculCircle3), and this [discussion of Serret formulas](http://www.openstax.org/l/20_OsculCircle2).

To find the equation of an osculating circle in two dimensions, we need find only the center and radius of the circle.

### Example: Finding the Equation of an Osculating Circle

Find an equation of the osculating circle of the curve defined by the function $y=x^3-3x+1$ at $x=1.$

**Solution**

The figure below shows the graph of $y=x^3-3x+1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = x³ − 3x + 1, which rises to a high point at (−1, 3), falls through (0, 1) to a low point at (1, −1), and rises again.","xMin":-4.5,"xMax":4.5,"yMin":-4.5,"yMax":4.5,"unit":36,"grid":false,"tickLabels":true,"cubics":[{"a":1,"b":0,"c":-3,"d":1,"from":-2.279,"to":2.1038,"arrows":false}]}
{{< /apfigure >}}

*We want to find the osculating circle of this graph at the point where $x=1.$*

*Source note:* The source’s caption gives the point as $t=1.$ The function has the variable $x,$ and the example asks about $x=1.$

First, let’s calculate the curvature at $x=1\text{:}$

$$\kappa=\tfrac{|f''(x)|}{\left(1+[f'(x)]^2\right)^{3/2}}=\tfrac{|6x|}{\left(1+[3x^2-3]^2\right)^{3/2}}.$$

This gives $\kappa=6.$ Therefore, the radius of the osculating circle is given by $R=\tfrac1\kappa=\tfrac16.$ Next, we calculate the coordinates of the center of the circle. When $x=1,$ the slope of the tangent line is zero. Therefore, the center of the osculating circle is directly above the point on the graph with coordinates $(1,-1).$ The center is located at $\left(1,-\tfrac56\right).$ The formula for a circle with radius $r$ and center $(h,k)$ is given by $(x-h)^2+(y-k)^2=r^2.$ Therefore, the equation of the osculating circle is $(x-1)^2+\left(y+\tfrac56\right)^2=\tfrac{1}{36}.$ The graph and its osculating circle appear in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = x³ − 3x + 1 with a small circle that sits just above the low point (1, −1) and touches the graph there.","xMin":-4.5,"xMax":4.5,"yMin":-4.5,"yMax":4.5,"unit":36,"grid":false,"tickLabels":true,"cubics":[{"a":1,"b":0,"c":-3,"d":1,"from":-2.279,"to":2.1038,"arrows":false}],"circles":[{"at":[1,-0.8333333],"r":0.1666667}]}
{{< /apfigure >}}

*The osculating circle has radius $R=1/6.$*

{{< fillin
  question="Find an equation of the osculating circle of the curve defined by the function $y=2x^2-4x+5$ at $x=1.$ Enter the equation in standard form."
  answer="(x-1)^{2}+(y-\frac{13}{4})^{2}=\frac{1}{16}"
  answerForm="circle-standard-form"
  answerDisplay="$(x-1)^2+\left(y-\tfrac{13}{4}\right)^2=\tfrac{1}{16}$"
  hint="Use the curvature formula for the graph of a function $y=f(x)$ to find the curvature of the graph, then draw a graph of the function around $x=1$ to help visualize the circle in relation to the graph."
>}}

## Key concepts

- The arc-length function for a vector-valued function is calculated using the integral formula $s(t)=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du.$ This formula is valid in both two and three dimensions.
- The curvature of a curve at a point in either two or three dimensions is defined to be the curvature of the inscribed circle at that point. The arc-length parameterization is used in the definition of curvature.
- There are several different formulas for curvature. The curvature of a circle is equal to the reciprocal of its radius.
- The principal unit normal vector at $t$ is defined to be $\mathbf{N}(t)=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}.$
- The binormal vector at $t$ is defined as $\mathbf{B}(t)=\mathbf{T}(t)\times\mathbf{N}(t),$ where $\mathbf{T}(t)$ is the unit tangent vector.
- The Frenet frame of reference is formed by the unit tangent vector, the principal unit normal vector, and the binormal vector.
- The osculating circle is tangent to a curve at a point and has the same curvature as the tangent curve at that point.

## Key equations

| | |
| :--- | :--- |
| **Arc length of space curve** | $s=\int_a^b\sqrt{[f'(t)]^2+[g'(t)]^2+[h'(t)]^2}\,dt=\int_a^b\lVert\mathbf{r}'(t)\rVert\,dt$ |
| **Arc-length function** | $\begin{aligned}s(t)&=\int_a^t\sqrt{(f'(u))^2+(g'(u))^2+(h'(u))^2}\,du\quad\text{or}\\[10pt]s(t)&=\int_a^t\lVert\mathbf{r}'(u)\rVert\,du\end{aligned}$ |
| **Curvature** | $\kappa=\tfrac{\lVert\mathbf{T}'(t)\rVert}{\lVert\mathbf{r}'(t)\rVert}$ or $\kappa=\tfrac{\lVert\mathbf{r}'(t)\times\mathbf{r}''(t)\rVert}{\lVert\mathbf{r}'(t)\rVert^3}$ or $\kappa=\tfrac{\lvert y''\rvert}{[1+(y')^2]^{3/2}}$ |
| **Principal unit normal vector** | $\mathbf{N}(t)=\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}$ |
| **Binormal vector** | $\mathbf{B}(t)=\mathbf{T}(t)\times\mathbf{N}(t)$ |

## Key terms

- **arc-length function** — a function $s(t)$ that describes the arc length of curve $C$ as a function of $t$
- **arc-length parameterization** — a reparameterization of a vector-valued function in which the parameter is equal to the arc length
- **binormal vector** — a unit vector orthogonal to the unit tangent vector and the unit normal vector
- **curvature** — the magnitude of the derivative of the unit tangent vector with respect to the arc-length parameter
- **Frenet frame of reference** — (TNB frame) a frame of reference in three-dimensional space formed by the unit tangent vector, the unit normal vector, and the binormal vector
- **normal plane** — a plane that is perpendicular to a curve at any point on the curve
- **osculating circle** — a circle that is tangent to a curve $C$ at a point $P$ and that shares the same curvature
- **osculating plane** — the plane determined by the unit tangent and the unit normal vector
- **principal unit normal vector** — a vector orthogonal to the unit tangent vector, given by the formula $\tfrac{\mathbf{T}'(t)}{\lVert\mathbf{T}'(t)\rVert}$
- **radius of curvature** — the reciprocal of the curvature
- **smooth** — curves where the vector-valued function $\mathbf{r}(t)$ is continuously differentiable with a non-zero derivative

*Source note:* In the source’s key terms, the curvature is the derivative itself, without “magnitude,” and a smooth curve has a function that is “differentiable,” without “continuously.” The definitions in the text have both words.

## Practice

*To enter a vector, type its components between < and >, as in <3,-4>, or use the standard unit vectors, as in 3i-4j.*

### Determine the length of a particle’s path in space by using the arc-length function

{{< fillin
  question="Find the arc length of the curve $\mathbf{r}(t)=t^2\mathbf{i}+(2t^2+1)\mathbf{j}$ on the interval $1\le t\le3.$ Enter the exact value."
  answer="8\sqrt{5}"
  answerForm="simplified-radical"
  answerDisplay="$8\sqrt5$"
  hint="On this interval $t$ is positive, so a factor of $t$ comes out of the square root in $\lVert\mathbf{r}'(t)\rVert.$"
>}}

{{< fillin
  question="Find the arc length of the curve $\mathbf{r}(t)=\langle t^2+1,4t^3+3\rangle$ on the interval $-1\le t\le0.$ Enter the exact value."
  answer="\frac{1}{54}(37^{3/2}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{54}(37^{3/2}-1)$"
  hint="Factor $t^2$ out of the square root, and remember that $\sqrt{t^2}=-t$ when $t$ is negative."
>}}

{{< fillin
  question="Find the length of one turn of the helix given by $\mathbf{r}(t)=\tfrac12\cos t\,\mathbf{i}+\tfrac12\sin t\,\mathbf{j}+\sqrt{\tfrac34}\,t\mathbf{k}.$ Enter the exact value."
  answer="2\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$2\pi$"
  hint="Find how much $t$ increases while the sine and cosine go through one full period, and integrate $\lVert\mathbf{r}'(t)\rVert$ over that interval."
>}}

{{< fillin
  question="A particle travels once around a circle with the equation of motion $\mathbf{r}(t)=3\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}+0\mathbf{k}.$ Find the distance traveled around the circle by the particle. Enter the exact value."
  answer="6\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$6\pi$"
  hint="The distance is the integral of the speed $\lVert\mathbf{r}'(t)\rVert$ over one trip around."
>}}

{{< fillin
  question="Find the length of the curve $\mathbf{r}(t)=\langle\sqrt2t,e^t,e^{-t}\rangle$ over the interval $0\le t\le1.$ Enter the exact value."
  answer="e-\frac{1}{e}"
  answerForm="exact"
  answerDisplay="$e-\tfrac1e$"
  hint="The expression under the square root in $\lVert\mathbf{r}'(t)\rVert$ is a perfect square."
>}}

{{< fillin
  question="A particle moves along the plane curve $C$ described by $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}.$ Find the length of the curve over the interval $[0,2].$ Enter the exact value."
  answer="\frac{1}{4}\ln(\sqrt{17}+4)+\sqrt{17}"
  answerForm="exact"
  answerDisplay="$\tfrac14\ln(\sqrt{17}+4)+\sqrt{17}\approx4.647$"
  hint="Substitute $u=2t,$ then use the table integration formula for $\sqrt{u^2+a^2}$ from the first example."
>}}

{{< fillin
  question="Find the arc-length function $s(t),$ measured from $t=0,$ for the line segment given by $\mathbf{r}(t)=\langle3-3t,4t\rangle.$ Write $\mathbf{r}$ as a function of the parameter $s.$ Enter the arc-length function $s(t).$"
  answer="5t"
  answerDisplay="$s(t)=5t$"
  hint="The magnitude $\lVert\mathbf{r}'(u)\rVert$ is constant for a line segment written this way."
>}}

{{< fillin
  question="Find the arc-length function $s(t),$ measured from $t=0,$ for the line segment given by $\mathbf{r}(t)=\langle3-3t,4t\rangle.$ Write $\mathbf{r}$ as a function of the parameter $s.$ Enter $\mathbf{r}(s)$ as a vector."
  answer="\langle3-\frac{3s}{5},\frac{4s}{5}\rangle"
  answerDisplay="$\mathbf{r}(s)=\left(3-\tfrac{3s}{5}\right)\mathbf{i}+\tfrac{4s}{5}\mathbf{j}$"
  hint="Solve the arc-length function for $t,$ and substitute the result into each component of $\mathbf{r}(t).$"
>}}

*Source note:* The source does not say where the arc length of this segment is measured from. Its printed answer measures from $t=0,$ and the question here says so.

{{< fillin
  question="Parameterize the curve $\mathbf{r}(t)=e^t\sin t\,\mathbf{i}+e^t\cos t\,\mathbf{j}$ using the arc-length parameter $s,$ measured from the point at which $t=0.$ Enter $\mathbf{r}(s)$ as a vector."
  answer="\langle(1+\frac{s}{\sqrt{2}})\sin(\ln(1+\frac{s}{\sqrt{2}})),(1+\frac{s}{\sqrt{2}})\cos(\ln(1+\frac{s}{\sqrt{2}}))\rangle"
  answerDisplay="$\mathbf{r}(s)=\left(1+\tfrac{s}{\sqrt2}\right)\sin\left(\ln\left(1+\tfrac{s}{\sqrt2}\right)\right)\mathbf{i}+\left(1+\tfrac{s}{\sqrt2}\right)\cos\left(\ln\left(1+\tfrac{s}{\sqrt2}\right)\right)\mathbf{j}$"
  hint="The cross terms cancel in $\lVert\mathbf{r}'(u)\rVert.$ Solve the arc-length function for $e^t$ first, then for $t.$"
>}}

### Explain the meaning of the curvature of a curve in space and state its formula

{{< fillin
  question="Find the $x$-coordinate at which the curvature of the curve $y=1/x,$ for $x>0,$ is a maximum value."
  answer="1"
  answerForm="decimal"
  answerDisplay="$x=1$"
  hint="Write the curvature as a function of $x,$ simplify it to one fraction, and set its derivative equal to zero."
>}}

*Source note:* The source does not restrict $x.$ The curve $y=1/x$ is symmetric about the origin, so its curvature takes its maximum value at two points, one on each branch; the question here asks about the branch where $x>0.$

{{< fillin
  question="Find the curvature $\kappa$ for the curve $y=x-\tfrac14x^2$ at the point $x=2.$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\kappa=\tfrac12$"
  hint="Evaluate $y'$ and $y''$ at the point before you put them into the formula."
>}}

{{< fillin
  question="Find the curvature $\kappa$ of the curve $\mathbf{r}(t)=t\mathbf{i}+6t^2\mathbf{j}+4t\mathbf{k}.$ Enter $\kappa$ as an expression in $t.$"
  answer="\frac{12\sqrt{17}}{(17+144t^{2})^{3/2}}"
  accept="\frac{49.477}{(17+144t^{2})^{3/2}}"
  answerDisplay="$\kappa=\tfrac{12\sqrt{17}}{(17+144t^2)^{3/2}}\approx\tfrac{49.477}{(17+144t^2)^{3/2}}$"
  hint="Use the formula with the cross product $\mathbf{r}'(t)\times\mathbf{r}''(t).$"
>}}

{{< fillin
  question="Find the curvature of $\mathbf{r}(t)=\sqrt2t\mathbf{i}+e^t\mathbf{j}+e^{-t}\mathbf{k}$ at point $P(0,1,1).$ Enter the exact value."
  answer="\frac{1}{2\sqrt{2}}"
  answerForm="exact"
  answerDisplay="$\tfrac{1}{2\sqrt2}$"
  hint="Find the value of $t$ that gives the point $P,$ and evaluate $\mathbf{r}'$ and $\mathbf{r}''$ there before you take the cross product."
>}}

{{< multiplechoice
  question="What happens to the curvature as $x\to\infty$ for the curve $y=e^x$?"
  answer="it approaches $0$"
  hint="Compare how fast the numerator and the denominator of the curvature formula grow."
>}}
it increases without bound
it approaches a positive constant
it approaches $0$
{{< /multiplechoice >}}

{{< fillin
  question="Find the curvature at each point $(x,y)$ on the hyperbola $\mathbf{r}(t)=\langle a\cosh(t),b\sinh(t)\rangle,$ where $a$ and $b$ are positive constants. Enter the curvature in terms of $a,$ $b,$ $x,$ and $y.$"
  answer="\frac{a^{4}b^{4}}{(b^{4}x^{2}+a^{4}y^{2})^{3/2}}"
  accept="\frac{ab}{(\frac{a^{2}y^{2}}{b^{2}}+\frac{b^{2}x^{2}}{a^{2}})^{3/2}}"
  answerDisplay="$\tfrac{a^4b^4}{(b^4x^2+a^4y^2)^{3/2}}$"
  hint="Give $\mathbf{r}(t)$ a third component of $0$ to use the cross product. At the end, replace $\cosh(t)$ by $x/a$ and $\sinh(t)$ by $y/b.$"
>}}

{{< fillin
  question="Find the radius of curvature of $y=\ln(x+1)$ at point $(2,\ln3).$ Enter the exact value."
  answer="\frac{10\sqrt{10}}{3}"
  answerForm="exact"
  answerDisplay="$\tfrac{10\sqrt{10}}{3}$"
  hint="Find the curvature at the point first; the radius of curvature is its reciprocal."
>}}

{{< multiplechoice
  question="A particle moves along the plane curve $C$ described by $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}.$ Describe the curvature as $t$ increases from $t=0$ to $t=2.$"
  answer="decreasing"
  hint="The curve is the graph of $y=x^2,$ so $y''$ is constant. See what happens to the denominator of the curvature formula."
>}}
increasing
decreasing
constant
{{< /multiplechoice >}}

{{< fillin
  question="The surface of a large cup is formed by revolving the graph of the function $y=0.25x^{1.6}$ from $x=0$ to $x=5$ about the $y$-axis (measured in centimeters). Find the curvature $\kappa$ of the generating curve as a function of $x.$ Enter $\kappa$ as an expression in $x.$"
  answer="\frac{30}{x^{2/5}(25+4x^{6/5})^{3/2}}"
  answerDisplay="$\kappa=\tfrac{30}{x^{2/5}(25+4x^{6/5})^{3/2}}$"
  hint="Differentiate twice with the power rule, and keep the exponent $\tfrac32$ on the whole expression $1+(y')^2.$"
>}}

*Source note:* The source’s printed answer to this exercise leaves out the exponent $\tfrac32$ in the denominator of the curvature formula, and its numerator does not match the formula either. The answer checked here is the one the formula gives.

### Describe the meaning of the normal and binormal vectors of a curve in space

{{< fillin
  question="The position function for a particle is $\mathbf{r}(t)=a\cos(\omega t)\mathbf{i}+b\sin(\omega t)\mathbf{j},$ where $a,$ $b,$ and $\omega$ are positive constants. Find the unit tangent vector and the unit normal vector at $t=0.$ Enter $\mathbf{T}(0).$"
  answer="\langle0,1\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{T}(0)=\mathbf{j}$"
  hint="Evaluate $\mathbf{r}'(t)$ at $t=0,$ then divide by its magnitude."
>}}

{{< fillin
  question="The position function for a particle is $\mathbf{r}(t)=a\cos(\omega t)\mathbf{i}+b\sin(\omega t)\mathbf{j},$ where $a,$ $b,$ and $\omega$ are positive constants. Find the unit tangent vector and the unit normal vector at $t=0.$ Enter $\mathbf{N}(0).$"
  answer="\langle-1,0\rangle"
  answerForm="decimal"
  answerDisplay="$\mathbf{N}(0)=-\mathbf{i}$"
  hint="The unit normal vector is orthogonal to the unit tangent vector and points toward the concave side of the curve."
>}}

{{< fillin
  question="Given $\mathbf{r}(t)=\langle2e^t,e^t\cos t,e^t\sin t\rangle,$ determine the unit tangent vector $\mathbf{T}(t).$"
  answer="\langle\frac{2}{\sqrt{6}},\frac{\cos t-\sin t}{\sqrt{6}},\frac{\cos t+\sin t}{\sqrt{6}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\left\langle\tfrac{2}{\sqrt6},\tfrac{\cos t-\sin t}{\sqrt6},\tfrac{\cos t+\sin t}{\sqrt6}\right\rangle$"
  hint="Factor $e^t$ out of $\mathbf{r}'(t)$ before you find its magnitude."
>}}

{{< fillin
  question="Given $\mathbf{r}(t)=\langle2e^t,e^t\cos t,e^t\sin t\rangle,$ find the unit normal vector $\mathbf{N}(t)$ evaluated at $t=0,$ $\mathbf{N}(0).$ Enter exact components."
  answer="\langle0,-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\rangle"
  answerForm="exact"
  answerDisplay="$\mathbf{N}(0)=\left\langle0,-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right\rangle$"
  hint="Differentiate $\mathbf{T}(t)$ first, evaluate the derivative at $t=0,$ and then divide by its magnitude."
>}}

{{< fillin
  question="Given $\mathbf{r}(t)=t\mathbf{i}+t^2\mathbf{j}+t\mathbf{k},$ find the unit tangent vector $\mathbf{T}(t).$"
  answer="\langle\frac{1}{\sqrt{4t^{2}+2}},\frac{2t}{\sqrt{4t^{2}+2}},\frac{1}{\sqrt{4t^{2}+2}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{1}{\sqrt{4t^2+2}}\langle1,2t,1\rangle$"
  hint="Divide every component of $\mathbf{r}'(t)$ by the magnitude of $\mathbf{r}'(t).$"
>}}

{{< fillin
  question="Find the unit tangent vector $\mathbf{T}(t)$ for $\mathbf{r}(t)=3t\mathbf{i}+5t^2\mathbf{j}+2t\mathbf{k}.$"
  answer="\langle\frac{3}{\sqrt{100t^{2}+13}},\frac{10t}{\sqrt{100t^{2}+13}},\frac{2}{\sqrt{100t^{2}+13}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{1}{\sqrt{100t^2+13}}(3\mathbf{i}+10t\mathbf{j}+2\mathbf{k})$"
  hint="Only one component of $\mathbf{r}'(t)$ depends on $t.$ Combine the squares of the other two."
>}}

{{< fillin
  question="Find $\mathbf{T}(t)$ for the curve $\mathbf{r}(t)=(t^3-4t)\mathbf{i}+(5t^2-2)\mathbf{j}.$"
  answer="\langle\frac{3t^{2}-4}{\sqrt{9t^{4}+76t^{2}+16}},\frac{10t}{\sqrt{9t^{4}+76t^{2}+16}}\rangle"
  answerDisplay="$\mathbf{T}(t)=\tfrac{1}{\sqrt{9t^4+76t^2+16}}\left((3t^2-4)\mathbf{i}+10t\mathbf{j}\right)$"
  hint="Expand the square of the first component of $\mathbf{r}'(t)$ and combine like terms under the square root."
>}}

{{< fillin
  question="Find the unit normal vector $\mathbf{N}(t)$ for $\mathbf{r}(t)=\langle2\sin t,5t,2\cos t\rangle.$"
  answer="\langle-\sin t,0,-\cos t\rangle"
  answerDisplay="$\mathbf{N}(t)=\langle-\sin t,0,-\cos t\rangle$"
  hint="The magnitude of $\mathbf{r}'(t)$ is constant here, so it cancels when you divide $\mathbf{T}'(t)$ by its magnitude."
>}}

{{< fillin
  question="Find the equations of the normal plane and the osculating plane of the curve $\mathbf{r}(t)=\langle2\sin(3t),t,2\cos(3t)\rangle$ at point $(0,\pi,-2).$ Enter an equation of the normal plane."
  answer="y=6x+\pi"
  answerDisplay="$y=6x+\pi$"
  hint="The normal plane is perpendicular to the curve, so the tangent vector at the point is a normal vector of the plane."
>}}

{{< fillin
  question="Find the equations of the normal plane and the osculating plane of the curve $\mathbf{r}(t)=\langle2\sin(3t),t,2\cos(3t)\rangle$ at point $(0,\pi,-2).$ Enter an equation of the osculating plane."
  answer="x+6y=6\pi"
  answerDisplay="$x+6y=6\pi$"
  hint="The osculating plane contains $\mathbf{T}$ and $\mathbf{N},$ so any vector parallel to the binormal vector is a normal vector of the plane; $\mathbf{r}'\times\mathbf{r}''$ is one."
>}}

{{< fillin
  question="Find the equation for the osculating plane at point $t=\pi/4$ on the curve $\mathbf{r}(t)=\cos(2t)\mathbf{i}+\sin(2t)\mathbf{j}+t\mathbf{k}.$"
  answer="x+2z=\frac{\pi}{2}"
  answerDisplay="$x+2z=\tfrac{\pi}{2}$"
  hint="Find the point on the curve and the vectors $\mathbf{r}'$ and $\mathbf{r}''$ at $t=\pi/4;$ their cross product is a normal vector of the plane."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 3.3: Arc Length and Curvature](https://openstax.org/books/calculus-volume-3/pages/3-3-arc-length-and-curvature) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The curves in the inscribed-circle, Frenet frame, and osculating-circle figures are formulas fitted to the source’s drawings, with each circle’s center and radius computed from the formula’s curvature. In the Frenet frame figure, the labels of $\mathbf{N}$ and $\mathbf{B}$ are exchanged at the two right-hand points, so that $\mathbf{N}$ points toward the concave side of the curve at all four. The helix is drawn from its stated function, with the scale on its axes changed to fit; the source’s drawing has a different radius and spacing. The label of the circle in the figure with the principal unit normal vector includes $\mathbf{i}$ and $\mathbf{j}.$ In the osculating-circle figure, the radius $r$ is set in italic, as in the text. Cross-references to numbered equations, theorems, and figures are reworded to name what they point to, and the chapter on vector calculus is named by its title on this site. The step in the proof that differentiates $\mathbf{T}\cdot\mathbf{T}$ cites the property for the derivative of a dot product, the binormal vector in the second example on normal vectors is found from its definition, and the hint of the checkpoint on the unit normal vector points to the definition of that vector; the source’s references there point to other formulas. A limit of integration in the first example, the meaning of $h$ in the helix formula, and the denominators and signs in the example on the binormal vector are corrected, each with a note in place. The arc-length parameterization of the circle is written $\mathbf{r}(s),$ with a note in place; a stray minus sign inside a square in the same binormal example is dropped, the first line of that example’s derivative is broken in three, and one long square root in the first example is set on two lines. A caption gives the point as $x=1$ where the source has $t=1,$ with a note in place. The line on how to enter a vector is added. Each checkpoint is an interactive component; the checkpoint on the arc-length parameterization is asked in two parts, the one on the unit normal vector is checked against a corrected answer, with a note in place, and the one on the osculating circle calls its curve a function rather than a vector-valued function. The answer graph of that last checkpoint is not reproduced. Selected end-of-section exercises are adapted into interactive practice, each with its set’s instruction in its own question; those with two answers are asked in two parts, and the graphs printed beside three of them are omitted. The exercise on the line segment asks for $\mathbf{r}$ “as a function of the parameter $s$” where the source has “as a parameter of $s,$” and the exercise on $\mathbf{r}(t)=e^t\sin t\,\mathbf{i}+e^t\cos t\,\mathbf{j}$ says that $s$ is “measured from the point at which $t=0$” where the source has “at the point at which $t=0.$” The exercise on the line segment says where the arc length is measured from, the exercise on $y=1/x$ says which branch is meant, and the exercise on the large cup is checked against a corrected answer, each with a note in place. The exercise on the position function of a particle says that $a,$ $b,$ and $\omega$ are positive, and the exercise on the hyperbola says that $a$ and $b$ are. The exercise that asks for the tangent vector $\mathbf{T}(t)$ says unit tangent vector. The questions on what happens to the curvature are asked as multiple choice. The curvature of $\mathbf{r}(t)=t\mathbf{i}+6t^2\mathbf{j}+4t\mathbf{k}$ is keyed exactly, with the source’s rounded coefficient also accepted. Instructions on the form of an answer and hints for the practice exercises are added. The condition under which $t$ is the arc length, the reason that $\mathbf{T}(t)$ and $\mathbf{N}(t)$ are orthogonal, and the key terms *curvature* and *smooth* are corrected, each with a note in place, and two slips of wording in the example on the osculating circle are set right. In the figure with the principal unit normal vector, a dot marks the point where the vector starts, and the source’s pointer line from the label is left out.</small>
