---
title: Applications
description: >-
  Simple, damped, and forced harmonic motion, and the RLC series circuit — adapted from OpenStax Calculus Volume 3, Section 7.3.
source_section: "7.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Solve a second-order differential equation representing simple harmonic motion.
- Solve a second-order differential equation representing damped simple harmonic motion.
- Solve a second-order differential equation representing forced simple harmonic motion.
- Solve a second-order differential equation representing charge and current in an RLC series circuit.
{{< /callout >}}

We saw in the chapter introduction that second-order linear differential equations are used to model many situations in physics and engineering. In this section, we look at how this works for systems of an object with mass attached to a vertical spring and an electric circuit containing a resistor, an inductor, and a capacitor connected in series. Models such as these can be used to approximate other more complicated situations; for example, bonds between atoms or molecules are often modeled as springs that vibrate, as described by these same differential equations.

## Simple Harmonic Motion

Consider a mass suspended from a spring attached to a rigid support. (This is commonly called a spring-mass system.) Gravity is pulling the mass downward and the restoring force of the spring is pulling the mass upward. As shown in the following figure, when these two forces are equal, the mass is said to be at the equilibrium position. If the mass is displaced from equilibrium, it oscillates up and down. This behavior can be modeled by a second-order constant-coefficient differential equation.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Three springs hang side by side from three supports at one height. (a) A spring in its natural position, with length L. (b) The same spring at equilibrium with a mass m on its lower end, where mg = ks. The spring is longer than L by s. (c) The spring in motion. A dashed line from the equilibrium level of (b) is labeled x = 0. It lies L + s below the support, and the mass is x below it.","unit":30,"maxWidth":560,"polygons":[{"points":[[1.425,10.3],[5.075,10.3],[5.075,10.025],[1.425,10.025]],"fill":true},{"points":[[6.1,10.3],[9.75,10.3],[9.75,10.025],[6.1,10.025]],"fill":true},{"points":[[10.75,10.3],[14.4,10.3],[14.4,10.025],[10.75,10.025]],"fill":true},{"points":[[7.25,4.3],[8.6,4.3],[8.6,3.325],[7.25,3.325]],"fill":true},{"points":[[11.9,2.35],[13.25,2.35],[13.25,1.375],[11.9,1.375]],"fill":true}],"segments":[{"from":[3.25,10.025],"to":[3.25,9.85]},{"from":[3.25,9.85],"to":[3.825,9.747]},{"from":[3.825,9.747],"to":[2.675,9.543]},{"from":[2.675,9.543],"to":[3.825,9.338]},{"from":[3.825,9.338],"to":[2.675,9.133]},{"from":[2.675,9.133],"to":[3.825,8.928]},{"from":[3.825,8.928],"to":[2.675,8.723]},{"from":[2.675,8.723],"to":[3.825,8.518]},{"from":[3.825,8.518],"to":[2.675,8.312]},{"from":[2.675,8.312],"to":[3.825,8.107]},{"from":[3.825,8.107],"to":[2.675,7.903]},{"from":[2.675,7.903],"to":[3.825,7.697]},{"from":[3.825,7.697],"to":[2.675,7.492]},{"from":[2.675,7.492],"to":[3.825,7.287]},{"from":[3.825,7.287],"to":[2.675,7.083]},{"from":[2.675,7.083],"to":[3.825,6.878]},{"from":[3.825,6.878],"to":[2.675,6.672]},{"from":[2.675,6.672],"to":[3.825,6.468]},{"from":[3.825,6.468],"to":[2.675,6.263]},{"from":[2.675,6.263],"to":[3.825,6.058]},{"from":[3.825,6.058],"to":[2.675,5.853]},{"from":[2.675,5.853],"to":[3.25,5.75]},{"from":[3.25,5.75],"to":[3.25,5.475]},{"from":[7.925,10.025],"to":[7.925,9.85]},{"from":[7.925,9.85],"to":[8.5,9.719]},{"from":[8.5,9.719],"to":[7.35,9.456]},{"from":[7.35,9.456],"to":[8.5,9.194]},{"from":[8.5,9.194],"to":[7.35,8.931]},{"from":[7.35,8.931],"to":[8.5,8.669]},{"from":[8.5,8.669],"to":[7.35,8.406]},{"from":[7.35,8.406],"to":[8.5,8.144]},{"from":[8.5,8.144],"to":[7.35,7.881]},{"from":[7.35,7.881],"to":[8.5,7.619]},{"from":[8.5,7.619],"to":[7.35,7.356]},{"from":[7.35,7.356],"to":[8.5,7.094]},{"from":[8.5,7.094],"to":[7.35,6.831]},{"from":[7.35,6.831],"to":[8.5,6.569]},{"from":[8.5,6.569],"to":[7.35,6.306]},{"from":[7.35,6.306],"to":[8.5,6.044]},{"from":[8.5,6.044],"to":[7.35,5.781]},{"from":[7.35,5.781],"to":[8.5,5.519]},{"from":[8.5,5.519],"to":[7.35,5.256]},{"from":[7.35,5.256],"to":[8.5,4.994]},{"from":[8.5,4.994],"to":[7.35,4.731]},{"from":[7.35,4.731],"to":[7.925,4.6]},{"from":[7.925,4.6],"to":[7.925,4.3]},{"from":[12.575,10.025],"to":[12.575,9.85]},{"from":[12.575,9.85],"to":[13.15,9.67]},{"from":[13.15,9.67],"to":[12,9.31]},{"from":[12,9.31],"to":[13.15,8.95]},{"from":[13.15,8.95],"to":[12,8.59]},{"from":[12,8.59],"to":[13.15,8.23]},{"from":[13.15,8.23],"to":[12,7.87]},{"from":[12,7.87],"to":[13.15,7.51]},{"from":[13.15,7.51],"to":[12,7.15]},{"from":[12,7.15],"to":[13.15,6.79]},{"from":[13.15,6.79],"to":[12,6.43]},{"from":[12,6.43],"to":[13.15,6.07]},{"from":[13.15,6.07],"to":[12,5.71]},{"from":[12,5.71],"to":[13.15,5.35]},{"from":[13.15,5.35],"to":[12,4.99]},{"from":[12,4.99],"to":[13.15,4.63]},{"from":[13.15,4.63],"to":[12,4.27]},{"from":[12,4.27],"to":[13.15,3.91]},{"from":[13.15,3.91],"to":[12,3.55]},{"from":[12,3.55],"to":[13.15,3.19]},{"from":[13.15,3.19],"to":[12,2.83]},{"from":[12,2.83],"to":[12.575,2.65]},{"from":[12.575,2.65],"to":[12.575,2.35]},{"from":[4.35,10.025],"to":[4.35,5.475],"arrow":"both"},{"from":[9.1,10.025],"to":[9.1,5.475],"arrow":"both"},{"from":[9.1,5.475],"to":[9.1,4.3],"arrow":"both"},{"from":[14.05,10.025],"to":[14.05,4.3],"arrow":"both"},{"from":[14.05,4.3],"to":[14.05,2.35],"arrow":"both"},{"from":[3.25,5.475],"to":[9.65,5.475],"dashed":true},{"from":[8.6,4.3],"to":[15.35,4.3],"dashed":true},{"from":[13.25,2.35],"to":[14.5,2.35],"dashed":true}],"texts":[{"at":[4.55,7.625],"text":"L","italic":true},{"at":[9.3,7.625],"text":"L","italic":true},{"at":[9.3,4.75],"text":"s","italic":true},{"at":[14.25,7.05],"text":"L + s","italic":true},{"at":[14.25,3.175],"text":"x","italic":true},{"at":[15.55,4.175],"text":"x = 0","italic":true},{"at":[7.925,3.675],"text":"m","anchor":"middle","italic":true},{"at":[12.575,1.725],"text":"m","anchor":"middle","italic":true},{"at":[3.25,4.75],"text":"natural position","anchor":"middle"},{"at":[3.25,4.2],"text":"of spring","anchor":"middle"},{"at":[7.925,2.675],"text":"equilibrium:","anchor":"middle"},{"at":[7.925,2.125],"text":"mg = ks","anchor":"middle","italic":true},{"at":[12.575,0.725],"text":"in motion","anchor":"middle"},{"at":[3.25,-0.125],"text":"(a)","anchor":"middle"},{"at":[7.925,-0.125],"text":"(b)","anchor":"middle"},{"at":[12.575,-0.125],"text":"(c)","anchor":"middle"}]}
{{< /apfigure >}}

*A spring in its natural position (a), at equilibrium with a mass $m$ attached (b), and in oscillatory motion (c).*

Let $x(t)$ denote the displacement of the mass from equilibrium. Note that for spring-mass systems of this type, it is customary to adopt the convention that down is positive. Thus, a positive displacement indicates the mass is *below* the equilibrium point, whereas a negative displacement indicates the mass is *above* equilibrium. Displacement is usually given in feet in the English system or meters in the metric system.

Consider the forces acting on the mass. The force of gravity is given by $mg.$ In the English system, mass is in slugs and the acceleration resulting from gravity is in feet per second squared. The acceleration resulting from gravity is constant, so in the English system, $g=32\text{ ft/sec}^2.$ Recall that $1\text{ slug-foot/sec}^2$ is a pound, so the expression $mg$ can be expressed in pounds. Metric system units are kilograms for mass and $\text{m/sec}^2$ for gravitational acceleration. In the metric system, we have $g=9.8\text{ m/sec}^2.$

According to Hooke’s law, the restoring force of the spring is proportional to the displacement and acts in the opposite direction from the displacement, so the restoring force is given by $-k(s+x).$ The spring constant is given in pounds per foot in the English system and in newtons per meter in the metric system.

Now, by Newton’s second law, the sum of the forces on the system (gravity plus the restoring force) is equal to mass times acceleration, so we have

$$\begin{aligned}mx''&=-k(s+x)+mg\\[4pt]&=-ks-kx+mg.\end{aligned}$$

However, by the way we have defined our equilibrium position, $mg=ks,$ the differential equation becomes

$$mx''+kx=0.$$

It is convenient to rearrange this equation and introduce a new variable, called the angular frequency, $\omega.$ Letting $\omega=\sqrt{k/m},$ we can write the equation as

$$x''+\omega^2x=0.$$

This differential equation has the general solution

$$x(t)=c_1\cos\omega t+c_2\sin\omega t,$$

which gives the position of the mass at any point in time. The motion of the mass is called **simple harmonic motion**. The period of this motion (the time it takes to complete one oscillation) is $T=\tfrac{2\pi}{\omega}$ and the frequency is $f=\tfrac{1}{T}=\tfrac{\omega}{2\pi}$ (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(t) = sin 2t for t from 0 to about 9.8, a wave that starts at the origin, rises first, and repeats with one height and one width. A double arrow from the second peak to the third is labeled T = 2π/ω.","xMin":-0.5,"xMax":10.1,"yMin":-2,"yMax":2.2,"xUnit":42,"yUnit":44,"maxWidth":500,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"sin(2t)","var":"t","from":0,"to":9.84,"arrows":false}],"segments":[{"from":[3.927,1.28],"to":[7.069,1.28],"arrows":true}],"texts":[{"at":[0,0],"dx":-11,"dy":16,"text":"0","anchor":"middle"},{"at":[5.498,1.28],"dy":-14,"text":"T = \\frac{2π}{ω}","anchor":"middle","italic":true},{"at":[5.498,-1.45],"text":"f(t) = sin 2t","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*A graph of vertical displacement versus time for simple harmonic motion.*

### Example: Simple Harmonic Motion

Assume an object weighing 2 lb stretches a spring 6 in. Find the equation of motion if the spring is released from the equilibrium position with an upward velocity of 16 ft/sec. What is the period of the motion?

**Solution**

We first need to find the spring constant. We have

$$\begin{aligned}mg&=ks\\[4pt]2&=k\left(\tfrac{1}{2}\right)\\[4pt]k&=4.\end{aligned}$$

We also know that weight $W$ equals the product of mass $m$ and the acceleration due to gravity $g.$ In English units, the acceleration due to gravity is $32\text{ ft/sec}^2.$

$$\begin{aligned}W&=mg\\[4pt]2&=m(32)\\[4pt]m&=\tfrac{1}{16}\end{aligned}$$

Thus, the differential equation representing this system is

$$\tfrac{1}{16}x''+4x=0.$$

Multiplying through by 16, we get $x''+64x=0,$ which can also be written in the form $x''+(8^2)x=0.$ This equation has the general solution

$$x(t)=c_1\cos(8t)+c_2\sin(8t).$$

The mass was released from the equilibrium position, so $x(0)=0,$ and it had an initial upward velocity of 16 ft/sec, so $x'(0)=-16.$ Applying these initial conditions to solve for $c_1$ and $c_2$ gives

$$x(t)=-2\sin8t.$$

The period of this motion is $\tfrac{2\pi}{8}=\tfrac{\pi}{4}$ sec.

{{< fillin
  question="A 200-g mass stretches a spring 5 cm. Find the equation of motion of the mass if it is released from rest from a position 10 cm below the equilibrium position. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="0.1\cos(14t)"
  hint="First find the spring constant. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A 200-g mass stretches a spring 5 cm. The mass is released from rest from a position 10 cm below the equilibrium position. What is the frequency of this motion? Enter the frequency in hertz, as an exact value."
  answer="\frac{7}{\pi}"
  answerForm="exact"
  hint="First find the spring constant."
>}}

Writing the general solution in the form $x(t)=c_1\cos(\omega t)+c_2\sin(\omega t)$ has some advantages. It is easy to see the link between the differential equation and the solution, and the period and frequency of motion are evident. This form of the function tells us very little about the amplitude of the motion, however. In some situations, we may prefer to write the solution in the form

$$x(t)=A\sin(\omega t+\phi).$$

Although the link to the differential equation is not as explicit in this case, the period and frequency of motion are still evident. Furthermore, the amplitude of the motion, $A,$ is obvious in this form of the function. The constant $\phi$ is called a *phase shift* and has the effect of shifting the graph of the function to the left or right.

To convert the solution to this form, we want to find the values of $A$ and $\phi$ such that

$$c_1\cos(\omega t)+c_2\sin(\omega t)=A\sin(\omega t+\phi).$$

We first apply the trigonometric identity

$$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$$

to get

$$\begin{aligned}c_1\cos(\omega t)+c_2\sin(\omega t)&=A(\sin(\omega t)\cos\phi+\cos(\omega t)\sin\phi)\\[4pt]&=A\sin\phi(\cos(\omega t))+A\cos\phi(\sin(\omega t)).\end{aligned}$$

Thus,

$$c_1=A\sin\phi\quad\text{and}\quad c_2=A\cos\phi.$$

If we square both of these equations and add them together, we get

$$\begin{aligned}c_1^2+c_2^2&=A^2\sin^2\phi+A^2\cos^2\phi\\[4pt]&=A^2(\sin^2\phi+\cos^2\phi)\\[4pt]&=A^2.\end{aligned}$$

Thus,

$$A=\sqrt{c_1^2+c_2^2}.$$

Now, to find $\phi,$ go back to the equations for $c_1$ and $c_2,$ but this time, divide the first equation by the second equation to get

$$\begin{aligned}\frac{c_1}{c_2}&=\frac{A\sin\phi}{A\cos\phi}\\[8pt]&=\tan\phi.\end{aligned}$$

Then,

$$\tan\phi=\frac{c_1}{c_2}.$$

We summarize this finding in the following theorem.

{{< callout type="info" >}}
**Solution to the Equation for Simple Harmonic Motion**

The function $x(t)=c_1\cos(\omega t)+c_2\sin(\omega t)$ can be written in the form $x(t)=A\sin(\omega t+\phi),$ where $A=\sqrt{c_1^2+c_2^2}$ and $\tan\phi=\tfrac{c_1}{c_2}.$
{{< /callout >}}

Note that when using the formula $\tan\phi=\tfrac{c_1}{c_2}$ to find $\phi,$ we must take care to ensure $\phi$ is in the right quadrant (see the following figure).

{{< apfigure kind="graph" >}}
{"ariaLabel":"A sine wave of height A that crosses the t-axis, rising, at a point to the left of the origin. The distance from that point to the origin is labeled φ/ω. The distance between two neighboring peaks is labeled T = 2π/ω. The height A is marked on the x-axis, which is vertical.","xMin":-1.7,"xMax":9.3,"yMin":-2,"yMax":2.2,"xUnit":42,"yUnit":60,"maxWidth":520,"grid":false,"xLabel":"t","yLabel":"x","yMarks":[{"at":1,"label":"A"}],"functions":[{"f":"sin(2t+1.055)","var":"t","from":-1.37,"to":8.95,"arrows":false}],"segments":[{"from":[3.399,1.07],"to":[3.399,1.36]},{"from":[6.541,1.07],"to":[6.541,1.36]},{"from":[4.19,1.21],"to":[3.399,1.21],"arrows":"end"},{"from":[5.75,1.21],"to":[6.541,1.21],"arrows":"end"},{"from":[-0.527,-0.06],"to":[-0.527,-0.4]},{"from":[-1.027,-0.23],"to":[-0.527,-0.23],"arrows":"end"},{"from":[0.5,-0.23],"to":[0,-0.23],"arrows":"end"}],"texts":[{"at":[4.97,1.21],"dy":4,"text":"T = \\frac{2π}{ω}","anchor":"middle","italic":true},{"at":[-0.264,-0.23],"dy":4,"text":"\\frac{φ}{ω}","anchor":"middle","italic":true}]}
{{< /apfigure >}}

*A graph of vertical displacement versus time for simple harmonic motion with a phase change.*

### Example: Expressing the Solution with a Phase Shift

Express the following functions in the form $A\sin(\omega t+\phi).$ What is the frequency of motion? The amplitude?

a. $x(t)=2\cos(3t)+\sin(3t)$

b. $x(t)=3\cos(2t)-2\sin(2t)$

**Solution**

a. We have

$$A=\sqrt{c_1^2+c_2^2}=\sqrt{2^2+1^2}=\sqrt{5}$$

and

$$\tan\phi=\frac{c_1}{c_2}=\tfrac{2}{1}=2.$$

Note that both $c_1$ and $c_2$ are positive, so $\phi$ is in the first quadrant. Thus,

$$\phi\approx1.107\text{ rad},$$

so we have

$$x(t)=2\cos(3t)+\sin(3t)=\sqrt{5}\sin(3t+1.107).$$

The frequency is $\tfrac{\omega}{2\pi}=\tfrac{3}{2\pi}\approx0.477.$ The amplitude is $\sqrt{5}.$

b. We have

$$A=\sqrt{c_1^2+c_2^2}=\sqrt{3^2+2^2}=\sqrt{13}$$

and

$$\tan\phi=\frac{c_1}{c_2}=\frac{3}{-2}=-\tfrac{3}{2}.$$

Note that $c_1$ is positive but $c_2$ is negative, so $\phi$ is in the second quadrant. Thus,

$$\phi\approx2.159\text{ rad},$$

so we have

$$\begin{aligned}x(t)&=3\cos(2t)-2\sin(2t)\\[4pt]&=\sqrt{13}\sin(2t+2.159).\end{aligned}$$

*Source note:* The source puts $\phi$ of part b. in the fourth quadrant, with $\phi\approx-0.983$ and $x(t)=\sqrt{13}\sin(2t-0.983).$ That function starts at $-3,$ and the given one starts at $3.$ Since $A\sin\phi=c_1$ is positive and $A\cos\phi=c_2$ is negative, $\phi$ is in the second quadrant.

The frequency is $\tfrac{\omega}{2\pi}=\tfrac{2}{2\pi}\approx0.318.$ The amplitude is $\sqrt{13}.$

{{< fillin
  question="Express the function $x(t)=\cos(4t)+4\sin(4t)$ in the form $A\sin(\omega t+\phi).$ What is the amplitude? Enter the amplitude $A$ as an exact value."
  answer="\sqrt{17}"
  answerForm="simplified-radical"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Express the function $x(t)=\cos(4t)+4\sin(4t)$ in the form $A\sin(\omega t+\phi).$ What is the phase shift? Enter $\phi$ in radians, with $0<\phi<\tfrac{\pi}{2}.$ Round to three decimal places."
  answer="0.245"
  answerForm="decimal"
  hint="Use the process from the previous example."
>}}

{{< fillin
  question="Express the function $x(t)=\cos(4t)+4\sin(4t)$ in the form $A\sin(\omega t+\phi).$ What is the frequency of motion? Enter the frequency in hertz, with $t$ in seconds, as an exact value."
  answer="\frac{2}{\pi}"
  answerForm="exact"
  hint="Use the process from the previous example."
>}}

## Damped Vibrations

With the model just described, the motion of the mass continues indefinitely. Clearly, this doesn’t happen in the real world. In the real world, there is almost always some friction in the system, which causes the oscillations to die off slowly—an effect called *damping*. So now let’s look at how to incorporate that damping force into our differential equation.

Physical spring-mass systems almost always have some damping as a result of friction, air resistance, or a physical damper, called a *dashpot* (a pneumatic cylinder; see the following figure).

{{< apfigure kind="figure" >}}
{"ariaLabel":"A dashpot seen from the side. A long closed cylinder holds a piston that fits inside it. A thin rod runs from the piston along the axis of the cylinder and out through the cap at one end.","unit":24,"polygons":[{"points":[[1.364,10.014],[2.178,9.201],[0.799,7.822],[-0.014,8.636]],"fill":true},{"points":[[1.93,8.954],[2.319,8.565],[1.435,7.681],[1.046,8.07]]},{"points":[[2.637,8.883],[6.986,4.534],[5.466,3.014],[1.117,7.363]]},{"points":[[3.751,7.769],[4.953,6.567],[3.433,5.047],[2.231,6.249]],"fill":true},{"points":[[4.264,5.878],[6.296,3.845],[6.155,3.704],[4.122,5.736]]},{"points":[[6.986,4.534],[7.799,3.721],[6.279,2.201],[5.466,3.014]],"fill":true},{"points":[[7.11,3.032],[9.549,0.592],[9.408,0.451],[6.968,2.89]]},{"points":[[9.638,0.681],[10.203,0.115],[9.885,-0.203],[9.319,0.362]],"fill":true}]}
{{< /apfigure >}}

*A dashpot is a pneumatic cylinder that dampens the motion of an oscillating system.*

Because damping is primarily a friction force, we assume it is proportional to the velocity of the mass and acts in the opposite direction. So the damping force is given by $-bx'$ for some constant $b>0.$ Again applying Newton’s second law, the differential equation becomes

$$mx''+bx'+kx=0.$$

Then the associated characteristic equation is

$$m\lambda^2+b\lambda+k=0.$$

Applying the quadratic formula, we have

$$\lambda=\frac{-b\pm\sqrt{b^2-4mk}}{2m}.$$

Just as in [Second-Order Linear Equations](/math/calculus-volume-3/07-second-order-differential-equations/01-second-order-linear-equations/) we consider three cases, based on whether the characteristic equation has distinct real roots, a repeated real root, or complex conjugate roots.

## Case 1: $b^2>4mk$

In this case, we say the system is *overdamped*. The general solution has the form

$$x(t)=c_1e^{\lambda_1t}+c_2e^{\lambda_2t},$$

where both $\lambda_1$ and $\lambda_2$ are less than zero. Because the exponents are negative, the displacement decays to zero over time, usually quite quickly. Overdamped systems do not oscillate (no more than one change of direction), but simply move back toward the equilibrium position. The following figures show what typical overdamped behavior looks like.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve in a plane with a horizontal t-axis and a vertical x-axis. It starts on the positive x-axis and falls toward the t-axis, steeply at first and then more and more slowly, without crossing it.","xMin":-0.2,"xMax":4.0,"yMin":-0.6,"yMax":1.75,"xUnit":66,"yUnit":62,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"1.42e^(-1.69t)+0.08e^(-5.8t)","var":"t","from":0,"to":3.75,"arrows":false}],"caption":"(a)"}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that starts on the positive x-axis, falls very steeply across the t-axis to one lowest point, then turns and rises more and more slowly toward the t-axis from below.","xMin":-0.2,"xMax":4.0,"yMin":-1.1,"yMax":1.25,"xUnit":66,"yUnit":62,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"-0.763e^(-1.31t)+1.443e^(-25.6t)","var":"t","from":0,"to":3.75,"arrows":false}],"caption":"(b)"}
{{< /apfigure >}}

*Behavior of an overdamped spring-mass system, with no change in direction (a) and only one change in direction (b).*

### Example: Overdamped Spring-Mass System

A 16-lb mass is attached to a 10-ft spring. When the mass comes to rest in the equilibrium position, the spring measures 15 ft 4 in. The system is immersed in a medium that imparts a damping force equal to $\tfrac{5}{2}$ times the instantaneous velocity of the mass. Find the equation of motion if the mass is pushed upward from the equilibrium position with an initial upward velocity of 5 ft/sec. What is the position of the mass after 10 sec? Its velocity?

**Solution**

The mass stretches the spring 5 ft 4 in., or $\tfrac{16}{3}$ ft. Thus, $16=\left(\tfrac{16}{3}\right)k,$ so $k=3.$ We also have $m=\tfrac{16}{32}=\tfrac{1}{2},$ so the differential equation is

$$\tfrac{1}{2}x''+\tfrac{5}{2}x'+3x=0.$$

Multiplying through by 2 gives $x''+5x'+6x=0,$ which has the general solution

$$x(t)=c_1e^{-2t}+c_2e^{-3t}.$$

Applying the initial conditions, $x(0)=0$ and $x'(0)=-5,$ we get

$$x(t)=-5e^{-2t}+5e^{-3t}.$$

After 10 sec the mass is at position

$$x(10)=-5e^{-20}+5e^{-30}\approx-1.0305\times10^{-8}\approx0,$$

so it is, effectively, at the equilibrium position. We have $x'(t)=10e^{-2t}-15e^{-3t},$ so after 10 sec the mass is moving at a velocity of

$$x'(10)=10e^{-20}-15e^{-30}\approx2.061\times10^{-8}\approx0.$$

After only 10 sec, the mass is barely moving.

{{< fillin
  question="A 2-kg mass is attached to a spring with spring constant 24 N/m. The system is then immersed in a medium imparting a damping force equal to 16 times the instantaneous velocity of the mass. Find the equation of motion if it is released from rest at a point 40 cm below equilibrium. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="0.6e^{-2t}-0.2e^{-6t}"
  hint="Follow the process from the previous example. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Case 2: $b^2=4mk$

In this case, we say the system is *critically damped*. The general solution has the form

$$x(t)=c_1e^{\lambda_1t}+c_2te^{\lambda_1t},$$

where $\lambda_1$ is less than zero. The motion of a critically damped system is very similar to that of an overdamped system. It does not oscillate. However, with a critically damped system, if the damping is reduced even a little, oscillatory behavior results. From a practical perspective, physical systems are almost always either overdamped or underdamped (case 3, which we consider next). It is impossible to fine-tune the characteristics of a physical system so that $b^2$ and $4mk$ are exactly equal. The following figures show what typical critically damped behavior looks like.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that starts on the positive x-axis with a level tangent, falls, and approaches the t-axis from above without crossing it.","xMin":-0.2,"xMax":4.0,"yMin":-0.6,"yMax":1.5,"xUnit":66,"yUnit":62,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"(1.12+2.85t)e^(-2.54t)","var":"t","from":0,"to":3.75,"arrows":false}],"caption":"(a)"}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that starts on the positive x-axis, falls steeply across the t-axis to one lowest point, then turns and rises toward the t-axis from below.","xMin":-0.2,"xMax":4.0,"yMin":-1.3,"yMax":1.5,"xUnit":66,"yUnit":62,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"(1.12-8.12t)e^(-2.44t)","var":"t","from":0,"to":3.75,"arrows":false}],"caption":"(b)"}
{{< /apfigure >}}

*Behavior of a critically damped spring-mass system. The system graphed in part (a) has more damping than the system graphed in part (b).*

### Example: Critically Damped Spring-Mass System

A 1-kg mass stretches a spring 20 cm. The system is attached to a dashpot that imparts a damping force equal to 14 times the instantaneous velocity of the mass. Find the equation of motion if the mass is released from equilibrium with an upward velocity of 3 m/sec.

**Solution**

We have $mg=1(9.8)=0.2k,$ so $k=49.$ Then, the differential equation is

$$x''+14x'+49x=0,$$

which has general solution

$$x(t)=c_1e^{-7t}+c_2te^{-7t}.$$

Applying the initial conditions $x(0)=0$ and $x'(0)=-3$ gives

$$x(t)=-3te^{-7t}.$$

{{< fillin
  question="A 1-lb weight stretches a spring 6 in., and the system is attached to a dashpot that imparts a damping force equal to half the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 6 in. below equilibrium. Enter the displacement $x(t)$ in feet, positive below the equilibrium position, as an expression in $t.$"
  answer="\frac{1}{2}e^{-8t}+4te^{-8t}"
  hint="First find the spring constant. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Case 3: $b^2<4mk$

In this case, we say the system is *underdamped*. The general solution has the form

$$x(t)=e^{\alpha t}(c_1\cos(\beta t)+c_2\sin(\beta t)),$$

where $\alpha$ is less than zero. Underdamped systems do oscillate because of the sine and cosine terms in the solution. However, the exponential term dominates eventually, so the amplitude of the oscillations decreases over time. The following figure shows what typical underdamped behavior looks like.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wave that starts at a peak on the positive x-axis and swings above and below the t-axis. Two dashed curves, one above the axis and one below, close in on the t-axis from both sides, and each peak and each low point of the wave lies near one of them, so the swings get smaller as t increases.","xMin":-0.2,"xMax":6.6,"yMin":-1.6,"yMax":1.7,"xUnit":56,"yUnit":66,"grid":false,"xLabel":"t","yLabel":"x","functions":[{"f":"1.25e^(-0.48t)cos(4.8t)","var":"t","from":0,"to":6.25,"arrows":false},{"f":"1.25e^(-0.48t)","var":"t","from":0,"to":6.25,"dashed":true,"arrows":false},{"f":"-1.25e^(-0.48t)","var":"t","from":0,"to":6.25,"dashed":true,"arrows":false}],"maxWidth":430}
{{< /apfigure >}}

*Behavior of an underdamped spring-mass system.*

Note that for all damped systems, $\lim_{t\to\infty}x(t)=0.$ The system always approaches the equilibrium position over time.

### Example: Underdamped Spring-Mass System

A 16-lb weight stretches a spring 3.2 ft. Assume the damping force on the system is equal to the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 9 in. below equilibrium.

**Solution**

We have $k=\tfrac{16}{3.2}=5$ and $m=\tfrac{16}{32}=\tfrac{1}{2},$ so the differential equation is

$$\tfrac{1}{2}x''+x'+5x=0,\quad\text{or}\quad x''+2x'+10x=0.$$

This equation has the general solution

$$x(t)=e^{-t}(c_1\cos(3t)+c_2\sin(3t)).$$

Applying the initial conditions, $x(0)=\tfrac{3}{4}$ and $x'(0)=0,$ we get

$$x(t)=e^{-t}\left(\tfrac{3}{4}\cos(3t)+\tfrac{1}{4}\sin(3t)\right).$$

{{< fillin
  question="A 1-kg mass stretches a spring 49 cm. The system is immersed in a medium that imparts a damping force equal to four times the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 24 cm above equilibrium. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="-0.24e^{-2t}\cos(4t)-0.12e^{-2t}\sin(4t)"
  hint="First find the spring constant. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Example: Chapter Opener: Modeling a Motorcycle Suspension System

For motocross riders, the suspension systems on their motorcycles are very important. The off-road courses on which they ride often include jumps, and losing control of the motorcycle when they land could cost them the race.

This suspension system can be modeled as a damped spring-mass system. We define our frame of reference with respect to the frame of the motorcycle. Assume the end of the shock absorber attached to the motorcycle frame is fixed. Then, the “mass” in our spring-mass system is the motorcycle wheel. We measure the position of the wheel with respect to the motorcycle frame. This may seem counterintuitive, since, in many cases, it is actually the motorcycle frame that moves, but this frame of reference preserves the development of the differential equation that was done earlier. As with earlier development, we define the downward direction to be positive.

When the motorcycle is lifted by its frame, the wheel hangs freely and the spring is uncompressed. This is the spring’s natural position. When the motorcycle is placed on the ground and the rider mounts the motorcycle, the spring compresses and the system is in the equilibrium position (see the following figure).

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two drawings of a wheel that hangs by a spring from a fixed block, with the blocks at one height. On the left, labeled Natural position, the spring is uncompressed. On the right, labeled Equilibrium position, the spring is shorter and the wheel is higher. The height between the lowest points of the two wheels is labeled s.","unit":27,"maxWidth":520,"polygons":[{"points":[[4.475,9.2],[7.575,9.2],[7.575,8.4],[4.475,8.4]],"fill":true},{"points":[[12.05,9.2],[15.15,9.2],[15.15,8.4],[12.05,8.4]],"fill":true}],"segments":[{"from":[6.025,8.4],"to":[6.025,6.8]},{"from":[6.025,6.8],"to":[6.5,6.653]},{"from":[6.5,6.653],"to":[5.55,6.359]},{"from":[5.55,6.359],"to":[6.5,6.066]},{"from":[6.5,6.066],"to":[5.55,5.772]},{"from":[5.55,5.772],"to":[6.5,5.478]},{"from":[6.5,5.478],"to":[5.55,5.184]},{"from":[5.55,5.184],"to":[6.5,4.891]},{"from":[6.5,4.891],"to":[5.55,4.597]},{"from":[5.55,4.597],"to":[6.025,4.45]},{"from":[6.025,4.45],"to":[6.025,3.525]},{"from":[13.6,8.4],"to":[13.6,7.3]},{"from":[13.6,7.3],"to":[14.075,7.2]},{"from":[14.075,7.2],"to":[13.125,7]},{"from":[13.125,7],"to":[14.075,6.8]},{"from":[14.075,6.8],"to":[13.125,6.6]},{"from":[13.125,6.6],"to":[14.075,6.4]},{"from":[14.075,6.4],"to":[13.125,6.2]},{"from":[13.125,6.2],"to":[14.075,6]},{"from":[14.075,6],"to":[13.125,5.8]},{"from":[13.125,5.8],"to":[13.6,5.7]},{"from":[13.6,5.7],"to":[13.6,5.15]},{"from":[9.9,2.05],"to":[13.6,2.05]},{"from":[6.025,0.425],"to":[10.4,0.425]},{"from":[10.15,2.05],"to":[10.15,0.425],"arrow":"both","gapTexts":true},{"from":[2.375,6.95],"to":[5.2,5.5],"arrow":true}],"circles":[{"at":[6.025,3.375],"r":2.95},{"at":[6.025,3.375],"r":0.15},{"at":[13.6,5],"r":2.95},{"at":[13.6,5],"r":0.15}],"texts":[{"at":[10.15,1.1],"text":"s","anchor":"middle","italic":true},{"at":[6.025,9.5],"text":"Natural position","anchor":"middle"},{"at":[13.6,9.5],"text":"Equilibrium position","anchor":"middle"},{"at":[1.5,7.65],"text":"Uncompressed","anchor":"middle"},{"at":[1.5,7.1],"text":"spring","anchor":"middle"}]}
{{< /apfigure >}}

*We can use a spring-mass system to model a motorcycle suspension.*

This system can be modeled using the same differential equation we used before:

$$mx''+bx'+kx=0.$$

A motocross motorcycle weighs 204 lb, and we assume a rider weight of 180 lb. When the rider mounts the motorcycle, the suspension compresses 4 in., then comes to rest at equilibrium. The suspension system provides damping equal to 240 times the instantaneous vertical velocity of the motorcycle (and rider).

a. Set up the differential equation that models the behavior of the motorcycle suspension system.

b. We are interested in what happens when the motorcycle lands after taking a jump. Let time $t=0$ denote the time when the motorcycle first contacts the ground. If the motorcycle hits the ground with a velocity of 10 ft/sec downward, find the equation of motion of the motorcycle after the jump.

c. Graph the equation of motion over the first second after the motorcycle hits the ground.

**Solution**

a. We have defined equilibrium to be the point where $mg=ks,$ so we have

$$\begin{aligned}mg&=ks\\[4pt]384&=k\left(\tfrac{1}{3}\right)\\[4pt]k&=1{,}152.\end{aligned}$$

We also have

$$\begin{aligned}W&=mg\\[4pt]384&=m(32)\\[4pt]m&=12.\end{aligned}$$

Therefore, the differential equation that models the behavior of the motorcycle suspension is

$$12x''+240x'+1{,}152x=0.$$

Dividing through by 12, we get

$$x''+20x'+96x=0.$$

b. The differential equation found in part a. has the general solution

$$x(t)=c_1e^{-8t}+c_2e^{-12t}.$$

Now, to determine our initial conditions, we consider the position and velocity of the motorcycle wheel when the wheel first contacts the ground. Since the motorcycle was in the air prior to contacting the ground, the wheel was hanging freely and the spring was uncompressed. Therefore the wheel is 4 in. $\left(\tfrac{1}{3}\text{ ft}\right)$ below the equilibrium position (with respect to the motorcycle frame), and we have $x(0)=\tfrac{1}{3}.$ According to the problem statement, the motorcycle has a velocity of 10 ft/sec downward when the motorcycle contacts the ground, and the frame is still moving down at that speed when the wheel meets the ground. The wheel therefore moves up at 10 ft/sec with respect to the frame, so $x'(0)=-10.$ Applying these initial conditions, we get $c_1=-\tfrac{3}{2}$ and $c_2=\tfrac{11}{6},$ so the equation of motion is

$$x(t)=-\tfrac{3}{2}e^{-8t}+\tfrac{11}{6}e^{-12t}.$$

c. The graph is shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of x(t) = −3/2 e^(−8t) + 11/6 e^(−12t) for t from 0 to 1. It starts at one third on the vertical axis, falls steeply, and crosses the t-axis at about t = 0.05. It is lowest, at about −0.15, near t = 0.15, then rises and approaches the t-axis from below. At t = 1 it can hardly be told from the axis.","xMin":-0.12,"xMax":1.05,"yMin":-0.24,"yMax":0.44,"xUnit":540,"yUnit":600,"maxWidth":680,"grid":false,"tickLabels":true,"gridStep":0.1,"xTickStep":0.1,"yTickStep":0.05,"xLabel":"t","yLabel":"x","functions":[{"f":"-3/2*e^(-8t)+11/6*e^(-12t)","var":"t","from":0,"to":1,"arrows":false}],"texts":[{"at":[0.4,0.25],"text":"x(t) = -\\frac{3}{2}e^{-8t} + \\frac{11}{6}e^{-12t}","italic":true}]}
{{< /apfigure >}}

*Graph of the equation of motion over a time of one second.*

*Source note:* In part b., the source takes $x'(0)=10$ and prints $x(t)=\tfrac{7}{2}e^{-8t}-\tfrac{19}{6}e^{-12t},$ in which the landing stretches the spring further. A landing compresses the spring: the wheel is measured against the frame, and it moves up toward the frame, so $x'(0)=-10$ here. The curve in the source’s figure fits neither equation. It crosses the $t$-axis near $t=0.25$ and rises only to about $0.07.$ The graph here is drawn from the corrected equation.

### Student Project: Landing Vehicle

NASA is planning a mission to Mars. To save money, engineers have decided to adapt one of the moon landing vehicles for the new mission. However, they are concerned about how the different gravitational forces will affect the suspension system that cushions the craft when it touches down. The acceleration resulting from gravity on the moon is $1.6\text{ m/sec}^2,$ whereas on Mars it is $3.7\text{ m/sec}^2.$

The suspension system on the craft can be modeled as a damped spring-mass system. In this case, the spring is below the moon lander, so the spring is slightly compressed at equilibrium, as shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Two drawings of a lander that stands on a landing surface, with a spring and a dashpot side by side between them. On the left, labeled Lander at touchdown, the spring is uncompressed and the lander is a distance L above the surface. On the right, labeled Equilibrium position, the spring is compressed and the lander is lower by s.","unit":31,"maxWidth":560,"polygons":[{"points":[[11.425,5.925],[14.8,5.925],[15.325,3.85],[10.875,3.85]]},{"points":[[18.55,4.95],[21.9,4.95],[22.425,2.875],[18,2.875]]},{"points":[[10.875,0.925],[15.325,0.925],[15.325,0.4],[10.875,0.4]]},{"points":[[18,0.925],[22.425,0.925],[22.425,0.4],[18,0.4]]}],"segments":[{"from":[11.95,3.85],"to":[11.95,3.425]},{"from":[11.95,3.425],"to":[12.325,3.291]},{"from":[12.325,3.291],"to":[11.575,3.022]},{"from":[11.575,3.022],"to":[12.325,2.753]},{"from":[12.325,2.753],"to":[11.575,2.484]},{"from":[11.575,2.484],"to":[12.325,2.216]},{"from":[12.325,2.216],"to":[11.575,1.947]},{"from":[11.575,1.947],"to":[12.325,1.678]},{"from":[12.325,1.678],"to":[11.575,1.409]},{"from":[11.575,1.409],"to":[11.95,1.275]},{"from":[11.95,1.275],"to":[11.95,0.925]},{"from":[19.075,2.875],"to":[19.075,2.475]},{"from":[19.075,2.475],"to":[19.45,2.395]},{"from":[19.45,2.395],"to":[18.7,2.236]},{"from":[18.7,2.236],"to":[19.45,2.077]},{"from":[19.45,2.077],"to":[18.7,1.917]},{"from":[18.7,1.917],"to":[19.45,1.758]},{"from":[19.45,1.758],"to":[18.7,1.598]},{"from":[18.7,1.598],"to":[19.45,1.439]},{"from":[19.45,1.439],"to":[18.7,1.28]},{"from":[18.7,1.28],"to":[19.075,1.2]},{"from":[19.075,1.2],"to":[19.075,0.925]},{"from":[13.963,3.85],"to":[13.963,2.55]},{"from":[13.575,2.55],"to":[14.35,2.55]},{"from":[13.575,2.925],"to":[13.575,2.05]},{"from":[13.575,2.05],"to":[14.35,2.05]},{"from":[14.35,2.05],"to":[14.35,2.925]},{"from":[13.963,2.05],"to":[13.963,0.925]},{"from":[21.087,2.875],"to":[21.087,2]},{"from":[20.7,2],"to":[21.475,2]},{"from":[20.7,2.25],"to":[20.7,1.675]},{"from":[20.7,1.675],"to":[21.475,1.675]},{"from":[21.475,1.675],"to":[21.475,2.25]},{"from":[21.087,1.675],"to":[21.087,0.925]},{"from":[15.55,3.85],"to":[17.5,3.85]},{"from":[15.55,0.925],"to":[16.425,0.925]},{"from":[16.65,2.875],"to":[17.5,2.875]},{"from":[15.975,3.85],"to":[15.975,0.925],"arrow":"both"},{"from":[17.075,3.85],"to":[17.075,2.875],"arrow":"both"},{"from":[9.8,2.725],"to":[11.375,2.3],"arrow":true}],"texts":[{"at":[16.175,2],"text":"L","italic":true},{"at":[17.25,3.225],"text":"s","italic":true},{"at":[13.1,6.45],"text":"Lander at touchdown","anchor":"middle"},{"at":[20.225,6.45],"text":"Equilibrium position","anchor":"middle"},{"at":[8.975,3.275],"text":"Uncompressed","anchor":"middle"},{"at":[8.975,2.725],"text":"Spring","anchor":"middle"},{"at":[10.65,0.525],"text":"Landing surface","anchor":"end"}]}
{{< /apfigure >}}

*The landing craft suspension can be represented as a damped spring-mass system.*

We retain the convention that down is positive. Despite the new orientation, an examination of the forces affecting the lander shows that the same differential equation can be used to model the position of the landing craft relative to equilibrium:

$$mx''+bx'+kx=0,$$

where $m$ is the mass of the lander, $b$ is the damping coefficient, and $k$ is the spring constant.

1. The lander has a mass of 15,000 kg and the spring is 2 m long when uncompressed. The lander is designed to compress the spring 0.5 m to reach the equilibrium position under lunar gravity. The dashpot imparts a damping force equal to 48,000 times the instantaneous velocity of the lander. Set up the differential equation that models the motion of the lander when the craft lands on the moon.
2. Let time $t=0$ denote the instant the lander touches down. The rate of descent of the lander can be controlled by the crew, so that it is descending at a rate of 2 m/sec when it touches down. Find the equation of motion of the lander on the moon.
3. If the lander is traveling too fast when it touches down, it could fully compress the spring and “bottom out.” Bottoming out could damage the landing craft and must be avoided at all costs. Graph the equation of motion found in part 2. If the spring is 0.5 m long when fully compressed, will the lander be in danger of bottoming out?
4. Assuming NASA engineers make no adjustments to the spring or the damper, how far does the lander compress the spring to reach the equilibrium position under Martian gravity?
5. If the lander crew uses the same procedures on Mars as on the moon, and keeps the rate of descent to 2 m/sec, will the lander bottom out when it lands on Mars?
6. What adjustments, if any, should the NASA engineers make to use the lander safely on Mars?

## Forced Vibrations

The last case we consider is when an external force acts on the system. In the case of the motorcycle suspension system, for example, the bumps in the road act as an external force acting on the system. Another example is a spring hanging from a support; if the support is set in motion, that motion would be considered an external force on the system. We model these forced systems with the nonhomogeneous differential equation

$$mx''+bx'+kx=f(t),$$

where the external force is represented by the $f(t)$ term. As we saw in [Nonhomogeneous Linear Equations](/math/calculus-volume-3/07-second-order-differential-equations/02-nonhomogeneous-linear-equations/), differential equations such as this have solutions of the form

$$x(t)=c_1x_1(t)+c_2x_2(t)+x_p(t),$$

where $c_1x_1(t)+c_2x_2(t)$ is the general solution to the complementary equation and $x_p(t)$ is a particular solution to the nonhomogeneous equation. If the system is damped, $\lim_{t\to\infty}\left(c_1x_1(t)+c_2x_2(t)\right)=0.$ Since these terms do not affect the long-term behavior of the system, we call this part of the solution the *transient solution*. The long-term behavior of the system is determined by $x_p(t),$ so we call this part of the solution the **steady-state solution**.

This [website](http://www.openstax.org/l/20_Oscillations) shows a simulation of forced vibrations.

### Example: Forced Vibrations

A mass of 1 slug stretches a spring 2 ft and comes to rest at equilibrium. The system is attached to a dashpot that imparts a damping force equal to eight times the instantaneous velocity of the mass. Find the equation of motion if an external force equal to $f(t)=8\sin(4t)$ is applied to the system beginning at time $t=0.$ What is the transient solution? What is the steady-state solution?

**Solution**

We have $mg=1(32)=2k,$ so $k=16$ and the differential equation is

$$x''+8x'+16x=8\sin(4t).$$

The general solution to the complementary equation is

$$c_1e^{-4t}+c_2te^{-4t}.$$

Assuming a particular solution of the form $x_p(t)=A\cos(4t)+B\sin(4t)$ and using the method of undetermined coefficients, we find $x_p(t)=-\tfrac{1}{4}\cos(4t),$ so

$$x(t)=c_1e^{-4t}+c_2te^{-4t}-\tfrac{1}{4}\cos(4t).$$

At $t=0,$ the mass is at rest in the equilibrium position, so $x(0)=x'(0)=0.$ Applying these initial conditions to solve for $c_1$ and $c_2,$ we get

$$x(t)=\tfrac{1}{4}e^{-4t}+te^{-4t}-\tfrac{1}{4}\cos(4t).$$

The transient solution is $\tfrac{1}{4}e^{-4t}+te^{-4t}.$ The steady-state solution is $-\tfrac{1}{4}\cos(4t).$

{{< fillin
  question="A mass of 2 kg is attached to a spring with constant 32 N/m and comes to rest in the equilibrium position. Beginning at time $t=0,$ an external force equal to $f(t)=68e^{-2t}\cos(4t)$ is applied to the system. Find the equation of motion if there is no damping. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="-\frac{1}{2}\cos(4t)+\frac{9}{4}\sin(4t)+\frac{1}{2}e^{-2t}\cos(4t)-2e^{-2t}\sin(4t)"
  hint="Find the particular solution *before* applying the initial conditions. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A mass of 2 kg is attached to a spring with constant 32 N/m and comes to rest in the equilibrium position. Beginning at time $t=0,$ an external force equal to $f(t)=68e^{-2t}\cos(4t)$ is applied to the system, and there is no damping. What is the transient solution? Enter the transient solution — the part of $x(t)$ that tends to $0$ — as an expression in $t.$"
  answer="\frac{1}{2}e^{-2t}\cos(4t)-2e^{-2t}\sin(4t)"
  hint="Find the particular solution *before* applying the initial conditions. There is no damping here and the external force dies out, so ask of each term of $x(t)$ whether it tends to $0.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A mass of 2 kg is attached to a spring with constant 32 N/m and comes to rest in the equilibrium position. Beginning at time $t=0,$ an external force equal to $f(t)=68e^{-2t}\cos(4t)$ is applied to the system, and there is no damping. What is the steady-state solution — the part of $x(t)$ that remains in the long term? Enter the steady-state solution as an expression in $t.$"
  answer="-\frac{1}{2}\cos(4t)+\frac{9}{4}\sin(4t)"
  hint="Find the particular solution *before* applying the initial conditions. There is no damping here and the external force dies out, so ask of each term of $x(t)$ whether it tends to $0.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Student Project: Resonance

Consider an undamped system exhibiting simple harmonic motion. In the real world, we never truly have an undamped system; some damping always occurs. For theoretical purposes, however, we could imagine a spring-mass system contained in a vacuum chamber. With no air resistance, the mass would continue to move up and down indefinitely.

The frequency of the resulting motion, given by $f=\tfrac{1}{T}=\tfrac{\omega}{2\pi},$ is called the *natural frequency of the system*. If an external force acting on the system has a frequency close to the natural frequency of the system, a phenomenon called *resonance* results. The external force reinforces and amplifies the natural motion of the system.

1. Consider the differential equation $x''+x=0.$ Find the general solution. What is the natural frequency of the system?
2. Now suppose this system is subjected to an external force given by $f(t)=5\cos t.$ Solve the initial-value problem $x''+x=5\cos t,$ $x(0)=0,$ $x'(0)=1.$
3. Graph the solution. What happens to the behavior of the system over time?
4. In the real world, there is always some damping. However, if the damping force is weak, and the external force is strong enough, real-world systems can still exhibit resonance. An example often given is the collapse of the Tacoma Narrows Bridge on November 7, 1940. The bridge had exhibited strange behavior ever since it was built. The roadway had a strange “bounce” to it. On the day it collapsed, a strong windstorm caused the roadway to twist and ripple violently. The bridge was unable to withstand these forces and it ultimately collapsed. For many years the collapse was explained by resonance: the wind was said to push on the bridge at a frequency very close to its natural frequency. Engineers now explain it by *aeroelastic flutter*, in which the twisting of the roadway itself draws energy from a steady wind, so that the twisting grows until the bridge fails.

   *Source note:* The source gives resonance with the wind as the experts’ explanation. K. Y. Billah and R. H. Scanlan showed in the *American Journal of Physics* in 1991 that the bridge’s own motion, not a wind that matched its natural frequency, drove the twisting.

   This [website](http://www.openstax.org/l/20_TacomaNarrow) contains more information about the collapse of the Tacoma Narrows Bridge.

   During the short time the Tacoma Narrows Bridge stood, it became quite a tourist attraction. Several people were on site the day the bridge collapsed, and one of them caught the collapse on film. Watch the [video](http://www.openstax.org/l/20_TacomaNarro2) to see the collapse.
5. Another real-world example of resonance is a singer shattering a crystal wineglass when she sings just the right note. When someone taps a crystal wineglass or wets a finger and runs it around the rim, a tone can be heard. That note is created by the wineglass vibrating at its natural frequency. If a singer then sings that same note at a high enough volume, the glass shatters as a result of resonance.

   The TV show *Mythbusters* aired an episode on this phenomenon. Adam Savage described the experience. Watch this [video](http://www.openstax.org/l/20_glass2) for his account.

## The *RLC* Series Circuit

Consider an electrical circuit containing a resistor, an inductor, and a capacitor, as shown in the figure below. Such a circuit is called an ***RLC* series circuit**. *RLC* circuits are used in many electronic systems, most notably as tuners in AM/FM radios. The tuning knob varies the capacitance of the capacitor, which in turn tunes the radio. Such circuits can be modeled by second-order, constant-coefficient differential equations.

Let $I(t)$ denote the current in the *RLC* circuit and $q(t)$ denote the charge on the capacitor. Furthermore, let $L$ denote inductance in henrys (H), $R$ denote resistance in ohms $(\Omega),$ and $C$ denote capacitance in farads (F). Last, let $E(t)$ denote electric potential in volts (V).

Kirchhoff’s voltage rule states that the sum of the voltage drops around any closed loop must be zero. So, we need to consider the voltage drops across the inductor (denoted $E_L$), the resistor (denoted $E_R$), and the capacitor (denoted $E_C$). Because the *RLC* circuit shown in the figure below includes a voltage source, $E(t),$ which adds voltage to the circuit, we have $E_L+E_R+E_C=E(t).$

We present the formulas below without further development. Those of you interested in the derivation of these formulas should consult a physics text. Using Faraday’s law and Lenz’s law, the voltage drop across an inductor can be shown to be proportional to the instantaneous rate of change of current, with proportionality constant $L.$ Thus,

$$E_L=L\frac{dI}{dt}.$$

Next, according to Ohm’s law, the voltage drop across a resistor is proportional to the current passing through the resistor, with proportionality constant $R.$ Therefore,

$$E_R=RI.$$

Last, the voltage drop across a capacitor is proportional to the charge, $q,$ on the capacitor, with proportionality constant $1/C.$ Thus,

$$E_C=\frac{1}{C}q.$$

Adding these terms together, we get

$$L\frac{dI}{dt}+RI+\frac{1}{C}q=E(t).$$

Noting that $I=\tfrac{dq}{dt},$ this becomes

$$L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{1}{C}q=E(t).$$

Mathematically, this system is analogous to the spring-mass systems we have been examining in this section.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A closed electric circuit drawn as a rectangle. A resistor R, a zigzag, is in the top side; an inductor L, a row of small loops, is in the right side; a capacitor C, two parallel plates, is in the bottom side; and a voltage source E, a circle, is in the left side.","unit":20,"segments":[{"from":[2.5,6.85],"to":[2.5,9.95]},{"from":[2.5,9.95],"to":[7.45,9.95]},{"from":[7.45,9.95],"to":[7.7,10.4]},{"from":[7.7,10.4],"to":[8.175,9.45]},{"from":[8.175,9.45],"to":[8.675,10.4]},{"from":[8.675,10.4],"to":[9.2,9.45]},{"from":[9.2,9.45],"to":[9.7,10.4]},{"from":[9.7,10.4],"to":[10.2,9.45]},{"from":[10.2,9.45],"to":[10.4,9.95]},{"from":[10.4,9.95],"to":[13.85,9.95]},{"from":[13.85,9.95],"to":[13.85,7.05]},{"from":[13.85,4],"to":[13.85,1.25]},{"from":[13.85,1.25],"to":[9.3,1.25]},{"from":[8.6,1.25],"to":[2.5,1.25]},{"from":[2.5,1.25],"to":[2.5,4.15]},{"from":[8.6,2.15],"to":[8.6,0.35]},{"from":[9.3,2.15],"to":[9.3,0.35]}],"circles":[{"at":[2.5,5.5],"r":1.35},{"at":[13.85,6.669],"r":0.381,"from":-90,"to":90},{"at":[13.85,5.906],"r":0.381,"from":-90,"to":90},{"at":[13.85,5.144],"r":0.381,"from":-90,"to":90},{"at":[13.85,4.381],"r":0.381,"from":-90,"to":90}],"texts":[{"at":[8.9,10.85],"text":"R","anchor":"middle","italic":true},{"at":[14.65,5.3],"text":"L","italic":true},{"at":[8.95,2.55],"text":"C","anchor":"middle","italic":true},{"at":[4.25,5.25],"text":"E","italic":true}]}
{{< /apfigure >}}

*An RLC series circuit can be modeled by the same differential equation as a mass-spring system.*

### Example: The *RLC* Series Circuit

Find the charge on the capacitor in an *RLC* series circuit where $L=5/3$ H, $R=10\ \Omega,$ $C=1/30$ F, and $E(t)=300$ V. Assume the initial charge on the capacitor is 0 C and the initial current is 9 A. What happens to the charge on the capacitor over time?

**Solution**

We have

$$\begin{aligned}L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{1}{C}q&=E(t)\\[8pt]\tfrac{5}{3}\frac{d^2q}{dt^2}+10\frac{dq}{dt}+30q&=300\\[8pt]\frac{d^2q}{dt^2}+6\frac{dq}{dt}+18q&=180.\end{aligned}$$

The general solution to the complementary equation is

$$e^{-3t}(c_1\cos(3t)+c_2\sin(3t)).$$

Assume a particular solution of the form $q_p=A,$ where $A$ is a constant. Using the method of undetermined coefficients, we find $A=10.$ So,

$$q(t)=e^{-3t}(c_1\cos(3t)+c_2\sin(3t))+10.$$

Applying the initial conditions $q(0)=0$ and $I(0)=q'(0)=9,$ we find $c_1=-10$ and $c_2=-7.$ So the charge on the capacitor is

$$q(t)=-10e^{-3t}\cos(3t)-7e^{-3t}\sin(3t)+10.$$

Looking closely at this function, we see the first two terms will decay over time (as a result of the negative exponent in the exponential function). Therefore, the capacitor eventually approaches a steady-state charge of 10 C.

{{< fillin
  question="Find the charge on the capacitor in an *RLC* series circuit where $L=1/5$ H, $R=2/5\ \Omega,$ $C=1/2$ F, and $E(t)=50$ V. Assume the initial charge on the capacitor is 0 C and the initial current is 4 A. Enter the charge $q(t)$ in coulombs as an expression in $t.$"
  answer="-25e^{-t}\cos(3t)-7e^{-t}\sin(3t)+25"
  hint="Remember, $E_L=L\tfrac{dI}{dt}.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

## Key concepts

- Second-order constant-coefficient differential equations can be used to model spring-mass systems.
- An examination of the forces on a spring-mass system results in a differential equation of the form

  $$mx''+bx'+kx=f(t),$$

  where $m$ represents the mass, $b$ is the coefficient of the damping force, $k$ is the spring constant, and $f(t)$ represents any net external forces on the system.
- If $b=0,$ there is no damping force acting on the system, and simple harmonic motion results. If $b\ne0,$ the behavior of the system depends on whether $b^2-4mk>0,$ $b^2-4mk=0,$ or $b^2-4mk<0.$
- If $b^2-4mk>0,$ the system is overdamped and does not exhibit oscillatory behavior.
- If $b^2-4mk=0,$ the system is critically damped. It does not exhibit oscillatory behavior, but any slight reduction in the damping would result in oscillatory behavior.
- If $b^2-4mk<0,$ the system is underdamped. It exhibits oscillatory behavior, but the amplitude of the oscillations decreases over time.
- If $f(t)\ne0,$ the solution to the differential equation is the sum of a transient solution and a steady-state solution. The steady-state solution governs the long-term behavior of the system.
- The charge on the capacitor in an *RLC* series circuit can also be modeled with a second-order constant-coefficient differential equation of the form

  $$L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{1}{C}q=E(t),$$

  where $L$ is the inductance, $R$ is the resistance, $C$ is the capacitance, and $E(t)$ is the voltage source.

## Key equations

| | |
| :--- | :--- |
| **Equation of simple harmonic motion** | $x''+\omega^2x=0$ |
| **Solution for simple harmonic motion** | $x(t)=c_1\cos(\omega t)+c_2\sin(\omega t)$ |
| **Alternative form of solution for SHM** | $x(t)=A\sin(\omega t+\phi)$ |
| **Forced harmonic motion** | $mx''+bx'+kx=f(t)$ |
| **Charge in an *RLC* series circuit** | $L\tfrac{d^2q}{dt^2}+R\tfrac{dq}{dt}+\tfrac{1}{C}q=E(t)$ |

## Key terms

- ***RLC* series circuit** — a complete electrical path consisting of a resistor, an inductor, and a capacitor; a second-order, constant-coefficient differential equation can be used to model the charge on the capacitor in an *RLC* series circuit
- **simple harmonic motion** — motion described by the equation $x(t)=c_1\cos(\omega t)+c_2\sin(\omega t),$ as exhibited by an undamped spring-mass system in which the mass continues to oscillate indefinitely
- **steady-state solution** — a solution to a nonhomogeneous differential equation related to the forcing function; in the long term, the solution approaches the steady-state solution

## Practice

### Solve a second-order differential equation representing simple harmonic motion

{{< fillin
  question="A mass weighing 2 lb stretches a spring 2 ft. Find the equation of motion if the spring is released from 2 in. below the equilibrium position with an upward velocity of 8 ft/sec. Enter the displacement $x(t)$ in feet, positive below the equilibrium position, as an expression in $t.$"
  answer="\frac{1}{6}\cos(4t)-2\sin(4t)"
  hint="Write the differential equation from the mass and the spring constant. Then use the starting position and the starting velocity, with down as the positive direction, to find the two constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A mass weighing 2 lb stretches a spring 2 ft. The spring is released from 2 in. below the equilibrium position with an upward velocity of 8 ft/sec. What is the period of the motion? Enter the period in seconds, as an exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Find $\omega$ from the differential equation. The period is the time for one oscillation."
>}}

{{< fillin
  question="A mass weighing 2 lb stretches a spring 2 ft. The spring is released from 2 in. below the equilibrium position with an upward velocity of 8 ft/sec. What is the frequency of the motion? Enter the frequency in hertz, as an exact value."
  answer="\frac{2}{\pi}"
  answerForm="exact"
  hint="Find $\omega$ from the differential equation. The frequency is the number of oscillations in one second."
>}}

{{< fillin
  question="A 400-g mass stretches a spring 5 cm. Find the equation of motion of the mass if it is released from rest from a position 15 cm below the equilibrium position. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="0.15\cos(14t)"
  hint="Write the differential equation from the mass and the spring constant. Then use the starting position and the starting velocity, with down as the positive direction, to find the two constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A 400-g mass stretches a spring 5 cm. The mass is released from rest from a position 15 cm below the equilibrium position. What is the frequency of this motion? Enter the frequency in hertz, as an exact value."
  answer="\frac{7}{\pi}"
  answerForm="exact"
  hint="Find $\omega$ from the differential equation. The frequency is the number of oscillations in one second."
>}}

{{< fillin
  question="A block has a mass of 5 kg and is attached to a vertical spring with a spring constant of 20 N/m. The block is released from the equilibrium position with a downward velocity of 10 m/sec. Find the position function $x(t)$ of the block. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="5\sin(2t)"
  hint="Write the differential equation from the mass and the spring constant. Then use the starting position and the starting velocity, with down as the positive direction, to find the two constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A block has a mass of 5 kg and is attached to a vertical spring with a spring constant of 20 N/m. The block is released from the equilibrium position with a downward velocity of 10 m/sec. Find the period of the vibration. Enter the period in seconds, as an exact value."
  answer="\pi"
  answerForm="evaluated-trig radians single-term"
  hint="Find $\omega$ from the differential equation. The period is the time for one oscillation."
>}}

{{< fillin
  question="A block has a mass of 5 kg and is attached to a vertical spring with a spring constant of 20 N/m. The block is released from the equilibrium position with a downward velocity of 10 m/sec. Find the frequency of the vibration. Enter the frequency in hertz, as an exact value."
  answer="\frac{1}{\pi}"
  answerForm="exact"
  hint="Find $\omega$ from the differential equation. The frequency is the number of oscillations in one second."
>}}

{{< fillin
  question="A block has a mass of 5 kg and is attached to a vertical spring with a spring constant of 20 N/m. The block is released from the equilibrium position with a downward velocity of 10 m/sec. At what time does the block first pass through the equilibrium position after it is released? Enter the time in seconds, as an exact value."
  answer="\frac{\pi}{2}"
  answerForm="evaluated-trig radians single-term"
  hint="Set the position function equal to $0$ and look for its smallest positive solution."
>}}

### Solve a second-order differential equation representing damped simple harmonic motion

{{< fillin
  question="An 800-lb weight (25 slugs) is attached to a vertical spring with a spring constant of 226 lb/ft. The system is immersed in a medium that imparts a damping force equal to 10 times the instantaneous velocity of the mass. Find the equation of motion if it is released from a position 20 ft below its equilibrium position with a downward velocity of 41 ft/sec. Enter the displacement $x(t)$ in feet, positive below the equilibrium position, as an expression in $t.$"
  answer="e^{-t/5}(20\cos(3t)+15\sin(3t))"
  hint="Write the differential equation from the mass, the damping, and the spring constant, and solve its characteristic equation. Then use the starting position and the starting velocity, with down as the positive direction, to find the two constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< multiplechoice
  question="An 800-lb weight (25 slugs) is attached to a vertical spring with a spring constant of 226 lb/ft. The system is immersed in a medium that imparts a damping force equal to 10 times the instantaneous velocity of the mass. Determine whether the motion is overdamped, critically damped, or underdamped."
  answer="underdamped"
  hint="Find the sign of $b^2-4mk.$"
>}}
overdamped
critically damped
underdamped
{{< /multiplechoice >}}

{{< fillin
  question="A 1-kg mass stretches a spring 61.25 cm. The resistance in the spring-mass system is equal to eight times the instantaneous velocity of the mass. Find the equation of motion if the mass is released from a position 5 m below its equilibrium position with an upward velocity of 10 m/sec. Enter the displacement $x(t)$ in meters, positive below the equilibrium position, as an expression in $t.$"
  answer="5e^{-4t}+10te^{-4t}"
  hint="Write the differential equation from the mass, the damping, and the spring constant, and solve its characteristic equation. Then use the starting position and the starting velocity, with down as the positive direction, to find the two constants. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

*Source note:* The source’s answer to this exercise and the next one belongs to a spring that is stretched 6.25 cm, with up as the positive direction. Both are answered here from the data in the question.

{{< multiplechoice
  question="A 1-kg mass stretches a spring 61.25 cm. The resistance in the spring-mass system is equal to eight times the instantaneous velocity of the mass. Determine whether the motion is overdamped, critically damped, or underdamped."
  answer="critically damped"
  hint="Find the sign of $b^2-4mk.$"
>}}
overdamped
critically damped
underdamped
{{< /multiplechoice >}}

{{< multiplechoice
  question="A 64-lb weight is attached to a vertical spring with a spring constant of 4.625 lb/ft. The resistance in the spring-mass system is equal to the instantaneous velocity. The weight is set in motion from a position 1 ft below its equilibrium position with an upward velocity of 2 ft/sec. Is the mass above or below the equilibrium position at the end of $\pi$ sec?"
  answer="below"
  hint="Find the equation of motion and evaluate it at $t=\pi.$ The sign of the displacement tells the side."
>}}
above
below
{{< /multiplechoice >}}

{{< fillin
  question="A 64-lb weight is attached to a vertical spring with a spring constant of 4.625 lb/ft. The resistance in the spring-mass system is equal to the instantaneous velocity. The weight is set in motion from a position 1 ft below its equilibrium position with an upward velocity of 2 ft/sec. By what distance is the mass above or below the equilibrium position at the end of $\pi$ sec? Enter the exact distance from the equilibrium position, in feet."
  answer="\frac{7e^{-\pi/4}}{6}"
  answerForm="evaluated-trig radians exact"
  hint="Find the equation of motion and evaluate it at $t=\pi.$ Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Solve a second-order differential equation representing forced simple harmonic motion

{{< fillin
  question="A mass that weighs 6 lb stretches a spring 3 in. The system is acted on by an external force of $8\sin(4t)$ lb. If the mass is pulled down 1 inch and then released from rest, determine the position of the mass at any time. Enter the displacement $x(t)$ in feet, positive below the equilibrium position, as an expression in $t.$"
  answer="\frac{1}{12}\cos(8\sqrt{2}t)-\frac{2\sqrt{2}}{21}\sin(8\sqrt{2}t)+\frac{8}{21}\sin(4t)"
  hint="Find the particular solution before you apply the initial conditions. The mass is released from rest. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

*Source note:* The source’s answer to this exercise does not fit the data: it does not start at the given position or from rest, and no term in it has the frequency of the external force. The exercise is answered here from the data in the question. The source says only that the mass is released; the question here says that it is released from rest.

{{< fillin
  question="Find the charge on the capacitor in an *RLC* series circuit where $L=2$ H, $R=24\ \Omega,$ $C=0.005$ F, and $E(t)=12\sin10t$ V. Assume the initial charge on the capacitor is 0.001 C and the initial current is 0 A. Enter the charge $q(t)$ in coulombs as an expression in $t.$"
  answer="e^{-6t}(0.051\cos(8t)+0.03825\sin(8t))-\frac{1}{20}\cos(10t)"
  hint="Find the particular solution before you apply the initial conditions; the voltage source plays the part of the external force. Keep every coefficient exact. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

### Solve a second-order differential equation representing charge and current in an RLC series circuit

{{< fillin
  question="A series circuit consists of a device where $L=\tfrac{1}{2}$ H, $R=10\ \Omega,$ $C=\tfrac{1}{50}$ F, and $E(t)=250$ V. If the initial charge on the capacitor is 0 C and the initial current is 18 A, find the charge at time $t.$ Enter the charge $q(t)$ in coulombs as an expression in $t.$"
  answer="e^{-10t}(-32t-5)+5"
  hint="Write the differential equation for the charge from $L,$ $R,$ $C,$ and $E(t),$ and remember that the current is the derivative of the charge. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

{{< fillin
  question="A series circuit consists of a device where $L=\tfrac{1}{2}$ H, $R=10\ \Omega,$ $C=\tfrac{1}{50}$ F, and $E(t)=250$ V. If the initial charge on the capacitor is 0 C and the initial current is 18 A, find the current at time $t.$ Enter the current $I(t)$ in amperes as an expression in $t.$"
  answer="2e^{-10t}(160t+9)"
  hint="Write the differential equation for the charge from $L,$ $R,$ $C,$ and $E(t),$ and remember that the current is the derivative of the charge. Type an exponent of more than one character in parentheses. When the cursor is still inside an exponent, a subscript, a square root, or a fraction and you want to go on, press the right-arrow key until it is back on the main line."
>}}

---

<small>This section is adapted from [Calculus Volume 3, Section 7.3: Applications](https://openstax.org/books/calculus-volume-3/pages/7-3-applications) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-3). Changes: The source figures are recreated as apfigure specs in one color. The curves of damped motion and of simple harmonic motion with a phase shift, which the source draws without a formula, are formulas fitted to its drawings, and each source figure with two graphs is drawn as two figures, one under another. The empty space above and below some curves is shorter than in the source. The springs are drawn as zigzags with the same number of turns before and after they stretch or shrink, the dashpot is drawn flat and without shading, and the long arrow beside the third spring, which has no label and measures the sum of the two beside it, is left out. In the example on a motorcycle’s suspension, the sign of the initial velocity and the equation of motion in part b. are corrected, the reason for the sign is given, and the graph is drawn from the corrected equation, over the one second that its caption names, on a window that fits it, with a note in place. In the diagram of the lander, the length $L$ ends at the landing surface, where the spring ends; the source’s arrow runs on through the surface. The photographs of a shock absorber and of a lander are omitted, with the photo credits. Theorem and equation numbers are dropped, and cross-references to numbered figures are reworded to point to them; two that pointed to the drawing of the motorcycle’s spring now point to the circuit. In the example on a phase shift, the quadrant and the value of $\phi$ in part b. are corrected, with a note in place. A period inside a sentence and a stray dash are removed, parentheses are added in one limit, and the initial current in the example with a circuit is written $I(0)$ where the source writes $i(0).$ The two Student Projects are kept as reading and discussion, without graded questions; in the second, the account of the collapse of the Tacoma Narrows Bridge is corrected, with a note in place. An article in the key equations is corrected. Each checkpoint is an interactive component: a checkpoint that asks for more than one thing is asked in parts, each with the data in its own question, and the one on a phase shift asks for the amplitude, the phase shift, and the frequency in place of the whole expression. The source’s frequencies are asked as exact values. Selected end-of-section exercises are adapted into interactive practice, in parts in the same way. Two answers to the exercise with a spring stretched 61.25 cm and the answer to the exercise with an external force of $8\sin(4t)$ lb are corrected, each with a note in place, and the second of these exercises says that the mass is released from rest. The instructions to sketch or graph a solution are dropped, the block’s time is asked after it is released, and the exercise on a circuit with $E(t)=12\sin10t$ is placed with forced motion. Instructions on the form, the unit, and the positive direction of an answer, hints for the practice exercises, a sentence in two checkpoint hints on the terms that tend to $0,$ and two sentences on typing an answer are added.</small>
