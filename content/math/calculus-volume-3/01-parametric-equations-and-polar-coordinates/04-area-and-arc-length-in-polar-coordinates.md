---
title: Area and Arc Length in Polar Coordinates
description: >-
  The area of a region bounded by one polar curve or lying between two, and
  the arc length of a polar curve — adapted from OpenStax Calculus Volume 3,
  Section 1.4.
source_section: "1.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply the formula for area of a region in polar coordinates.
- Determine the arc length of a polar curve.
{{< /callout >}}

In the rectangular coordinate system, the definite integral provides a way to calculate the area under a curve. In particular, if we have a function $y=f(x)$ defined from $x=a$ to $x=b$ where $f(x)>0$ on this interval, the area between the curve and the $x$-axis is given by $A=\int_a^bf(x)\,dx.$ This fact, along with the formula for evaluating this integral, is summarized in the Fundamental Theorem of Calculus. Similarly, the arc length of this curve is given by $L=\int_a^b\sqrt{1+(f'(x))^2}\,dx.$ In this section, we study analogous formulas for area and arc length in the polar coordinate system.

## Areas of Regions Bounded by Polar Curves

We have studied the formulas for area under a curve defined in rectangular coordinates and parametrically defined curves. Now we turn our attention to deriving a formula for the area of a region bounded by a polar curve. Recall that the proof of the Fundamental Theorem of Calculus used the concept of a Riemann sum to approximate the area under a curve by using rectangles. For polar curves we use the Riemann sum again, but the rectangles are replaced by sectors of a circle.

Consider a curve defined by the function $r=f(\theta),$ where $\alpha\le\theta\le\beta.$ Our first step is to partition the interval $[\alpha,\beta]$ into $n$ equal-width subintervals. The width of each subinterval is given by the formula $\Delta\theta=(\beta-\alpha)/n,$ and the $i$th partition point $\theta_i$ is given by the formula $\theta_i=\alpha+i\Delta\theta.$ Each partition point $\theta=\theta_i$ defines a line with slope $\tan\theta_i$ passing through the pole as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A polar grid with rings from 1 to 8. A smooth curve bends around the first quadrant, starting just below the polar axis, crossing the axis just short of 6, and ending just past the vertical axis. Seven rays run from the pole to the curve, some a little past it, at equally spaced angles. The lowest is labeled θ = α, the next two θ = θ₁ and θ = θ₂, the sixth θ = θₙ₋₁, and the seventh θ = β. From the point where each ray but the first meets the curve, a circular arc centered at the pole runs back to the ray before it, so each pair of neighboring rays bounds a sector whose radius is taken from its second ray.","xMin":-8.5,"xMax":8.5,"yMin":-8.5,"yMax":8.5,"unit":34,"grid":false,"tickLabels":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false},{"at":7,"label":"7","italic":false},{"at":8,"label":"8","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,0],"r":7,"faint":true},{"at":[0,0],"r":8,"faint":true},{"at":[0,0],"r":7.054,"from":12.3,"to":24.3},{"at":[0,0],"r":7.476,"from":24.3,"to":36.3},{"at":[0,0],"r":7.781,"from":36.3,"to":48.3},{"at":[0,0],"r":7.948,"from":48.3,"to":60.3},{"at":[0,0],"r":7.955,"from":60.3,"to":72.3},{"at":[0,0],"r":7.781,"from":72.3,"to":84.3}],"segments":[{"from":[-5.657,-5.657],"to":[5.657,5.657],"faint":true},{"from":[-5.657,5.657],"to":[5.657,-5.657],"faint":true},{"from":[0,0],"to":[6.892,1.503]},{"from":[0,0],"to":[6.814,3.076]},{"from":[0,0],"to":[6.271,4.606]},{"from":[0,0],"to":[5.287,5.934]},{"from":[0,0],"to":[3.941,6.910]},{"from":[0,0],"to":[2.418,7.578]},{"from":[0,0],"to":[0.773,7.742]}],"parametric":[{"r":"5.93+2.97theta-0.59theta^2-0.39theta^3","from":-0.218,"to":1.859}],"texts":[{"at":[7.1,1.4],"text":"θ = α","italic":true},{"at":[7.0,3.05],"text":"θ = θ₁","italic":true},{"at":[6.45,4.65],"text":"θ = θ₂","italic":true},{"at":[2.45,7.95],"text":"θ = θₙ₋₁","italic":true},{"at":[0.2,8.35],"text":"θ = β","italic":true}]}
{{< /apfigure >}}

*A partition of a typical curve in polar coordinates.*

*Source note:* the source draws each arc from the first ray of its sector. Here it is drawn from the second, at $\theta=\theta_i,$ so that the radius of the $i$th sector is the $f(\theta_i)$ of the formula below.

The line segments are connected by arcs of constant radius. This defines sectors whose areas can be calculated by using a geometric formula. The area of each sector is then used to approximate the area between successive line segments. We then sum the areas of the sectors to approximate the total area. This approach gives a Riemann sum approximation for the total area. The formula for the area of a sector of a circle is illustrated in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A circle with two radii, one pointing straight up and the other, labeled r, pointing up and to the right. The angle between them is marked θ. Beside the circle is the formula A = ½θr².","unit":44,"circles":[{"at":[0,0],"r":3},{"at":[0,0],"r":0.5,"from":26,"to":90}],"segments":[{"from":[0,0],"to":[0,3]},{"from":[0,0],"to":[2.696,1.315]}],"texts":[{"at":[0.38,0.55],"text":"θ","italic":true,"anchor":"middle"},{"at":[1.5,0.42],"text":"r","italic":true,"anchor":"middle"},{"at":[1.65,2.75],"text":"A = ½θr²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The area of a sector of a circle is given by $A=\tfrac{1}{2}\theta r^2.$*

Recall that the area of a circle is $A=\pi r^2.$ When measuring angles in radians, 360 degrees is equal to $2\pi$ radians. Therefore a fraction of a circle can be measured by the central angle $\theta.$ The fraction of the circle is given by $\tfrac{\theta}{2\pi},$ so the area of the sector is this fraction multiplied by the total area:

$$A=\left(\tfrac{\theta}{2\pi}\right)\pi r^2=\tfrac{1}{2}\theta r^2.$$

Since the radius of a typical sector in the graph of the partition above is given by $r_i=f(\theta_i),$ the area of the $i$th sector is given by

$$A_i=\tfrac{1}{2}(\Delta\theta)(f(\theta_i))^2.$$

Therefore a Riemann sum that approximates the area is given by

$$A_n=\sum_{i=1}^{n}A_i\approx\sum_{i=1}^{n}\tfrac{1}{2}(\Delta\theta)(f(\theta_i))^2.$$

We take the limit as $n\to\infty$ to get the exact area:

$$A=\lim\limits_{n\to\infty}A_n=\tfrac{1}{2}\int_{\alpha}^{\beta}(f(\theta))^2\,d\theta.$$

This gives the following theorem.

{{< callout type="info" >}}
**Area of a Region Bounded by a Polar Curve**

Suppose $f$ is continuous and nonnegative on the interval $\alpha\le\theta\le\beta$ with $0<\beta-\alpha\le2\pi.$ The area of the region bounded by the graph of $r=f(\theta)$ between the radial lines $\theta=\alpha$ and $\theta=\beta$ is

$$A=\tfrac{1}{2}\int_{\alpha}^{\beta}[f(\theta)]^2\,d\theta=\tfrac{1}{2}\int_{\alpha}^{\beta}r^2\,d\theta.$$
{{< /callout >}}

### Example: Finding an Area of a Polar Region

Find the area of one petal of the rose defined by the equation $r=3\sin(2\theta).$

**Solution**

The graph of $r=3\sin(2\theta)$ follows.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The rose r = 3 sin(2θ) on a polar grid with rings from 1 to 4. It has four petals, one centered in each quadrant, each running from the pole out to a tip 3 units away on a diagonal line of the grid.","xMin":-4.5,"xMax":4.5,"yMin":-4.5,"yMax":4.5,"unit":40,"grid":false,"tickLabels":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true}],"segments":[{"from":[-2.828,-2.828],"to":[2.828,2.828],"faint":true},{"from":[-2.828,2.828],"to":[2.828,-2.828],"faint":true}],"parametric":[{"r":"3sin(2theta)","from":0,"to":"2pi"}],"texts":[{"at":[0.3,2.65],"text":"r = 3 sin(2θ)","italic":true}],"xTickOffset":4}
{{< /apfigure >}}

*The graph of $r=3\sin(2\theta).$*

When $\theta=0$ we have $r=3\sin(2(0))=0.$ The next value for which $r=0$ is $\theta=\pi/2.$ This can be seen by solving the equation $3\sin(2\theta)=0$ for $\theta.$ Therefore the values $\theta=0$ to $\theta=\pi/2$ trace out the first petal of the rose. To find the area inside this petal, use the formula in the theorem above with $f(\theta)=3\sin(2\theta),$ $\alpha=0,$ and $\beta=\pi/2\text{:}$

$$\begin{array}{rcl}A&=&\displaystyle\tfrac{1}{2}\int_{\alpha}^{\beta}[f(\theta)]^2\,d\theta\\[10pt]&=&\displaystyle\tfrac{1}{2}\int_0^{\pi/2}[3\sin(2\theta)]^2\,d\theta\\[10pt]&=&\displaystyle\tfrac{1}{2}\int_0^{\pi/2}9\sin^2(2\theta)\,d\theta.\end{array}$$

To evaluate this integral, use the formula $\sin^2\alpha=(1-\cos(2\alpha))/2$ with $\alpha=2\theta\text{:}$

$$\begin{array}{rcl}A&=&\displaystyle\tfrac{1}{2}\int_0^{\pi/2}9\sin^2(2\theta)\,d\theta\\[10pt]&=&\displaystyle\tfrac{9}{2}\int_0^{\pi/2}\tfrac{(1-\cos(4\theta))}{2}\,d\theta\\[10pt]&=&\displaystyle\tfrac{9}{4}\left(\int_0^{\pi/2}1-\cos(4\theta)\,d\theta\right)\\[10pt]&=&\tfrac{9}{4}\left(\theta-\tfrac{\sin(4\theta)}{4}\right)_0^{\pi/2}\\[8pt]&=&\tfrac{9}{4}\left(\tfrac{\pi}{2}-\tfrac{\sin2\pi}{4}\right)-\tfrac{9}{4}\left(0-\tfrac{\sin4(0)}{4}\right)\\[8pt]&=&\tfrac{9\pi}{8}.\end{array}$$

{{< fillin
  question="Find the area inside the cardioid defined by the equation $r=1-\cos\theta.$ Enter the exact value."
  answer="\frac{3\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$A=3\pi/2$"
  hint="Use the formula in the theorem on the area of a region bounded by a polar curve. Be sure to determine the correct limits of integration before evaluating."
>}}

The preceding example involved finding the area inside one curve. We can also use the theorem on the area of a region bounded by a polar curve to find the area between two polar curves. However, we often need to find the points of intersection of the curves and determine which function defines the outer curve or the inner curve between these two points.

### Example: Finding the Area between Two Polar Curves

Find the area outside the cardioid $r=2+2\sin\theta$ and inside the circle $r=6\sin\theta.$

**Solution**

First draw a graph containing both curves as shown.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A polar grid with rings from 1 to 6. The circle r = 6 sin θ passes through the pole and reaches 6 on the vertical axis. The cardioid r = 2 + 2 sin θ has its cusp at the pole and reaches 4 on the vertical axis. The two curves cross once on each side of the vertical axis, 3 units from the pole. The region inside the circle and outside the cardioid, above those crossings, is shaded.","xMin":-6.7,"xMax":6.7,"yMin":-6.7,"yMax":6.7,"unit":30,"grid":false,"tickLabels":false,"xLabel":"r","yLabel":"","xMarks":[{"at":1,"label":"1","italic":false},{"at":2,"label":"2","italic":false},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false},{"at":6,"label":"6","italic":false}],"circles":[{"at":[0,0],"r":1,"faint":true},{"at":[0,0],"r":2,"faint":true},{"at":[0,0],"r":3,"faint":true},{"at":[0,0],"r":4,"faint":true},{"at":[0,0],"r":5,"faint":true},{"at":[0,0],"r":6,"faint":true},{"at":[0,3],"r":3}],"segments":[{"from":[-4.243,-4.243],"to":[4.243,4.243],"faint":true},{"from":[-4.243,4.243],"to":[4.243,-4.243],"faint":true}],"parametric":[{"r":"2+2sin(theta)","from":0,"to":"2pi"}],"areas":[{"parametric":{"r":"6sin(theta)","from":"pi/6","to":"5pi/6"},"inner":{"r":"2+2sin(theta)","from":"pi/6","to":"5pi/6"}}],"texts":[{"at":[0.6,6.35],"text":"r = 6 sin θ","italic":true},{"at":[-4.9,-1.15],"text":"r = 2 + 2 sin θ","italic":true}],"xTickOffset":9}
{{< /apfigure >}}

*The region between the curves $r=2+2\sin\theta$ and $r=6\sin\theta.$*

To determine the limits of integration, first find the points of intersection by setting the two functions equal to each other and solving for $\theta\text{:}$

$$\begin{array}{rcl}6\sin\theta&=&2+2\sin\theta\\[4pt]4\sin\theta&=&2\\[4pt]\sin\theta&=&\tfrac{1}{2}.\end{array}$$

This gives the solutions $\theta=\tfrac{\pi}{6}$ and $\theta=\tfrac{5\pi}{6},$ which are the limits of integration. The circle $r=6\sin\theta$ is the outer function, and the cardioid $r=2+2\sin\theta$ is the inner function. To calculate the area between the curves, start with the area inside the circle between $\theta=\tfrac{\pi}{6}$ and $\theta=\tfrac{5\pi}{6},$ then subtract the area inside the cardioid between $\theta=\tfrac{\pi}{6}$ and $\theta=\tfrac{5\pi}{6}\text{:}$

$$\begin{array}{rcl}A&=&\text{circle}-\text{cardioid}\\[6pt]&=&\displaystyle\tfrac{1}{2}\int_{\pi/6}^{5\pi/6}[6\sin\theta]^2\,d\theta-\tfrac{1}{2}\int_{\pi/6}^{5\pi/6}[2+2\sin\theta]^2\,d\theta\\[10pt]&=&\displaystyle\tfrac{1}{2}\int_{\pi/6}^{5\pi/6}36\sin^2\theta\,d\theta-\tfrac{1}{2}\int_{\pi/6}^{5\pi/6}\left[4+8\sin\theta+4\sin^2\theta\right]d\theta\\[10pt]&=&\displaystyle18\int_{\pi/6}^{5\pi/6}\tfrac{1-\cos(2\theta)}{2}\,d\theta-2\int_{\pi/6}^{5\pi/6}\left[1+2\sin\theta+\tfrac{1-\cos(2\theta)}{2}\right]d\theta\\[10pt]&=&9\left[\theta-\tfrac{\sin(2\theta)}{2}\right]_{\pi/6}^{5\pi/6}-2\left[\tfrac{3\theta}{2}-2\cos\theta-\tfrac{\sin(2\theta)}{4}\right]_{\pi/6}^{5\pi/6}\\[10pt]&=&9\left(\tfrac{5\pi}{6}-\tfrac{\sin2(5\pi/6)}{2}\right)-9\left(\tfrac{\pi}{6}-\tfrac{\sin2(\pi/6)}{2}\right)\\[8pt]&&-\left(3\left(\tfrac{5\pi}{6}\right)-4\cos\tfrac{5\pi}{6}-\tfrac{\sin2(5\pi/6)}{2}\right)+\left(3\left(\tfrac{\pi}{6}\right)-4\cos\tfrac{\pi}{6}-\tfrac{\sin2(\pi/6)}{2}\right)\\[8pt]&=&4\pi.\end{array}$$

*Source note:* Where the source names the outer function it prints the circle as $r=3\sin\theta.$ The circle of this example is $r=6\sin\theta,$ as here.

{{< fillin
  question="Find the area inside the circle $r=4\cos\theta$ and outside the circle $r=2.$ Enter the exact value."
  answer="\frac{4\pi}{3}+2\sqrt{3}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$A=\tfrac{4\pi}{3}+2\sqrt{3}$"
  hint="Use the formula in the theorem on the area of a region bounded by a polar curve and take advantage of symmetry."
>}}

In the example above we found the area inside the circle and outside the cardioid by first finding their intersection points. Notice that solving the equation directly for $\theta$ yielded two solutions: $\theta=\tfrac{\pi}{6}$ and $\theta=\tfrac{5\pi}{6}.$ However, in the graph there are three intersection points. The third intersection point is the origin. The reason why this point did not show up as a solution is because the origin is on both graphs but for different values of $\theta.$ For example, for the cardioid we get

$$\begin{array}{rcl}2+2\sin\theta&=&0\\[4pt]\sin\theta&=&-1,\end{array}$$

so the values for $\theta$ that solve this equation are $\theta=\tfrac{3\pi}{2}+2n\pi,$ where $n$ is any integer. For the circle we get

$$6\sin\theta=0.$$

The solutions to this equation are of the form $\theta=n\pi$ for any integer value of $n.$ These two solution sets have no points in common. Regardless of this fact, the curves intersect at the origin. This case must always be taken into consideration.

## Arc Length in Polar Curves

Here we derive a formula for the arc length of a curve defined in polar coordinates.

In rectangular coordinates, the arc length of a parameterized curve $(x(t),y(t))$ for $a\le t\le b$ is given by

$$L=\int_a^b\sqrt{\left(\tfrac{dx}{dt}\right)^2+\left(\tfrac{dy}{dt}\right)^2}\,dt.$$

In polar coordinates we define the curve by the equation $r=f(\theta),$ where $\alpha\le\theta\le\beta.$ In order to adapt the arc length formula for a polar curve, we use the equations

$$x=r\cos\theta=f(\theta)\cos\theta\quad\text{and}\quad y=r\sin\theta=f(\theta)\sin\theta,$$

and we replace the parameter $t$ by $\theta.$ Then

$$\begin{array}{rcl}\tfrac{dx}{d\theta}&=&f'(\theta)\cos\theta-f(\theta)\sin\theta\\[6pt]\tfrac{dy}{d\theta}&=&f'(\theta)\sin\theta+f(\theta)\cos\theta.\end{array}$$

We replace $dt$ by $d\theta,$ and the lower and upper limits of integration are $\alpha$ and $\beta,$ respectively. Then the arc length formula becomes

$$\begin{array}{rcl}L&=&\displaystyle\int_a^b\sqrt{\left(\tfrac{dx}{dt}\right)^2+\left(\tfrac{dy}{dt}\right)^2}\,dt\\[12pt]&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{\left(\tfrac{dx}{d\theta}\right)^2+\left(\tfrac{dy}{d\theta}\right)^2}\,d\theta\\[12pt]&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{(f'(\theta)\cos\theta-f(\theta)\sin\theta)^2+(f'(\theta)\sin\theta+f(\theta)\cos\theta)^2}\,d\theta\\[12pt]&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{(f'(\theta))^2(\cos^2\theta+\sin^2\theta)+(f(\theta))^2(\cos^2\theta+\sin^2\theta)}\,d\theta\\[12pt]&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{(f'(\theta))^2+(f(\theta))^2}\,d\theta\\[12pt]&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{r^2+\left(\tfrac{dr}{d\theta}\right)^2}\,d\theta.\end{array}$$

This gives us the following theorem.

{{< callout type="info" >}}
**Arc Length of a Curve Defined by a Polar Function**

Let $f$ be a function whose derivative is continuous on an interval $\alpha\le\theta\le\beta.$ The length of the graph of $r=f(\theta)$ from $\theta=\alpha$ to $\theta=\beta$ is

$$L=\int_{\alpha}^{\beta}\sqrt{[f(\theta)]^2+[f'(\theta)]^2}\,d\theta=\int_{\alpha}^{\beta}\sqrt{r^2+\left(\tfrac{dr}{d\theta}\right)^2}\,d\theta.$$
{{< /callout >}}

### Example: Finding the Arc Length of a Polar Curve

Find the arc length of the cardioid $r=2+2\cos\theta.$

**Solution**

When $\theta=0,$ $r=2+2\cos0=4.$ Furthermore, as $\theta$ goes from $0$ to $2\pi,$ the cardioid is traced out exactly once. Therefore these are the limits of integration. Using $f(\theta)=2+2\cos\theta,$ $\alpha=0,$ and $\beta=2\pi,$ the arc length formula in the theorem above becomes

$$\begin{array}{rcl}L&=&\displaystyle\int_{\alpha}^{\beta}\sqrt{[f(\theta)]^2+[f'(\theta)]^2}\,d\theta\\[10pt]&=&\displaystyle\int_0^{2\pi}\sqrt{[2+2\cos\theta]^2+[-2\sin\theta]^2}\,d\theta\\[10pt]&=&\displaystyle\int_0^{2\pi}\sqrt{4+8\cos\theta+4\cos^2\theta+4\sin^2\theta}\,d\theta\\[10pt]&=&\displaystyle\int_0^{2\pi}\sqrt{4+8\cos\theta+4(\cos^2\theta+\sin^2\theta)}\,d\theta\\[10pt]&=&\displaystyle\int_0^{2\pi}\sqrt{8+8\cos\theta}\,d\theta\\[10pt]&=&\displaystyle2\int_0^{2\pi}\sqrt{2+2\cos\theta}\,d\theta.\end{array}$$

Next, using the identity $\cos(2\alpha)=2\cos^2\alpha-1,$ add 1 to both sides and multiply by 2. This gives $2+2\cos(2\alpha)=4\cos^2\alpha.$ Substituting $\alpha=\theta/2$ gives $2+2\cos\theta=4\cos^2(\theta/2),$ so the integral becomes

$$\begin{array}{rcl}L&=&\displaystyle2\int_0^{2\pi}\sqrt{2+2\cos\theta}\,d\theta\\[10pt]&=&\displaystyle2\int_0^{2\pi}\sqrt{4\cos^2\left(\tfrac{\theta}{2}\right)}\,d\theta\\[10pt]&=&\displaystyle2\int_0^{2\pi}2\left|\cos\left(\tfrac{\theta}{2}\right)\right|d\theta.\end{array}$$

The absolute value is necessary because the cosine is negative for some values in its domain. To resolve this issue, change the limits from $0$ to $\pi$ and double the answer. This strategy works because cosine is positive between $0$ and $\tfrac{\pi}{2}.$ Thus,

$$\begin{array}{rcl}L&=&\displaystyle4\int_0^{2\pi}\left|\cos\left(\tfrac{\theta}{2}\right)\right|d\theta\\[10pt]&=&\displaystyle8\int_0^{\pi}\cos\left(\tfrac{\theta}{2}\right)d\theta\\[10pt]&=&8\left(2\sin\left(\tfrac{\theta}{2}\right)\right)_0^{\pi}\\[6pt]&=&16.\end{array}$$

{{< fillin
  question="Find the total arc length of $r=3\sin\theta.$ Enter the exact value."
  answer="3\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$s=3\pi$"
  hint="Use the formula in the theorem on the arc length of a curve defined by a polar function. To determine the correct limits, make a table of values."
>}}

## Key concepts

- The area of a region in polar coordinates defined by the equation $r=f(\theta)$ with $\alpha\le\theta\le\beta$ is given by the integral $A=\tfrac{1}{2}\int_{\alpha}^{\beta}[f(\theta)]^2\,d\theta.$
- To find the area between two curves in the polar coordinate system, first find the points of intersection, then subtract the corresponding areas.
- The arc length of a polar curve defined by the equation $r=f(\theta)$ with $\alpha\le\theta\le\beta$ is given by the integral $L=\int_{\alpha}^{\beta}\sqrt{[f(\theta)]^2+[f'(\theta)]^2}\,d\theta=\int_{\alpha}^{\beta}\sqrt{r^2+\left(\tfrac{dr}{d\theta}\right)^2}\,d\theta.$

## Key equations

| | |
| :--- | :--- |
| **Area of a region bounded by a polar curve** | $A=\tfrac{1}{2}\int_{\alpha}^{\beta}[f(\theta)]^2\,d\theta=\tfrac{1}{2}\int_{\alpha}^{\beta}r^2\,d\theta$ |
| **Arc length of a polar curve** | $L=\int_{\alpha}^{\beta}\sqrt{[f(\theta)]^2+[f'(\theta)]^2}\,d\theta=\int_{\alpha}^{\beta}\sqrt{r^2+\left(\tfrac{dr}{d\theta}\right)^2}\,d\theta$ |

## Practice

### Apply the formula for area of a region in polar coordinates

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region enclosed by $r=3\sin\theta.$"
  answer="$\tfrac{9}{2}\int_0^{\pi}\sin^2\theta\,d\theta$"
  hint="Follow $r$ as $\theta$ increases from $0$ to see how much of a turn traces the curve once, then write out the area formula."
>}}
$9\int_0^{\pi}\sin^2\theta\,d\theta$
$\tfrac{9}{2}\int_0^{\pi}\sin^2\theta\,d\theta$
$9\int_0^{2\pi}\sin^2\theta\,d\theta$
$\tfrac{9}{2}\int_0^{2\pi}\sin^2\theta\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region enclosed by one petal of $r=8\sin(2\theta).$"
  answer="$32\int_0^{\pi/2}\sin^2(2\theta)\,d\theta$"
  hint="Two consecutive angles at which $r=0$ bound one petal."
>}}
$32\int_0^{\pi/2}\sin^2(2\theta)\,d\theta$
$32\int_0^{\pi}\sin^2(2\theta)\,d\theta$
$4\int_0^{\pi/2}\sin(2\theta)\,d\theta$
$4\int_0^{\pi}\sin(2\theta)\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region below the polar axis and enclosed by $r=1-\sin\theta.$"
  answer="$\tfrac{1}{2}\int_{\pi}^{2\pi}(1-\sin\theta)^2\,d\theta$"
  hint="Here $r$ is never negative, so the angle $\theta$ itself tells you on which side of the polar axis a point of the curve lies."
>}}
$\int_0^{\pi}(1-\sin\theta)^2\,d\theta$
$\int_{\pi}^{2\pi}(1-\sin\theta)^2\,d\theta$
$\tfrac{1}{2}\int_0^{\pi}(1-\sin\theta)^2\,d\theta$
$\tfrac{1}{2}\int_{\pi}^{2\pi}(1-\sin\theta)^2\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region enclosed by the inner loop of $r=2-3\sin\theta.$"
  answer="$\int_{\sin^{-1}(2/3)}^{\pi/2}(2-3\sin\theta)^2\,d\theta$"
  hint="Find the angles between which $r$ is negative, and use the symmetry of the loop about the line $\theta=\tfrac{\pi}{2}.$"
>}}
$\tfrac{1}{2}\int_0^{\sin^{-1}(2/3)}(2-3\sin\theta)^2\,d\theta$
$\int_0^{\sin^{-1}(2/3)}(2-3\sin\theta)^2\,d\theta$
$\int_{\sin^{-1}(2/3)}^{\pi/2}(2-3\sin\theta)^2\,d\theta$
$\tfrac{1}{2}\int_{\sin^{-1}(2/3)}^{\pi/2}(2-3\sin\theta)^2\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region enclosed by $r=1-2\cos\theta$ and outside the inner loop."
  answer="$\int_{\pi/3}^{\pi}(1-2\cos\theta)^2\,d\theta-\int_0^{\pi/3}(1-2\cos\theta)^2\,d\theta$"
  hint="Solve $r=0$ for the angle at which the curve passes from one loop to the other, and use the symmetry about the polar axis."
>}}
$\int_{\pi/6}^{\pi}(1-2\cos\theta)^2\,d\theta-\int_0^{\pi/6}(1-2\cos\theta)^2\,d\theta$
$\int_{\pi/3}^{\pi}(1-2\cos\theta)^2\,d\theta-\int_0^{\pi/3}(1-2\cos\theta)^2\,d\theta$
$\tfrac{1}{2}\int_{\pi/6}^{\pi}(1-2\cos\theta)^2\,d\theta-\tfrac{1}{2}\int_0^{\pi/6}(1-2\cos\theta)^2\,d\theta$
$\tfrac{1}{2}\int_{\pi/3}^{\pi}(1-2\cos\theta)^2\,d\theta-\tfrac{1}{2}\int_0^{\pi/3}(1-2\cos\theta)^2\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Determine a definite integral that represents the area of the region common to $r=2$ and $r=4\cos\theta.$"
  answer="$4\int_0^{\pi/3}d\theta+16\int_{\pi/3}^{\pi/2}\cos^2\theta\,d\theta$"
  hint="Find the angle at which the circles meet, decide which circle is nearer the pole on each side of it, and use the symmetry about the polar axis."
>}}
$2\int_0^{\pi/3}d\theta+8\int_{\pi/3}^{\pi/2}\cos^2\theta\,d\theta$
$16\int_0^{\pi/3}\cos^2\theta\,d\theta+4\int_{\pi/3}^{\pi/2}d\theta$
$8\int_0^{\pi/3}\cos^2\theta\,d\theta+2\int_{\pi/3}^{\pi/2}d\theta$
$4\int_0^{\pi/3}d\theta+16\int_{\pi/3}^{\pi/2}\cos^2\theta\,d\theta$
{{< /multiplechoice >}}

{{< fillin
  question="Find the area of the region enclosed by $r=6\sin\theta.$ Enter the exact value."
  answer="9\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$9\pi$"
  hint="Find the interval of $\theta$ that traces the curve once, and rewrite $\sin^2\theta$ with the identity for $\cos(2\theta).$"
>}}

{{< fillin
  question="Find the area of the region below the polar axis and enclosed by $r=2-\cos\theta.$ Enter the exact value."
  answer="\frac{9\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{9\pi}{4}$"
  hint="Choose the limits so that $\theta$ covers only the directions below the polar axis, then expand the square."
>}}

{{< fillin
  question="Find the area of the region enclosed by the inner loop of $r=3+6\cos\theta.$ Enter the exact value."
  answer="\frac{18\pi-27\sqrt{3}}{2}"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{18\pi-27\sqrt{3}}{2}$"
  hint="The loop starts and ends at the pole, so its limits are consecutive solutions of $r=0$ between which $r$ is negative."
>}}

{{< fillin
  question="Find the area of the common interior of $r=4\sin(2\theta)$ and $r=2.$ Enter the exact value."
  answer="\frac{4}{3}(4\pi-3\sqrt{3})"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{4}{3}\left(4\pi-3\sqrt{3}\right)$"
  hint="In one petal, find the angles at which the curves meet and use the curve nearer the pole on each stretch. Then account for every petal of the rose."
>}}

{{< fillin
  question="Find the area of the common interior of $r=6\sin\theta$ and $r=3.$ Enter the exact value."
  answer="\frac{3}{2}(4\pi-3\sqrt{3})"
  answerForm="evaluated-trig radians exact"
  answerDisplay="$\tfrac{3}{2}\left(4\pi-3\sqrt{3}\right)$"
  hint="Find the angles at which the circles meet, and use the circle nearer the pole on each stretch between them."
>}}

{{< fillin
  question="Find the area of the common interior of $r=2+2\cos\theta$ and $r=2\sin\theta.$ Enter the exact value."
  answer="2\pi-4"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$2\pi-4$"
  hint="The curves meet at the pole and at one other point. Decide which curve is nearer the pole on each side of that point."
>}}

{{< fillin
  question="Use the familiar formula from geometry to find the area of the region described and then confirm by using the definite integral: $r=\sin\theta+\cos\theta$ on the interval $0\le\theta\le\pi.$ Enter the exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2}$"
  hint="Multiply both sides by $r$ and write the equation in $x$ and $y$ to see what kind of curve it is and how large."
>}}

### Determine the arc length of a polar curve

{{< multiplechoice
  question="Find a definite integral that represents the arc length of $r=1+\sin\theta$ on the interval $0\le\theta\le2\pi.$"
  answer="$\int_0^{2\pi}\sqrt{(1+\sin\theta)^2+\cos^2\theta}\,d\theta$"
  hint="Find $\tfrac{dr}{d\theta},$ then compare each part of the integral with the arc length formula for a polar curve."
>}}
$\int_0^{2\pi}\sqrt{(1+\sin\theta)^2+\cos^2\theta}\,d\theta$
$\int_0^{2\pi}\sqrt{1+\cos^2\theta}\,d\theta$
$\tfrac{1}{2}\int_0^{2\pi}\sqrt{(1+\sin\theta)^2+\cos^2\theta}\,d\theta$
$\tfrac{1}{2}\int_0^{2\pi}\sqrt{1+\cos^2\theta}\,d\theta$
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find a definite integral that represents the arc length of $r=e^{\theta}$ on the interval $0\le\theta\le1.$"
  answer="$\sqrt{2}\int_0^1e^{\theta}\,d\theta$"
  hint="Add the two squares under the radical before you take the square root."
>}}
$2\int_0^1e^{2\theta}\,d\theta$
$\sqrt{2}\int_0^1e^{2\theta}\,d\theta$
$\sqrt{2}\int_0^1e^{\theta}\,d\theta$
$2\int_0^1e^{\theta}\,d\theta$
{{< /multiplechoice >}}

{{< fillin
  question="Find the length of the curve $r=e^{3\theta}$ over the interval $0\le\theta\le2.$ Enter the exact value."
  answer="\frac{\sqrt{10}}{3}(e^{6}-1)"
  answerForm="exact"
  answerDisplay="$\tfrac{\sqrt{10}}{3}(e^6-1)$"
  hint="Differentiate with the chain rule, and factor the exponential out of the radical."
>}}

{{< fillin
  question="Find the length of the curve $r=8+8\cos\theta$ over the interval $0\le\theta\le\pi.$"
  answer="32"
  answerForm="decimal"
  answerDisplay="$32$"
  hint="Use the half-angle identity that the worked example on the arc length of a cardioid uses, and check the sign of the cosine on this interval."
>}}

{{< fillin
  question="Use the integration capabilities of a calculator to approximate the length of the curve $r=3\theta$ on the interval $0\le\theta\le\tfrac{\pi}{2}.$ Round to three decimal places."
  answer="6.238"
  answerForm="decimal"
  answerDisplay="$6.238$"
  hint="Set up the arc length integral with $r$ and $\tfrac{dr}{d\theta}$ first, with the calculator in radian mode."
>}}

{{< fillin
  question="Use the integration capabilities of a calculator to approximate the length of the curve $r=\sin^2\left(\tfrac{\theta}{2}\right)$ on the interval $0\le\theta\le\pi.$ Round to three decimal places."
  answer="2"
  answerForm="decimal"
  answerDisplay="$2$"
  hint="Differentiate $r$ with the chain rule, then enter the arc length integral with the calculator in radian mode."
>}}

{{< fillin
  question="Use the integration capabilities of a calculator to approximate the length of the curve $r=\sin(3\cos\theta)$ on the interval $0\le\theta\le\pi.$ Round to two decimal places."
  answer="4.39"
  answerForm="decimal"
  answerDisplay="$4.39$"
  hint="The chain rule gives $\tfrac{dr}{d\theta}$ a factor from the inside function. Square both $r$ and $\tfrac{dr}{d\theta}$ under the radical."
>}}

{{< fillin
  question="Use the familiar formula from geometry to find the length of the curve and then confirm using the definite integral: $r=6\sin\theta+8\cos\theta$ on the interval $0\le\theta\le\pi.$ Enter the exact value."
  answer="10\pi"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$10\pi$"
  hint="Multiply both sides by $r,$ write the equation in $x$ and $y,$ and complete the squares to see what kind of curve it is and how large."
>}}

For the following exercises, let $x=r\cos\theta=f(\theta)\cos\theta$ and $y=r\sin\theta=f(\theta)\sin\theta,$ so the polar equation $r=f(\theta)$ is now written in parametric form.

{{< selfcheck question="Use the definition of the derivative $\tfrac{dy}{dx}=\tfrac{dy/d\theta}{dx/d\theta}$ and the product rule to derive the derivative of a polar equation." hint="Differentiate $f(\theta)\sin\theta$ and $f(\theta)\cos\theta$ with respect to $\theta,$ then divide." >}}
$$\tfrac{dy}{dx}=\tfrac{f'(\theta)\sin\theta+f(\theta)\cos\theta}{f'(\theta)\cos\theta-f(\theta)\sin\theta}$$
===CHECKS===
dy/dx = (f′(θ) sin θ + f(θ) cos θ)/(f′(θ) cos θ − f(θ) sin θ)
{{< /selfcheck >}}

{{< multiplechoice
  question="Find the slope of the tangent line to the polar curve $r=4\cos\theta$ at the point $\left(2,\tfrac{\pi}{3}\right).$"
  answer="$\tfrac{1}{\sqrt{3}}$"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$-\tfrac{1}{\sqrt{3}}$
$\tfrac{1}{\sqrt{3}}$
$\sqrt{3}$
undefined
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the slope of the tangent line to the polar curve $r=4+\sin\theta$ at the point $\left(3,\tfrac{3\pi}{2}\right).$"
  answer="$0$"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$0$
$3$
undefined
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the slope of the tangent line to the polar curve $r=4\cos(2\theta)$ at the tip of the leaf at $(4,0).$"
  answer="undefined"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$0$
$4$
undefined
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the slope of the tangent line to the polar curve $r=4\cos(2\theta)$ at the tip of the leaf at $\left(-4,\tfrac{\pi}{2}\right).$"
  answer="$0$"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$0$
$4$
undefined
{{< /multiplechoice >}}

{{< multiplechoice
  question="Find the slope of the tangent line to the polar curve $r=2\theta$ at the point $\left(\tfrac{\pi}{2},\tfrac{\pi}{4}\right).$"
  answer="$\tfrac{4+\pi}{4-\pi}$"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$-\tfrac{4+\pi}{4-\pi}$
$\tfrac{4-\pi}{4+\pi}$
$\tfrac{4+\pi}{4-\pi}$
undefined
{{< /multiplechoice >}}

*Source note:* The source’s printed answer to this exercise contradicts itself. The answer here is computed from the formula for $\tfrac{dy}{dx}.$

{{< multiplechoice
  question="For the cardioid $r=1+\sin\theta,$ find the slope of the tangent line when $\theta=\tfrac{\pi}{3}.$"
  answer="$-1$"
  hint="Find $\tfrac{dy}{d\theta}$ and $\tfrac{dx}{d\theta}$ at the given angle, and look at each value before you divide."
>}}
$-1$
$\tfrac{1}{2}$
$1$
undefined
{{< /multiplechoice >}}

{{< fillin
  question="Find the slope of the tangent line to the polar curve $r=\theta$ at the point given by $\theta=\tfrac{\pi}{2}.$ Enter the exact value."
  answer="-\frac{2}{\pi}"
  answerForm="evaluated-trig radians no-like-terms"
  answerDisplay="$\tfrac{-2}{\pi}$"
  hint="Here $f(\theta)=\theta,$ so find $f'(\theta)$ first, then evaluate the numerator and the denominator of $\tfrac{dy}{dx}$ separately."
>}}

{{< fillin
  question="Use technology to find the slope of the tangent line to the polar curve $r=2+4\cos\theta$ at the point given by $\theta=\tfrac{\pi}{6}.$ Round to three decimal places."
  answer="-0.836"
  answerForm="decimal"
  answerDisplay="$-0.836$"
  hint="Evaluate the numerator and the denominator of $\tfrac{dy}{dx}$ with the calculator in radian mode, and round only at the end."
>}}

{{< multiplechoice
  question="Find the points at which the polar curve $r^2=4\cos(2\theta)$ has a horizontal tangent line. Choose the complete list."
  answer="$\left(\pm\sqrt{2},\tfrac{\pi}{6}\right),\ \left(\pm\sqrt{2},-\tfrac{\pi}{6}\right)$"
  hint="Differentiate $r^2=4\cos(2\theta)$ implicitly to find $\tfrac{dr}{d\theta},$ set $\tfrac{dy}{d\theta}=0,$ and use the symmetry of the curve."
>}}
$\left(\pm2,\tfrac{\pi}{6}\right)$
$\left(\pm\sqrt{2},\tfrac{\pi}{6}\right)$
$\left(\pm2,\tfrac{\pi}{6}\right),\ \left(\pm2,-\tfrac{\pi}{6}\right)$
$\left(\pm\sqrt{2},\tfrac{\pi}{6}\right),\ \left(\pm\sqrt{2},-\tfrac{\pi}{6}\right)$
{{< /multiplechoice >}}

{{< fillin
  question="For the cardioid $r=1+\sin\theta,$ find the points at which the curve has a horizontal tangent line. Enter the value(s) of $\theta$ in $[0,2\pi)$ at which the tangent line is horizontal. Where $\tfrac{dx}{d\theta}$ and $\tfrac{dy}{d\theta}$ are both zero, the tangent line is the one the limit of $\tfrac{dy}{dx}$ gives."
  answer="\frac{\pi}{2},\frac{7\pi}{6},\frac{11\pi}{6}"
  answerMode="unordered"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{2},\tfrac{7\pi}{6},\tfrac{11\pi}{6}$"
  hint="Solve $\tfrac{dy}{d\theta}=0.$ At any solution where $\tfrac{dx}{d\theta}$ is zero too, decide from the limit of $\tfrac{dy}{dx}$ there."
>}}

{{< fillin
  question="For the cardioid $r=1+\sin\theta,$ find the points at which the curve has a vertical tangent line. Enter the value(s) of $\theta$ in $[0,2\pi)$ at which the tangent line is vertical. Where $\tfrac{dx}{d\theta}$ and $\tfrac{dy}{d\theta}$ are both zero, the tangent line is the one the limit of $\tfrac{dy}{dx}$ gives."
  answer="\frac{\pi}{6},\frac{5\pi}{6},\frac{3\pi}{2}"
  answerMode="unordered"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{6},\tfrac{5\pi}{6},$ and $\tfrac{3\pi}{2}$ (the pole)"
  hint="Solve $\tfrac{dx}{d\theta}=0.$ At any solution where $\tfrac{dy}{d\theta}$ is zero too, decide from the limit of $\tfrac{dy}{dx}$ there."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 1.4: Area and Arc Length in Polar Coordinates](https://openstax.org/books/calculus-volume-3/pages/1-4-area-and-arc-length-in-polar-coordinates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The four source figures are recreated as apfigure specs, drawn in one color, with fractions and exponents in the labels set on one line; the sentence that tells the circle and the cardioid apart by their colors names the curves alone. In the graph of the partition each sector’s arc is drawn from its second ray, with a note. The equation of the circle is corrected in that sentence, with a note. Theorem, example, and equation numbers are dropped, and cross-references to numbered equations, figures, and examples are reworded to name the thing or point to it in place, in the hints to the checkpoints too. Each checkpoint is an interactive component that asks for the exact value. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem, with a note on the form of the answer, a rounding instruction where the answer is rounded, and the [T] technology marker dropped; the practice hints were written for this page. The exercises that ask for a definite integral are multiple choice, and so are the exercises on the slope at a given point of a curve, each of which offers “undefined” among its options. The exercises on slopes and tangent lines stand with those on arc length, under one line that carries their shared definitions of $x$ and $y.$ The exercise on $r=4\cos(2\theta)$ is asked separately at each of the two tips the source’s answer names. The printed answer to the exercise on $r=2\theta$ is corrected, with a note. The exercise on $r^2=4\cos(2\theta)$ asks only for the horizontal tangent lines, the ones the source’s answer gives, and the one on the tangent lines of $r=1+\sin\theta$ asks for the angles, horizontal and vertical separately. The exercises on one petal of $r=3\cos(2\theta)$ and on the length of $r=3\sin\theta$ are left out, since the worked example on the rose and the last checkpoint already answer them. The exercises the source leaves without an answer are not included.</small>
