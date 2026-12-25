---
title: Integration Formulas and the Net Change Theorem
description: >-
  Applying the basic integration formulas, the net change theorem and its use
  for displacement, distance, and other applied quantities, and the integrals
  of even and odd functions — adapted from OpenStax Calculus Volume 2,
  Section 1.4.
source_section: "1.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Apply the basic integration formulas.
- Explain the significance of the net change theorem.
- Use the net change theorem to solve applied problems.
- Apply the integrals of odd and even functions.
{{< /callout >}}

In this section, we use some basic integration formulas studied previously to solve some key applied problems. It is important to note that these formulas are presented in terms of *indefinite* integrals. Although definite and indefinite integrals are closely related, there are some key differences to keep in mind. A definite integral is either a number (when the limits of integration are constants) or a single function (when one or both of the limits of integration are variables). An indefinite integral represents a family of functions, all of which differ by a constant. As you become more familiar with integration, you will get a feel for when to use definite integrals and when to use indefinite integrals. You will naturally select the correct approach for a given problem without thinking too much about it. However, until these concepts are cemented in your mind, think carefully about whether you need a definite integral or an indefinite integral and make sure you are using the proper notation based on your choice.

## Basic Integration Formulas

Recall the integration formulas given in the table in [Antiderivatives](/math/calculus-volume-1/04-applications-of-derivatives/10-antiderivatives/) and the rule on properties of definite integrals. Let’s look at a few examples of how to apply these rules.

### Example: Integrating a Function Using the Power Rule

Use the power rule to integrate the function $\int_1^4\sqrt{t}(1+t)\,dt.$

**Solution**

The first step is to rewrite the function and simplify it so we can apply the power rule:

$$
\begin{aligned}\int_1^4\sqrt{t}(1+t)\,dt&=\int_1^4t^{1/2}(1+t)\,dt\\[4pt]&=\int_1^4\left(t^{1/2}+t^{3/2}\right)dt.\end{aligned}
$$

Now apply the power rule:

$$
\begin{aligned}\int_1^4\left(t^{1/2}+t^{3/2}\right)dt&=\left(\tfrac{2}{3}t^{3/2}+\tfrac{2}{5}t^{5/2}\right)\Big|_1^4\\[4pt]&=\left[\tfrac{2}{3}(4)^{3/2}+\tfrac{2}{5}(4)^{5/2}\right]-\left[\tfrac{2}{3}(1)^{3/2}+\tfrac{2}{5}(1)^{5/2}\right]\\[4pt]&=\tfrac{256}{15}.\end{aligned}
$$

{{< fillin
  question="Find the definite integral of $f(x)=x^2-3x$ over the interval $[1,3].$ Enter the exact value."
  answer="-\frac{10}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{10}{3}$"
  hint="Follow the process from the preceding example to solve the problem."
>}}

## The Net Change Theorem

The **net change theorem** considers the integral of a *rate of change*. It says that when a quantity changes, the new value equals the initial value plus the integral of the rate of change of that quantity. The formula can be expressed in two ways. The second is more familiar; it is simply the definite integral.

{{< callout type="info" >}}
**Net Change Theorem**

The new value of a changing quantity equals the initial value plus the integral of the rate of change:

$$
F(b)=F(a)+\int_a^bF'(x)\,dx
$$

or

$$
\int_a^bF'(x)\,dx=F(b)-F(a).
$$
{{< /callout >}}

Subtracting $F(a)$ from both sides of the first equation yields the second equation. Since they are equivalent formulas, which one we use depends on the application.

The significance of the net change theorem lies in the results. Net change can be applied to area, distance, and volume, to name only a few applications. Net change accounts for negative quantities automatically without having to write more than one integral. To illustrate, let’s apply the net change theorem to a velocity function in which the result is displacement.

We looked at a simple example of this in The Definite Integral. Suppose a car is moving due north (the positive direction) at 40 mph between 2 p.m. and 4 p.m., then the car moves south at 30 mph between 4 p.m. and 5 p.m. We can graph this motion as shown in the graph below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph of v against t. The level v = 40 runs from t = 2 to t = 4 and the level v = −30 from t = 4 to t = 5; the rectangle between v = 40 and the t-axis over [2, 4] and the rectangle between the t-axis and v = −30 over [4, 5] are shaded.","xMin":0,"xMax":6.6,"yMin":-36,"yMax":46,"xUnit":40,"yUnit":3.6,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":10,"xLabel":"t","yLabel":"v","segments":[{"from":[2,0],"to":[2,40]},{"from":[2,40],"to":[4,40]},{"from":[4,40],"to":[4,-30]},{"from":[4,-30],"to":[5,-30]},{"from":[5,-30],"to":[5,0]}],"areas":[{"top":40,"from":2,"to":4},{"top":0,"bottom":-30,"from":4,"to":5}]}
{{< /apfigure >}}

*The graph shows velocity versus time for the given motion of a car.*

*Source note:* the source’s caption says speed; the graph has negative values, and what it shows is velocity.

Just as we did before, we can use definite integrals to calculate the net displacement as well as the total distance traveled. The net displacement is given by

$$
\begin{aligned}\int_2^5v(t)\,dt&=\int_2^440\,dt+\int_4^5-30\,dt\\[4pt]&=80-30\\[4pt]&=50.\end{aligned}
$$

Thus, at 5 p.m. the car is 50 mi north of its starting position. The total distance traveled is given by

$$
\begin{aligned}\int_2^5|v(t)|\,dt&=\int_2^440\,dt+\int_4^530\,dt\\[4pt]&=80+30\\[4pt]&=110.\end{aligned}
$$

Therefore, between 2 p.m. and 5 p.m., the car traveled a total of 110 mi.

To summarize, net displacement may include both positive and negative values. In other words, the velocity function accounts for both forward distance and backward distance. To find net displacement, integrate the velocity function over the interval. Total distance traveled, on the other hand, is always positive. To find the total distance traveled by an object, regardless of direction, we need to integrate the absolute value of the velocity function.

### Example: Finding Net Displacement

Given a velocity function $v(t)=3t-5$ (in meters per second) for a particle in motion from time $t=0$ to time $t=3,$ find the net displacement of the particle.

**Solution**

Applying the net change theorem, we have

$$
\begin{aligned}\int_0^3(3t-5)\,dt&=\tfrac{3t^2}{2}-5t\Big|_0^3\\[4pt]&=\left[\tfrac{3(3)^2}{2}-5(3)\right]-0\\[4pt]&=\tfrac{27}{2}-15\\[4pt]&=\tfrac{27}{2}-\tfrac{30}{2}\\[4pt]&=-\tfrac{3}{2}.\end{aligned}
$$

The net displacement is $-\tfrac{3}{2}$ m (graph below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line v(t) = 3t − 5 drawn from (0, −5) to (10/3, 5), crossing the t-axis at 5/3. The region between the line and the t-axis is shaded over [0, 5/3], below the axis, and over [5/3, 3], above it.","xMin":-2.5,"xMax":5.6,"yMin":-5.6,"yMax":5.6,"unit":28,"grid":false,"tickLabels":true,"xLabel":"t","yLabel":"v","segments":[{"from":[0,-5],"to":[3.3333,5]}],"texts":[{"at":[0.2,4.6],"text":"v(t) = 3t − 5","italic":true}],"areas":[{"top":{"line":{"slope":3,"intercept":-5}},"from":0,"to":3}]}
{{< /apfigure >}}

*The graph shows velocity versus time for a particle moving with a linear velocity function.*

### Example: Finding the Total Distance Traveled

Use the preceding example to find the total distance traveled by a particle according to the velocity function $v(t)=3t-5$ m/sec over a time interval $[0,3].$

**Solution**

The total distance traveled includes both the positive and the negative values. Therefore, we must integrate the absolute value of the velocity function to find the total distance traveled.

To continue with the example, use two integrals to find the total distance. First, find the $t$-intercept of the function, since that is where the division of the interval occurs. Set the equation equal to zero and solve for $t.$ Thus,

$$
\begin{aligned}3t-5&=0\\[4pt]3t&=5\\[4pt]t&=\tfrac{5}{3}.\end{aligned}
$$

The two subintervals are $\left[0,\tfrac{5}{3}\right]$ and $\left[\tfrac{5}{3},3\right].$ To find the total distance traveled, integrate the absolute value of the function. Since the function is negative over the interval $\left[0,\tfrac{5}{3}\right],$ we have $|v(t)|=-v(t)$ over that interval. Over $\left[\tfrac{5}{3},3\right],$ the function is positive, so $|v(t)|=v(t).$ Thus, we have

$$
\begin{aligned}\int_0^3|v(t)|\,dt&=\int_0^{5/3}-v(t)\,dt+\int_{5/3}^3v(t)\,dt\\[4pt]&=\int_0^{5/3}(5-3t)\,dt+\int_{5/3}^3(3t-5)\,dt\\[4pt]&=\left(5t-\tfrac{3t^2}{2}\right)\Big|_0^{5/3}+\left(\tfrac{3t^2}{2}-5t\right)\Big|_{5/3}^3\\[4pt]&=\left[5\left(\tfrac{5}{3}\right)-\tfrac{3(5/3)^2}{2}\right]-0+\left[\tfrac{27}{2}-15\right]-\left[\tfrac{3(5/3)^2}{2}-\tfrac{25}{3}\right]\\[4pt]&=\tfrac{25}{3}-\tfrac{25}{6}+\tfrac{27}{2}-15-\tfrac{25}{6}+\tfrac{25}{3}\\[4pt]&=\tfrac{41}{6}.\end{aligned}
$$

So, the total distance traveled is $\tfrac{41}{6}$ m.

{{< fillin
  question="Find the net displacement and total distance traveled in meters given the velocity function $f(t)=\tfrac{1}{2}e^t-2$ over the interval $[0,2].$ Enter the net displacement in meters. Enter the exact value."
  answer="\frac{e^{2}-9}{2}"
  answerForm="exact"
  answerDisplay="$\tfrac{e^2-9}{2}\approx-0.8055$ m"
  hint="Follow the procedures from the two preceding examples. Note that $f(t)\le0$ for $t\le\ln4,$ and $f(t)\ge0$ for $t\ge\ln4.$"
>}}

{{< fillin
  question="Find the net displacement and total distance traveled in meters given the velocity function $f(t)=\tfrac{1}{2}e^t-2$ over the interval $[0,2].$ Enter the total distance traveled in meters. Enter the exact value."
  answer="4\ln4-\frac{15}{2}+\frac{e^{2}}{2}"
  answerForm="exact"
  answerDisplay="$4\ln4-7.5+\tfrac{e^2}{2}\approx1.740$ m"
  hint="Follow the procedures from the two preceding examples. Note that $f(t)\le0$ for $t\le\ln4,$ and $f(t)\ge0$ for $t\ge\ln4.$"
>}}

## Applying the Net Change Theorem

The net change theorem can be applied to the flow and consumption of fluids, as shown in the next example.

### Example: How Many Gallons of Gasoline Are Consumed?

If the motor on a motorboat is started at $t=0$ and the boat consumes gasoline at the rate of $5-0.1t^3$ gal/hr, how much gasoline is used in the first 2 hours?

**Solution**

Express the problem as a definite integral, integrate, and evaluate using the Fundamental Theorem of Calculus. The limits of integration are the endpoints of the interval $[0,2].$ We have

$$
\begin{aligned}\int_0^2\left(5-0.1t^3\right)dt&=\left(5t-0.1\tfrac{t^4}{4}\right)\Big|_0^2\\[4pt]&=\left[5(2)-0.1\tfrac{(2)^4}{4}\right]-0\\[4pt]&=10-0.4\\[4pt]&=9.6\end{aligned}
$$

Thus, the motorboat uses 9.6 gal of gas in 2 hours.

### Example: Chapter Opener: Iceboats

As we saw at the beginning of the chapter, top iceboat racers can attain speeds of up to five times the wind speed. Andrew is an intermediate iceboater, though, so he attains speeds equal to only twice the wind speed. Suppose Andrew takes his iceboat out one morning when a light 5-mph breeze has been blowing all morning. As Andrew gets his iceboat set up, though, the wind begins to pick up. During his first half hour of iceboating, the wind speed increases according to the function $v(t)=20t+5.$ For the second half hour of Andrew’s outing, the wind remains steady at 15 mph. In other words, the wind speed is given by

$$
v(t)=\begin{cases}20t+5 & \text{for}\ 0\le t\le\tfrac{1}{2}\\ 15 & \text{for}\ \tfrac{1}{2}\le t\le1.\end{cases}
$$

Recalling that Andrew’s iceboat travels at twice the wind speed, and assuming he moves in a straight line away from his starting point, how far is Andrew from his starting point after 1 hour?

**Solution**

To figure out how far Andrew has traveled, we need to integrate his velocity, which is twice the wind speed. Then

$$
\text{Distance}=\int_0^12v(t)\,dt.
$$

Substituting the expressions we were given for $v(t),$ we get

$$
\begin{aligned}\int_0^12v(t)\,dt&=\int_0^{1/2}2v(t)\,dt+\int_{1/2}^12v(t)\,dt\\[4pt]&=\int_0^{1/2}2(20t+5)\,dt+\int_{1/2}^12(15)\,dt\\[4pt]&=\int_0^{1/2}(40t+10)\,dt+\int_{1/2}^130\,dt\\[4pt]&=\left[20t^2+10t\right]\Big|_0^{1/2}+\left[30t\right]\Big|_{1/2}^1\\[4pt]&=\left(\tfrac{20}{4}+5\right)-0+(30-15)\\[4pt]&=25.\end{aligned}
$$

Andrew is 25 mi from his starting point after 1 hour.

{{< fillin
  question="Suppose that, instead of remaining steady during the second half hour of Andrew’s outing, the wind starts to die down according to the function $v(t)=-10t+15.$ In other words, the wind speed is given by $v(t)=\begin{cases}20t+5 & \text{for}\ 0\le t\le\tfrac{1}{2}\\ -10t+15 & \text{for}\ \tfrac{1}{2}\le t\le1.\end{cases}$ Under these conditions, how far from his starting point is Andrew after 1 hour? Enter the distance in miles."
  answer="17.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$17.5$ mi"
  hint="Don’t forget that Andrew’s iceboat moves twice as fast as the wind."
>}}

*Source note:* the source’s sentence gives a formula for the second half hour’s wind speed that differs from its own piecewise definition; the piecewise definition is used, and the sentence is written to match it here.

## Integrating Even and Odd Functions

We saw in [Functions and Graphs](/math/calculus-volume-1/01-functions-and-graphs/) that an even function is a function in which $f(-x)=f(x)$ for all $x$ in the domain—that is, the graph of the curve is unchanged when $x$ is replaced with $-x.$ The graphs of even functions are symmetric about the $y$-axis. An odd function is one in which $f(-x)=-f(x)$ for all $x$ in the domain, and the graph of the function is symmetric about the origin.

Integrals of even functions, when the limits of integration are from $-a$ to $a,$ involve two equal areas, because they are symmetric about the $y$-axis. Integrals of odd functions, when the limits of integration are similarly $[-a,a],$ evaluate to zero because the areas above and below the $x$-axis are equal.

{{< callout type="info" >}}
**Rule: Integrals of Even and Odd Functions**

For continuous even functions such that $f(-x)=f(x),$

$$
\int_{-a}^af(x)\,dx=2\int_0^af(x)\,dx.
$$

For continuous odd functions such that $f(-x)=-f(x),$

$$
\int_{-a}^af(x)\,dx=0.
$$
{{< /callout >}}

### Example: Integrating an Even Function

Integrate the even function $\int_{-2}^2\left(3x^8-2\right)dx$ and verify that the integration formula for even functions holds.

**Solution**

The symmetry appears in the graphs below. Graph (a) shows the region below the curve and above the $x$-axis. Graph (b) shows the region above the curve and below the $x$-axis; we have to zoom in to the graph by a huge amount to see this region. The signed area of this region is negative. Both views illustrate the symmetry about the $y$-axis of an even function. We have

$$
\begin{aligned}\int_{-2}^2\left(3x^8-2\right)dx&=\left(\tfrac{x^9}{3}-2x\right)\Big|_{-2}^2\\[4pt]&=\left[\tfrac{(2)^9}{3}-2(2)\right]-\left[\tfrac{(-2)^9}{3}-2(-2)\right]\\[4pt]&=\left(\tfrac{512}{3}-4\right)-\left(-\tfrac{512}{3}+4\right)\\[4pt]&=\tfrac{1000}{3}.\end{aligned}
$$

To verify the integration formula for even functions, we can calculate the integral from 0 to 2 and double it, then check to make sure we get the same answer.

$$
\begin{aligned}\int_0^2\left(3x^8-2\right)dx&=\left(\tfrac{x^9}{3}-2x\right)\Big|_0^2\\[4pt]&=\tfrac{512}{3}-4\\[4pt]&=\tfrac{500}{3}\end{aligned}
$$

Since $2\cdot\tfrac{500}{3}=\tfrac{1000}{3},$ we have verified the formula for even functions in this particular example.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of f(x) = 3x⁸ − 2 from x = −2 to 2 on a window reaching 600, nearly flat along the x-axis between −1 and 1 and rising steeply beyond them, where it leaves the top of the window near x = ±1.95. The regions between the curve and the x-axis to the left of its zero near −0.95 and to the right of its zero near 0.95 are shaded.","caption":"(a)","xMin":-2.5,"xMax":2.5,"yMin":-150,"yMax":620,"xUnit":44,"yUnit":0.42,"grid":false,"tickLabels":"x","xTickStep":1,"yTickStep":100,"xLabel":"x","yLabel":"y","polynomials":[{"coeffs":[-2,0,0,0,0,0,0,0,3],"from":-1.9478,"to":1.9478,"arrows":false}],"areas":[{"top":{"polynomial":{"coeffs":[-2,0,0,0,0,0,0,0,3]}},"from":-2,"to":-0.9506},{"top":{"polynomial":{"coeffs":[-2,0,0,0,0,0,0,0,3]}},"from":0.9506,"to":2}],"yMarks":[{"at":-100},{"at":100},{"at":200,"label":"200","italic":false},{"at":300},{"at":400},{"at":500,"label":"500","italic":false},{"at":600}],"texts":[{"at":[1.6,650],"text":"f(x) = 3x⁸ − 2","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of f(x) = 3x⁸ − 2 zoomed in, on a window from −2 to 5 vertically, with dashed vertical lines at x = −2 and x = 2. The curve runs flat at y = −2 near the origin, crosses the x-axis near −0.95 and 0.95, and rises steeply to leave the top of the window near x = ±1.11. The region between the x-axis and the curve over the interval between its two zeros is shaded.","caption":"(b)","xMin":-2.5,"xMax":2.5,"yMin":-2.6,"yMax":5.4,"unit":50,"grid":false,"tickLabels":true,"xTickSides":[{"at":-2,"side":"sw"},{"at":-1,"side":"ne"},{"at":1,"side":"nw"},{"at":2,"side":"se"}],"yTickSides":[{"at":-2,"side":"se"}],"xLabel":"x","yLabel":"y","polynomials":[{"coeffs":[-2,0,0,0,0,0,0,0,3],"from":-1.1117,"to":1.1117,"arrows":false}],"segments":[{"from":[-2,-2.5],"to":[-2,5.3],"dashed":true},{"from":[2,-2.5],"to":[2,5.3],"dashed":true}],"areas":[{"top":0,"bottom":{"polynomial":{"coeffs":[-2,0,0,0,0,0,0,0,3]}},"from":-0.9506,"to":0.9506}],"texts":[{"at":[1.7,5.6],"text":"f(x) = 3x⁸ − 2","italic":true}]}
{{< /apfigure >}}

*Graph (a) shows the positive area between the curve and the $x$-axis, whereas graph (b) shows the negative area between the curve and the $x$-axis. Both views show the symmetry about the $y$-axis.*

*Source note:* the source’s sentence about zooming in stands with graph (a); it is the region of graph (b) that needs the zoom, so the sentence stands there here.

### Example: Integrating an Odd Function

Evaluate the definite integral of the odd function $-5\sin x$ over the interval $[-\pi,\pi].$

**Solution**

The graph is shown below. We can see the symmetry about the origin by the positive area above the $x$-axis over $[-\pi,0],$ and the negative area below the $x$-axis over $[0,\pi].$ We have

$$
\begin{aligned}\int_{-\pi}^{\pi}-5\sin x\,dx&=-5(-\cos x)\Big|_{-\pi}^{\pi}\\[4pt]&=5\cos x\Big|_{-\pi}^{\pi}\\[4pt]&=[5\cos\pi]-[5\cos(-\pi)]\\[4pt]&=-5-(-5)\\[4pt]&=0.\end{aligned}
$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = −5 sin x from x = −3π/2 to 3π/2. It rises to 5 at −π/2, crosses the x-axis at −π, 0, and π, and falls to −5 at π/2. The region between the curve and the x-axis is shaded over [−π, 0], above the axis, and over [0, π], below it.","xMin":-5.2,"xMax":5.4,"yMin":-5.8,"yMax":6,"xUnit":26,"yUnit":22,"grid":false,"tickLabels":true,"xTickFormat":"pi","xTickStep":1,"xTickSides":[{"at":-1,"side":"se"},{"at":1,"side":"se"}],"yTickStep":5,"xLabel":"x","yLabel":"y","curves":[{"kind":"sine","a":-5,"from":-4.7124,"to":4.7124,"arrows":false}],"areas":[{"top":{"curve":{"kind":"sine","a":-5}},"from":-3.14159,"to":3.14159}],"texts":[{"at":[2.6,5.4],"text":"f(x) = −5 sin x","italic":true}]}
{{< /apfigure >}}

*The graph shows areas between a curve and the $x$-axis for an odd function.*

*Source note:* the source’s graph labels this curve $f(x)=5\sin x;$ the curve it draws, and the function of the example, are $-5\sin x,$ so the label is written $f(x)=-5\sin x$ here.

{{< fillin
  question="Integrate the function $\int_{-2}^2x^4\,dx.$"
  answer="\frac{64}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{64}{5}$"
  hint="Integrate an even function."
>}}

## Key concepts

- The net change theorem states that when a quantity changes, the final value equals the initial value plus the integral of the rate of change. Net change can be a positive number, a negative number, or zero.
- The area under an even function over a symmetric interval can be calculated by doubling the area over the positive $x$-axis. For an odd function, the integral over a symmetric interval equals zero, because half the area is negative.

## Key equations

| | |
| :--- | :--- |
| **Net Change Theorem** | $F(b)=F(a)+\int_a^bF'(x)\,dx$ or $\int_a^bF'(x)\,dx=F(b)-F(a)$ |

## Key terms

- **net change theorem** — if we know the rate of change of a quantity, the net change theorem says the future quantity is equal to the initial quantity plus the integral of the rate of change of the quantity

## Practice

### Apply the basic integration formulas

Use basic integration formulas to compute the following antiderivatives or definite integrals.

{{< fillin
  question="$\int\left(\sqrt{x}-\tfrac{1}{\sqrt{x}}\right)dx$"
  answer="\frac{2}{3}x^{3/2}-2x^{1/2}+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{2}{3}x^{3/2}-2x^{1/2}+C$"
  hint="Rewrite each term as a power of $x$ and apply the power rule to each one."
>}}

{{< fillin
  question="$\int\tfrac{dx}{2x}$"
  answer="\frac{1}{2}\ln|x|+C"
  answerForm="plus-constant"
  answerDisplay="$\tfrac{1}{2}\ln|x|+C$"
  hint="Move the constant factor outside the integral, then ask which function has the derivative $\tfrac{1}{x}.$"
>}}

{{< fillin
  question="$\int_0^{\pi}(\sin x-\cos x)\,dx$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$2$"
  hint="Split the integral into two, then evaluate each antiderivative at $\pi$ and at $0.$"
>}}

### Explain the significance of the net change theorem

{{< fillin
  question="Write an integral that expresses the increase in the perimeter $P(s)$ of a square when its side length $s$ increases from 2 units to 4 units and evaluate the integral. Enter the value of the integral."
  answer="8"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_2^44\,ds=8$"
  hint="The integrand is the rate of change $\tfrac{dP}{ds};$ integrate it from the old side length to the new one."
>}}

{{< fillin
  question="The area of a regular pentagon with side length $a>0$ is $pa^2$ with $p=\tfrac{1}{4}\sqrt{5\left(5+2\sqrt{5}\right)}.$ A dodecahedron is a Platonic solid with a surface that consists of 12 pentagons, each of equal area. By how much does the surface area of a dodecahedron increase as the side length of each pentagon doubles from 1 unit to 2 units? Enter the answer in terms of $p.$"
  answer="36p"
  answerForm="single-term"
  answerDisplay="$36p$ square units"
  hint="Find the increase in the area of one pentagon as its side goes from 1 to 2, then account for every face."
>}}

*Source note:* the source’s answer gives the increase in units; an area is measured in square units.

{{< fillin
  question="Write an integral that quantifies the change in the area of the surface of a cube when its side length doubles from $s$ unit to $2s$ units and evaluate the integral. Enter the value of the integral in terms of $s.$"
  answer="18s^{2}"
  answerForm="single-term"
  answerDisplay="$6\int_s^{2s}2x\,dx=18s^2$"
  hint="A cube of side $x$ has surface area $6x^2;$ integrate its rate of change from $s$ to $2s.$"
>}}

{{< fillin
  question="Write an integral that quantifies the increase in the surface area of a sphere as its radius doubles from $R$ unit to $2R$ units and evaluate the integral. Enter the value of the integral in terms of $R.$"
  answer="12\pi R^{2}"
  answerForm="single-term"
  answerDisplay="$8\pi\int_R^{2R}r\,dr=12\pi R^2$"
  hint="A sphere of radius $r$ has surface area $4\pi r^2;$ integrate its rate of change from $R$ to $2R.$"
>}}

### Use the net change theorem to solve applied problems

{{< fillin
  question="The area $A(t)$ of a circular shape is growing at a constant rate. If the area increases from $4\pi$ square units to $9\pi$ square units between times $t=2$ and $t=3,$ find the net change in the radius during that time. Enter the net change in units."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$1$ unit"
  hint="Use $A=\pi r^2$ to find the radius at the start and at the end."
>}}

{{< fillin
  question="Sandra is a 25-year-old woman who weighs 120 lb. She burns $300-50t$ cal/hr while walking on her treadmill. Her caloric intake from drinking Gatorade is $100t$ calories/hour during the $t$th hour. What is her net decrease in calories after walking for 3 hours? Enter the net decrease in calories."
  answer="225"
  answerForm="decimal-or-fraction"
  answerDisplay="$225$ cal"
  hint="Integrate the rate at which she burns calories minus the rate at which she takes them in, over the 3 hours."
>}}

Suppose that a particle moves along a straight line with velocity $v(t)=4-2t,$ where $0\le t\le2$ (in meters per second).

{{< fillin
  question="Find the displacement $d(t)$ at time $t.$"
  answer="4t-t^{2}"
  answerDisplay="$d(t)=4t-t^2$"
  hint="Integrate $v(s)=4-2s$ from $0$ to $t.$"
>}}

{{< fillin
  question="Find the total distance traveled up to $t=2.$ Enter the distance in meters."
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$4$ m"
  hint="Check the sign of $v(t)$ on $[0,2]$ before you integrate."
>}}

Suppose that a particle moves along a straight line with velocity defined by $v(t)=|2t-6|,$ where $0\le t\le6$ (in meters per second).

{{< fillin
  question="Find the displacement $d(t)$ at time $t$ for $t<3.$"
  answer="6t-t^{2}"
  answerDisplay="$d(t)=6t-t^2$"
  hint="For $t<3,$ the quantity $2t-6$ is negative, so $|2t-6|=6-2t;$ integrate from $0$ to $t.$"
>}}

{{< fillin
  question="Find the displacement $d(t)$ at time $t$ for $t>3.$"
  answer="t^{2}-6t+18"
  answerDisplay="$d(t)=9+(t^2-6t)\big|_3^t=t^2-6t+18$"
  hint="Add $d(3)$ to the integral of $2s-6$ from $3$ to $t.$"
>}}

*Source note:* the source’s solution evaluates this piece with a fixed upper limit, $6,$ where the displacement at time $t$ needs the upper limit $t;$ the key here uses the upper limit $t.$

{{< fillin
  question="Find the total distance traveled up to $t=6.$ Enter the distance in meters."
  answer="18"
  answerForm="decimal-or-fraction"
  answerDisplay="$18$ m"
  hint="The velocity is never negative here, so the total distance is the displacement at the end of the interval."
>}}

A ball is thrown upward from a height of 1.5 m at an initial speed of 40 m/sec. Acceleration resulting from gravity is $-9.8$ m/sec². Neglecting air resistance, solve for the velocity $v(t)$ and the height $h(t)$ of the ball $t$ seconds after it is thrown and before it returns to the ground.

{{< fillin
  question="Find the velocity $v(t),$ in meters per second."
  answer="40-9.8t"
  answerDisplay="$v(t)=40-9.8t$ m/sec"
  hint="Integrate the acceleration, and use the initial speed to fix the constant."
>}}

{{< fillin
  question="Find the height $h(t),$ in meters."
  answer="1.5+40t-4.9t^{2}"
  answerDisplay="$h(t)=1.5+40t-4.9t^2$ m"
  hint="Integrate the velocity, and use the initial height to fix the constant."
>}}

*Source note:* the source’s answer gives the height’s unit as m/s; a height is measured in meters.

Water flows into a conical tank with cross-sectional area $\pi x^2$ at height $x$ and volume $\tfrac{\pi x^3}{3}$ up to height $x.$ If water flows into the tank at a rate of 1 m³/min, find the height of water in the tank after 5 min. Find the change in height between 5 min and 10 min.

{{< fillin
  question="Find the height of water in the tank after 5 min. Enter the height in meters. Enter the exact value."
  answer="\left(\frac{15}{\pi}\right)^{1/3}"
  answerForm="no-like-terms"
  answerDisplay="$x=\left(\tfrac{15}{\pi}\right)^{1/3}$ m"
  hint="By the net change theorem, the volume of water in the tank is the integral of the inflow rate; set the volume formula equal to it and solve for $x.$"
>}}

{{< fillin
  question="Find the change in height between 5 min and 10 min. Enter the change in meters. Enter the exact value."
  answer="\left(\frac{30}{\pi}\right)^{1/3}-\left(\frac{15}{\pi}\right)^{1/3}"
  answerForm="no-like-terms"
  answerDisplay="$\left(\tfrac{30}{\pi}\right)^{1/3}-\left(\tfrac{15}{\pi}\right)^{1/3}$ m"
  hint="Find the height after 10 min the same way, then subtract the height after 5 min."
>}}

For a given motor vehicle, the maximum achievable deceleration from braking is approximately 7 m/sec² on dry concrete. On wet asphalt, it is approximately 2.5 m/sec². Given that 1 mph corresponds to 0.447 m/sec, find the total distance that a car travels in meters on dry concrete after the brakes are applied until it comes to a complete stop if the initial velocity is 67 mph (30 m/sec) or if the initial braking velocity is 56 mph (25 m/sec). Find the corresponding distances if the surface is slippery wet asphalt.

{{< fillin
  question="Find the distance on dry concrete if the initial velocity is 30 m/sec. Enter the distance in meters. Round to 1 decimal place."
  answer="64.3"
  answerForm="decimal"
  answerDisplay="$64.3$ m"
  hint="The velocity after braking begins is the initial velocity minus the deceleration times $t;$ integrate it from $0$ to the time the car stops."
>}}

{{< fillin
  question="Find the distance on dry concrete if the initial velocity is 25 m/sec. Enter the distance in meters. Round to 2 decimal places."
  answer="44.64"
  answerForm="decimal"
  answerDisplay="$44.64$ m"
  hint="The velocity after braking begins is the initial velocity minus the deceleration times $t;$ integrate it from $0$ to the time the car stops."
>}}

{{< fillin
  question="Find the distance on wet asphalt if the initial velocity is 30 m/sec. Enter the distance in meters."
  answer="180"
  answerForm="decimal"
  answerDisplay="$180$ m"
  hint="The velocity after braking begins is the initial velocity minus the deceleration times $t;$ integrate it from $0$ to the time the car stops."
>}}

{{< fillin
  question="Find the distance on wet asphalt if the initial velocity is 25 m/sec. Enter the distance in meters."
  answer="125"
  answerForm="decimal"
  answerDisplay="$125$ m"
  hint="The velocity after braking begins is the initial velocity minus the deceleration times $t;$ integrate it from $0$ to the time the car stops."
>}}

Although some engines are more efficient at a given horsepower than others, on average, fuel efficiency decreases with horsepower at a rate of $1/25$ mpg/horsepower. If a typical 50-horsepower engine has an average fuel efficiency of 32 mpg, what is the average fuel efficiency of an engine with the following horsepower: 150, 300, 450?

{{< fillin
  question="What is the average fuel efficiency of an engine with 150 horsepower? Enter the efficiency in miles per gallon."
  answer="28"
  answerForm="decimal-or-fraction"
  answerDisplay="$E(150)=28$ mpg"
  hint="By the net change theorem, the efficiency is the 50-horsepower value plus the integral of the rate of change from 50 to the new horsepower."
>}}

{{< fillin
  question="What is the average fuel efficiency of an engine with 300 horsepower? Enter the efficiency in miles per gallon."
  answer="22"
  answerForm="decimal-or-fraction"
  answerDisplay="$E(300)=22$ mpg"
  hint="By the net change theorem, the efficiency is the 50-horsepower value plus the integral of the rate of change from 50 to the new horsepower."
>}}

{{< fillin
  question="What is the average fuel efficiency of an engine with 450 horsepower? Enter the efficiency in miles per gallon."
  answer="16"
  answerForm="decimal-or-fraction"
  answerDisplay="$E(450)=16$ mpg"
  hint="By the net change theorem, the efficiency is the 50-horsepower value plus the integral of the rate of change from 50 to the new horsepower."
>}}

The following table lists the electrical power in gigawatts—the rate at which energy is consumed—used in a certain city for different hours of the day, in a typical 24-hour period, with hour 1 corresponding to midnight to 1 a.m.

| Hour | Power | Hour | Power |
| :--- | :--- | :--- | :--- |
| 1 | 28 | 13 | 48 |
| 2 | 25 | 14 | 49 |
| 3 | 24 | 15 | 49 |
| 4 | 23 | 16 | 50 |
| 5 | 24 | 17 | 50 |
| 6 | 27 | 18 | 50 |
| 7 | 29 | 19 | 46 |
| 8 | 32 | 20 | 43 |
| 9 | 34 | 21 | 42 |
| 10 | 39 | 22 | 40 |
| 11 | 42 | 23 | 37 |
| 12 | 46 | 24 | 34 |

{{< fillin
  question="Find the total amount of energy in gigawatt-hours (GWh) consumed by the city in a typical 24-hour period."
  answer="911"
  answerForm="decimal"
  answerDisplay="$911$ GWh"
  hint="Each hour’s power, used for one hour, is that hour’s energy; add up the hours."
>}}

*Source note:* the source abbreviates gigawatt-hours as gW-h; the symbol for the prefix giga is a capital G, so GWh is written here.

The data in the following table are used to estimate the average power output produced by Peter Sagan for each of the last 18 sec of Stage 1 of the 2012 Tour de France.

| Second | Watts | Second | Watts |
| :--- | :--- | :--- | :--- |
| 1 | 600 | 10 | 1,200 |
| 2 | 500 | 11 | 1,170 |
| 3 | 575 | 12 | 1,125 |
| 4 | 1,050 | 13 | 1,100 |
| 5 | 925 | 14 | 1,075 |
| 6 | 950 | 15 | 1,000 |
| 7 | 1,050 | 16 | 950 |
| 8 | 950 | 17 | 900 |
| 9 | 1,100 | 18 | 780 |

*Average Power Output. Source: sportsexercisengineering.com*

{{< fillin
  question="Estimate the net energy used in kilojoules (kJ), noting that 1W = 1 J/s."
  answer="17"
  answerForm="decimal"
  answerDisplay="$17$ kJ"
  hint="Each second’s power in watts, used for one second, is that second’s energy in joules; add them up and convert to kilojoules."
>}}

As a car accelerates, it does not accelerate at a constant rate; rather, the acceleration is variable. For the following exercises, use the following table, which contains the acceleration measured at every second as a driver merges onto a freeway.

| Time (sec) | Acceleration (mph/sec) |
| :--- | :--- |
| 1 | 11.2 |
| 2 | 10.6 |
| 3 | 8.1 |
| 4 | 5.4 |
| 5 | 0 |

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola a(t) = −0.70t² + 1.44t + 10.44 drawn from t = 0, where it starts near 10.4, to t = 5, where it reaches about 0.1, with the data points (1, 11.2), (2, 10.6), (3, 8.1), (4, 5.4), and (5, 0) plotted and labeled.","xMin":0,"xMax":5.4,"yMin":0,"yMax":12.6,"xUnit":56,"yUnit":16,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":2,"xLabel":"t","yLabel":"a","quadratics":[{"a":-0.7,"b":1.44,"c":10.44,"from":0,"to":5,"arrows":false}],"points":[{"at":[1,11.2],"label":"(1, 11.2)"},{"at":[2,10.6],"label":"(2, 10.6)"},{"at":[3,8.1],"label":"(3, 8.1)"},{"at":[4,5.4],"label":"(4, 5.4)"},{"at":[5,0],"label":"(5, 0)"}]}
{{< /apfigure >}}

{{< fillin
  question="The accompanying graph plots the best quadratic fit, $a(t)=-0.70t^2+1.44t+10.44,$ to the data from the preceding table. Compute the average value of $a(t)$ to estimate the average acceleration between $t=0$ and $t=5.$ Enter the average acceleration in miles per hour per second. Round to four decimal places."
  answer="8.2067"
  answerForm="decimal"
  answerDisplay="$8.2067$ mph/s"
  hint="The average value of $a$ over $[0,5]$ is its integral over the interval divided by the interval’s length."
>}}

An athlete runs by a motion detector, which records her speed, as displayed in the following table. The best linear fit to this data, $\ell(t)=-0.068t+5.14,$ is shown in the accompanying graph.

| Minutes | Speed (m/sec) |
| :--- | :--- |
| 0 | 5 |
| 10 | 4.8 |
| 20 | 3.6 |
| 30 | 3.0 |
| 40 | 2.5 |

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line ℓ(t) = −0.068t + 5.14 drawn from t = 0 to t = 40, falling from about 5.14 to about 2.42, with the data points (0, 5), (10, 4.8), (20, 3.6), (30, 3), and (40, 2.5) plotted and labeled.","xMin":0,"xMax":43,"yMin":0,"yMax":5.8,"xUnit":7,"yUnit":36,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":0.5,"xLabel":"t","yLabel":"ℓ","segments":[{"from":[0,5.14],"to":[40,2.42]}],"points":[{"at":[0,5],"label":"(0, 5)"},{"at":[10,4.8],"label":"(10, 4.8)"},{"at":[20,3.6],"label":"(20, 3.6)"},{"at":[30,3],"label":"(30, 3)"},{"at":[40,2.5],"label":"(40, 2.5)"}]}
{{< /apfigure >}}

{{< fillin
  question="Use the average value of $\ell(t)$ between $t=0$ and $t=40$ to estimate the runner’s average speed. Enter the average speed in meters per second."
  answer="3.78"
  answerForm="decimal-or-fraction"
  answerDisplay="$3.78$ m/sec"
  hint="The average value of $\ell$ over $[0,40]$ is its integral over the interval divided by the interval’s length."
>}}

### Apply the integrals of odd and even functions

{{< fillin
  question="Evaluate $\int_{-\pi/2}^{\pi/2}x^2\sin x\,dx.$"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="Replace $x$ with $-x$ in the integrand to see whether it is even, odd, or neither, and use the rule for that kind of function."
>}}

{{< fillin
  question="Evaluate $\int_{-2}^2\left(x^3+3x^2\right)dx$ by treating the integral of each term with the rule for integrals of even and odd functions."
  answer="16"
  answerForm="decimal-or-fraction"
  answerDisplay="$16$"
  hint="Decide which term is odd and which is even; one integral vanishes, and the other is twice an integral over $[0,2].$"
>}}

---

<small>This section is adapted from [Calculus Volume 2, Section 1.4: Integration Formulas and the Net Change Theorem](https://openstax.org/books/calculus-volume-2/pages/1-4-integration-formulas-and-the-net-change-theorem) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-2). Changes: Every source graph is recreated as an apfigure spec on the source window, shaded regions drawn with the area primitive; the two panels of the even-function graph are set as two figures, their dashed guide lines drawn in one color, and panel (a) keeps the source’s two numbered heights, 200 and 500, with its other ticks bare. The odd-function graph’s label is corrected from $f(x)=5\sin x$ to $f(x)=-5\sin x,$ the function the curve and the example are. The iceboat photograph is omitted, and the iceboat example’s pointer to the chapter’s opening photograph is dropped. Cross-references to numbered examples, figures, and equations are reworded to point to them in place, and the checkpoints’ hints name the examples above instead of their numbers. Each checkpoint is an interactive component: the net displacement and total distance checkpoint is asked as two fill-ins keyed to the exact values, and the iceboat checkpoint’s sentence names the wind speed $-10t+15$ that its piecewise definition and answer use, where the source writes $-10t+20.$ Selected end-of-section exercises are adapted into interactive practice, with the unit of each answer named in its question and the [T] technology marker dropped; the fuel-efficiency exercise’s “at given a horsepower” is written “at a given horsepower”; a “write an integral … and evaluate” exercise asks for the value of the integral; the dodecahedron exercise states the pentagon-area formula of the exercise before it; exercises with several asks state their given data once above their items; the braking-distance and average-acceleration items add the rounding the source’s answers use; the displacement for $t>3$ under $v(t)=|2t-6|$ is keyed with the upper limit $t$ where the source’s solution evaluates it with the fixed upper limit $6;$ the ball’s height is given in meters where the source’s answer writes m/s; the Tour de France exercise asks for the net energy only, not the average power; and the graphs of the acceleration and running-speed exercises are drawn, the running-speed graph with its vertical axis unbroken where the source breaks it below 2. The objective on integrals of odd and even functions, which no end-of-section exercise serves, takes two items written from the section’s rule for those integrals. Corrections with a source note at their place: the caption of the car’s graph says velocity; the sentence about zooming in stands with graph (b) of the even function; the increase in the dodecahedron’s surface is in square units; and gigawatt-hours are abbreviated GWh. The areas of the growing circle are given in square units too, two integrands in the total-distance example are set in parentheses, “25-year old” is written “25-year-old,” and the graphs of the acceleration and running-speed exercises name their axes $t$ and $a$ and $t$ and $\ell.$</small>
