---
title: "Physical Applications"
description: >-
  Mass from a linear or radial density function, the work done by a variable
  force and in pumping a liquid, and the hydrostatic force on a submerged
  plate — adapted from OpenStax Calculus Volume 2, Section 2.5.
source_section: "2.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the mass of a one-dimensional object from its linear density function.
- Determine the mass of a two-dimensional circular object from its radial density function.
- Calculate the work done by a variable force acting along a line.
- Calculate the work done in pumping a liquid from one height to another.
- Find the hydrostatic force against a submerged vertical plate.
{{< /callout >}}

In this section, we examine some physical applications of integration. Let’s begin with a look at calculating mass from a density function. We then turn our attention to work, and close the section with a study of hydrostatic force.

## Mass and Density

We can use integration to develop a formula for calculating mass based on a density function. First we consider a thin rod or wire. Orient the rod so it aligns with the $x$-axis, with the left end of the rod at $x=a$ and the right end of the rod at $x=b$ (see the following figure). Note that although we depict the rod with some thickness in the figures, for mathematical purposes we assume the rod is thin enough to be treated as a one-dimensional object.

{{< apfigure kind="graph" >}}
{"xMin":-1.6,"xMax":7.6,"yMin":-2.6,"yMax":2.6,"unit":30,"grid":false,"tickLabels":false,"xTickOffset":10,"xMarks":[{"at":1.0,"label":"a"},{"at":6.1,"label":"b"}],"segments":[{"from":[1.0,0.26],"to":[6.1,0.26]},{"from":[1.0,-0.26],"to":[6.1,-0.26]}],"circles":[{"at":[1.0,0],"rx":0.08,"ry":0.26,"from":90,"to":270},{"at":[6.1,0],"rx":0.08,"ry":0.26,"from":0,"to":360}],"areas":[{"top":{"circle":{"at":[1.0,0],"rx":0.08,"ry":0.26,"arc":"upper"}},"bottom":{"circle":{"at":[1.0,0],"rx":0.08,"ry":0.26,"arc":"lower"}},"from":0.92,"to":1.0},{"top":0.26,"bottom":-0.26,"from":1.0,"to":6.1}],"xAxisDashed":[[0.92,6.18]],"ariaLabel":"The x- and y-axes with a thin rod lying along the x-axis, drawn as a long narrow cylinder from x = a to x = b. The x-axis is dashed where it runs inside the rod."}
{{< /apfigure >}}

*We can calculate the mass of a thin rod oriented along the $x$-axis by integrating its density function.*

If the rod has constant density $\rho,$ given in terms of mass per unit length, then the mass of the rod is just the product of the density and the length of the rod: $(b-a)\rho.$ If the density of the rod is not constant, however, the problem becomes a little more challenging. When the density of the rod varies from point to point, we use a linear **density function**, $\rho(x),$ to denote the density of the rod at any point, $x.$ Let $\rho(x)$ be an integrable linear density function. Now, for $i=0,1,2,\ldots,n$ let $P=\{x_i\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2,\ldots,n$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ The following figure shows a representative segment of the rod.

{{< apfigure kind="graph" >}}
{"xMin":-1.6,"xMax":7.6,"yMin":-2.6,"yMax":2.6,"unit":30,"grid":false,"tickLabels":false,"xTickOffset":10,"xMarks":[{"at":1.0,"label":"a"},{"at":6.1,"label":"b"}],"segments":[{"from":[1.0,0.26],"to":[6.1,0.26]},{"from":[1.0,-0.26],"to":[6.1,-0.26]},{"from":[3.04,0.26],"to":[3.04,1.12],"dashed":true},{"from":[3.55,0.26],"to":[3.55,1.12],"dashed":true}],"circles":[{"at":[1.0,0],"rx":0.08,"ry":0.26,"from":90,"to":270},{"at":[6.1,0],"rx":0.08,"ry":0.26,"from":0,"to":360},{"at":[1.51,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[2.02,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[2.53,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[3.04,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[3.55,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[4.06,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[4.57,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[5.08,0],"rx":0.08,"ry":0.26,"from":-90,"to":90},{"at":[5.59,0],"rx":0.08,"ry":0.26,"from":-90,"to":90}],"areas":[{"top":{"circle":{"at":[1.0,0],"rx":0.08,"ry":0.26,"arc":"upper"}},"bottom":{"circle":{"at":[1.0,0],"rx":0.08,"ry":0.26,"arc":"lower"}},"from":0.92,"to":1.0},{"top":0.26,"bottom":-0.26,"from":1.0,"to":6.1},{"top":0.26,"bottom":-0.26,"from":3.04,"to":3.55}],"xAxisDashed":[[0.92,6.18]],"texts":[{"at":[2.98,1.3],"text":"xᵢ₋₁","italic":true,"anchor":"end"},{"at":[3.43,1.3],"text":"xᵢ","italic":true}],"ariaLabel":"The same rod from x = a to x = b, divided by curved lines into ten equal segments. The fifth segment from the left is shaded darker; dashed lines rise from its left and right ends to the labels x sub i minus 1 and x sub i."}
{{< /apfigure >}}

*A representative segment of the rod.*

The mass $m_i$ of the segment of the rod from $x_{i-1}$ to $x_i$ is approximated by

$$m_i\approx\rho(x_i^*)(x_i-x_{i-1})=\rho(x_i^*)\,\Delta x.$$

Adding the masses of all the segments gives us an approximation for the mass of the entire rod:

$$m=\sum_{i=1}^n m_i\approx\sum_{i=1}^n\rho(x_i^*)\,\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to\infty,$ we get an expression for the exact mass of the rod:

$$m=\lim_{n\to\infty}\sum_{i=1}^n\rho(x_i^*)\,\Delta x=\int_a^b\rho(x)\,dx.$$

We state this result in the following theorem.

{{< callout type="info" >}}
**Mass–Density Formula of a One-Dimensional Object**

Given a thin rod oriented along the $x$-axis over the interval $[a,b],$ let $\rho(x)$ denote a linear density function giving the density of the rod at a point $x$ in the interval. Then the mass of the rod is given by

$$m=\int_a^b\rho(x)\,dx.$$
{{< /callout >}}

We apply this theorem in the next example.

### Example: Calculating Mass from Linear Density

Consider a thin rod oriented on the $x$-axis over the interval $[\pi/2,\pi].$ If the density of the rod is given by $\rho(x)=\sin x,$ what is the mass of the rod?

**Solution**

Applying the mass–density formula directly, we have

$$m=\int_a^b\rho(x)\,dx=\int_{\pi/2}^{\pi}\sin x\,dx=-\cos x\Big|_{\pi/2}^{\pi}=1.$$

{{< fillin
  question="Consider a thin rod oriented on the $x$-axis over the interval $[1,3].$ If the density of the rod is given by $\rho(x)=2x^2+3,$ what is the mass of the rod? Enter the exact value."
  answer="\frac{70}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{70}{3}$"
  hint="Use the process from the previous example."
>}}

We now extend this concept to find the mass of a two-dimensional disk of radius $r.$ As with the rod we looked at in the one-dimensional case, here we assume the disk is thin enough that, for mathematical purposes, we can treat it as a two-dimensional object. We assume the density is given in terms of mass per unit area (called *area density*), and further assume the density varies only along the disk’s radius (called *radial density*). We orient the disk in the $xy$-plane, with the center at the origin. Then, the density of the disk can be treated as a function of $x,$ denoted $\rho(x).$ We assume $\rho(x)$ is integrable. Because density is a function of $x,$ we partition the interval $[0,r]$ along the $x$-axis. For $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of the interval $[0,r],$ and for $i=1,2,\ldots,n,$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ Now, use the partition to break up the disk into thin (two-dimensional) washers. A disk and a representative washer are depicted in the following figure.

{{< apfigure kind="figure" >}}
{"unit":30,"circles":[{"at":[0,0],"r":3.68}],"segments":[{"from":[0,0],"to":[2.62,2.584]},{"from":[0,0],"to":[4.84,0.0],"arrow":true}],"texts":[{"at":[0.84,1.34],"text":"r","italic":true},{"at":[-0.16,-0.44],"text":"0"},{"at":[4.64,-0.44],"text":"x","italic":true},{"at":[0.0,-4.8],"text":"(a)","anchor":"middle"}],"ariaLabel":"Panel (a): a thin disk drawn as a circle of radius r centered at 0, with a radius drawn up and to the right and the positive x-axis running from the center out past the rim."}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"unit":30,"circles":[{"at":[0,0],"r":1.5},{"at":[0,0],"r":2.1}],"segments":[{"from":[0,0],"to":[4.96,0.0],"arrow":true},{"from":[1.5,0],"to":[1.5,2.9],"dashed":true},{"from":[2.1,0],"to":[2.1,2.9],"dashed":true},{"from":[1.5,0],"to":[1.5,-3.44]},{"from":[2.1,0],"to":[2.1,-3.44]},{"from":[0.4,-3.34],"to":[1.5,-3.34],"arrow":true},{"from":[3.2,-3.34],"to":[2.1,-3.34],"arrow":true}],"texts":[{"at":[1.42,3.2],"text":"xᵢ₋₁","italic":true,"anchor":"end"},{"at":[2.18,3.2],"text":"xᵢ","italic":true},{"at":[-0.14,-0.44],"text":"0"},{"at":[4.76,-0.44],"text":"x","italic":true},{"at":[1.8,-3.84],"text":"Δx","italic":true,"anchor":"middle"},{"at":[1.5,-4.8],"text":"(b)","anchor":"middle"}],"ariaLabel":"Panel (b): a representative washer, two concentric circles centered at 0 with the positive x-axis running out from the center. Dashed lines rise from the axis where it crosses the inner circle, labeled x sub i minus 1, and the outer circle, labeled x sub i; below the axis two arrows point inward at the same two places, marking the washer's width, delta x."}
{{< /apfigure >}}

*(a) A thin disk in the $xy$-plane. (b) A representative washer.*

We now approximate the density and area of the washer to calculate an approximate mass, $m_i.$ Note that the area of the washer is given by

$$\begin{aligned}A_i&=\pi(x_i)^2-\pi(x_{i-1})^2\\[4pt]&=\pi\left[x_i^2-x_{i-1}^2\right]\\[4pt]&=\pi(x_i+x_{i-1})(x_i-x_{i-1})\\[4pt]&=\pi(x_i+x_{i-1})\,\Delta x.\end{aligned}$$

You may recall that we had an expression similar to this when we were computing volumes by shells. As we did there, we use $x_i^*\approx(x_i+x_{i-1})/2$ to approximate the average radius of the washer. We obtain

$$A_i=\pi(x_i+x_{i-1})\,\Delta x\approx2\pi x_i^*\,\Delta x.$$

Using $\rho(x_i^*)$ to approximate the density of the washer, we approximate the mass of the washer by

$$m_i\approx2\pi x_i^*\rho(x_i^*)\,\Delta x.$$

Adding up the masses of the washers, we see the mass $m$ of the entire disk is approximated by

$$m=\sum_{i=1}^n m_i\approx\sum_{i=1}^n2\pi x_i^*\rho(x_i^*)\,\Delta x.$$

We again recognize this as a Riemann sum, and take the limit as $n\to\infty.$ This gives us

$$m=\lim_{n\to\infty}\sum_{i=1}^n2\pi x_i^*\rho(x_i^*)\,\Delta x=\int_0^r2\pi x\rho(x)\,dx.$$

We summarize these findings in the following theorem.

{{< callout type="info" >}}
**Mass–Density Formula of a Circular Object**

Let $\rho(x)$ be an integrable function representing the radial density of a disk of radius $r.$ Then the mass of the disk is given by

$$m=\int_0^r2\pi x\rho(x)\,dx.$$
{{< /callout >}}

### Example: Calculating Mass from Radial Density

Let $\rho(x)=\sqrt{x}$ represent the radial density of a disk. Calculate the mass of a disk of radius $4.$

**Solution**

Applying the formula, we find

$$\begin{aligned}m&=\int_0^r2\pi x\rho(x)\,dx\\[4pt]&=\int_0^42\pi x\sqrt{x}\,dx=2\pi\int_0^4x^{3/2}\,dx\\[4pt]&=2\pi\tfrac{2}{5}x^{5/2}\Big|_0^4=\tfrac{4\pi}{5}[32]=\tfrac{128\pi}{5}.\end{aligned}$$

{{< fillin
  question="Let $\rho(x)=3x+2$ represent the radial density of a disk. Calculate the mass of a disk of radius $2.$ Enter the exact value."
  answer="24\pi"
  answerForm="single-term"
  answerDisplay="$24\pi$"
  hint="Use the process from the previous example."
>}}

## Work Done by a Force

We now consider work. In physics, work is related to force, which is often intuitively defined as a push or pull on an object. When a force moves an object, we say the force does work on the object. In other words, work can be thought of as the amount of energy it takes to move an object. According to physics, when we have a constant force, work can be expressed as the product of force and distance.

In the English system, the unit of force is the pound and the unit of distance is the foot, so work is given in foot-pounds. In the metric system, kilograms and meters are used. One newton is the force needed to accelerate $1$ kilogram of mass at the rate of $1$ m/sec². Thus, the most common unit of work is the newton-meter. This same unit is also called the *joule*. Both are defined as kilograms times meters squared over seconds squared $(\text{kg}\cdot\text{m}^2/\text{s}^2).$

When we have a constant force, things are pretty easy. It is rare, however, for a force to be constant. The work done to compress (or elongate) a spring, for example, varies depending on how far the spring has already been compressed (or stretched). We look at springs in more detail later in this section.

Suppose we have a variable force $F(x)$ that moves an object in a positive direction along the $x$-axis from point $a$ to point $b.$ To calculate the work done, we partition the interval $[a,b]$ and estimate the work done over each subinterval. So, for $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2,\ldots,n,$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ To calculate the work done to move an object from point $x_{i-1}$ to point $x_i,$ we assume the force is roughly constant over the interval, and use $F(x_i^*)$ to approximate the force. The work done over the interval $[x_{i-1},x_i],$ then, is given by

$$W_i\approx F(x_i^*)(x_i-x_{i-1})=F(x_i^*)\,\Delta x.$$

Therefore, the work done over the interval $[a,b]$ is approximately

$$W=\sum_{i=1}^nW_i\approx\sum_{i=1}^nF(x_i^*)\,\Delta x.$$

Taking the limit of this expression as $n\to\infty$ gives us the exact value for work:

$$W=\lim_{n\to\infty}\sum_{i=1}^nF(x_i^*)\,\Delta x=\int_a^bF(x)\,dx.$$

Thus, we can define work as follows.

{{< callout type="info" >}}
**Definition.** If a variable force $F(x)$ moves an object in a positive direction along the $x$-axis from point $a$ to point $b,$ then the **work** done on the object is

$$W=\int_a^bF(x)\,dx.$$
{{< /callout >}}

Note that if $F$ is constant, the integral evaluates to $F\cdot(b-a)=F\cdot d,$ which is the formula we stated at the beginning of this section.

Now let’s look at the specific example of the work done to compress or elongate a spring. Consider a block attached to a horizontal spring. The block moves back and forth as the spring stretches and compresses. Although in the real world we would have to account for the force of friction between the block and the surface on which it is resting, we ignore friction here and assume the block is resting on a frictionless surface. When the spring is at its natural length (at rest), the system is said to be at equilibrium. In this state, the spring is neither elongated nor compressed, and in this equilibrium position the block does not move until some force is introduced. We orient the system such that $x=0$ corresponds to the equilibrium position (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":30,"polygons":[{"points":[[-3.44,9.32],[-3.16,9.32],[-3.16,7.38],[-3.44,7.38]],"fill":true},{"points":[[-3.44,5.42],[-3.16,5.42],[-3.16,3.46],[-3.44,3.46]],"fill":true},{"points":[[-3.44,1.5],[-3.16,1.5],[-3.16,-0.44],[-3.44,-0.44]],"fill":true},{"points":[[0.02,8.78],[0.96,8.78],[0.96,7.84],[0.02,7.84]],"fill":true},{"points":[[-1.28,4.86],[-0.3,4.86],[-0.3,3.9],[-1.28,3.9]],"fill":true},{"points":[[2.3,0.98],[3.28,0.98],[3.28,0.0],[2.3,0.0]],"fill":true}],"segments":[{"from":[0.0,11.54],"to":[0.0,-1.36]},{"from":[-3.16,7.84],"to":[8.3,7.84],"arrow":true},{"from":[-3.16,3.9],"to":[8.3,3.9],"arrow":true},{"from":[-3.16,0.0],"to":[8.3,0.0],"arrow":true},{"from":[-3.16,8.34],"to":[-2.86,8.34]},{"from":[-2.86,8.34],"to":[-2.755,8.7]},{"from":[-2.755,8.7],"to":[-2.545,7.98]},{"from":[-2.545,7.98],"to":[-2.335,8.7]},{"from":[-2.335,8.7],"to":[-2.125,7.98]},{"from":[-2.125,7.98],"to":[-1.915,8.7]},{"from":[-1.915,8.7],"to":[-1.705,7.98]},{"from":[-1.705,7.98],"to":[-1.495,8.7]},{"from":[-1.495,8.7],"to":[-1.285,7.98]},{"from":[-1.285,7.98],"to":[-1.075,8.7]},{"from":[-1.075,8.7],"to":[-0.865,7.98]},{"from":[-0.865,7.98],"to":[-0.655,8.7]},{"from":[-0.655,8.7],"to":[-0.445,7.98]},{"from":[-0.445,7.98],"to":[-0.34,8.34]},{"from":[-0.34,8.34],"to":[0.0,8.34]},{"from":[-3.16,4.44],"to":[-2.9,4.44]},{"from":[-2.9,4.44],"to":[-2.846,4.8]},{"from":[-2.846,4.8],"to":[-2.737,4.08]},{"from":[-2.737,4.08],"to":[-2.629,4.8]},{"from":[-2.629,4.8],"to":[-2.521,4.08]},{"from":[-2.521,4.08],"to":[-2.413,4.8]},{"from":[-2.413,4.8],"to":[-2.304,4.08]},{"from":[-2.304,4.08],"to":[-2.196,4.8]},{"from":[-2.196,4.8],"to":[-2.087,4.08]},{"from":[-2.087,4.08],"to":[-1.979,4.8]},{"from":[-1.979,4.8],"to":[-1.871,4.08]},{"from":[-1.871,4.08],"to":[-1.762,4.8]},{"from":[-1.762,4.8],"to":[-1.654,4.08]},{"from":[-1.654,4.08],"to":[-1.6,4.44]},{"from":[-1.6,4.44],"to":[-1.28,4.44]},{"from":[-3.16,0.48],"to":[-2.9,0.48]},{"from":[-2.9,0.48],"to":[-2.694,0.9]},{"from":[-2.694,0.9],"to":[-2.283,0.06]},{"from":[-2.283,0.06],"to":[-1.871,0.9]},{"from":[-1.871,0.9],"to":[-1.459,0.06]},{"from":[-1.459,0.06],"to":[-1.048,0.9]},{"from":[-1.048,0.9],"to":[-0.636,0.06]},{"from":[-0.636,0.06],"to":[-0.224,0.9]},{"from":[-0.224,0.9],"to":[0.188,0.06]},{"from":[0.188,0.06],"to":[0.599,0.9]},{"from":[0.599,0.9],"to":[1.011,0.06]},{"from":[1.011,0.06],"to":[1.423,0.9]},{"from":[1.423,0.9],"to":[1.834,0.06]},{"from":[1.834,0.06],"to":[2.04,0.48]},{"from":[2.04,0.48],"to":[2.3,0.48]},{"from":[0.0,5.8],"to":[-1.28,5.8],"arrow":true},{"from":[-1.28,6.38],"to":[-1.28,4.86]},{"from":[0.0,1.9],"to":[2.3,1.9],"arrow":true},{"from":[2.3,2.48],"to":[2.3,0.98]}],"texts":[{"at":[8.0,7.34],"text":"x","italic":true},{"at":[8.0,3.4],"text":"x","italic":true},{"at":[8.0,-0.5],"text":"x","italic":true},{"at":[0.44,10.0],"text":"x = 0","italic":true},{"at":[0.44,5.68],"text":"x < 0","italic":true},{"at":[0.44,2.32],"text":"x > 0","italic":true},{"at":[4.44,8.04],"text":"Equilibrium"},{"at":[4.26,4.12],"text":"Compressed"},{"at":[4.56,0.8],"text":"Elongated"},{"at":[4.5,0.28],"text":"(Stretched)"}],"ariaLabel":"Three drawings of a block attached by a horizontal spring to a wall on the left, each above its own x-axis, with one vertical line through all three at x = 0. Equilibrium: the block's left face is at x = 0. Compressed: the spring is shorter, the block's left face is left of the line, and an arrow from the line to it is labeled x < 0. Elongated (stretched): the spring is longer, the block is right of the line, and an arrow from the line to it is labeled x > 0."}
{{< /apfigure >}}

*A block attached to a horizontal spring at equilibrium, compressed, and elongated.*

According to **Hooke’s law**, the force required to compress or stretch a spring from an equilibrium position is given by $F(x)=kx,$ for some constant $k.$ The value of $k$ depends on the physical characteristics of the spring. The constant $k$ is called the *spring constant* and is always positive. We can use this information to calculate the work done to compress or elongate a spring, as shown in the following example.

### Example: The Work Required to Stretch or Compress a Spring

Suppose it takes a force of $10$ N (in the negative direction) to compress a spring $0.2$ m from the equilibrium position. How much work is done to stretch the spring $0.5$ m from the equilibrium position?

**Solution**

First find the spring constant, $k.$ When $x=-0.2,$ we know $F(x)=-10,$ so

$$\begin{aligned}F(x)&=kx\\[4pt]-10&=k(-0.2)\\[4pt]k&=50\end{aligned}$$

and $F(x)=50x.$ Then, to calculate work, we integrate the force function, obtaining

$$W=\int_a^bF(x)\,dx=\int_0^{0.5}50x\,dx=25x^2\Big|_0^{0.5}=6.25.$$

The work done to stretch the spring is $6.25$ J.

{{< fillin
  question="Suppose it takes a force of $8$ lb to stretch a spring $6$ in. from the equilibrium position. How much work is done to stretch the spring $1$ ft from the equilibrium position? Enter the work in foot-pounds."
  answer="8"
  answerForm="decimal"
  answerDisplay="$8$ ft-lb"
  hint="Use the process from the previous example. Be careful with units."
>}}

## Work Done in Pumping

Consider the work done to pump water (or some other liquid) out of a tank. Pumping problems are a little more complicated than spring problems because many of the calculations depend on the shape and size of the tank. In addition, instead of being concerned about the work done to move a single mass, we are looking at the work done to move a volume of water, and it takes more work to move the water from the bottom of the tank than it does to move the water from the top of the tank.

We examine the process in the context of a cylindrical tank, then look at a couple of examples using tanks of different shapes. Assume a cylindrical tank of radius $4$ m and height $10$ m is filled to a depth of 8 m. How much work does it take to pump all the water over the top edge of the tank?

The first thing we need to do is define a frame of reference. We let $x$ represent the vertical distance below the top of the tank. That is, we orient the $x$-axis vertically, with the origin at the top of the tank and the downward direction being positive (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":25,"polygons":[{"points":[[4.0,8.0],[3.995,8.054],[3.978,8.108],[3.951,8.161],[3.913,8.214],[3.864,8.267],[3.804,8.318],[3.734,8.369],[3.654,8.419],[3.564,8.468],[3.464,8.515],[3.355,8.561],[3.236,8.605],[3.109,8.648],[2.973,8.689],[2.828,8.728],[2.677,8.765],[2.517,8.8],[2.351,8.833],[2.179,8.864],[2.0,8.892],[1.816,8.918],[1.627,8.941],[1.433,8.962],[1.236,8.98],[1.035,8.995],[0.832,9.007],[0.626,9.017],[0.418,9.024],[0.209,9.029],[0.0,9.03],[-0.209,9.029],[-0.418,9.024],[-0.626,9.017],[-0.832,9.007],[-1.035,8.995],[-1.236,8.98],[-1.433,8.962],[-1.627,8.941],[-1.816,8.918],[-2.0,8.892],[-2.179,8.864],[-2.351,8.833],[-2.517,8.8],[-2.677,8.765],[-2.828,8.728],[-2.973,8.689],[-3.109,8.648],[-3.236,8.605],[-3.355,8.561],[-3.464,8.515],[-3.564,8.468],[-3.654,8.419],[-3.734,8.369],[-3.804,8.318],[-3.864,8.267],[-3.913,8.214],[-3.951,8.161],[-3.978,8.108],[-3.995,8.054],[-4.0,8.0],[-4.0,0.0],[-3.995,-0.054],[-3.978,-0.108],[-3.951,-0.161],[-3.913,-0.214],[-3.864,-0.267],[-3.804,-0.318],[-3.734,-0.369],[-3.654,-0.419],[-3.564,-0.468],[-3.464,-0.515],[-3.355,-0.561],[-3.236,-0.605],[-3.109,-0.648],[-2.973,-0.689],[-2.828,-0.728],[-2.677,-0.765],[-2.517,-0.8],[-2.351,-0.833],[-2.179,-0.864],[-2.0,-0.892],[-1.816,-0.918],[-1.627,-0.941],[-1.433,-0.962],[-1.236,-0.98],[-1.035,-0.995],[-0.832,-1.007],[-0.626,-1.017],[-0.418,-1.024],[-0.209,-1.029],[-0.0,-1.03],[0.209,-1.029],[0.418,-1.024],[0.626,-1.017],[0.832,-1.007],[1.035,-0.995],[1.236,-0.98],[1.433,-0.962],[1.627,-0.941],[1.816,-0.918],[2.0,-0.892],[2.179,-0.864],[2.351,-0.833],[2.517,-0.8],[2.677,-0.765],[2.828,-0.728],[2.973,-0.689],[3.109,-0.648],[3.236,-0.605],[3.355,-0.561],[3.464,-0.515],[3.564,-0.468],[3.654,-0.419],[3.734,-0.369],[3.804,-0.318],[3.864,-0.267],[3.913,-0.214],[3.951,-0.161],[3.978,-0.108],[3.995,-0.054],[4.0,-0.0]],"fill":true},{"points":[[4.0,10.0],[3.995,10.054],[3.978,10.108],[3.951,10.161],[3.913,10.214],[3.864,10.267],[3.804,10.318],[3.734,10.369],[3.654,10.419],[3.564,10.468],[3.464,10.515],[3.355,10.561],[3.236,10.605],[3.109,10.648],[2.973,10.689],[2.828,10.728],[2.677,10.765],[2.517,10.8],[2.351,10.833],[2.179,10.864],[2.0,10.892],[1.816,10.918],[1.627,10.941],[1.433,10.962],[1.236,10.98],[1.035,10.995],[0.832,11.007],[0.626,11.017],[0.418,11.024],[0.209,11.029],[0.0,11.03],[-0.209,11.029],[-0.418,11.024],[-0.626,11.017],[-0.832,11.007],[-1.035,10.995],[-1.236,10.98],[-1.433,10.962],[-1.627,10.941],[-1.816,10.918],[-2.0,10.892],[-2.179,10.864],[-2.351,10.833],[-2.517,10.8],[-2.677,10.765],[-2.828,10.728],[-2.973,10.689],[-3.109,10.648],[-3.236,10.605],[-3.355,10.561],[-3.464,10.515],[-3.564,10.468],[-3.654,10.419],[-3.734,10.369],[-3.804,10.318],[-3.864,10.267],[-3.913,10.214],[-3.951,10.161],[-3.978,10.108],[-3.995,10.054],[-4.0,10.0],[-3.995,9.946],[-3.978,9.892],[-3.951,9.839],[-3.913,9.786],[-3.864,9.733],[-3.804,9.682],[-3.734,9.631],[-3.654,9.581],[-3.564,9.532],[-3.464,9.485],[-3.355,9.439],[-3.236,9.395],[-3.109,9.352],[-2.973,9.311],[-2.828,9.272],[-2.677,9.235],[-2.517,9.2],[-2.351,9.167],[-2.179,9.136],[-2.0,9.108],[-1.816,9.082],[-1.627,9.059],[-1.433,9.038],[-1.236,9.02],[-1.035,9.005],[-0.832,8.993],[-0.626,8.983],[-0.418,8.976],[-0.209,8.971],[-0.0,8.97],[0.209,8.971],[0.418,8.976],[0.626,8.983],[0.832,8.993],[1.035,9.005],[1.236,9.02],[1.433,9.038],[1.627,9.059],[1.816,9.082],[2.0,9.108],[2.179,9.136],[2.351,9.167],[2.517,9.2],[2.677,9.235],[2.828,9.272],[2.973,9.311],[3.109,9.352],[3.236,9.395],[3.355,9.439],[3.464,9.485],[3.564,9.532],[3.654,9.581],[3.734,9.631],[3.804,9.682],[3.864,9.733],[3.913,9.786],[3.951,9.839],[3.978,9.892],[3.995,9.946]]}],"segments":[{"from":[-4.0,8.0],"to":[-3.995,7.946]},{"from":[-3.995,7.946],"to":[-3.978,7.892]},{"from":[-3.978,7.892],"to":[-3.951,7.839]},{"from":[-3.951,7.839],"to":[-3.913,7.786]},{"from":[-3.913,7.786],"to":[-3.864,7.733]},{"from":[-3.864,7.733],"to":[-3.804,7.682]},{"from":[-3.804,7.682],"to":[-3.734,7.631]},{"from":[-3.734,7.631],"to":[-3.654,7.581]},{"from":[-3.654,7.581],"to":[-3.564,7.532]},{"from":[-3.564,7.532],"to":[-3.464,7.485]},{"from":[-3.464,7.485],"to":[-3.355,7.439]},{"from":[-3.355,7.439],"to":[-3.236,7.395]},{"from":[-3.236,7.395],"to":[-3.109,7.352]},{"from":[-3.109,7.352],"to":[-2.973,7.311]},{"from":[-2.973,7.311],"to":[-2.828,7.272]},{"from":[-2.828,7.272],"to":[-2.677,7.235]},{"from":[-2.677,7.235],"to":[-2.517,7.2]},{"from":[-2.517,7.2],"to":[-2.351,7.167]},{"from":[-2.351,7.167],"to":[-2.179,7.136]},{"from":[-2.179,7.136],"to":[-2.0,7.108]},{"from":[-2.0,7.108],"to":[-1.816,7.082]},{"from":[-1.816,7.082],"to":[-1.627,7.059]},{"from":[-1.627,7.059],"to":[-1.433,7.038]},{"from":[-1.433,7.038],"to":[-1.236,7.02]},{"from":[-1.236,7.02],"to":[-1.035,7.005]},{"from":[-1.035,7.005],"to":[-0.832,6.993]},{"from":[-0.832,6.993],"to":[-0.626,6.983]},{"from":[-0.626,6.983],"to":[-0.418,6.976]},{"from":[-0.418,6.976],"to":[-0.209,6.971]},{"from":[-0.209,6.971],"to":[-0.0,6.97]},{"from":[-0.0,6.97],"to":[0.209,6.971]},{"from":[0.209,6.971],"to":[0.418,6.976]},{"from":[0.418,6.976],"to":[0.626,6.983]},{"from":[0.626,6.983],"to":[0.832,6.993]},{"from":[0.832,6.993],"to":[1.035,7.005]},{"from":[1.035,7.005],"to":[1.236,7.02]},{"from":[1.236,7.02],"to":[1.433,7.038]},{"from":[1.433,7.038],"to":[1.627,7.059]},{"from":[1.627,7.059],"to":[1.816,7.082]},{"from":[1.816,7.082],"to":[2.0,7.108]},{"from":[2.0,7.108],"to":[2.179,7.136]},{"from":[2.179,7.136],"to":[2.351,7.167]},{"from":[2.351,7.167],"to":[2.517,7.2]},{"from":[2.517,7.2],"to":[2.677,7.235]},{"from":[2.677,7.235],"to":[2.828,7.272]},{"from":[2.828,7.272],"to":[2.973,7.311]},{"from":[2.973,7.311],"to":[3.109,7.352]},{"from":[3.109,7.352],"to":[3.236,7.395]},{"from":[3.236,7.395],"to":[3.355,7.439]},{"from":[3.355,7.439],"to":[3.464,7.485]},{"from":[3.464,7.485],"to":[3.564,7.532]},{"from":[3.564,7.532],"to":[3.654,7.581]},{"from":[3.654,7.581],"to":[3.734,7.631]},{"from":[3.734,7.631],"to":[3.804,7.682]},{"from":[3.804,7.682],"to":[3.864,7.733]},{"from":[3.864,7.733],"to":[3.913,7.786]},{"from":[3.913,7.786],"to":[3.951,7.839]},{"from":[3.951,7.839],"to":[3.978,7.892]},{"from":[3.978,7.892],"to":[3.995,7.946]},{"from":[3.995,7.946],"to":[4.0,8.0]},{"from":[-4.0,0],"to":[-4.0,10.0]},{"from":[4.0,0],"to":[4.0,10.0]},{"from":[0,10],"to":[-0.012,10.477]},{"from":[-0.012,10.239],"to":[3.998,10.239],"arrow":"both","gapTexts":true},{"from":[4,10],"to":[9.582,10.0]},{"from":[4,0],"to":[7.315,0.0]},{"from":[4,8],"to":[5.644,7.995]},{"from":[6.408,10.0],"to":[6.408,0.0],"arrow":"both","gapTexts":true},{"from":[4.809,7.995],"to":[4.809,0.0],"arrow":"both","gapTexts":true},{"from":[7.936,10.0],"to":[7.936,2.649],"arrow":true}],"texts":[{"at":[1.993,10.239],"text":"4 m","anchor":"middle","dy":5},{"at":[9.821,10.0],"text":"x = 0","italic":true,"dy":5},{"at":[6.408,4.988],"text":"10 m","anchor":"middle","dy":5},{"at":[4.809,3.962],"text":"8 m","anchor":"middle","dy":5},{"at":[8.15,2.721],"text":"x","italic":true}],"ariaLabel":"An upright cylindrical tank, open at the top, of radius 4 m and height 10 m, filled with water to a depth of 8 m; the water is shaded. A horizontal line from the top rim is labeled x = 0, and beside the tank an arrow labeled x points down from it. Dimension lines mark the radius, 4 m, the height of the tank, 10 m, and the depth of the water, 8 m."}
{{< /apfigure >}}

*How much work is needed to empty a tank partially filled with water?*

Using this coordinate system, the water extends from $x=2$ to $x=10.$ Therefore, we partition the interval $[2,10]$ and look at the work required to lift each individual “layer” of water. So, for $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of the interval $[2,10],$ and for $i=1,2,\ldots,n,$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ The following figure shows a representative layer.

{{< apfigure kind="figure" >}}
{"unit":30,"polygons":[{"points":[[3.2,5.0],[3.196,5.042],[3.182,5.084],[3.161,5.125],[3.13,5.166],[3.091,5.207],[3.043,5.247],[2.987,5.287],[2.923,5.325],[2.851,5.363],[2.771,5.4],[2.684,5.436],[2.589,5.47],[2.487,5.503],[2.378,5.535],[2.263,5.566],[2.141,5.595],[2.014,5.622],[1.881,5.647],[1.743,5.671],[1.6,5.693],[1.453,5.713],[1.302,5.731],[1.147,5.747],[0.989,5.761],[0.828,5.773],[0.665,5.783],[0.501,5.79],[0.334,5.796],[0.167,5.799],[0.0,5.8],[-0.167,5.799],[-0.334,5.796],[-0.501,5.79],[-0.665,5.783],[-0.828,5.773],[-0.989,5.761],[-1.147,5.747],[-1.302,5.731],[-1.453,5.713],[-1.6,5.693],[-1.743,5.671],[-1.881,5.647],[-2.014,5.622],[-2.141,5.595],[-2.263,5.566],[-2.378,5.535],[-2.487,5.503],[-2.589,5.47],[-2.684,5.436],[-2.771,5.4],[-2.851,5.363],[-2.923,5.325],[-2.987,5.287],[-3.043,5.247],[-3.091,5.207],[-3.13,5.166],[-3.161,5.125],[-3.182,5.084],[-3.196,5.042],[-3.2,5.0],[-3.196,4.958],[-3.182,4.916],[-3.161,4.875],[-3.13,4.834],[-3.091,4.793],[-3.043,4.753],[-2.987,4.713],[-2.923,4.675],[-2.851,4.637],[-2.771,4.6],[-2.684,4.564],[-2.589,4.53],[-2.487,4.497],[-2.378,4.465],[-2.263,4.434],[-2.141,4.405],[-2.014,4.378],[-1.881,4.353],[-1.743,4.329],[-1.6,4.307],[-1.453,4.287],[-1.302,4.269],[-1.147,4.253],[-0.989,4.239],[-0.828,4.227],[-0.665,4.217],[-0.501,4.21],[-0.334,4.204],[-0.167,4.201],[-0.0,4.2],[0.167,4.201],[0.334,4.204],[0.501,4.21],[0.665,4.217],[0.828,4.227],[0.989,4.239],[1.147,4.253],[1.302,4.269],[1.453,4.287],[1.6,4.307],[1.743,4.329],[1.881,4.353],[2.014,4.378],[2.141,4.405],[2.263,4.434],[2.378,4.465],[2.487,4.497],[2.589,4.53],[2.684,4.564],[2.771,4.6],[2.851,4.637],[2.923,4.675],[2.987,4.713],[3.043,4.753],[3.091,4.793],[3.13,4.834],[3.161,4.875],[3.182,4.916],[3.196,4.958]]},{"points":[[3.2,2.4],[3.196,2.442],[3.182,2.484],[3.161,2.525],[3.13,2.566],[3.091,2.607],[3.043,2.647],[2.987,2.687],[2.923,2.725],[2.851,2.763],[2.771,2.8],[2.684,2.836],[2.589,2.87],[2.487,2.903],[2.378,2.935],[2.263,2.966],[2.141,2.995],[2.014,3.022],[1.881,3.047],[1.743,3.071],[1.6,3.093],[1.453,3.113],[1.302,3.131],[1.147,3.147],[0.989,3.161],[0.828,3.173],[0.665,3.183],[0.501,3.19],[0.334,3.196],[0.167,3.199],[0.0,3.2],[-0.167,3.199],[-0.334,3.196],[-0.501,3.19],[-0.665,3.183],[-0.828,3.173],[-0.989,3.161],[-1.147,3.147],[-1.302,3.131],[-1.453,3.113],[-1.6,3.093],[-1.743,3.071],[-1.881,3.047],[-2.014,3.022],[-2.141,2.995],[-2.263,2.966],[-2.378,2.935],[-2.487,2.903],[-2.589,2.87],[-2.684,2.836],[-2.771,2.8],[-2.851,2.763],[-2.923,2.725],[-2.987,2.687],[-3.043,2.647],[-3.091,2.607],[-3.13,2.566],[-3.161,2.525],[-3.182,2.484],[-3.196,2.442],[-3.2,2.4],[-3.196,2.358],[-3.182,2.316],[-3.161,2.275],[-3.13,2.234],[-3.091,2.193],[-3.043,2.153],[-2.987,2.113],[-2.923,2.075],[-2.851,2.037],[-2.771,2.0],[-2.684,1.964],[-2.589,1.93],[-2.487,1.897],[-2.378,1.865],[-2.263,1.834],[-2.141,1.805],[-2.014,1.778],[-1.881,1.753],[-1.743,1.729],[-1.6,1.707],[-1.453,1.687],[-1.302,1.669],[-1.147,1.653],[-0.989,1.639],[-0.828,1.627],[-0.665,1.617],[-0.501,1.61],[-0.334,1.604],[-0.167,1.601],[-0.0,1.6],[0.167,1.601],[0.334,1.604],[0.501,1.61],[0.665,1.617],[0.828,1.627],[0.989,1.639],[1.147,1.653],[1.302,1.669],[1.453,1.687],[1.6,1.707],[1.743,1.729],[1.881,1.753],[2.014,1.778],[2.141,1.805],[2.263,1.834],[2.378,1.865],[2.487,1.897],[2.589,1.93],[2.684,1.964],[2.771,2.0],[2.851,2.037],[2.923,2.075],[2.987,2.113],[3.043,2.153],[3.091,2.193],[3.13,2.234],[3.161,2.275],[3.182,2.316],[3.196,2.358]],"fill":true},{"points":[[-3.2,2.4],[-3.196,2.358],[-3.182,2.316],[-3.161,2.275],[-3.13,2.234],[-3.091,2.193],[-3.043,2.153],[-2.987,2.113],[-2.923,2.075],[-2.851,2.037],[-2.771,2.0],[-2.684,1.964],[-2.589,1.93],[-2.487,1.897],[-2.378,1.865],[-2.263,1.834],[-2.141,1.805],[-2.014,1.778],[-1.881,1.753],[-1.743,1.729],[-1.6,1.707],[-1.453,1.687],[-1.302,1.669],[-1.147,1.653],[-0.989,1.639],[-0.828,1.627],[-0.665,1.617],[-0.501,1.61],[-0.334,1.604],[-0.167,1.601],[-0.0,1.6],[0.167,1.601],[0.334,1.604],[0.501,1.61],[0.665,1.617],[0.828,1.627],[0.989,1.639],[1.147,1.653],[1.302,1.669],[1.453,1.687],[1.6,1.707],[1.743,1.729],[1.881,1.753],[2.014,1.778],[2.141,1.805],[2.263,1.834],[2.378,1.865],[2.487,1.897],[2.589,1.93],[2.684,1.964],[2.771,2.0],[2.851,2.037],[2.923,2.075],[2.987,2.113],[3.043,2.153],[3.091,2.193],[3.13,2.234],[3.161,2.275],[3.182,2.316],[3.196,2.358],[3.2,2.4],[3.2,1.6],[3.196,1.558],[3.182,1.516],[3.161,1.475],[3.13,1.434],[3.091,1.393],[3.043,1.353],[2.987,1.313],[2.923,1.275],[2.851,1.237],[2.771,1.2],[2.684,1.164],[2.589,1.13],[2.487,1.097],[2.378,1.065],[2.263,1.034],[2.141,1.005],[2.014,0.978],[1.881,0.953],[1.743,0.929],[1.6,0.907],[1.453,0.887],[1.302,0.869],[1.147,0.853],[0.989,0.839],[0.828,0.827],[0.665,0.817],[0.501,0.81],[0.334,0.804],[0.167,0.801],[-0.0,0.8],[-0.167,0.801],[-0.334,0.804],[-0.501,0.81],[-0.665,0.817],[-0.828,0.827],[-0.989,0.839],[-1.147,0.853],[-1.302,0.869],[-1.453,0.887],[-1.6,0.907],[-1.743,0.929],[-1.881,0.953],[-2.014,0.978],[-2.141,1.005],[-2.263,1.034],[-2.378,1.065],[-2.487,1.097],[-2.589,1.13],[-2.684,1.164],[-2.771,1.2],[-2.851,1.237],[-2.923,1.275],[-2.987,1.313],[-3.043,1.353],[-3.091,1.393],[-3.13,1.434],[-3.161,1.475],[-3.182,1.516],[-3.196,1.558],[-3.2,1.6]],"fill":true}],"segments":[{"from":[-3.2,0],"to":[-3.2,5.0]},{"from":[3.2,0],"to":[3.2,5.0]},{"from":[-3.2,0.0],"to":[-3.196,-0.042]},{"from":[-3.196,-0.042],"to":[-3.182,-0.084]},{"from":[-3.182,-0.084],"to":[-3.161,-0.125]},{"from":[-3.161,-0.125],"to":[-3.13,-0.166]},{"from":[-3.13,-0.166],"to":[-3.091,-0.207]},{"from":[-3.091,-0.207],"to":[-3.043,-0.247]},{"from":[-3.043,-0.247],"to":[-2.987,-0.287]},{"from":[-2.987,-0.287],"to":[-2.923,-0.325]},{"from":[-2.923,-0.325],"to":[-2.851,-0.363]},{"from":[-2.851,-0.363],"to":[-2.771,-0.4]},{"from":[-2.771,-0.4],"to":[-2.684,-0.436]},{"from":[-2.684,-0.436],"to":[-2.589,-0.47]},{"from":[-2.589,-0.47],"to":[-2.487,-0.503]},{"from":[-2.487,-0.503],"to":[-2.378,-0.535]},{"from":[-2.378,-0.535],"to":[-2.263,-0.566]},{"from":[-2.263,-0.566],"to":[-2.141,-0.595]},{"from":[-2.141,-0.595],"to":[-2.014,-0.622]},{"from":[-2.014,-0.622],"to":[-1.881,-0.647]},{"from":[-1.881,-0.647],"to":[-1.743,-0.671]},{"from":[-1.743,-0.671],"to":[-1.6,-0.693]},{"from":[-1.6,-0.693],"to":[-1.453,-0.713]},{"from":[-1.453,-0.713],"to":[-1.302,-0.731]},{"from":[-1.302,-0.731],"to":[-1.147,-0.747]},{"from":[-1.147,-0.747],"to":[-0.989,-0.761]},{"from":[-0.989,-0.761],"to":[-0.828,-0.773]},{"from":[-0.828,-0.773],"to":[-0.665,-0.783]},{"from":[-0.665,-0.783],"to":[-0.501,-0.79]},{"from":[-0.501,-0.79],"to":[-0.334,-0.796]},{"from":[-0.334,-0.796],"to":[-0.167,-0.799]},{"from":[-0.167,-0.799],"to":[-0.0,-0.8]},{"from":[-0.0,-0.8],"to":[0.167,-0.799]},{"from":[0.167,-0.799],"to":[0.334,-0.796]},{"from":[0.334,-0.796],"to":[0.501,-0.79]},{"from":[0.501,-0.79],"to":[0.665,-0.783]},{"from":[0.665,-0.783],"to":[0.828,-0.773]},{"from":[0.828,-0.773],"to":[0.989,-0.761]},{"from":[0.989,-0.761],"to":[1.147,-0.747]},{"from":[1.147,-0.747],"to":[1.302,-0.731]},{"from":[1.302,-0.731],"to":[1.453,-0.713]},{"from":[1.453,-0.713],"to":[1.6,-0.693]},{"from":[1.6,-0.693],"to":[1.743,-0.671]},{"from":[1.743,-0.671],"to":[1.881,-0.647]},{"from":[1.881,-0.647],"to":[2.014,-0.622]},{"from":[2.014,-0.622],"to":[2.141,-0.595]},{"from":[2.141,-0.595],"to":[2.263,-0.566]},{"from":[2.263,-0.566],"to":[2.378,-0.535]},{"from":[2.378,-0.535],"to":[2.487,-0.503]},{"from":[2.487,-0.503],"to":[2.589,-0.47]},{"from":[2.589,-0.47],"to":[2.684,-0.436]},{"from":[2.684,-0.436],"to":[2.771,-0.4]},{"from":[2.771,-0.4],"to":[2.851,-0.363]},{"from":[2.851,-0.363],"to":[2.923,-0.325]},{"from":[2.923,-0.325],"to":[2.987,-0.287]},{"from":[2.987,-0.287],"to":[3.043,-0.247]},{"from":[3.043,-0.247],"to":[3.091,-0.207]},{"from":[3.091,-0.207],"to":[3.13,-0.166]},{"from":[3.13,-0.166],"to":[3.161,-0.125]},{"from":[3.161,-0.125],"to":[3.182,-0.084]},{"from":[3.182,-0.084],"to":[3.196,-0.042]},{"from":[3.196,-0.042],"to":[3.2,-0.0]},{"from":[3.2,5.0],"to":[6.7,5.0]},{"from":[6.26,5.0],"to":[6.26,1.1],"arrow":true},{"from":[3.2,2.4],"to":[4.4,2.4],"dashed":true},{"from":[3.2,1.6],"to":[4.4,1.6],"dashed":true},{"from":[-4.4,2.4],"to":[-3.2,2.4]},{"from":[-4.4,1.6],"to":[-3.2,1.6]},{"from":[-3.86,3.24],"to":[-3.86,2.4],"arrow":true},{"from":[-3.86,0.74],"to":[-3.86,1.6],"arrow":true}],"texts":[{"at":[6.8,5.0],"text":"x = 0","italic":true,"dy":5},{"at":[4.6,2.4],"text":"xᵢ₋₁","italic":true,"dy":5},{"at":[4.6,1.6],"text":"xᵢ","italic":true,"dy":5},{"at":[6.4,0.9],"text":"x","italic":true},{"at":[-3.9,2.0],"text":"Δx","italic":true,"anchor":"middle","dy":5}],"ariaLabel":"An upright cylindrical tank with one thin horizontal layer of water inside it, shaded. Dashed lines from the top and bottom of the layer are labeled x sub i minus 1 and x sub i, and arrows at the left mark its thickness, delta x. A line from the top rim is labeled x = 0, and an arrow labeled x points down from it."}
{{< /apfigure >}}

*A representative layer of water.*

In pumping problems, the force required to lift the water to the top of the tank is the force required to overcome gravity, so it is equal to the weight of the water. Given that the weight-density of water is $9{,}800$ N/m³, or $62.4$ lb/ft³, calculating the volume of each layer gives us the weight. In this case, we have

$$V=\pi(4)^2\,\Delta x=16\pi\,\Delta x.$$

Then, the force needed to lift each layer is

$$F=9{,}800\cdot16\pi\,\Delta x=156{,}800\pi\,\Delta x.$$

Note that this step becomes a little more difficult if we have a noncylindrical tank. We look at a noncylindrical tank in the next example.

We also need to know the distance the water must be lifted. Based on our choice of coordinate systems, we can use $x_i^*$ as an approximation of the distance the layer must be lifted. Then the work to lift the $i$th layer of water $W_i$ is approximately

$$W_i\approx156{,}800\pi x_i^*\,\Delta x.$$

Adding the work for each layer, we see the approximate work to empty the tank is given by

$$W=\sum_{i=1}^nW_i\approx\sum_{i=1}^n156{,}800\pi x_i^*\,\Delta x.$$

This is a Riemann sum, so taking the limit as $n\to\infty,$ we get

$$\begin{aligned}W&=\lim_{n\to\infty}\sum_{i=1}^n156{,}800\pi x_i^*\,\Delta x\\[4pt]&=156{,}800\pi\int_2^{10}x\,dx\\[4pt]&=156{,}800\pi\left[\tfrac{x^2}{2}\right]\Big|_2^{10}=7{,}526{,}400\pi\approx23{,}644{,}883.\end{aligned}$$

The work required to empty the tank is approximately 23,645,000 J.

*Source note:* the source rounds the work above to 23,650,000 J; to the nearest thousand joules it is the value given here.

For pumping problems, the calculations vary depending on the shape of the tank or container. The following problem-solving strategy lays out a step-by-step process for solving pumping problems.

{{< callout type="info" >}}
**Problem-Solving Strategy: Solving Pumping Problems**

1. Sketch a picture of the tank and select an appropriate frame of reference.
2. Calculate the volume of a representative layer of water.
3. Multiply the volume by the weight-density of water to get the force.
4. Calculate the distance the layer of water must be lifted.
5. Multiply the force and distance to get an estimate of the work needed to lift the layer of water.
6. Sum the work required to lift all the layers. This expression is an estimate of the work required to pump out the desired amount of water, and it is in the form of a Riemann sum.
7. Take the limit as $n\to\infty$ and evaluate the resulting integral to get the exact work required to pump out the desired amount of water.
{{< /callout >}}

We now apply this problem-solving strategy in an example with a noncylindrical tank.

### Example: A Pumping Problem with a Noncylindrical Tank

Assume a tank in the shape of an inverted cone, with height $12$ ft and base radius $4$ ft. The tank is full to start with, and water is pumped over the upper edge of the tank until the height of the water remaining in the tank is $4$ ft. How much work is required to pump out that amount of water?

**Solution**

The tank is depicted in the following figure. As we did in the example with the cylindrical tank, we orient the $x$-axis vertically, with the origin at the top of the tank and the downward direction being positive (step 1).

{{< apfigure kind="figure" >}}
{"unit":24,"polygons":[{"points":[[0,0],[4.0,12.0],[3.995,11.985],[3.978,11.971],[3.951,11.956],[3.913,11.942],[3.864,11.928],[3.804,11.914],[3.734,11.9],[3.654,11.887],[3.564,11.874],[3.464,11.861],[3.355,11.849],[3.236,11.837],[3.109,11.825],[2.973,11.814],[2.828,11.803],[2.677,11.793],[2.517,11.784],[2.351,11.775],[2.179,11.767],[2.0,11.759],[1.816,11.752],[1.627,11.746],[1.433,11.74],[1.236,11.736],[1.035,11.731],[0.832,11.728],[0.626,11.725],[0.418,11.723],[0.209,11.722],[-0.0,11.722],[-0.209,11.722],[-0.418,11.723],[-0.626,11.725],[-0.832,11.728],[-1.035,11.731],[-1.236,11.736],[-1.433,11.74],[-1.627,11.746],[-1.816,11.752],[-2.0,11.759],[-2.179,11.767],[-2.351,11.775],[-2.517,11.784],[-2.677,11.793],[-2.828,11.803],[-2.973,11.814],[-3.109,11.825],[-3.236,11.837],[-3.355,11.849],[-3.464,11.861],[-3.564,11.874],[-3.654,11.887],[-3.734,11.9],[-3.804,11.914],[-3.864,11.928],[-3.913,11.942],[-3.951,11.956],[-3.978,11.971],[-3.995,11.985],[-4.0,12.0]],"fill":true},{"points":[[4.0,12.0],[3.995,12.015],[3.978,12.029],[3.951,12.044],[3.913,12.058],[3.864,12.072],[3.804,12.086],[3.734,12.1],[3.654,12.113],[3.564,12.126],[3.464,12.139],[3.355,12.151],[3.236,12.163],[3.109,12.175],[2.973,12.186],[2.828,12.197],[2.677,12.207],[2.517,12.216],[2.351,12.225],[2.179,12.233],[2.0,12.241],[1.816,12.248],[1.627,12.254],[1.433,12.26],[1.236,12.264],[1.035,12.269],[0.832,12.272],[0.626,12.275],[0.418,12.277],[0.209,12.278],[0.0,12.278],[-0.209,12.278],[-0.418,12.277],[-0.626,12.275],[-0.832,12.272],[-1.035,12.269],[-1.236,12.264],[-1.433,12.26],[-1.627,12.254],[-1.816,12.248],[-2.0,12.241],[-2.179,12.233],[-2.351,12.225],[-2.517,12.216],[-2.677,12.207],[-2.828,12.197],[-2.973,12.186],[-3.109,12.175],[-3.236,12.163],[-3.355,12.151],[-3.464,12.139],[-3.564,12.126],[-3.654,12.113],[-3.734,12.1],[-3.804,12.086],[-3.864,12.072],[-3.913,12.058],[-3.951,12.044],[-3.978,12.029],[-3.995,12.015],[-4.0,12.0],[-3.995,11.985],[-3.978,11.971],[-3.951,11.956],[-3.913,11.942],[-3.864,11.928],[-3.804,11.914],[-3.734,11.9],[-3.654,11.887],[-3.564,11.874],[-3.464,11.861],[-3.355,11.849],[-3.236,11.837],[-3.109,11.825],[-2.973,11.814],[-2.828,11.803],[-2.677,11.793],[-2.517,11.784],[-2.351,11.775],[-2.179,11.767],[-2.0,11.759],[-1.816,11.752],[-1.627,11.746],[-1.433,11.74],[-1.236,11.736],[-1.035,11.731],[-0.832,11.728],[-0.626,11.725],[-0.418,11.723],[-0.209,11.722],[-0.0,11.722],[0.209,11.722],[0.418,11.723],[0.626,11.725],[0.832,11.728],[1.035,11.731],[1.236,11.736],[1.433,11.74],[1.627,11.746],[1.816,11.752],[2.0,11.759],[2.179,11.767],[2.351,11.775],[2.517,11.784],[2.677,11.793],[2.828,11.803],[2.973,11.814],[3.109,11.825],[3.236,11.837],[3.355,11.849],[3.464,11.861],[3.564,11.874],[3.654,11.887],[3.734,11.9],[3.804,11.914],[3.864,11.928],[3.913,11.942],[3.951,11.956],[3.978,11.971],[3.995,11.985]],"fill":true}],"segments":[{"from":[-4.0,12.0],"to":[0,0]},{"from":[0,0],"to":[4.112,12.336]},{"from":[0,14.0],"to":[0,11.722]},{"from":[0,11.722],"to":[0,0],"dashed":true},{"from":[0,0],"to":[0,-1.4],"arrow":true}],"texts":[{"at":[-0.25,12.55],"text":"x = 0","italic":true,"anchor":"end"}],"ariaLabel":"A water tank in the shape of an inverted cone, its circular top drawn as an ellipse and its point at the bottom. A vertical axis runs through its center, solid from above the top across the opening to the front edge of the rim, dashed from there down to the point, and ending below the point in an arrow; x = 0 is marked where it meets the top. The cone's right edge is drawn on past the rim."}
{{< /apfigure >}}

*A water tank in the shape of an inverted cone.*

The tank starts out full and ends with $4$ ft of water left, so, based on our chosen frame of reference, we need to partition the interval $[0,8].$ Then, for $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of the interval $[0,8],$ and for $i=1,2,\ldots,n,$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ We can approximate the volume of a layer by using a disk, then use similar triangles to find the radius of the disk (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":33,"polygons":[{"points":[[2.633,-4.1],[2.63,-4.086],[2.619,-4.072],[2.601,-4.058],[2.576,-4.044],[2.544,-4.03],[2.504,-4.016],[2.458,-4.003],[2.406,-3.99],[2.346,-3.977],[2.281,-3.965],[2.208,-3.953],[2.13,-3.941],[2.046,-3.93],[1.957,-3.919],[1.862,-3.909],[1.762,-3.899],[1.657,-3.89],[1.548,-3.881],[1.434,-3.873],[1.317,-3.866],[1.196,-3.859],[1.071,-3.853],[0.944,-3.847],[0.814,-3.842],[0.682,-3.838],[0.548,-3.835],[0.412,-3.833],[0.275,-3.831],[0.138,-3.83],[0.0,-3.829],[-0.138,-3.83],[-0.275,-3.831],[-0.412,-3.833],[-0.548,-3.835],[-0.682,-3.838],[-0.814,-3.842],[-0.944,-3.847],[-1.071,-3.853],[-1.196,-3.859],[-1.317,-3.866],[-1.434,-3.873],[-1.548,-3.881],[-1.657,-3.89],[-1.762,-3.899],[-1.862,-3.909],[-1.957,-3.919],[-2.046,-3.93],[-2.13,-3.941],[-2.208,-3.953],[-2.281,-3.965],[-2.346,-3.977],[-2.406,-3.99],[-2.458,-4.003],[-2.504,-4.016],[-2.544,-4.03],[-2.576,-4.044],[-2.601,-4.058],[-2.619,-4.072],[-2.63,-4.086],[-2.633,-4.1],[-2.63,-4.114],[-2.619,-4.128],[-2.601,-4.142],[-2.576,-4.156],[-2.544,-4.17],[-2.504,-4.184],[-2.458,-4.197],[-2.406,-4.21],[-2.346,-4.223],[-2.281,-4.235],[-2.208,-4.247],[-2.13,-4.259],[-2.046,-4.27],[-1.957,-4.281],[-1.862,-4.291],[-1.762,-4.301],[-1.657,-4.31],[-1.548,-4.319],[-1.434,-4.327],[-1.317,-4.334],[-1.196,-4.341],[-1.071,-4.347],[-0.944,-4.353],[-0.814,-4.358],[-0.682,-4.362],[-0.548,-4.365],[-0.412,-4.367],[-0.275,-4.369],[-0.138,-4.37],[-0.0,-4.371],[0.138,-4.37],[0.275,-4.369],[0.412,-4.367],[0.548,-4.365],[0.682,-4.362],[0.814,-4.358],[0.944,-4.353],[1.071,-4.347],[1.196,-4.341],[1.317,-4.334],[1.434,-4.327],[1.548,-4.319],[1.657,-4.31],[1.762,-4.301],[1.862,-4.291],[1.957,-4.281],[2.046,-4.27],[2.13,-4.259],[2.208,-4.247],[2.281,-4.235],[2.346,-4.223],[2.406,-4.21],[2.458,-4.197],[2.504,-4.184],[2.544,-4.17],[2.576,-4.156],[2.601,-4.142],[2.619,-4.128],[2.63,-4.114]],"fill":true},{"points":[[-2.633,-4.497],[-2.63,-4.511],[-2.619,-4.525],[-2.601,-4.539],[-2.576,-4.553],[-2.544,-4.567],[-2.504,-4.581],[-2.458,-4.594],[-2.406,-4.607],[-2.346,-4.62],[-2.281,-4.632],[-2.208,-4.645],[-2.13,-4.656],[-2.046,-4.668],[-1.957,-4.678],[-1.862,-4.689],[-1.762,-4.698],[-1.657,-4.708],[-1.548,-4.716],[-1.434,-4.724],[-1.317,-4.732],[-1.196,-4.738],[-1.071,-4.744],[-0.944,-4.75],[-0.814,-4.755],[-0.682,-4.759],[-0.548,-4.762],[-0.412,-4.765],[-0.275,-4.766],[-0.138,-4.767],[-0.0,-4.768],[0.138,-4.767],[0.275,-4.766],[0.412,-4.765],[0.548,-4.762],[0.682,-4.759],[0.814,-4.755],[0.944,-4.75],[1.071,-4.744],[1.196,-4.738],[1.317,-4.732],[1.434,-4.724],[1.548,-4.716],[1.657,-4.708],[1.762,-4.698],[1.862,-4.689],[1.957,-4.678],[2.046,-4.668],[2.13,-4.656],[2.208,-4.645],[2.281,-4.632],[2.346,-4.62],[2.406,-4.607],[2.458,-4.594],[2.504,-4.581],[2.544,-4.567],[2.576,-4.553],[2.601,-4.539],[2.619,-4.525],[2.63,-4.511],[2.633,-4.497],[2.633,-4.1],[2.63,-4.114],[2.619,-4.128],[2.601,-4.142],[2.576,-4.156],[2.544,-4.17],[2.504,-4.184],[2.458,-4.197],[2.406,-4.21],[2.346,-4.223],[2.281,-4.235],[2.208,-4.247],[2.13,-4.259],[2.046,-4.27],[1.957,-4.281],[1.862,-4.291],[1.762,-4.301],[1.657,-4.31],[1.548,-4.319],[1.434,-4.327],[1.317,-4.334],[1.196,-4.341],[1.071,-4.347],[0.944,-4.353],[0.814,-4.358],[0.682,-4.362],[0.548,-4.365],[0.412,-4.367],[0.275,-4.369],[0.138,-4.37],[-0.0,-4.371],[-0.138,-4.37],[-0.275,-4.369],[-0.412,-4.367],[-0.548,-4.365],[-0.682,-4.362],[-0.814,-4.358],[-0.944,-4.353],[-1.071,-4.347],[-1.196,-4.341],[-1.317,-4.334],[-1.434,-4.327],[-1.548,-4.319],[-1.657,-4.31],[-1.762,-4.301],[-1.862,-4.291],[-1.957,-4.281],[-2.046,-4.27],[-2.13,-4.259],[-2.208,-4.247],[-2.281,-4.235],[-2.346,-4.223],[-2.406,-4.21],[-2.458,-4.197],[-2.504,-4.184],[-2.544,-4.17],[-2.576,-4.156],[-2.601,-4.142],[-2.619,-4.128],[-2.63,-4.114],[-2.633,-4.1]],"fill":true}],"segments":[{"from":[0,-12],"to":[4,0]},{"from":[-2.635,0.0],"to":[5.9,0.0]},{"from":[5.2,0.0],"to":[5.2,-5.866],"arrow":true},{"from":[-2.633,-4.1],"to":[-2.633,-4.497]},{"from":[2.633,-4.1],"to":[2.633,-4.497]},{"from":[-2.633,-4.497],"to":[-2.63,-4.511]},{"from":[-2.63,-4.511],"to":[-2.619,-4.525]},{"from":[-2.619,-4.525],"to":[-2.601,-4.539]},{"from":[-2.601,-4.539],"to":[-2.576,-4.553]},{"from":[-2.576,-4.553],"to":[-2.544,-4.567]},{"from":[-2.544,-4.567],"to":[-2.504,-4.581]},{"from":[-2.504,-4.581],"to":[-2.458,-4.594]},{"from":[-2.458,-4.594],"to":[-2.406,-4.607]},{"from":[-2.406,-4.607],"to":[-2.346,-4.62]},{"from":[-2.346,-4.62],"to":[-2.281,-4.632]},{"from":[-2.281,-4.632],"to":[-2.208,-4.645]},{"from":[-2.208,-4.645],"to":[-2.13,-4.656]},{"from":[-2.13,-4.656],"to":[-2.046,-4.668]},{"from":[-2.046,-4.668],"to":[-1.957,-4.678]},{"from":[-1.957,-4.678],"to":[-1.862,-4.689]},{"from":[-1.862,-4.689],"to":[-1.762,-4.698]},{"from":[-1.762,-4.698],"to":[-1.657,-4.708]},{"from":[-1.657,-4.708],"to":[-1.548,-4.716]},{"from":[-1.548,-4.716],"to":[-1.434,-4.724]},{"from":[-1.434,-4.724],"to":[-1.317,-4.732]},{"from":[-1.317,-4.732],"to":[-1.196,-4.738]},{"from":[-1.196,-4.738],"to":[-1.071,-4.744]},{"from":[-1.071,-4.744],"to":[-0.944,-4.75]},{"from":[-0.944,-4.75],"to":[-0.814,-4.755]},{"from":[-0.814,-4.755],"to":[-0.682,-4.759]},{"from":[-0.682,-4.759],"to":[-0.548,-4.762]},{"from":[-0.548,-4.762],"to":[-0.412,-4.765]},{"from":[-0.412,-4.765],"to":[-0.275,-4.766]},{"from":[-0.275,-4.766],"to":[-0.138,-4.767]},{"from":[-0.138,-4.767],"to":[-0.0,-4.768]},{"from":[-0.0,-4.768],"to":[0.138,-4.767]},{"from":[0.138,-4.767],"to":[0.275,-4.766]},{"from":[0.275,-4.766],"to":[0.412,-4.765]},{"from":[0.412,-4.765],"to":[0.548,-4.762]},{"from":[0.548,-4.762],"to":[0.682,-4.759]},{"from":[0.682,-4.759],"to":[0.814,-4.755]},{"from":[0.814,-4.755],"to":[0.944,-4.75]},{"from":[0.944,-4.75],"to":[1.071,-4.744]},{"from":[1.071,-4.744],"to":[1.196,-4.738]},{"from":[1.196,-4.738],"to":[1.317,-4.732]},{"from":[1.317,-4.732],"to":[1.434,-4.724]},{"from":[1.434,-4.724],"to":[1.548,-4.716]},{"from":[1.548,-4.716],"to":[1.657,-4.708]},{"from":[1.657,-4.708],"to":[1.762,-4.698]},{"from":[1.762,-4.698],"to":[1.862,-4.689]},{"from":[1.862,-4.689],"to":[1.957,-4.678]},{"from":[1.957,-4.678],"to":[2.046,-4.668]},{"from":[2.046,-4.668],"to":[2.13,-4.656]},{"from":[2.13,-4.656],"to":[2.208,-4.645]},{"from":[2.208,-4.645],"to":[2.281,-4.632]},{"from":[2.281,-4.632],"to":[2.346,-4.62]},{"from":[2.346,-4.62],"to":[2.406,-4.607]},{"from":[2.406,-4.607],"to":[2.458,-4.594]},{"from":[2.458,-4.594],"to":[2.504,-4.581]},{"from":[2.504,-4.581],"to":[2.544,-4.567]},{"from":[2.544,-4.567],"to":[2.576,-4.553]},{"from":[2.576,-4.553],"to":[2.601,-4.539]},{"from":[2.601,-4.539],"to":[2.619,-4.525]},{"from":[2.619,-4.525],"to":[2.63,-4.511]},{"from":[2.63,-4.511],"to":[2.633,-4.497]},{"from":[2.633,-4.497],"to":[2.621,-4.471]},{"from":[2.621,-4.471],"to":[2.585,-4.445]},{"from":[2.585,-4.445],"to":[2.525,-4.42]},{"from":[2.525,-4.42],"to":[2.518,-4.418]},{"from":[2.396,-4.385],"to":[2.352,-4.375]},{"from":[2.352,-4.375],"to":[2.303,-4.366]},{"from":[2.303,-4.366],"to":[2.251,-4.357]},{"from":[2.13,-4.338],"to":[2.082,-4.331]},{"from":[2.082,-4.331],"to":[2.032,-4.325]},{"from":[2.032,-4.325],"to":[1.98,-4.319]},{"from":[1.854,-4.305],"to":[1.813,-4.301]},{"from":[1.813,-4.301],"to":[1.771,-4.297]},{"from":[1.771,-4.297],"to":[1.728,-4.293]},{"from":[1.728,-4.293],"to":[1.71,-4.291]},{"from":[1.585,-4.281],"to":[1.539,-4.277]},{"from":[1.539,-4.277],"to":[1.492,-4.274]},{"from":[1.492,-4.274],"to":[1.444,-4.271]},{"from":[1.307,-4.262],"to":[1.267,-4.26]},{"from":[1.267,-4.26],"to":[1.226,-4.257]},{"from":[1.226,-4.257],"to":[1.185,-4.255]},{"from":[1.185,-4.255],"to":[1.175,-4.255]},{"from":[1.039,-4.248],"to":[0.997,-4.247]},{"from":[0.997,-4.247],"to":[0.954,-4.245]},{"from":[0.954,-4.245],"to":[0.911,-4.243]},{"from":[0.911,-4.243],"to":[0.901,-4.243]},{"from":[0.77,-4.238],"to":[0.726,-4.237]},{"from":[0.726,-4.237],"to":[0.682,-4.236]},{"from":[0.682,-4.236],"to":[0.637,-4.234]},{"from":[0.637,-4.234],"to":[0.626,-4.234]},{"from":[0.491,-4.231],"to":[0.446,-4.23]},{"from":[0.446,-4.23],"to":[0.401,-4.23]},{"from":[0.401,-4.23],"to":[0.355,-4.229]},{"from":[0.218,-4.227],"to":[0.172,-4.227]},{"from":[0.172,-4.227],"to":[0.126,-4.227]},{"from":[0.126,-4.227],"to":[0.08,-4.226]},{"from":[-0.046,-4.226],"to":[-0.092,-4.227]},{"from":[-0.092,-4.227],"to":[-0.138,-4.227]},{"from":[-0.138,-4.227],"to":[-0.184,-4.227]},{"from":[-0.184,-4.227],"to":[-0.195,-4.227]},{"from":[-0.321,-4.228],"to":[-0.366,-4.229]},{"from":[-0.366,-4.229],"to":[-0.412,-4.23]},{"from":[-0.412,-4.23],"to":[-0.457,-4.23]},{"from":[-0.457,-4.23],"to":[-0.469,-4.231]},{"from":[-0.592,-4.233],"to":[-0.637,-4.234]},{"from":[-0.637,-4.234],"to":[-0.682,-4.236]},{"from":[-0.682,-4.236],"to":[-0.726,-4.237]},{"from":[-0.726,-4.237],"to":[-0.737,-4.237]},{"from":[-0.868,-4.241],"to":[-0.911,-4.243]},{"from":[-0.911,-4.243],"to":[-0.954,-4.245]},{"from":[-0.954,-4.245],"to":[-0.997,-4.247]},{"from":[-0.997,-4.247],"to":[-1.008,-4.247]},{"from":[-1.144,-4.253],"to":[-1.185,-4.255]},{"from":[-1.185,-4.255],"to":[-1.226,-4.257]},{"from":[-1.226,-4.257],"to":[-1.267,-4.26]},{"from":[-1.267,-4.26],"to":[-1.277,-4.26]},{"from":[-1.415,-4.269],"to":[-1.463,-4.272]},{"from":[-1.463,-4.272],"to":[-1.51,-4.275]},{"from":[-1.51,-4.275],"to":[-1.557,-4.279]},{"from":[-1.684,-4.289],"to":[-1.728,-4.293]},{"from":[-1.728,-4.293],"to":[-1.771,-4.297]},{"from":[-1.771,-4.297],"to":[-1.813,-4.301]},{"from":[-1.813,-4.301],"to":[-1.829,-4.302]},{"from":[-1.957,-4.316],"to":[-2.002,-4.321]},{"from":[-2.002,-4.321],"to":[-2.046,-4.327]},{"from":[-2.046,-4.327],"to":[-2.089,-4.332]},{"from":[-2.089,-4.332],"to":[-2.096,-4.333]},{"from":[-2.221,-4.352],"to":[-2.269,-4.36]},{"from":[-2.269,-4.36],"to":[-2.314,-4.368]},{"from":[-2.314,-4.368],"to":[-2.357,-4.376]},{"from":[-2.357,-4.376],"to":[-2.367,-4.378]},{"from":[-2.49,-4.409],"to":[-2.549,-4.429]},{"from":[-2.549,-4.429],"to":[-2.593,-4.45]},{"from":[-2.593,-4.45],"to":[-2.621,-4.471]}],"texts":[{"at":[6.03,0.0],"text":"x = 0","italic":true,"dy":5},{"at":[5.345,-5.776],"text":"x","italic":true},{"at":[0.6,-12.816],"text":"(a)","anchor":"middle"}],"ariaLabel":"Panel (a): a horizontal line at the top of the tank, labeled x = 0, with an arrow labeled x pointing down from it, and a line slanting from below up to the right to meet the horizontal line, the right edge of the cone. A thin disk of water, drawn as a flat cylinder lying level, reaches out to touch the slanted line."}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"unit":33,"segments":[{"from":[0,0],"to":[4,0]},{"from":[4,0],"to":[0,-12]},{"from":[0,0],"to":[0,-12]},{"from":[0,-4.1],"to":[2.633,-4.1]},{"from":[-3.105,0.0],"to":[-0.307,0.0]},{"from":[-3.105,-12.004],"to":[-0.307,-12.004]},{"from":[-1.841,-4.116],"to":[-0.668,-4.116]},{"from":[-2.509,0.0],"to":[-2.509,-12.004],"arrow":"both","gapTexts":true},{"from":[-1.245,0.0],"to":[-1.245,-4.1],"arrow":"both","gapTexts":true},{"from":[-1.245,-4.1],"to":[-1.245,-12.004],"arrow":"both","gapTexts":true},{"from":[4.296,0.0],"to":[5.83,0.0]},{"from":[5.072,0.0],"to":[5.072,-5.866],"arrow":true}],"texts":[{"at":[2,0.32],"text":"4","anchor":"middle"},{"at":[1.25,-3.78],"text":"rᵢ","italic":true,"anchor":"middle"},{"at":[-2.509,-5.975],"text":"12","anchor":"middle","dy":5},{"at":[-1.245,-2.05],"text":"xᵢ*","italic":true,"anchor":"middle","dy":5},{"at":[-1.245,-8.05],"text":"12 − xᵢ*","italic":true,"anchor":"middle","dy":5},{"at":[5.975,0.0],"text":"x = 0","italic":true,"dy":5},{"at":[5.217,-5.776],"text":"x","italic":true},{"at":[2,-12.816],"text":"(b)","anchor":"middle"}],"ariaLabel":"Panel (b): a right triangle, the cone's half-section: a top side of length 4, a vertical side of length 12 along the cone's axis, and the slanted side. A horizontal segment labeled r sub i runs from the vertical side to the slanted side, dividing the height into x sub i star above it and 12 minus x sub i star below it, as dimension lines at the left mark. A line at the top is labeled x = 0, and an arrow labeled x points down from it."}
{{< /apfigure >}}

*Using similar triangles to express the radius of a disk of water.*

*Source note:* the source’s art for panel (a) draws the $x$-axis as a horizontal arrow along the top of the tank; the example’s $x$-axis is vertical and points down from the top, and it is drawn so here, as in panel (b).

From properties of similar triangles, we have

$$\begin{aligned}\tfrac{r_i}{12-x_i^*}&=\tfrac{4}{12}=\tfrac{1}{3}\\[4pt]3r_i&=12-x_i^*\\[4pt]r_i&=\tfrac{12-x_i^*}{3}\\[4pt]&=4-\tfrac{x_i^*}{3}.\end{aligned}$$

Then the volume of the disk is

$$V_i=\pi\left(4-\tfrac{x_i^*}{3}\right)^2\Delta x\text{ (step 2).}$$

The weight-density of water is $62.4$ lb/ft³, so the force needed to lift each layer is approximately

$$F_i\approx62.4\pi\left(4-\tfrac{x_i^*}{3}\right)^2\Delta x\text{ (step 3).}$$

Based on the diagram, the distance the water must be lifted is approximately $x_i^*$ feet (step 4), so the approximate work needed to lift the layer is

$$W_i\approx62.4\pi x_i^*\left(4-\tfrac{x_i^*}{3}\right)^2\Delta x\text{ (step 5).}$$

Summing the work required to lift all the layers, we get an approximate value of the total work:

$$W=\sum_{i=1}^nW_i\approx\sum_{i=1}^n62.4\pi x_i^*\left(4-\tfrac{x_i^*}{3}\right)^2\Delta x\text{ (step 6).}$$

Taking the limit as $n\to\infty,$ we obtain

$$\begin{aligned}W&=\lim_{n\to\infty}\sum_{i=1}^n62.4\pi x_i^*\left(4-\tfrac{x_i^*}{3}\right)^2\Delta x\\[4pt]&=\int_0^862.4\pi x\left(4-\tfrac{x}{3}\right)^2dx\\[4pt]&=62.4\pi\int_0^8x\left(16-\tfrac{8x}{3}+\tfrac{x^2}{9}\right)dx=62.4\pi\int_0^8\left(16x-\tfrac{8x^2}{3}+\tfrac{x^3}{9}\right)dx\\[4pt]&=62.4\pi\left[8x^2-\tfrac{8x^3}{9}+\tfrac{x^4}{36}\right]\Big|_0^8=10{,}649.6\pi\approx33{,}456.7.\end{aligned}$$

It takes approximately $33{,}460$ ft-lb of work to empty the tank to the desired level.

*Source note:* the source rounds the work above to $33{,}450$ ft-lb; to the nearest ten it is the value given here.

{{< fillin
  question="A tank is in the shape of an inverted cone, with height $10$ ft and base radius 6 ft. The tank is filled to a depth of 8 ft to start with, and water is pumped over the upper edge of the tank until 3 ft of water remain in the tank. How much work is required to pump out that amount of water? Take the weight-density of water as $62.4$ lb/ft³, as in the example, and round to one decimal place. Enter the work in foot-pounds."
  answer="43255.2"
  answerForm="decimal"
  answerDisplay="approximately $43{,}255.2$ ft-lb"
  hint="Use the process from the previous example."
>}}

## Hydrostatic Force and Pressure

In this last section, we look at the force and pressure exerted on an object submerged in a liquid. In the English system, force is measured in pounds. In the metric system, it is measured in newtons. Pressure is force per unit area, so in the English system we have pounds per square foot (or, perhaps more commonly, pounds per square inch, denoted psi). In the metric system we have newtons per square meter, also called *pascals*.

Let’s begin with the simple case of a plate of area $A$ submerged horizontally in water at a depth $s$ (see the following figure). Then, the force exerted on the plate is simply the weight of the water above it, which is given by $F=\rho As,$ where $\rho$ is the weight density of water (weight per unit volume). To find the **hydrostatic pressure**—that is, the pressure exerted by water on a submerged object—we divide the force by the area. So the pressure is $p=F/A=\rho s.$

{{< apfigure kind="figure" >}}
{"unit":30,"maxWidth":420,"polygons":[{"points":[[0.0,8.7],[13.16,8.7],[13.16,0.0],[0.0,0.0]],"fill":true},{"points":[[8.7,3.52],[8.697,3.542],[8.688,3.563],[8.673,3.585],[8.653,3.606],[8.626,3.627],[8.594,3.648],[8.556,3.668],[8.512,3.688],[8.463,3.708],[8.409,3.727],[8.35,3.745],[8.286,3.763],[8.216,3.781],[8.143,3.797],[8.064,3.813],[7.982,3.828],[7.896,3.842],[7.805,3.855],[7.712,3.867],[7.615,3.879],[7.515,3.889],[7.413,3.898],[7.308,3.907],[7.201,3.914],[7.092,3.92],[6.981,3.925],[6.869,3.929],[6.757,3.932],[6.644,3.933],[6.53,3.934],[6.416,3.933],[6.303,3.932],[6.191,3.929],[6.079,3.925],[5.968,3.92],[5.859,3.914],[5.752,3.907],[5.647,3.898],[5.545,3.889],[5.445,3.879],[5.348,3.867],[5.255,3.855],[5.164,3.842],[5.078,3.828],[4.996,3.813],[4.917,3.797],[4.844,3.781],[4.774,3.763],[4.71,3.745],[4.651,3.727],[4.597,3.708],[4.548,3.688],[4.504,3.668],[4.466,3.648],[4.434,3.627],[4.407,3.606],[4.387,3.585],[4.372,3.563],[4.363,3.542],[4.36,3.52],[4.363,3.498],[4.372,3.477],[4.387,3.455],[4.407,3.434],[4.434,3.413],[4.466,3.392],[4.504,3.372],[4.548,3.352],[4.597,3.332],[4.651,3.313],[4.71,3.295],[4.774,3.277],[4.844,3.259],[4.917,3.243],[4.996,3.227],[5.078,3.212],[5.164,3.198],[5.255,3.185],[5.348,3.173],[5.445,3.161],[5.545,3.151],[5.647,3.142],[5.752,3.133],[5.859,3.126],[5.968,3.12],[6.079,3.115],[6.191,3.111],[6.303,3.108],[6.416,3.107],[6.53,3.106],[6.644,3.107],[6.757,3.108],[6.869,3.111],[6.981,3.115],[7.092,3.12],[7.201,3.126],[7.308,3.133],[7.413,3.142],[7.515,3.151],[7.615,3.161],[7.712,3.173],[7.805,3.185],[7.896,3.198],[7.982,3.212],[8.064,3.227],[8.143,3.243],[8.216,3.259],[8.286,3.277],[8.35,3.295],[8.409,3.313],[8.463,3.332],[8.512,3.352],[8.556,3.372],[8.594,3.392],[8.626,3.413],[8.653,3.434],[8.673,3.455],[8.688,3.477],[8.697,3.498]],"fill":true},{"points":[[8.1,3.53],[8.098,3.543],[8.091,3.555],[8.081,3.568],[8.066,3.58],[8.047,3.592],[8.024,3.604],[7.996,3.616],[7.965,3.628],[7.93,3.639],[7.891,3.65],[7.848,3.661],[7.802,3.671],[7.752,3.681],[7.699,3.691],[7.643,3.7],[7.584,3.708],[7.522,3.717],[7.457,3.724],[7.39,3.731],[7.32,3.738],[7.248,3.744],[7.175,3.749],[7.099,3.754],[7.022,3.758],[6.944,3.762],[6.864,3.765],[6.784,3.767],[6.703,3.769],[6.622,3.77],[6.54,3.77],[6.458,3.77],[6.377,3.769],[6.296,3.767],[6.216,3.765],[6.136,3.762],[6.058,3.758],[5.981,3.754],[5.905,3.749],[5.832,3.744],[5.76,3.738],[5.69,3.731],[5.623,3.724],[5.558,3.717],[5.496,3.708],[5.437,3.7],[5.381,3.691],[5.328,3.681],[5.278,3.671],[5.232,3.661],[5.189,3.65],[5.15,3.639],[5.115,3.628],[5.084,3.616],[5.056,3.604],[5.033,3.592],[5.014,3.58],[4.999,3.568],[4.989,3.555],[4.982,3.543],[4.98,3.53],[4.982,3.517],[4.989,3.505],[4.999,3.492],[5.014,3.48],[5.033,3.468],[5.056,3.456],[5.084,3.444],[5.115,3.432],[5.15,3.421],[5.189,3.41],[5.232,3.399],[5.278,3.389],[5.328,3.379],[5.381,3.369],[5.437,3.36],[5.496,3.352],[5.558,3.343],[5.623,3.336],[5.69,3.329],[5.76,3.322],[5.832,3.316],[5.905,3.311],[5.981,3.306],[6.058,3.302],[6.136,3.298],[6.216,3.295],[6.296,3.293],[6.377,3.291],[6.458,3.29],[6.54,3.29],[6.622,3.29],[6.703,3.291],[6.784,3.293],[6.864,3.295],[6.944,3.298],[7.022,3.302],[7.099,3.306],[7.175,3.311],[7.248,3.316],[7.32,3.322],[7.39,3.329],[7.457,3.336],[7.522,3.343],[7.584,3.352],[7.643,3.36],[7.699,3.369],[7.752,3.379],[7.802,3.389],[7.848,3.399],[7.891,3.41],[7.93,3.421],[7.965,3.432],[7.996,3.444],[8.024,3.456],[8.047,3.468],[8.066,3.48],[8.081,3.492],[8.091,3.505],[8.098,3.517]]}],"segments":[{"from":[9.2,8.66],"to":[9.2,3.54],"arrow":"both","gapTexts":true},{"from":[8.94,8.66],"to":[9.5,8.66]},{"from":[8.94,3.54],"to":[9.5,3.54]}],"texts":[{"at":[6.54,3.53],"text":"A","italic":true,"anchor":"middle","dy":5},{"at":[9.2,6.1],"text":"s","italic":true,"anchor":"middle","dy":5}],"ariaLabel":"A rectangle of water, shaded, with a flat circular plate lying level inside it, seen at an angle as an ellipse with an inner rim, drawn a shade darker than the water, and labeled A. A dimension line from the surface of the water down to the plate is labeled s."}
{{< /apfigure >}}

*A plate submerged horizontally in water.*

By Pascal’s principle, the pressure at a given depth is the same in all directions, so it does not matter if the plate is submerged horizontally or vertically. So, as long as we know the depth, we know the pressure. We can apply Pascal’s principle to find the force exerted on surfaces, such as dams, that are oriented vertically. We cannot apply the formula $F=\rho As$ directly, because the depth varies from point to point on a vertically oriented surface. So, as we have done many times before, we form a partition, a Riemann sum, and, ultimately, a definite integral to calculate the force.

Suppose a thin plate is submerged in water. We choose our frame of reference such that the $x$-axis is oriented vertically, with the downward direction being positive, and point $x=0$ corresponding to a logical reference point. Let $s(x)$ denote the depth at point $x.$ Note we often let $x=0$ correspond to the surface of the water. In this case, depth at any point is simply given by $s(x)=x.$ However, in some cases we may want to select a different reference point for $x=0,$ so we proceed with the development in the more general case. Last, let $w(x)$ denote the width of the plate at the point $x.$

Assume the top edge of the plate is at point $x=a$ and the bottom edge of the plate is at point $x=b.$ Then, for $i=0,1,2,\ldots,n,$ let $P=\{x_i\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2,\ldots,n,$ choose an arbitrary point $x_i^*\in[x_{i-1},x_i].$ The partition divides the plate into several thin, rectangular strips (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":30,"maxWidth":480,"polygons":[{"points":[[0.0,9.4],[15.3,9.4],[15.3,0.0],[0.0,0.0]],"fill":true},{"points":[[6.78,5.36],[10.66,5.36],[10.66,4.58],[6.78,4.58]],"fill":true}],"circles":[{"at":[8.72,4.98],"r":1.94},{"at":[8.72,4.98],"r":1.4}],"segments":[{"from":[2.24,9.4],"to":[2.24,0.16],"arrow":true},{"from":[2.3,6.94],"to":[8.4,6.94],"dashed":true},{"from":[2.3,5.36],"to":[6.78,5.36],"dashed":true},{"from":[2.3,4.96],"to":[6.78,4.96],"dashed":true},{"from":[2.3,4.58],"to":[6.78,4.58],"dashed":true},{"from":[2.3,3.02],"to":[8.9,3.02],"dashed":true},{"from":[6.84,4.96],"to":[10.6,4.96],"arrow":"both","gapTexts":true},{"from":[10.9,5.36],"to":[11.5,5.36]},{"from":[10.9,4.58],"to":[11.5,4.58]},{"from":[11.22,6.46],"to":[11.22,5.36],"arrow":true},{"from":[11.22,3.5],"to":[11.22,4.58],"arrow":true},{"from":[14.16,9.36],"to":[14.16,5.02],"arrow":"both","gapTexts":true},{"from":[13.9,9.36],"to":[14.46,9.36]},{"from":[13.9,5.02],"to":[14.46,5.02]}],"texts":[{"at":[2.1,6.94],"text":"x = a","italic":true,"anchor":"end","dy":5},{"at":[2.1,5.48],"text":"x = xᵢ₋₁","italic":true,"anchor":"end","dy":5},{"at":[2.1,4.96],"text":"x = x*","italic":true,"anchor":"end","dy":7},{"at":[2.1,4.44],"text":"x = xᵢ","italic":true,"anchor":"end","dy":7},{"at":[2.1,3.02],"text":"x = b","italic":true,"anchor":"end","dy":5},{"at":[2.46,0.26],"text":"x","italic":true},{"at":[8.72,4.98],"text":"w(x*)","italic":true,"anchor":"middle","dy":5},{"at":[11.6,4.96],"text":"Δx","italic":true,"dy":5},{"at":[14.16,7.16],"text":"s(x*)","italic":true,"anchor":"middle","dy":5}],"ariaLabel":"A circular plate standing upright in water, beside a vertical x-axis that points down. Dashed lines from the axis mark the top of the plate, x = a, its bottom, x = b, and a thin horizontal strip across it between x = x sub i minus 1 and x = x sub i, with x = x star between them. The strip is shaded; a dimension line across it is labeled w of x star, and arrows beside it mark its thickness, delta x. A dimension line at the right from the surface of the water down to the strip is labeled s of x star."}
{{< /apfigure >}}

*A thin plate submerged vertically in water.*

Let’s now estimate the force on a representative strip. If the strip is thin enough, we can treat it as if it is at a constant depth, $s(x_i^*).$ We then have

$$F_i=\rho As=\rho\left[w(x_i^*)\,\Delta x\right]s(x_i^*).$$

Adding the forces, we get an estimate for the force on the plate:

$$F\approx\sum_{i=1}^nF_i=\sum_{i=1}^n\rho\left[w(x_i^*)\,\Delta x\right]s(x_i^*).$$

This is a Riemann sum, so taking the limit gives us the exact force. We obtain

$$F=\lim_{n\to\infty}\sum_{i=1}^n\rho\left[w(x_i^*)\,\Delta x\right]s(x_i^*)=\int_a^b\rho w(x)s(x)\,dx.$$

Evaluating this integral gives us the force on the plate. We summarize this in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Finding Hydrostatic Force**

1. Sketch a picture and select an appropriate frame of reference. (Note that if we select a frame of reference other than the one used earlier, we may have to adjust the force integral $F=\int_a^b\rho w(x)s(x)\,dx$ accordingly.)
2. Determine the depth and width functions, $s(x)$ and $w(x).$
3. Determine the weight-density of whatever liquid with which you are working. The weight-density of water is $62.4$ lb/ft³, or 9,800 N/m³.
4. Use the equation to calculate the total force.
{{< /callout >}}

### Example: Finding Hydrostatic Force

A water trough 15 ft long has ends shaped like inverted isosceles triangles, with base 8 ft and height 3 ft. Find the force on one end of the trough if the trough is full of water.

**Solution**

The following figure shows the trough and a more detailed view of one end.

{{< apfigure kind="figure" >}}
{"unit":30,"maxWidth":460,"polygons":[{"points":[[0.0,2.32],[5.22,6.06],[12.96,6.06],[7.74,2.32]],"fill":true},{"points":[[0.0,2.32],[7.74,2.32],[3.87,0.02]],"fill":true}],"segments":[{"from":[3.87,0.02],"to":[9.09,3.76],"dashed":true},{"from":[5.22,6.06],"to":[9.09,3.76],"dashed":true},{"from":[12.96,6.06],"to":[9.09,3.76],"dashed":true},{"from":[9.09,3.76],"to":[9.09,6.06]},{"from":[7.74,2.32],"to":[9.16,2.32]},{"from":[12.96,6.06],"to":[14.46,6.06]},{"from":[8.5,2.32],"to":[13.72,6.06],"arrow":"both","gapTexts":true}],"texts":[{"at":[3.86,2.48],"text":"8 ft","anchor":"middle"},{"at":[8.93,5.02],"text":"3 ft","anchor":"end"},{"at":[11.39,4.27],"text":"15 ft"},{"at":[6.96,-0.78],"text":"(a)","anchor":"middle"}],"ariaLabel":"Panel (a): a water trough seen from above at an angle, full of water: a long trough whose ends are triangles pointing down, the water shaded. The near end's top edge is labeled 8 ft, a vertical line from the far end's top edge down to its point is labeled 3 ft, and a dimension line along the trough is labeled 15 ft. The hidden edges of the far end and the bottom edge are dashed."}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"unit":40,"polygons":[{"points":[[0,3],[8,3],[4,0]],"fill":true}],"segments":[{"from":[0,3.55],"to":[8,3.55],"arrow":"both","gapTexts":true},{"from":[0,3.0],"to":[0,3.68]},{"from":[8,3.0],"to":[8,3.68]},{"from":[4,3],"to":[4,-0.55],"arrow":true}],"texts":[{"at":[4,3.55],"text":"8 ft","anchor":"middle","dy":5},{"at":[8.2,3.0],"text":"x = 0","italic":true,"dy":5},{"at":[4.12,1.55],"text":"3 ft"},{"at":[5.95,1.15],"text":"5 ft"},{"at":[4.12,-0.52],"text":"x","italic":true},{"at":[4,-1.0],"text":"(b)","anchor":"middle"}],"ariaLabel":"Panel (b): one end of the trough, an isosceles triangle pointing down, full of water and shaded: its top side is 8 ft long, its slanted sides 5 ft, and its height 3 ft, measured down the vertical x-axis from x = 0 at the top."}
{{< /apfigure >}}

*(a) A water trough with a triangular cross-section. (b) Dimensions of one end of the water trough.*

Select a frame of reference with the $x$-axis oriented vertically and the downward direction being positive. Select the top of the trough as the point corresponding to $x=0$ (step 1). The depth function, then, is $s(x)=x.$ Using similar triangles, we see that $w(x)=8-(8/3)x$ (step 2). Now, the weight density of water is $62.4$ lb/ft³ (step 3), so applying the force integral, we obtain

$$\begin{aligned}F&=\int_a^b\rho w(x)s(x)\,dx\\[4pt]&=\int_0^362.4\left(8-\tfrac{8}{3}x\right)x\,dx=62.4\int_0^3\left(8x-\tfrac{8}{3}x^2\right)dx\\[4pt]&=62.4\left[4x^2-\tfrac{8}{9}x^3\right]\Big|_0^3=748.8.\end{aligned}$$

The water exerts a force of 748.8 lb on the end of the trough (step 4).

{{< fillin
  question="A water trough 12 m long has ends shaped like inverted isosceles triangles, with base 6 m and height 4 m. Find the force on one end of the trough if the trough is full of water. Enter the force in newtons."
  answer="156800"
  answerForm="decimal"
  answerDisplay="$156{,}800$ N"
  hint="Follow the problem-solving strategy and the process from the previous example."
>}}

### Example: Chapter Opener: Finding Hydrostatic Force

We now return our attention to the Hoover Dam, mentioned at the beginning of this chapter. The actual dam is arched, rather than flat, but we are going to make some simplifying assumptions to help us with the calculations. Assume the face of the Hoover Dam is shaped like an isosceles trapezoid with lower base $750$ ft, upper base $1{,}250$ ft, and height $750$ ft (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":24,"polygons":[{"points":[[0.0,7.5],[12.5,7.5],[10.0,0],[2.5,0]]}],"segments":[{"from":[12.5,7.5],"to":[13.25,7.5]},{"from":[12.65,0],"to":[13.25,0]},{"from":[12.95,7.5],"to":[12.95,0],"arrow":"both","gapTexts":true}],"texts":[{"at":[6.25,7.85],"text":"1,250 ft","anchor":"middle"},{"at":[6.25,-0.65],"text":"750 ft","anchor":"middle"},{"at":[12.95,3.75],"text":"750 ft","anchor":"middle","dy":5}],"ariaLabel":"The face of the dam drawn as an isosceles trapezoid, wider at the top: the upper base is 1,250 ft, the lower base 750 ft, and the height 750 ft."}
{{< /apfigure >}}

When the reservoir is full, Lake Mead’s maximum depth is about 530 ft, and the surface of the lake is about 10 ft below the top of the dam (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":21,"polygons":[{"points":[[0.0,7.5],[12.5,7.5],[10.0,0],[2.5,0]]},{"points":[[0.167,7.0],[12.333,7.0],[10.7,2.1],[1.8,2.1]],"fill":true}],"segments":[{"from":[0.167,7.0],"to":[12.333,7.0]},{"from":[1.8,2.1],"to":[10.7,2.1]},{"from":[12.5,7.5],"to":[16.2,7.5]},{"from":[12.333,7.0],"to":[15.8,7.0]},{"from":[15.4,8.4],"to":[15.4,7.5],"arrow":true},{"from":[15.4,6.1],"to":[15.4,7.0],"arrow":true},{"from":[13.6,7.0],"to":[13.6,2.1],"arrow":"both","gapTexts":true},{"from":[13.3,2.1],"to":[13.9,2.1]}],"texts":[{"at":[16.35,7.25],"text":"10 ft","dy":5},{"at":[13.6,4.55],"text":"530 ft","anchor":"middle","dy":5}],"ariaLabel":"The trapezoid of the dam's face with the reservoir's water shaded inside it: the surface of the water is a short distance below the top of the dam, marked 10 ft, and the water is 530 ft deep, ending above the bottom of the dam."}
{{< /apfigure >}}

*A simplified model of the Hoover Dam with assumed dimensions.*

a. Find the force on the face of the dam when the reservoir is full.

b. The southwest United States has been experiencing a drought, and the surface of Lake Mead is about 125 ft below where it would be if the reservoir were full. What is the force on the face of the dam under these circumstances?

**Solution**

a. We begin by establishing a frame of reference. As usual, we choose to orient the $x$-axis vertically, with the downward direction being positive. This time, however, we are going to let $x=0$ represent the top of the dam, rather than the surface of the water. When the reservoir is full, the surface of the water is $10$ ft below the top of the dam, so $s(x)=x-10$ (see the following figure).

{{< apfigure kind="figure" >}}
{"unit":17,"polygons":[{"points":[[0.0,7.5],[12.5,7.5],[10.0,0],[2.5,0]]},{"points":[[0.167,7.0],[12.333,7.0],[10.7,2.1],[1.8,2.1]],"fill":true}],"segments":[{"from":[0.167,7.0],"to":[12.333,7.0]},{"from":[1.8,2.1],"to":[10.7,2.1]},{"from":[-1.0,7.5],"to":[0.0,7.5]},{"from":[-1.0,7.0],"to":[0.167,7.0]},{"from":[-0.55,8.7],"to":[-0.55,7.5],"arrow":true},{"from":[-0.55,5.8],"to":[-0.55,7.0],"arrow":true},{"from":[12.5,7.5],"to":[17.8,7.5]},{"from":[12.333,7.0],"to":[15.2,7.0]},{"from":[14.6,7.0],"to":[14.6,2.1],"arrow":"both","gapTexts":true},{"from":[17.4,7.5],"to":[17.4,1.1],"arrow":true}],"texts":[{"at":[-1.15,7.25],"text":"10 ft","anchor":"end","dy":5},{"at":[14.6,4.55],"text":"s(x) = x − 10","italic":true,"anchor":"middle","dy":5},{"at":[17.95,7.5],"text":"x = 0","italic":true,"dy":5},{"at":[17.55,1.2],"text":"x","italic":true}],"ariaLabel":"The dam's face with the water shaded, as in the previous figure. A line along the top of the dam is labeled x = 0, and an arrow labeled x points down from it. At the left the gap between the top of the dam and the surface of the water is marked 10 ft, and at the right the depth of the water is marked s(x) = x − 10."}
{{< /apfigure >}}

*We first choose a frame of reference.*

To find the width function, we again turn to similar triangles as shown in the figure below.

{{< apfigure kind="figure" >}}
{"unit":26,"polygons":[{"points":[[0.0,7.5],[12.5,7.5],[10.0,0],[2.5,0]]}],"segments":[{"from":[2.5,0],"to":[2.5,7.5]},{"from":[10.0,0],"to":[10.0,7.5]},{"from":[0.0,7.92],"to":[2.5,7.92],"arrow":"both"},{"from":[2.5,7.92],"to":[10.0,7.92],"arrow":"both","gapTexts":true},{"from":[10.0,7.92],"to":[12.5,7.92],"arrow":"both"},{"from":[0.0,7.5],"to":[0.0,8.25]},{"from":[2.5,7.5],"to":[2.5,8.25]},{"from":[10.0,7.5],"to":[10.0,8.25]},{"from":[12.5,7.5],"to":[12.5,8.25]},{"from":[1.067,4.3],"to":[11.433,4.3]},{"from":[1.067,4.68],"to":[11.433,4.68],"arrow":"both","gapTexts":true},{"from":[1.067,4.17],"to":[1.067,5.07]},{"from":[2.5,3.95],"to":[10.0,3.95],"arrow":"both","gapTexts":true},{"from":[10.0,3.95],"to":[11.433,3.95],"arrow":"both"},{"from":[11.433,5.07],"to":[11.433,3.6]},{"from":[12.5,7.5],"to":[13.3,7.5]},{"from":[12.7,0],"to":[13.3,0]},{"from":[13.0,7.5],"to":[13.0,0],"arrow":"both","gapTexts":true}],"texts":[{"at":[1.25,8.35],"text":"250 ft","anchor":"middle"},{"at":[6.25,7.92],"text":"750 ft","anchor":"middle","dy":5},{"at":[11.25,8.35],"text":"250 ft","anchor":"middle"},{"at":[6.25,4.68],"text":"w(x)","italic":true,"anchor":"middle","dy":5},{"at":[6.25,3.95],"text":"750 ft","anchor":"middle","dy":5},{"at":[10.717,3.45],"text":"r","italic":true,"anchor":"middle"},{"at":[13.0,3.75],"text":"750 ft","anchor":"middle","dy":5},{"at":[6.25,-0.6],"text":"750 ft","anchor":"middle"},{"at":[6.25,-1.4],"text":"(a)","anchor":"middle"}],"ariaLabel":"Panel (a): the dam's face, a trapezoid with upper base 1,250 ft, lower base 750 ft, and height 750 ft. Two vertical lines from the ends of the lower base divide the top into 250 ft, 750 ft, and 250 ft. A horizontal segment across the trapezoid is labeled w(x); below it, the 750 ft between the vertical lines and a short piece r out to the slanted right side are marked."}
{{< /apfigure >}}

{{< apfigure kind="figure" >}}
{"unit":26,"polygons":[{"points":[[0.0,7.5],[12.5,7.5],[10.0,0],[2.5,0]]}],"segments":[{"from":[10.0,0],"to":[10.0,7.5]},{"from":[10.0,7.92],"to":[12.5,7.92],"arrow":"both"},{"from":[10.0,7.5],"to":[10.0,8.25]},{"from":[12.5,7.5],"to":[12.5,8.25]},{"from":[10.0,4.3],"to":[11.433,4.3]},{"from":[8.9,7.5],"to":[8.9,4.3],"arrow":"both","gapTexts":true},{"from":[8.9,4.3],"to":[8.9,0],"arrow":"both","gapTexts":true},{"from":[8.55,4.3],"to":[9.25,4.3]},{"from":[12.5,7.5],"to":[13.3,7.5]},{"from":[12.7,0],"to":[13.3,0]},{"from":[13.0,7.5],"to":[13.0,0],"arrow":"both","gapTexts":true}],"texts":[{"at":[11.25,8.35],"text":"250 ft","anchor":"middle"},{"at":[8.9,5.9],"text":"x","italic":true,"anchor":"middle","dy":5},{"at":[8.9,2.15],"text":"750 − x","italic":true,"anchor":"middle","dy":5},{"at":[10.717,3.75],"text":"r","italic":true,"anchor":"middle"},{"at":[13.0,3.75],"text":"750 ft","anchor":"middle","dy":5},{"at":[6.25,-0.7],"text":"(b)","anchor":"middle"}],"ariaLabel":"Panel (b): the same trapezoid. A vertical line from the right end of the lower base to the top cuts off a right triangle 250 ft wide at the top and 750 ft high. A horizontal segment r runs from that line to the slanted side, dividing the height into x above it and 750 − x below it."}
{{< /apfigure >}}

*We use similar triangles to determine a function for the width of the dam. (a) Assumed dimensions of the dam; (b) highlighting the similar triangles.*

From the figure, we see that $w(x)=750+2r.$ Using properties of similar triangles, we get $r=250-(1/3)x.$ Thus,

$$w(x)=1{,}250-\tfrac{2}{3}x\text{ (step 2).}$$

Using a weight-density of $62.4$ lb/ft³ (step 3) and applying the force integral, we get

$$\begin{aligned}F&=\int_a^b\rho w(x)s(x)\,dx\\[4pt]&=\int_{10}^{540}62.4\left(1{,}250-\tfrac{2}{3}x\right)(x-10)\,dx=62.4\int_{10}^{540}-\tfrac{2}{3}\left[x^2-1{,}885x+18{,}750\right]dx\\[4pt]&=-62.4\left(\tfrac{2}{3}\right)\left[\tfrac{x^3}{3}-\tfrac{1{,}885x^2}{2}+18{,}750x\right]\Big|_{10}^{540}\approx8{,}832{,}245{,}000\text{ lb}=4{,}416{,}122.5\text{ t}.\end{aligned}$$

Note the change from pounds to tons ($2{,}000$ lb $=1$ ton) (step 4).

b. Notice that the drought changes our depth function, $s(x),$ and our limits of integration. We have $s(x)=x-135.$ The lower limit of integration is $135.$ The upper limit remains $540.$ Evaluating the integral, we get

$$\begin{aligned}F&=\int_a^b\rho w(x)s(x)\,dx\\[4pt]&=\int_{135}^{540}62.4\left(1{,}250-\tfrac{2}{3}x\right)(x-135)\,dx\\[4pt]&=-62.4\left(\tfrac{2}{3}\right)\int_{135}^{540}(x-1{,}875)(x-135)\,dx\\[4pt]&=-62.4\left(\tfrac{2}{3}\right)\int_{135}^{540}\left(x^2-2{,}010x+253{,}125\right)dx\\[4pt]&=-62.4\left(\tfrac{2}{3}\right)\left[\tfrac{x^3}{3}-1{,}005x^2+253{,}125x\right]\Big|_{135}^{540}\\[4pt]&\approx5{,}015{,}230{,}000\text{ lb}=2{,}507{,}615\text{ t}.\end{aligned}$$

{{< fillin
  question="When the reservoir is at its average level, the surface of the water is about 50 ft below where it would be if the reservoir were full. What is the force on the face of the dam under these circumstances? Enter the exact value, in pounds."
  answer="7164518400"
  answerForm="decimal"
  accept="7164520000"
  answerDisplay="$7{,}164{,}518{,}400$ lb, approximately $7{,}164{,}520{,}000$ lb"
  hint="Change the depth function, $s(x),$ and the limits of integration."
>}}

To learn more about Hoover Dam, see this [article](http://www.openstax.org/l/20_HooverDam) published by the History Channel.

## Key concepts

- Several physical applications of the definite integral are common in engineering and physics.
- Definite integrals can be used to determine the mass of an object if its density function is known.
- Work can also be calculated from integrating a force function, or when counteracting the force of gravity, as in a pumping problem.
- Definite integrals can also be used to calculate the force exerted on an object submerged in a liquid.

## Key equations

| | |
| :--- | :--- |
| **Mass of a one-dimensional object** | $m=\int_a^b\rho(x)\,dx$ |
| **Mass of a circular object** | $m=\int_0^r2\pi x\rho(x)\,dx$ |
| **Work done on an object** | $W=\int_a^bF(x)\,dx$ |
| **Hydrostatic force on a plate** | $F=\int_a^b\rho w(x)s(x)\,dx$ |

## Key terms

- **density function** — a density function describes how mass is distributed throughout an object; it can be a linear density, expressed in terms of mass per unit length; an area density, expressed in terms of mass per unit area; or a volume density, expressed in terms of mass per unit volume; weight-density is also used to describe weight (rather than mass) per unit volume
- **Hooke’s law** — this law states that the force required to compress (or elongate) a spring is proportional to the distance the spring has been compressed (or stretched) from equilibrium; in other words, $F=kx,$ where $k$ is a constant
- **hydrostatic pressure** — the pressure exerted by water on a submerged object
- **work** — the amount of energy it takes to move an object; in physics, when a force is constant, work is expressed as the product of force and distance

## Practice

### Determine the mass of a one-dimensional object from its linear density function

For the following exercises, find the mass of the one-dimensional object.

{{< fillin
  question="A car antenna that is $3$ ft long (starting at $x=0$) and has a density function of $\rho(x)=3x+2$ lb/ft."
  answer="\frac{39}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{39}{2}$"
  hint="Integrate the density function over the length of the antenna, from $x=0$ to $x=3.$"
>}}

{{< fillin
  question="A pencil that is $4$ in. long (starting at $x=2$) and has a density function of $\rho(x)=5/x$ oz/in. Enter the exact value."
  answer="\ln(243)"
  answerForm="exact"
  answerDisplay="$\ln(243)$"
  hint="The pencil runs from $x=2$ to $x=6.$"
>}}

### Determine the mass of a two-dimensional circular object from its radial density function

For the following exercises, find the mass of the two-dimensional object that is centered at the origin.

{{< fillin
  question="An oversized hockey puck of radius $2$ in. with density function $\rho(x)=x^3-2x+5.$ Enter the exact value."
  answer="\frac{332\pi}{15}"
  answerForm="single-term"
  answerDisplay="$\tfrac{332\pi}{15}$"
  hint="Use $m=\int_0^r2\pi x\rho(x)\,dx$ with $r=2.$"
>}}

{{< fillin
  question="A plate of radius $10$ in. with density function $\rho(x)=1+\cos(\pi x).$ You may use the fact that an antiderivative of $x\cos(\pi x)$ is $\tfrac{x\sin(\pi x)}{\pi}+\tfrac{\cos(\pi x)}{\pi^2}.$ Enter the exact value."
  answer="100\pi"
  answerForm="single-term"
  answerDisplay="$100\pi$"
  hint="The mass is $\int_0^{10}2\pi x\rho(x)\,dx.$ Multiply out before you integrate, and use the given antiderivative for one of the two terms."
>}}

{{< fillin
  question="A disk of radius $5$ cm with density function $\rho(x)=\sqrt{3x}.$ Enter the exact value."
  answer="20\pi\sqrt{15}"
  answerForm="single-term"
  answerDisplay="$20\pi\sqrt{15}$"
  hint="Write $x\sqrt{3x}$ as $\sqrt{3}\,x^{3/2}.$"
>}}

### Calculate the work done by a variable force acting along a line

{{< fillin
  question="How much work is done when a person lifts a $50$ lb box of comics onto a truck that is $3$ ft off the ground? Enter the work in foot-pounds."
  answer="150"
  answerForm="decimal"
  answerDisplay="$150$ ft-lb"
  hint="The force is constant, so the work is the force times the distance."
>}}

{{< fillin
  question="Find the work done when you push a box along the floor $2$ m, when you apply a constant force of $F=100$ N. Enter the work in joules."
  answer="200"
  answerForm="decimal"
  answerDisplay="$200$ J"
  hint="The force is constant, so the work is the force times the distance."
>}}

{{< fillin
  question="What is the work done moving a particle from $x=0$ to $x=1$ m if the force acting on it is $F=3x^2$ N? Enter the work in joules."
  answer="1"
  answerForm="decimal"
  answerDisplay="$1$ J"
  hint="Integrate the force from $x=0$ to $x=1.$"
>}}

{{< fillin
  question="A spring has a natural length of $10$ cm. It takes $2$ J to stretch the spring to $15$ cm. How much work would it take to stretch the spring from $15$ cm to $20$ cm? Enter the work in joules."
  answer="6"
  answerForm="decimal"
  answerDisplay="$6$ J"
  hint="Work in meters: measure each stretch from the natural length in meters, find $k$ from the first stretch, then integrate $kx$ over the second."
>}}

{{< fillin
  question="A spring requires $5$ J to stretch the spring from $8$ cm to $12$ cm, and an additional $4$ J to stretch the spring from $12$ cm to $14$ cm. What is the natural length of the spring? Enter the natural length in centimeters."
  answer="5"
  answerForm="decimal"
  answerDisplay="$5$ cm"
  hint="Call the natural length $L;$ each work is $\tfrac{k}{2}$ times a difference of squared stretches, and dividing one equation by the other removes $k.$"
>}}

{{< fillin
  question="A force of $F=20x-x^3$ N stretches a nonlinear spring by $x$ meters. What work is required to stretch the spring from $x=0$ to $x=2$ m? Enter the work in joules."
  answer="36"
  answerForm="decimal"
  answerDisplay="$36$ J"
  hint="Integrate the force from $x=0$ to $x=2.$"
>}}

{{< fillin
  question="A hanging cable of length $100$ ft and weight-density $5$ lb/ft is being wound up. How much work is done to lift the cable $50$ ft? Enter the work in foot-pounds."
  answer="18750"
  answerForm="decimal"
  answerDisplay="$18{,}750$ ft-lb"
  hint="Measure $x$ down from the top. Cable within $50$ ft of the top rises only as far as it lies below the top; the lower $50$ ft each rises the full $50$ ft."
>}}

{{< fillin
  question="A pyramid of height $500$ ft has a square base $800$ ft by $800$ ft. Find the area $A$ at height $h.$ If the rock used to build the pyramid weighs approximately $w=100\text{ lb/ft}^3,$ how much work did it take to lift all the rock? Enter the exact work in foot-pounds."
  answer="\frac{4}{3}\times10^{12}"
  answerForm="exact"
  answerDisplay="$\tfrac{4}{3}\times10^{12}$ ft-lb"
  hint="The cross-section at height $h$ is a square whose side shrinks linearly from $800$ ft at $h=0$ to $0$ at $h=500;$ a layer at height $h$ is lifted $h$ ft."
>}}

{{< fillin
  question="The force of gravity on a mass $m$ is $F=-\left((GMm)/x^2\right)$ newtons. For a rocket of mass $m=1{,}000\text{ kg},$ compute the work to lift the rocket from $x=6{,}400$ to $x=6{,}500$ km. (*Note*: $G=6.67\times10^{-11}\text{ N m}^2/\text{kg}^2$ and $M=6\times10^{24}\text{ kg}.$) Enter the work in joules, in scientific notation with three significant figures."
  answer="9.62\times10^8"
  answerForm="sig-figs:3 last-digit:0 scientific-notation"
  answerDisplay="$9.62\times10^8$ J"
  hint="Convert the distances to meters. The work to lift is $\int GMm/x^2\,dx$ from $6.4\times10^6$ to $6.5\times10^6.$"
>}}

*Source note:* the source’s printed answer to this exercise differs from the value its own numbers give; the key here is the value the stem’s numbers give.

### Calculate the work done in pumping a liquid from one height to another

{{< fillin
  question="Find the work required to pump all the water out of a cylinder that has a circular base of radius $5$ ft and height $200$ ft, if the cylinder is only half full. Use the fact that the density of water is $62$ lb/ft³. Enter the exact work in foot-pounds, as a multiple of $\pi.$"
  answer="23250000\pi"
  answerForm="single-term"
  answerDisplay="$23{,}250{,}000\pi$ ft-lb"
  hint="With $x$ measured down from the top, the water fills $100\le x\le200,$ and a layer at depth $x$ is lifted $x$ ft."
>}}

{{< fillin
  question="A cylinder of depth $H$ and cross-sectional area $A$ stands full of water at density $\rho.$ Compute the work to pump all the water to the top. Enter the work in terms of $A,$ $\rho,$ and $H.$"
  answer="\frac{A\rho H^2}{2}"
  answerForm="single-term"
  answerDisplay="$\tfrac{A\rho H^2}{2}$"
  hint="A layer at depth $x$ has weight $\rho A\,\Delta x$ and is lifted $x.$"
>}}

### Find the hydrostatic force against a submerged vertical plate

A rectangular dam is $40$ ft high and $60$ ft wide. Assume the weight density of water is 62.5 lb/ft³.

{{< fillin
  question="Compute the total force $F$ on the dam when the surface of the water is at the top of the dam. Enter the force in pounds."
  answer="3000000"
  answerForm="decimal"
  answerDisplay="$3{,}000{,}000$ lb"
  hint="With $x=0$ at the surface, the depth is $s(x)=x$ and the width is $60$ ft from $x=0$ to $x=40.$"
>}}

{{< fillin
  question="Compute the total force $F$ on the dam when the surface of the water is halfway down the dam. Enter the force in pounds."
  answer="750000"
  answerForm="decimal"
  answerDisplay="$750{,}000$ lb"
  hint="The water is now $20$ ft deep."
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 2.5: Physical Applications](https://openstax.org/books/calculus-volume-2/pages/2-5-physical-applications) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source figure is recreated as an apfigure spec, drawn in one color, and each multi-panel figure is drawn as separate panels. The rod, the disk and washer, the springs, the tanks, the trough, the submerged plates, and the dam are drawn from points measured on the source art; the tanks, the cone, the end of the trough, and the dam are drawn to the dimensions the text gives, and each circular rim or plate seen at an angle is drawn as an ellipse. The source’s graded shading is drawn as flat shading: the water in the tanks, the trough, and the reservoir is shaded, and a tank’s walls are not. The plate submerged horizontally, which the source draws white in darker water, is drawn a shade darker than the water around it. In the drawings of the reservoir the gap of 10 ft between the top of the dam and the water is drawn wider than to scale, as the source draws it, so that its arrows can be read. The photograph of the Hoover Dam is omitted, and the drawing of the dam’s face printed beside it is drawn. Equation numbers are dropped, and cross-references to numbered figures and equations are reworded to point to them in place or by name. Each checkpoint is an interactive component with an exact-value or rounding instruction where its answer calls for one, and the unit of each answer is named in its instruction and not typed; the pumping checkpoint names the example’s weight-density of water and a rounding to one decimal place, the checkpoint on the dam at its average level takes the force in pounds and not in tons, and its exact value and the source’s rounded value are both accepted. Selected end-of-section exercises are adapted into interactive practice, grouped under the section’s objectives, each exercise’s instruction carried in its own stem or in a line above its group, and the [T] technology marker is dropped. The exercises on the hanging cable and on the half-full cylinder carry the data of the unanswered exercise before each, in the source’s words. In the exercise on the pyramid, only the work is asked: neither the area at height $h$ nor the weight of the rock is asked. The exercise on the plate with density $1+\cos(\pi x)$ gives an antiderivative it needs, which is found by a method the section does not use. In the exercise on the rocket the source’s instruction to state the answer with three significant figures is the item’s answer instruction, and a source note under it says that the source’s printed answer differs from the value the stem’s numbers give. The exercise on the rectangular dam is two items, one for each water level. The “show that” exercise on a cone-shaped tank is not asked, and the exercises the source leaves without an answer are not included. The approximate work in the two pumping examples is rounded from the values computed there, where the source’s rounded values are $5{,}000$ J too high and $10$ ft-lb too low, and panel (a) of the figure of similar triangles draws the $x$-axis pointing down (source notes mark all three). In panel (b) of the trough’s figure $x=0$ stands at the end of the water line. “The interval from $[0,r]$” reads “the interval $[0,r],$” and the unit “lbs” reads “lb.”</small>
