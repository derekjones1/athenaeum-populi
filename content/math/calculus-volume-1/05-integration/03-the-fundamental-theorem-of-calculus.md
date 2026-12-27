---
title: The Fundamental Theorem of Calculus
description: >-
  The Mean Value Theorem for Integrals, the two parts of the Fundamental
  Theorem of Calculus, derivatives of integrals with variable limits, and
  evaluating definite integrals with an antiderivative — adapted from OpenStax
  Calculus Volume 1, Section 5.3.
source_section: "5.3"
weight: 3
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the meaning of the Mean Value Theorem for Integrals.
- State the meaning of the Fundamental Theorem of Calculus, Part 1.
- Use the Fundamental Theorem of Calculus, Part 1, to evaluate derivatives of integrals.
- State the meaning of the Fundamental Theorem of Calculus, Part 2.
- Use the Fundamental Theorem of Calculus, Part 2, to evaluate definite integrals.
- Explain the relationship between differentiation and integration.
{{< /callout >}}

In the previous two sections, we looked at the definite integral and its relationship to the area under the curve of a function. Unfortunately, so far, the only tools we have available to calculate the value of a definite integral are geometric area formulas and limits of Riemann sums, and both approaches are extremely cumbersome. In this section we look at some more powerful and useful techniques for evaluating definite integrals.

These new techniques rely on the relationship between differentiation and integration. This relationship was discovered and explored by both Sir Isaac Newton and Gottfried Wilhelm Leibniz (among others) during the late 1600s and early 1700s, and it is codified in what we now call the **Fundamental Theorem of Calculus**, which has two parts that we examine in this section. Its very name indicates how central this theorem is to the entire development of calculus.

Isaac Newton’s contributions to mathematics and physics changed the way we look at the world. The relationships he discovered, codified as Newton’s laws and the law of universal gravitation, are still taught as foundational material in physics today, and his calculus has spawned entire fields of mathematics. To learn more, read a [brief biography](http://www.openstax.org/l/20_newtonbio) of Newton with multimedia clips.

Before we get to this crucial theorem, however, let’s examine another important theorem, the Mean Value Theorem for Integrals, which is needed to prove the Fundamental Theorem of Calculus.

## The Mean Value Theorem for Integrals

The **Mean Value Theorem for Integrals** states that a continuous function on a closed interval takes on its average value at some point in that interval. The theorem guarantees that if $f(x)$ is continuous, a point $c$ exists in an interval $[a,b]$ such that the value of the function at $c$ is equal to the average value of $f(x)$ over $[a,b].$ We state this theorem mathematically with the help of the formula for the average value of a function that we presented at the end of the preceding section.

{{< callout type="info" >}}
**The Mean Value Theorem for Integrals**

If $f(x)$ is continuous over an interval $[a,b],$ then there is at least one point $c\in[a,b]$ such that

$$f(c)=\tfrac{1}{b-a}\int_a^bf(x)\,dx.$$

This formula can also be stated as

$$\int_a^bf(x)\,dx=f(c)(b-a).$$
{{< /callout >}}

**Proof**

Since $f(x)$ is continuous on $[a,b],$ by the extreme value theorem (see [Maxima and Minima](/math/calculus-volume-1/04-applications-of-derivatives/03-maxima-and-minima/)), it assumes minimum and maximum values—$m$ and $M,$ respectively—on $[a,b].$ Then, for all $x$ in $[a,b],$ we have $m\le f(x)\le M.$ Therefore, by the comparison theorem (see [The Definite Integral](/math/calculus-volume-1/05-integration/02-the-definite-integral/)), we have

$$m(b-a)\le\int_a^bf(x)\,dx\le M(b-a).$$

Dividing by $b-a$ gives us

$$m\le\tfrac{1}{b-a}\int_a^bf(x)\,dx\le M.$$

Since $\tfrac{1}{b-a}\int_a^bf(x)\,dx$ is a number between $m$ and $M,$ and since $f(x)$ is continuous and assumes the values $m$ and $M$ over $[a,b],$ by the Intermediate Value Theorem (see [Continuity](/math/calculus-volume-1/02-limits/04-continuity/)), there is a number $c$ over $[a,b]$ such that

$$f(c)=\tfrac{1}{b-a}\int_a^bf(x)\,dx,$$

and the proof is complete.

□

### Example: Finding the Average Value of a Function

Find the average value of the function $f(x)=8-2x$ over the interval $[0,4]$ and find $c$ such that $f(c)$ equals the average value of the function over $[0,4].$

**Solution**

The formula states the mean value of $f(x)$ is given by

$$\tfrac{1}{4-0}\int_0^4(8-2x)\,dx.$$

We can see in the figure below that the function represents a straight line and forms a right triangle bounded by the $x$- and $y$-axes. The area of the triangle is $A=\tfrac{1}{2}(\text{base})(\text{height}).$ We have

$$A=\tfrac{1}{2}(4)(8)=16.$$

The average value is found by multiplying the area by $1/(4-0).$ Thus, the average value of the function is

$$\tfrac{1}{4}(16)=4.$$

Set the average value equal to $f(c)$ and solve for $c.$

$$\begin{aligned}8-2c&=4\\[4pt]c&=2\end{aligned}$$

At $c=2,$ $f(2)=4.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of the line f(x) = 8 − 2x from about (−0.4, 8.8) down through (0, 8) and (2, 4) to the x-axis at 4, ending just below it. The rectangle of height 4 over [0, 4] is shaded and outlined along its top and right sides; a dashed vertical line runs from c = 2 on the x-axis up to the point (2, 4), where the line meets the top of the rectangle.","xMin":-1.5,"xMax":5.6,"yMin":-1.5,"yMax":9.6,"unit":26,"grid":false,"tickLabels":"y","segments":[{"from":[-0.4,8.8],"to":[4.25,-0.5]},{"from":[0,4],"to":[4,4]},{"from":[4,0],"to":[4,4]},{"from":[2,0],"to":[2,4],"dashed":true}],"areas":[{"top":4,"from":0,"to":4}],"xMarks":[{"at":-1,"label":"-1","italic":false},{"at":1,"label":"1","italic":false},{"at":2,"label":"c = 2"},{"at":3,"label":"3","italic":false},{"at":4,"label":"4","italic":false},{"at":5,"label":"5","italic":false}],"texts":[{"at":[1.25,6.6],"text":"f(x) = 8 − 2x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*By the Mean Value Theorem, the continuous function $f(x)$ takes on its average value at $c$ at least once over a closed interval.*

{{< fillin
  question="Find the average value of the function $f(x)=\tfrac{x}{2}$ over the interval $[0,6].$"
  answer="1.5"
  answerForm="decimal-or-fraction"
  answerDisplay="Average value $=1.5$"
  hint="Use the procedures from the example Finding the Average Value of a Function to solve the problem."
>}}

{{< fillin
  question="Find $c$ such that $f(c)$ equals the average value of the function $f(x)=\tfrac{x}{2}$ over $[0,6].$ Enter the value(s) of $c.$"
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$c=3$"
  hint="Use the procedures from the example Finding the Average Value of a Function to solve the problem."
>}}

### Example: Finding the Point Where a Function Takes on Its Average Value

Given $\int_0^3x^2\,dx=9,$ find $c$ such that $f(c)$ equals the average value of $f(x)=x^2$ over $[0,3].$

**Solution**

We are looking for the value of $c$ such that

$$f(c)=\tfrac{1}{3-0}\int_0^3x^2\,dx=\tfrac{1}{3}(9)=3.$$

Replacing $f(c)$ with $c^2,$ we have

$$\begin{aligned}c^2&=3\\[4pt]c&=\pm\sqrt{3}.\end{aligned}$$

Since $-\sqrt{3}$ is outside the interval, take only the positive value. Thus, $c=\sqrt{3}$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of the parabola f(x) = x² from x = −2 to about x = 3.16, where it reaches 10. The region under the curve and above the x-axis over [0, 3] is shaded, and the point (√3, 3) is marked on the curve.","xMin":-2.5,"xMax":5.6,"yMin":-1.5,"yMax":10.6,"xUnit":34,"yUnit":24,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":-2,"to":3.1623,"arrows":false}],"areas":[{"top":{"quadratic":{"a":1}},"from":0,"to":3}],"points":[{"at":[1.7320508,3],"label":"(√3, 3)","labelSide":"nw"}],"texts":[{"at":[0.75,7.6],"text":"f(x) = x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*Over the interval $[0,3],$ the function $f(x)=x^2$ takes on its average value at $c=\sqrt{3}.$*

{{< fillin
  question="Given $\int_0^3(2x^2-1)\,dx=15,$ find $c$ such that $f(c)$ equals the average value of $f(x)=2x^2-1$ over $[0,3].$ Enter the exact value(s) of $c.$"
  answer="\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$c=\sqrt{3}$"
  hint="Use the procedures from the example Finding the Point Where a Function Takes on Its Average Value to solve the problem."
>}}

## Fundamental Theorem of Calculus Part 1: Integrals and Antiderivatives

As mentioned earlier, the Fundamental Theorem of Calculus is an extremely powerful theorem that establishes the relationship between differentiation and integration, and gives us a way to evaluate definite integrals without using Riemann sums or calculating areas. The theorem is comprised of two parts, the first of which, the **Fundamental Theorem of Calculus, Part 1**, is stated here. Part 1 establishes the relationship between differentiation and integration.

{{< callout type="info" >}}
**Fundamental Theorem of Calculus, Part 1**

If $f(x)$ is continuous over an interval $[a,b],$ and the function $F(x)$ is defined by

$$F(x)=\int_a^xf(t)\,dt,$$

then $F'(x)=f(x)$ over $(a,b).$
{{< /callout >}}

Before we delve into the proof, a couple of subtleties are worth mentioning here. First, a comment on the notation. Note that we have defined a function, $F(x),$ as the definite integral of another function, $f(t),$ from the point $a$ to the point $x.$ At first glance, this is confusing, because we have said several times that a definite integral is a number, and here it looks like it’s a function. The key here is to notice that for any particular value of $x,$ the definite integral is a number. So the function $F(x)$ returns a number (the value of the definite integral) for each value of $x.$

Second, it is worth commenting on some of the key implications of this theorem. There is a reason it is called the *Fundamental* Theorem of Calculus. Not only does it establish a relationship between integration and differentiation, but also it guarantees that any continuous function has an antiderivative.

*Source note:* the source says “any integrable function”; the theorem assumes that $f$ is continuous, and a function with a jump can be integrable without having an antiderivative.

**Proof**

Applying the definition of the derivative, we have

$$\begin{aligned}F'(x)&=\lim\limits_{h\to0}\tfrac{F(x+h)-F(x)}{h}\\[10pt]&=\lim\limits_{h\to0}\tfrac{1}{h}\left[\int_a^{x+h}f(t)\,dt-\int_a^xf(t)\,dt\right]\\[10pt]&=\lim\limits_{h\to0}\tfrac{1}{h}\left[\int_a^{x+h}f(t)\,dt+\int_x^af(t)\,dt\right]\\[10pt]&=\lim\limits_{h\to0}\tfrac{1}{h}\int_x^{x+h}f(t)\,dt.\end{aligned}$$

Looking carefully at this last expression, we see $\tfrac{1}{h}\int_x^{x+h}f(t)\,dt$ is just the average value of the function $f(x)$ over the interval $[x,x+h].$ Therefore, by the Mean Value Theorem for Integrals above, there is some number $c$ in $[x,x+h]$ such that

$$\tfrac{1}{h}\int_x^{x+h}f(t)\,dt=f(c).$$

In addition, since $c$ is between $x$ and $x+h,$ $c$ approaches $x$ as $h$ approaches zero. Also, since $f(x)$ is continuous, we have $\lim\limits_{h\to0}f(c)=\lim\limits_{c\to x}f(c)=f(x).$ Putting all these pieces together, we have

$$\begin{aligned}F'(x)&=\lim\limits_{h\to0}\tfrac{1}{h}\int_x^{x+h}f(t)\,dt\\[10pt]&=\lim\limits_{h\to0}f(c)\\[10pt]&=f(x),\end{aligned}$$

and the proof is complete.

□

### Example: Finding a Derivative with the Fundamental Theorem of Calculus

Use the Fundamental Theorem of Calculus, Part 1 to find the derivative of

$$g(x)=\int_1^x\tfrac{1}{t^3+1}\,dt.$$

**Solution**

According to the Fundamental Theorem of Calculus, the derivative is given by

$$g'(x)=\tfrac{1}{x^3+1}.$$

{{< fillin
  question="Use the Fundamental Theorem of Calculus, Part 1 to find the derivative of $g(r)=\int_0^r\sqrt{x^2+4}\,dx.$"
  answer="\sqrt{r^{2}+4}"
  answerDisplay="$g'(r)=\sqrt{r^2+4}$"
  hint="Follow the procedures from the example Finding a Derivative with the Fundamental Theorem of Calculus to solve the problem."
>}}

### Example: Using the Fundamental Theorem and the Chain Rule to Calculate Derivatives

Let $F(x)=\int_1^{\sqrt{x}}\sin t\,dt.$ Find $F'(x).$

**Solution**

Letting $u(x)=\sqrt{x},$ we have $F(x)=\int_1^{u(x)}\sin t\,dt.$ Thus, by the Fundamental Theorem of Calculus and the chain rule,

$$\begin{aligned}F'(x)&=\sin(u(x))\tfrac{du}{dx}\\[4pt]&=\sin(u(x))\cdot\left(\tfrac{1}{2}x^{-1/2}\right)\\[4pt]&=\tfrac{\sin\sqrt{x}}{2\sqrt{x}}.\end{aligned}$$

{{< fillin
  question="Let $F(x)=\int_1^{x^3}\cos t\,dt.$ Find $F'(x).$"
  answer="3x^{2}\cos x^{3}"
  answerDisplay="$F'(x)=3x^2\cos x^3$"
  hint="Use the chain rule to solve the problem."
>}}

### Example: Using the Fundamental Theorem of Calculus with Two Variable Limits of Integration

Let $F(x)=\int_x^{2x}t^3\,dt.$ Find $F'(x).$

**Solution**

We have $F(x)=\int_x^{2x}t^3\,dt.$ Both limits of integration are variable, so we need to split this into two integrals. We get

$$\begin{aligned}F(x)&=\int_x^{2x}t^3\,dt\\[4pt]&=\int_x^0t^3\,dt+\int_0^{2x}t^3\,dt\\[4pt]&=-\int_0^xt^3\,dt+\int_0^{2x}t^3\,dt.\end{aligned}$$

Differentiating the first term, we obtain

$$\tfrac{d}{dx}\left[-\int_0^xt^3\,dt\right]=-x^3.$$

Differentiating the second term, we first let $u(x)=2x.$ Then,

$$\begin{aligned}\tfrac{d}{dx}\left[\int_0^{2x}t^3\,dt\right]&=\tfrac{d}{dx}\left[\int_0^{u(x)}t^3\,dt\right]\\[4pt]&=(u(x))^3\tfrac{du}{dx}\\[4pt]&=(2x)^3\cdot2\\[4pt]&=16x^3.\end{aligned}$$

Thus,

$$\begin{aligned}F'(x)&=\tfrac{d}{dx}\left[-\int_0^xt^3\,dt\right]+\tfrac{d}{dx}\left[\int_0^{2x}t^3\,dt\right]\\[4pt]&=-x^3+16x^3\\[4pt]&=15x^3.\end{aligned}$$

{{< fillin
  question="Let $F(x)=\int_x^{x^2}\cos t\,dt.$ Find $F'(x).$"
  answer="2x\cos x^{2}-\cos x"
  answerDisplay="$F'(x)=2x\cos x^2-\cos x$"
  hint="Use the procedures from the example Using the Fundamental Theorem of Calculus with Two Variable Limits of Integration to solve the problem."
>}}

## Fundamental Theorem of Calculus, Part 2: The Evaluation Theorem

The Fundamental Theorem of Calculus, Part 2, is perhaps the most important theorem in calculus. After tireless efforts by mathematicians for approximately 500 years, new techniques emerged that provided scientists with the necessary tools to explain many phenomena. Using calculus, astronomers could finally determine distances in space and map planetary orbits. Everyday financial problems such as calculating marginal costs or predicting total profit could now be handled with simplicity and accuracy. Engineers could calculate the bending strength of materials or the three-dimensional motion of objects. Our view of the world was forever changed with calculus.

After finding approximate areas by adding the areas of $n$ rectangles, the application of this theorem is straightforward by comparison. It almost seems too simple that the area of an entire curved region can be calculated by just evaluating an antiderivative at the first and last endpoints of an interval.

{{< callout type="info" >}}
**The Fundamental Theorem of Calculus, Part 2**

If $f$ is continuous over the interval $[a,b]$ and $F(x)$ is any antiderivative of $f(x),$ then

$$\int_a^bf(x)\,dx=F(b)-F(a).$$
{{< /callout >}}

We often see the notation $F(x)\big|_a^b$ to denote the expression $F(b)-F(a).$ We use this vertical bar and associated limits $a$ and $b$ to indicate that we should evaluate the function $F(x)$ at the upper limit (in this case, $b$), and subtract the value of the function $F(x)$ evaluated at the lower limit (in this case, $a$).

The **Fundamental Theorem of Calculus, Part 2** (also known as the **evaluation theorem**) states that if we can find an antiderivative for the integrand, then we can evaluate the definite integral by evaluating the antiderivative at the endpoints of the interval and subtracting.

**Proof**

Let $P=\{x_i\},$ $i=0,1,\ldots,n$ be a regular partition of $[a,b].$ Then, we can write

$$\begin{aligned}F(b)-F(a)&=F(x_n)-F(x_0)\\[4pt]&=[F(x_n)-F(x_{n-1})]+[F(x_{n-1})-F(x_{n-2})]+\cdots+[F(x_1)-F(x_0)]\\[4pt]&=\sum_{i=1}^n[F(x_i)-F(x_{i-1})].\end{aligned}$$

Now, we know $F$ is an antiderivative of $f$ over $[a,b],$ so by the Mean Value Theorem (see [The Mean Value Theorem](/math/calculus-volume-1/04-applications-of-derivatives/04-the-mean-value-theorem/)) for $i=1,2,\ldots,n$ we can find $c_i$ in $[x_{i-1},x_i]$ such that

$$F(x_i)-F(x_{i-1})=F'(c_i)(x_i-x_{i-1})=f(c_i)\,\Delta x.$$

*Source note:* the source starts this list at $i=0;$ the subintervals $[x_{i-1},x_i]$ are numbered from $1$ to $n,$ and there is no $x_{-1}.$

Then, substituting into the previous equation, we have

$$F(b)-F(a)=\sum_{i=1}^nf(c_i)\,\Delta x.$$

Taking the limit of both sides as $n\to\infty,$ we obtain

$$\begin{aligned}F(b)-F(a)&=\lim\limits_{n\to\infty}\sum_{i=1}^nf(c_i)\,\Delta x\\[4pt]&=\int_a^bf(x)\,dx.\end{aligned}$$

□

### Example: Evaluating an Integral with the Fundamental Theorem of Calculus

Use the Fundamental Theorem of Calculus, Part 2 to evaluate

$$\int_{-2}^2(t^2-4)\,dt.$$

**Solution**

Recall the power rule for [Antiderivatives](/math/calculus-volume-1/04-applications-of-derivatives/10-antiderivatives/):

$$\text{If }y=x^n,\ n\ne-1,\ \int x^n\,dx=\tfrac{x^{n+1}}{n+1}+C.$$

*Source note:* the source recalls the rule without the condition $n\ne-1;$ for $n=-1$ the formula would divide by zero.

Use this rule to find the antiderivative of the function and then apply the theorem. We have

$$\begin{aligned}\int_{-2}^2(t^2-4)\,dt&=\tfrac{t^3}{3}-4t\Big|_{-2}^2\\[4pt]&=\left[\tfrac{(2)^3}{3}-4(2)\right]-\left[\tfrac{(-2)^3}{3}-4(-2)\right]\\[4pt]&=\left(\tfrac{8}{3}-8\right)-\left(-\tfrac{8}{3}+8\right)\\[4pt]&=\tfrac{8}{3}-8+\tfrac{8}{3}-8\\[4pt]&=\tfrac{16}{3}-16\\[4pt]&=-\tfrac{32}{3}.\end{aligned}$$

**Analysis**

Notice that we did not include the “+ $C$” term when we wrote the antiderivative. The reason is that, according to the Fundamental Theorem of Calculus, Part 2, *any* antiderivative works. So, for convenience, we chose the antiderivative with $C=0.$ If we had chosen another antiderivative, the constant term would have canceled out. This always happens when evaluating a definite integral.

The region of the area we just calculated is depicted in the figure below. Note that the region between the curve and the $x$-axis is all below the $x$-axis. Area is always positive, but a definite integral can still produce a negative number (a net signed area). For example, if this were a profit function, a negative number indicates the company is operating at a loss over the given interval.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of the parabola f(t) = t² − 4 from about t = −2.83 to t = 2.83, crossing the t-axis at −2 and 2, with its lowest point at (0, −4). The region between the curve and the t-axis over [−2, 2], which lies below the axis, is shaded.","xMin":-4.6,"xMax":6.8,"yMin":-4.6,"yMax":4.6,"unit":22,"xLabel":"t","grid":false,"tickLabels":true,"xTickStep":2,"xTickSides":[{"at":-2,"side":"ne"},{"at":2,"side":"nw"}],"yTickSides":[{"at":-4,"side":"sw"}],"quadratics":[{"a":1,"c":-4,"from":-2.8284,"to":2.8284,"arrows":false}],"areas":[{"top":0,"bottom":{"quadratic":{"a":1,"c":-4}},"from":-2,"to":2}],"texts":[{"at":[3.2,2.6],"text":"f(t) = t² − 4","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The evaluation of a definite integral can produce a negative value, even though area is always positive.*

### Example: Evaluating a Definite Integral Using the Fundamental Theorem of Calculus, Part 2

Evaluate the following integral using the Fundamental Theorem of Calculus, Part 2:

$$\int_1^9\tfrac{x-1}{\sqrt{x}}\,dx.$$

**Solution**

First, eliminate the radical by rewriting the integral using rational exponents. Then, separate the numerator terms by writing each one over the denominator:

$$\int_1^9\tfrac{x-1}{x^{1/2}}\,dx=\int_1^9\left(\tfrac{x}{x^{1/2}}-\tfrac{1}{x^{1/2}}\right)dx.$$

Use the properties of exponents to simplify:

$$\int_1^9\left(\tfrac{x}{x^{1/2}}-\tfrac{1}{x^{1/2}}\right)dx=\int_1^9\left(x^{1/2}-x^{-1/2}\right)dx.$$

Now, integrate using the power rule:

$$\begin{aligned}\int_1^9\left(x^{1/2}-x^{-1/2}\right)dx&=\left(\frac{x^{3/2}}{\tfrac{3}{2}}-\frac{x^{1/2}}{\tfrac{1}{2}}\right)\Bigg|_1^9\\[8pt]&=\left[\frac{(9)^{3/2}}{\tfrac{3}{2}}-\frac{(9)^{1/2}}{\tfrac{1}{2}}\right]-\left[\frac{(1)^{3/2}}{\tfrac{3}{2}}-\frac{(1)^{1/2}}{\tfrac{1}{2}}\right]\\[8pt]&=\left[\tfrac{2}{3}(27)-2(3)\right]-\left[\tfrac{2}{3}(1)-2(1)\right]\\[4pt]&=18-6-\tfrac{2}{3}+2\\[4pt]&=\tfrac{40}{3}.\end{aligned}$$

See the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = (x − 1)/√x for x from about 0.38, where it is −1, rising steeply through the x-axis at 1 and then more gradually to about (10.5, 2.93). The region under the curve and above the x-axis over [1, 9] is shaded.","xMin":0,"xMax":11.6,"yMin":-1.6,"yMax":4.3,"xUnit":20,"yUnit":30,"grid":false,"tickLabels":true,"xTickStep":9,"yTickStep":3,"polylines":[{"through":[[0.382,-1.0],[0.4095,-0.9229],[0.4379,-0.8494],[0.4673,-0.7793],[0.4977,-0.7121],[0.529,-0.6477],[0.5612,-0.5857],[0.5944,-0.526],[0.6286,-0.4684],[0.6638,-0.4127],[0.6998,-0.3588],[0.7369,-0.3065],[0.7749,-0.2558],[0.8138,-0.2064],[0.8537,-0.1583],[0.8946,-0.1115],[0.9364,-0.0657],[0.9792,-0.021],[1.0229,0.0226],[1.0676,0.0654],[1.1132,0.1073],[1.1598,0.1484],[1.2074,0.1887],[1.2559,0.2283],[1.3053,0.2672],[1.3557,0.3055],[1.4071,0.3432],[1.4594,0.3803],[1.5127,0.4168],[1.5669,0.4529],[1.6221,0.4885],[1.6782,0.5236],[1.7353,0.5582],[1.7934,0.5924],[1.8524,0.6263],[1.9124,0.6598],[1.9733,0.6929],[2.0352,0.7256],[2.098,0.758],[2.1618,0.7902],[2.2265,0.822],[2.2922,0.8535],[2.3588,0.8847],[2.4264,0.9157],[2.495,0.9465],[2.5645,0.977],[2.635,1.0072],[2.7064,1.0373],[2.7788,1.0671],[2.8521,1.0967],[2.9264,1.1261],[3.0016,1.1553],[3.0778,1.1844],[3.155,1.2132],[3.2331,1.2419],[3.3122,1.2705],[3.3922,1.2988],[3.4732,1.3271],[3.5551,1.3551],[3.638,1.3831],[3.7218,1.4109],[3.8066,1.4385],[3.8924,1.466],[3.9791,1.4934],[4.0667,1.5207],[4.1553,1.5479],[4.2449,1.575],[4.3354,1.6019],[4.4269,1.6287],[4.5194,1.6555],[4.6127,1.6821],[4.7071,1.7087],[4.8024,1.7351],[4.8986,1.7615],[4.9959,1.7877],[5.094,1.8139],[5.1931,1.84],[5.2932,1.866],[5.3943,1.892],[5.4962,1.9179],[5.5992,1.9437],[5.7031,1.9694],[5.8079,1.995],[5.9137,2.0206],[6.0205,2.0461],[6.1282,2.0716],[6.2369,2.097],[6.3465,2.1223],[6.4571,2.1475],[6.5686,2.1728],[6.6811,2.1979],[6.7946,2.223],[6.909,2.248],[7.0243,2.273],[7.1406,2.298],[7.2579,2.3229],[7.3761,2.3477],[7.4953,2.3725],[7.6154,2.3972],[7.7365,2.4219],[7.8586,2.4466],[7.9816,2.4712],[8.1055,2.4958],[8.2304,2.5203],[8.3563,2.5448],[8.4831,2.5692],[8.6109,2.5936],[8.7396,2.618],[8.8693,2.6424],[8.9999,2.6667],[9.1315,2.6909],[9.2641,2.7151],[9.3976,2.7393],[9.532,2.7635],[9.6675,2.7876],[9.8038,2.8117],[9.9412,2.8358],[10.0794,2.8598],[10.2187,2.8838],[10.3589,2.9078],[10.5,2.9318]]}],"areas":[{"top":{"polyline":{"through":[[0.382,-1.0],[0.4095,-0.9229],[0.4379,-0.8494],[0.4673,-0.7793],[0.4977,-0.7121],[0.529,-0.6477],[0.5612,-0.5857],[0.5944,-0.526],[0.6286,-0.4684],[0.6638,-0.4127],[0.6998,-0.3588],[0.7369,-0.3065],[0.7749,-0.2558],[0.8138,-0.2064],[0.8537,-0.1583],[0.8946,-0.1115],[0.9364,-0.0657],[0.9792,-0.021],[1.0229,0.0226],[1.0676,0.0654],[1.1132,0.1073],[1.1598,0.1484],[1.2074,0.1887],[1.2559,0.2283],[1.3053,0.2672],[1.3557,0.3055],[1.4071,0.3432],[1.4594,0.3803],[1.5127,0.4168],[1.5669,0.4529],[1.6221,0.4885],[1.6782,0.5236],[1.7353,0.5582],[1.7934,0.5924],[1.8524,0.6263],[1.9124,0.6598],[1.9733,0.6929],[2.0352,0.7256],[2.098,0.758],[2.1618,0.7902],[2.2265,0.822],[2.2922,0.8535],[2.3588,0.8847],[2.4264,0.9157],[2.495,0.9465],[2.5645,0.977],[2.635,1.0072],[2.7064,1.0373],[2.7788,1.0671],[2.8521,1.0967],[2.9264,1.1261],[3.0016,1.1553],[3.0778,1.1844],[3.155,1.2132],[3.2331,1.2419],[3.3122,1.2705],[3.3922,1.2988],[3.4732,1.3271],[3.5551,1.3551],[3.638,1.3831],[3.7218,1.4109],[3.8066,1.4385],[3.8924,1.466],[3.9791,1.4934],[4.0667,1.5207],[4.1553,1.5479],[4.2449,1.575],[4.3354,1.6019],[4.4269,1.6287],[4.5194,1.6555],[4.6127,1.6821],[4.7071,1.7087],[4.8024,1.7351],[4.8986,1.7615],[4.9959,1.7877],[5.094,1.8139],[5.1931,1.84],[5.2932,1.866],[5.3943,1.892],[5.4962,1.9179],[5.5992,1.9437],[5.7031,1.9694],[5.8079,1.995],[5.9137,2.0206],[6.0205,2.0461],[6.1282,2.0716],[6.2369,2.097],[6.3465,2.1223],[6.4571,2.1475],[6.5686,2.1728],[6.6811,2.1979],[6.7946,2.223],[6.909,2.248],[7.0243,2.273],[7.1406,2.298],[7.2579,2.3229],[7.3761,2.3477],[7.4953,2.3725],[7.6154,2.3972],[7.7365,2.4219],[7.8586,2.4466],[7.9816,2.4712],[8.1055,2.4958],[8.2304,2.5203],[8.3563,2.5448],[8.4831,2.5692],[8.6109,2.5936],[8.7396,2.618],[8.8693,2.6424],[8.9999,2.6667],[9.1315,2.6909],[9.2641,2.7151],[9.3976,2.7393],[9.532,2.7635],[9.6675,2.7876],[9.8038,2.8117],[9.9412,2.8358],[10.0794,2.8598],[10.2187,2.8838],[10.3589,2.9078],[10.5,2.9318]]}},"from":1,"to":9}],"texts":[{"at":[5.6,3.55],"text":"f(x) = (x − 1)/√x","italic":true}],"yMarks":[{"at":0,"label":"0","italic":false}]}
{{< /apfigure >}}

*The area under the curve from $x=1$ to $x=9$ can be calculated by evaluating a definite integral.*

{{< fillin
  question="Use the Fundamental Theorem of Calculus, Part 2 to evaluate $\int_1^2x^{-4}\,dx.$ Enter the exact value."
  answer="\frac{7}{24}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{7}{24}$"
  hint="Use the power rule."
>}}

### Example: A Roller-Skating Race

James and Kathy are racing on roller skates. They race along a long, straight track, and whoever has gone the farthest after 5 sec wins a prize. If James can skate at a velocity of $f(t)=5+2t$ ft/sec and Kathy can skate at a velocity of $g(t)=10+\cos\left(\tfrac{\pi}{2}t\right)$ ft/sec, who is going to win the race?

**Solution**

We need to integrate both functions over the interval $[0,5]$ and see which value is bigger. For James, we want to calculate

$$\int_0^5(5+2t)\,dt.$$

Using the power rule, we have

$$\begin{aligned}\int_0^5(5+2t)\,dt&=\left(5t+t^2\right)\Big|_0^5\\[4pt]&=(25+25)=50.\end{aligned}$$

Thus, James has skated 50 ft after 5 sec. Turning now to Kathy, we want to calculate

$$\int_0^5\left(10+\cos\left(\tfrac{\pi}{2}t\right)\right)dt.$$

We know $\sin t$ is an antiderivative of $\cos t,$ so it is reasonable to expect that an antiderivative of $\cos\left(\tfrac{\pi}{2}t\right)$ would involve $\sin\left(\tfrac{\pi}{2}t\right).$ However, when we differentiate $\sin\left(\tfrac{\pi}{2}t\right),$ we get $\tfrac{\pi}{2}\cos\left(\tfrac{\pi}{2}t\right)$ as a result of the chain rule, so we have to account for this additional coefficient when we integrate. We obtain

$$\begin{aligned}\int_0^5\left(10+\cos\left(\tfrac{\pi}{2}t\right)\right)dt&=\left(10t+\tfrac{2}{\pi}\sin\left(\tfrac{\pi}{2}t\right)\right)\Big|_0^5\\[4pt]&=\left(50+\tfrac{2}{\pi}\right)-\left(0+\tfrac{2}{\pi}\sin0\right)\\[4pt]&\approx50.6.\end{aligned}$$

*Source note:* the source writes the value at the lower limit as $\left(0-\tfrac{2}{\pi}\sin0\right);$ the antiderivative $10t+\tfrac{2}{\pi}\sin\left(\tfrac{\pi}{2}t\right)$ at $t=0$ is $0+\tfrac{2}{\pi}\sin0,$ and the sign is written so here. Both are $0,$ so the result is unchanged.

Kathy has skated approximately 50.6 ft after 5 sec. Kathy wins, but not by much!

{{< fillin
  question="Suppose James and Kathy have a rematch, but this time the official stops the contest after only 3 sec. How far does James skate in 3 sec? Enter the distance in feet."
  answer="24"
  answerForm="decimal-or-fraction"
  answerDisplay="$24$ ft"
  hint="Change the limits of integration from those in the example A Roller-Skating Race."
>}}

{{< fillin
  question="Suppose James and Kathy have a rematch, but this time the official stops the contest after only 3 sec. How far does Kathy skate in 3 sec? Round to four decimal places. Enter the distance in feet."
  answer="29.3634"
  answerForm="decimal"
  answerDisplay="$29.3634$ ft"
  hint="Change the limits of integration from those in the example A Roller-Skating Race."
>}}

{{< multiplechoice
  question="Suppose James and Kathy have a rematch, but this time the official stops the contest after only 3 sec. Does this change the outcome?"
  answer="no"
  hint="Change the limits of integration from those in the example A Roller-Skating Race."
>}}
yes
no
{{< /multiplechoice >}}

### Student Project: A Parachutist in Free Fall

Julie is an avid skydiver. She has more than 300 jumps under her belt and has mastered the art of making adjustments to her body position in the air to control how fast she falls. If she arches her back and points her belly toward the ground, she reaches a terminal velocity of approximately 120 mph (176 ft/sec). If, instead, she orients her body with her head straight down, she falls faster, reaching a terminal velocity of 150 mph (220 ft/sec).

Since Julie will be moving (falling) in a downward direction, we assume the downward direction is positive to simplify our calculations. Julie executes her jumps from an altitude of 12,500 ft. After she exits the aircraft, she immediately starts falling at a velocity given by $v(t)=32t.$ She continues to accelerate according to this velocity function until she reaches terminal velocity. After she reaches terminal velocity, her speed remains constant until she pulls her ripcord and slows down to land.

On her first jump of the day, Julie orients herself in the slower “belly down” position (terminal velocity is 176 ft/sec). Using this information, answer the following questions.

1. How long after she exits the aircraft does Julie reach terminal velocity?
2. Based on your answer to question 1, set up an expression involving one or more integrals that represents the distance Julie falls after 30 sec.
3. If Julie pulls her ripcord at an altitude of 3,000 ft, how long does she spend in a free fall?
4. Julie pulls her ripcord at 3,000 ft. It takes 5 sec for her parachute to open completely and for her to slow down, during which time she falls another 400 ft. After her canopy is fully open, her speed is reduced to 16 ft/sec. Find the total time Julie spends in the air, from the time she leaves the airplane until the time her feet touch the ground.

On Julie’s second jump of the day, she decides she wants to fall a little faster and orients herself in the “head down” position. Her terminal velocity in this position is 220 ft/sec. Answer these questions based on this velocity:

5. How long does it take Julie to reach terminal velocity in this case?
6. Before pulling her ripcord, Julie reorients her body in the “belly down” position so she is not moving quite as fast when her parachute opens. If she begins this maneuver at an altitude of 4,000 ft, how long does she spend in a free fall before beginning the reorientation?

Some jumpers wear “wingsuits.” These suits have fabric panels between the arms and legs and allow the wearer to glide around in a free fall, much like a flying squirrel. (Indeed, the suits are sometimes called “flying squirrel suits.”) When wearing these suits, terminal velocity can be reduced to about 30 mph (44 ft/sec), allowing the wearers a much longer time in the air. Wingsuit flyers still use parachutes to land; although the vertical velocities are within the margin of safety, horizontal velocities can exceed 70 mph, much too fast to land safely.

Answer the following question based on the velocity in a wingsuit.

7. If Julie dons a wingsuit before her third jump of the day, and she pulls her ripcord at an altitude of 3,000 ft, how long does she get to spend gliding around in the air?

## Key concepts

- The Mean Value Theorem for Integrals states that for a continuous function over a closed interval, there is a value $c$ such that $f(c)$ equals the average value of the function. See the Mean Value Theorem for Integrals above.
- The Fundamental Theorem of Calculus, Part 1 shows the relationship between the derivative and the integral. See the Fundamental Theorem of Calculus, Part 1 above.
- The Fundamental Theorem of Calculus, Part 2 is a formula for evaluating a definite integral in terms of an antiderivative of its integrand. The total area under a curve can be found using this formula. See the Fundamental Theorem of Calculus, Part 2 above.

## Key equations

| | |
| :--- | :--- |
| **Mean Value Theorem for Integrals** | If $f(x)$ is continuous over an interval $[a,b],$ then there is at least one point $c\in[a,b]$ such that $f(c)=\tfrac{1}{b-a}\int_a^bf(x)\,dx.$ |
| **Fundamental Theorem of Calculus Part 1** | If $f(x)$ is continuous over an interval $[a,b],$ and the function $F(x)$ is defined by $F(x)=\int_a^xf(t)\,dt,$ then $F'(x)=f(x).$ |
| **Fundamental Theorem of Calculus Part 2** | If $f$ is continuous over the interval $[a,b]$ and $F(x)$ is any antiderivative of $f(x),$ then $\int_a^bf(x)\,dx=F(b)-F(a).$ |

## Key terms

- **fundamental theorem of calculus** — the theorem, central to the entire development of calculus, that establishes the relationship between differentiation and integration
- **fundamental theorem of calculus, part 1** — uses a definite integral to define an antiderivative of a function
- **fundamental theorem of calculus, part 2** — (also, **evaluation theorem**) we can evaluate a definite integral by evaluating the antiderivative of the integrand at the endpoints of the interval and subtracting
- **mean value theorem for integrals** — guarantees that a point $c$ exists such that $f(c)$ is equal to the average value of the function

## Practice

### Describe the meaning of the Mean Value Theorem for Integrals

{{< multiplechoice
  question="Two mountain climbers start their climb at base camp, taking two different routes, one steeper than the other, and arrive at the peak at exactly the same time. Is it necessarily true that, at some point, both climbers increased in altitude at the same rate?"
  answer="yes"
  hint="Compare the two climbers’ average rates of climb over the same time interval, and ask what the Mean Value Theorem for Integrals says about a rate and its average."
>}}
yes
no
{{< /multiplechoice >}}

Suppose the rate of gasoline consumption over the course of a year in the United States can be modeled by a sinusoidal function of the form $\left(11.21-\cos\left(\tfrac{\pi t}{6}\right)\right)\times10^9$ gal/mo.

{{< fillin
  question="What is the average monthly consumption? Enter it in gal/mo, in scientific notation."
  answer="1.121\times10^{10}"
  answerForm="scientific-notation"
  answerDisplay="$11.21\times10^{9}=1.121\times10^{10}$ gal/mo"
  hint="Apply the average value formula to the rate over one full period of $\cos\left(\tfrac{\pi t}{6}\right).$"
>}}

{{< fillin
  question="For which values of $t$ is the rate at time $t$ equal to the average rate? Enter the value(s) of $t$ with $0\le t\le12.$"
  answer="3,9"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$t=3$ and $t=9$"
  hint="Set the rate equal to the average rate and solve the resulting equation in $\cos\left(\tfrac{\pi t}{6}\right)$ over one period."
>}}

{{< fillin
  question="What is the number of gallons of gasoline consumed in the United States in a year? Enter it in scientific notation. Round to three significant figures."
  answer="1.35\times10^{11}"
  answerForm="sig-figs:3 last-digit:0 scientific-notation"
  answerDisplay="$11.21\times12\times10^{9}\approx1.35\times10^{11}$ gal"
  hint="Multiply the average monthly rate by the number of months in a year."
>}}

{{< multiplechoice
  question="Write an integral that expresses the average monthly U.S. gas consumption during the part of the year between the beginning of April $(t=3)$ and the end of September $(t=9).$"
  answer="$10^9\left(11.21-\tfrac{1}{6}\int_3^9\cos\left(\tfrac{\pi t}{6}\right)dt\right)$"
  hint="Use the average value formula over the interval from $t=3$ to $t=9,$ treating the constant part and the cosine part of the rate separately."
>}}
$10^9\left(11.21-\int_3^9\cos\left(\tfrac{\pi t}{6}\right)dt\right)$
$10^9\left(11.21-\tfrac{1}{6}\int_3^9\cos\left(\tfrac{\pi t}{6}\right)dt\right)$
$10^9\left(11.21-\tfrac{1}{6}\int_0^6\cos\left(\tfrac{\pi t}{6}\right)dt\right)$
$10^9\left(11.21-\tfrac{1}{12}\int_3^9\cos\left(\tfrac{\pi t}{6}\right)dt\right)$
{{< /multiplechoice >}}

{{< selfcheck question="Explain why, if $f$ is continuous over $[a,b]$ and is not equal to a constant, there is at least one point $M\in[a,b]$ such that ${\displaystyle f(M)>\frac{1}{b-a}\int_a^bf(t)\,dt}$ and at least one point $m\in[a,b]$ such that ${\displaystyle f(m)<\frac{1}{b-a}\int_a^bf(t)\,dt}.$" hint="Compare the average value of $f$ with the largest and smallest values $f$ takes on $[a,b].$" >}}
If $f$ is not constant, then its average is strictly smaller than the maximum and larger than the minimum, which are attained over $[a,b]$ by the extreme value theorem.
===CHECKS===
its average is strictly smaller than the maximum and larger than the minimum, which are attained over [a,b] by the extreme value theorem
{{< /selfcheck >}}

A point on an ellipse with major axis length $2a$ and minor axis length $2b$ has the coordinates $(a\cos\theta,b\sin\theta),$ $0\le\theta\le2\pi.$

{{< selfcheck question="Show that the distance from this point to the focus at $(-c,0)$ is $d(\theta)=a+c\cos\theta,$ where $c=\sqrt{a^2-b^2}.$" hint="Write the square of the distance with the distance formula, then replace $b^2$ with $a^2-c^2.$" >}}
$$\begin{aligned}[d(\theta)]^2&=(a\cos\theta+c)^2+b^2\sin^2\theta\\[4pt] &=a^2+c^2\cos^2\theta+2ac\cos\theta\\[4pt] &=(a+c\cos\theta)^2\end{aligned}$$
===CHECKS===
[d(θ)]² = (a cos θ + c)² + b² sin²θ
= a² + c² cos²θ + 2ac cos θ = (a + c cos θ)²
{{< /selfcheck >}}

*Source note:* the source writes the square of the distance as $d^2\theta;$ it is the square of $d(\theta),$ and is written $[d(\theta)]^2$ here.

{{< selfcheck question="Use these coordinates to show that the average distance $\overline{d}$ from a point on the ellipse to the focus at $(-c,0),$ with respect to angle $\theta,$ is $a.$" hint="Average the distance $d(\theta)=a+c\cos\theta$ over $[0,2\pi]$ with the average value formula." >}}
$$\overline{d}=\tfrac{1}{2\pi}\int_0^{2\pi}(a+c\cos\theta)\,d\theta=a$$
===CHECKS===
d̄ = (1/(2π)) ∫₀^(2π) (a + c cos θ) dθ = a
{{< /selfcheck >}}

{{< multiplechoice
  question="The force of gravitational attraction between the Sun and a planet is $F(\theta)=\tfrac{GmM}{r^2(\theta)},$ where $m$ is the mass of the planet, $M$ is the mass of the Sun, $G$ is a universal constant, and $r(\theta)$ is the distance between the Sun and the planet when the planet is at an angle $\theta$ with the major axis of its orbit. Assuming that $M,$ $m,$ and the ellipse parameters $a$ and $b$ (half-lengths of the major and minor axes) are given, set up—but do not evaluate—an integral that expresses in terms of $G,m,M,a,b$ the average gravitational force between the Sun and the planet."
  answer="$\tfrac{GmM}{2\pi}\int_0^{2\pi}\tfrac{1}{\left(a+\sqrt{a^2-b^2}\cos\theta\right)^2}d\theta$"
  hint="Take $r(\theta)$ to be the distance from a point of the ellipse to a focus, found in the ellipse exercise above, and average the force over one full turn."
>}}
$\tfrac{GmM}{2\pi}\int_0^{2\pi}\tfrac{1}{a+\sqrt{a^2-b^2}\cos\theta}d\theta$
$\tfrac{GmM}{2\pi}\int_0^{2\pi}\tfrac{1}{\left(a+b\cos\theta\right)^2}d\theta$
$\tfrac{GmM}{2\pi}\int_0^{2\pi}\tfrac{1}{\left(a+\sqrt{a^2-b^2}\cos\theta\right)^2}d\theta$
$GmM\int_0^{2\pi}\tfrac{1}{\left(a+\sqrt{a^2-b^2}\cos\theta\right)^2}d\theta$
{{< /multiplechoice >}}

### State the meaning of the Fundamental Theorem of Calculus, Part 1

{{< fillin
  question="Set $F(x)=\int_1^x(1-t)\,dt.$ Find $F'(2).$"
  answer="-1"
  answerForm="decimal-or-fraction"
  answerDisplay="$F'(2)=-1$"
  hint="By the Fundamental Theorem of Calculus, Part 1, $F'(x)$ is the integrand evaluated at $x.$"
>}}

{{< fillin
  question="Set $F(x)=\int_1^x(1-t)\,dt.$ Find the average value of $F'$ over $[1,2].$"
  answer="-\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1}{2}$"
  hint="Write $F'(x)$ with the Fundamental Theorem of Calculus, Part 1, then apply the average value formula over $[1,2].$"
>}}

The graph of $y=\int_0^xf(t)\,dt,$ where $f$ is a piecewise constant function, is shown here.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = ∫₀ˣ f(t) dt for x from 0 to 6: straight segments joining the points (0, 0), (1, −1), (2, 1), (3, 1), (4, −2), (5, −2), and (6, 0). The regions between the graph and the x-axis are shaded.","xMin":-0.4,"xMax":6.7,"yMin":-2.5,"yMax":2.5,"unit":34,"grid":false,"tickLabels":true,"polylines":[{"through":[[0,0],[1,-1],[2,1],[3,1],[4,-2],[5,-2],[6,0]]}],"areas":[{"top":{"line":{"through":[[0,0],[1,-1]]}},"from":0,"to":1},{"top":{"line":{"through":[[1,-1],[2,1]]}},"from":1,"to":2},{"top":{"line":{"through":[[2,1],[3,1]]}},"from":2,"to":3},{"top":{"line":{"through":[[3,1],[4,-2]]}},"from":3,"to":4},{"top":{"line":{"through":[[4,-2],[5,-2]]}},"from":4,"to":5},{"top":{"line":{"through":[[5,-2],[6,0]]}},"from":5,"to":6}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph above. Over which intervals is $f$ positive? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(1,2)\cup(5,6)"
  answerForm="decimal"
  answerDisplay="$(1,2)\cup(5,6)$"
  hint="By the Fundamental Theorem of Calculus, Part 1, the value of $f$ on each piece is the slope of the graph of $y=\int_0^xf(t)\,dt$ there."
>}}

{{< fillin
  question="Use the graph above. Over which intervals is $f$ negative? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,1)\cup(3,4)"
  answerForm="decimal"
  answerDisplay="$(0,1)\cup(3,4)$"
  hint="By the Fundamental Theorem of Calculus, Part 1, the value of $f$ on each piece is the slope of the graph of $y=\int_0^xf(t)\,dt$ there."
>}}

{{< multiplechoice
  question="Use the graph above. Over which intervals, if any, is $f$ equal to zero?"
  answer="$(2,3)\cup(4,5)$"
  hint="By the Fundamental Theorem of Calculus, Part 1, the integrand at $x$ is the slope of the graph above at $x;$ find where that slope is zero over a whole interval."
>}}
$(2,3)$
only at $x=0,$ $x=\tfrac{3}{2},$ $x=\tfrac{10}{3},$ and $x=6$
$(2,3)\cup(4,5)$
none
{{< /multiplechoice >}}

{{< fillin
  question="Use the graph above. What is the maximum value of $f$?"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$2$"
  hint="Find the slope of each straight piece of the graph; those slopes are the values $f$ takes."
>}}

{{< fillin
  question="Use the graph above. What is the minimum value of $f$?"
  answer="-3"
  answerForm="decimal-or-fraction"
  answerDisplay="$-3$"
  hint="Find the slope of each straight piece of the graph; those slopes are the values $f$ takes."
>}}

{{< fillin
  question="Use the graph above. What is the average value of $f$?"
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$0$"
  hint="The average value of $f$ over $[0,6]$ is $\tfrac{1}{6}\int_0^6f(t)\,dt;$ read that integral off the graph at $x=6.$"
>}}

### Use the Fundamental Theorem of Calculus, Part 1, to evaluate derivatives of integrals

{{< fillin
  question="Let $F(x)=\int_1^xe^{\cos t}\,dt.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="e^{\cos x}"
  answerDisplay="$e^{\cos x}$"
  hint="The upper limit is $x$ itself, so evaluate the integrand at $x.$"
>}}

{{< fillin
  question="Let $F(x)=\int_3^x\tfrac{ds}{\sqrt{16-s^2}}.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="\frac{1}{\sqrt{16-x^{2}}}"
  answerDisplay="$\tfrac{1}{\sqrt{16-x^2}}$"
  hint="The upper limit is $x$ itself, so evaluate the integrand at $x.$"
>}}

{{< fillin
  question="Let $F(x)=\int_0^{\sqrt{x}}t\,dt.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="\frac{1}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\sqrt{x}\tfrac{d}{dx}\sqrt{x}=\tfrac{1}{2}$"
  hint="Let $u(x)=\sqrt{x},$ evaluate the integrand at $u(x),$ and multiply by $\tfrac{du}{dx}$ (the chain rule)."
>}}

{{< fillin
  question="Let $F(x)=\int_{\cos x}^1\sqrt{1-t^2}\,dt.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="|\sin x|\sin x"
  answerDisplay="$-\sqrt{1-\cos^2x}\tfrac{d}{dx}\cos x=|\sin x|\sin x$"
  hint="The variable limit is the lower one, so reverse the limits and change the sign, then use the chain rule with $u(x)=\cos x$ and simplify."
>}}

{{< fillin
  question="Let $F(x)=\int_1^{x^2}\tfrac{\sqrt{t}}{1+t}\,dt.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="2x\frac{|x|}{1+x^{2}}"
  answerDisplay="$2x\tfrac{|x|}{1+x^2}$"
  hint="Let $u(x)=x^2,$ evaluate the integrand at $u(x),$ and multiply by $\tfrac{du}{dx}.$"
>}}

{{< fillin
  question="Let $F(x)=\int_1^{e^x}\ln u^2\,du.$ Use the Fundamental Theorem of Calculus, Part 1, to find $F'(x).$"
  answer="2xe^{x}"
  answerDisplay="$\ln(e^{2x})\tfrac{d}{dx}e^x=2xe^x$"
  hint="Evaluate the integrand at the upper limit $e^x,$ multiply by the derivative of $e^x,$ and simplify the logarithm."
>}}

### State the meaning of the Fundamental Theorem of Calculus, Part 2

{{< fillin
  question="Use the evaluation theorem to express the integral $\int_1^xe^t\,dt$ as a function $F(x).$"
  answer="e^{x}-e"
  answerDisplay="$F(x)=e^x-e$"
  hint="Find an antiderivative of $e^t,$ evaluate it at the upper limit $x$ and at the lower limit $1,$ and subtract."
>}}

{{< fillin
  question="Use the evaluation theorem to express the integral $\int_{-x}^x\sin t\,dt$ as a function $F(x).$"
  answer="0x"
  answerDisplay="$F(x)=0$"
  hint="Find an antiderivative of $\sin t,$ evaluate it at the upper limit $x$ and at the lower limit $-x,$ and subtract."
>}}

### Use the Fundamental Theorem of Calculus, Part 2, to evaluate definite integrals

{{< fillin
  question="Use a calculator to estimate the area under the curve $y=x^3+6x^2+x-5$ over $[-4,2]$ by computing $T_{10},$ the average of the left- and right-endpoint Riemann sums using $N=10$ rectangles."
  answer="49.08"
  answerForm="decimal-or-fraction"
  answerDisplay="$T_{10}=49.08$"
  hint="With $\Delta x=0.6,$ compute the left sum $L_{10}$ and the right sum $R_{10},$ then average them."
>}}

{{< fillin
  question="Using the Fundamental Theorem of Calculus, Part 2, determine the exact area under the curve $y=x^3+6x^2+x-5$ over $[-4,2].$"
  answer="48"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{-4}^2(x^3+6x^2+x-5)\,dx=48$"
  hint="Find an antiderivative with the power rule, evaluate it at $2$ and at $-4,$ and subtract."
>}}

{{< fillin
  question="Use a calculator to estimate the area under the curve $y=\sqrt{x}+x^2$ over $[1,9]$ by computing $T_{10},$ the average of the left- and right-endpoint Riemann sums using $N=10$ rectangles. Round to three decimal places."
  answer="260.836"
  answerForm="decimal"
  answerDisplay="$T_{10}=260.836$"
  hint="With $\Delta x=0.8,$ compute the left sum $L_{10}$ and the right sum $R_{10},$ then average them."
>}}

{{< fillin
  question="Using the Fundamental Theorem of Calculus, Part 2, determine the exact area under the curve $y=\sqrt{x}+x^2$ over $[1,9].$"
  answer="260"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_1^9(\sqrt{x}+x^2)\,dx=260$"
  hint="Write $\sqrt{x}$ as $x^{1/2},$ find an antiderivative with the power rule, evaluate it at $9$ and at $1,$ and subtract."
>}}

{{< fillin
  question="Use a calculator to estimate the area under the curve $y=\tfrac{4}{x^2}$ over $[1,4]$ by computing $T_{10},$ the average of the left- and right-endpoint Riemann sums using $N=10$ rectangles. Round to three decimal places."
  answer="3.058"
  answerForm="decimal"
  answerDisplay="$T_{10}=3.058$"
  hint="With $\Delta x=0.3,$ compute the left sum $L_{10}$ and the right sum $R_{10},$ then average them."
>}}

{{< fillin
  question="Using the Fundamental Theorem of Calculus, Part 2, determine the exact area under the curve $y=\tfrac{4}{x^2}$ over $[1,4].$"
  answer="3"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_1^4\tfrac{4}{x^2}\,dx=3$"
  hint="Write $\tfrac{4}{x^2}$ as $4x^{-2},$ find an antiderivative with the power rule, evaluate it at $4$ and at $1,$ and subtract."
>}}

{{< fillin
  question="Evaluate the definite integral using the Fundamental Theorem of Calculus, Part 2: $\int_{-2}^3(x^2+3x-5)\,dx.$ Enter the exact value."
  answer="-\frac{35}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$F(x)=\tfrac{x^3}{3}+\tfrac{3x^2}{2}-5x,$ $F(3)-F(-2)=-\tfrac{35}{6}$"
  hint="Find an antiderivative $F$ with the power rule, then compute $F(3)-F(-2).$"
>}}

{{< fillin
  question="Evaluate the definite integral using the Fundamental Theorem of Calculus, Part 2: $\int_2^3(t^2-9)(4-t^2)\,dt.$ Enter the exact value."
  answer="\frac{62}{15}"
  answerForm="decimal-or-fraction"
  answerDisplay="$F(t)=-\tfrac{t^5}{5}+\tfrac{13t^3}{3}-36t,$ $F(3)-F(2)=\tfrac{62}{15}$"
  hint="Multiply out the integrand first, then find an antiderivative $F$ with the power rule and compute $F(3)-F(2).$"
>}}

{{< fillin
  question="Evaluate the definite integral using the Fundamental Theorem of Calculus, Part 2: $\int_{1/4}^4\left(x^2-\tfrac{1}{x^2}\right)dx.$"
  answer="\frac{1125}{64}"
  answerForm="decimal-or-fraction"
  answerDisplay="$F(x)=\tfrac{x^3}{3}+\tfrac{1}{x},$ $F(4)-F\left(\tfrac{1}{4}\right)=\tfrac{1{,}125}{64}$"
  hint="Write $\tfrac{1}{x^2}$ as $x^{-2},$ find an antiderivative $F$ with the power rule, then compute $F(4)-F\left(\tfrac{1}{4}\right).$"
>}}

{{< fillin
  question="Evaluate the definite integral using the Fundamental Theorem of Calculus, Part 2: $\int_1^{16}\tfrac{dt}{t^{1/4}}.$ Enter the exact value."
  answer="\frac{28}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$F(t)=\tfrac{4}{3}t^{3/4},$ $F(16)-F(1)=\tfrac{28}{3}$"
  hint="Write the integrand as $t^{-1/4},$ find an antiderivative $F$ with the power rule, then compute $F(16)-F(1).$"
>}}

{{< fillin
  question="Evaluate the definite integral using the Fundamental Theorem of Calculus, Part 2: $\int_0^{\pi/4}\sec\theta\tan\theta\,d\theta.$ Enter the exact value."
  answer="\sqrt{2}-1"
  answerForm="simplified-radical no-like-terms"
  answerDisplay="$F(x)=\sec x,$ $F\left(\tfrac{\pi}{4}\right)-F(0)=\sqrt{2}-1$"
  hint="Recall which function has derivative $\sec\theta\tan\theta,$ then evaluate it at $\tfrac{\pi}{4}$ and at $0$ and subtract."
>}}

In the following exercises, identify the roots of the integrand to remove absolute values, then evaluate using the Fundamental Theorem of Calculus, Part 2.

{{< fillin
  question="Identify the roots and evaluate: $\int_{-2}^4\left|t^2-2t-3\right|dt.$ Enter the exact value."
  answer="\frac{46}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\int_{-2}^{-1}(t^2-2t-3)\,dt-\int_{-1}^3(t^2-2t-3)\,dt+\int_3^4(t^2-2t-3)\,dt=\tfrac{46}{3}$"
  hint="Factor $t^2-2t-3$ to find where it changes sign, split the integral at those roots, and negate the piece where the integrand is negative."
>}}

{{< fillin
  question="Identify the roots and evaluate: $\int_{-\pi/2}^{\pi/2}\left|\sin t\right|dt.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\int_{-\pi/2}^0\sin t\,dt+\int_0^{\pi/2}\sin t\,dt=2$"
  hint="Find where $\sin t$ changes sign on the interval, split the integral there, and negate the piece where the integrand is negative."
>}}

### Explain the relationship between differentiation and integration

The graph of $y=\int_0^x\ell(t)\,dt,$ where $\ell$ is a piecewise linear function, is shown here.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = ∫₀ˣ ℓ(t) dt for x from 0 to 6, in four pieces: a parabolic arc from (0, 0), where it is level, to (1, 1); a straight segment from (1, 1) through (2, 0) to (3, −1); a parabolic arc from (3, −1), where it is level, through the x-axis near 4.41 to (5, 1); and a straight segment from (5, 1) to (6, 2). The regions between the graph and the x-axis are shaded.","xMin":-0.4,"xMax":6.7,"yMin":-2.5,"yMax":2.5,"unit":34,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":0,"to":1,"arrows":false},{"a":0.5,"b":-3,"c":3.5,"from":3,"to":5,"arrows":false}],"segments":[{"from":[1,1],"to":[3,-1]},{"from":[5,1],"to":[6,2]}],"areas":[{"top":{"quadratic":{"a":1}},"from":0,"to":1},{"top":{"line":{"through":[[1,1],[3,-1]]}},"from":1,"to":3},{"top":{"quadratic":{"a":0.5,"b":-3,"c":3.5}},"from":3,"to":5},{"top":{"line":{"through":[[5,1],[6,2]]}},"from":5,"to":6}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph above. Over which intervals is $\ell$ positive? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,1)\cup(3,6)"
  answerForm="decimal"
  answerDisplay="$(0,1)\cup(3,6)$"
  hint="By the Fundamental Theorem of Calculus, Part 1, $\ell(x)$ is the slope of the graph of $y=\int_0^x\ell(t)\,dt$ at $x.$"
>}}

{{< fillin
  question="Use the graph above. Over which intervals is $\ell$ negative? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(1,3)"
  answerForm="decimal"
  answerDisplay="$(1,3)$"
  hint="By the Fundamental Theorem of Calculus, Part 1, $\ell(x)$ is the slope of the graph of $y=\int_0^x\ell(t)\,dt$ at $x.$"
>}}

{{< multiplechoice
  question="Use the graph above. Over which intervals, if any, is $\ell$ zero?"
  answer="none"
  hint="By the Fundamental Theorem of Calculus, Part 1, the integrand at $x$ is the slope of the graph above at $x;$ find where that slope is zero over a whole interval."
>}}
$(2,3+\sqrt{2})$
only at $x=0,$ $x=2,$ and $x=3+\sqrt{2}$
only at $x=1,$ $x=3,$ and $x=5$
none
{{< /multiplechoice >}}

{{< fillin
  question="Use the graph above. Over which intervals is $\ell$ increasing? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,1)\cup(3,5)"
  answerForm="decimal"
  answerDisplay="$(0,1)\cup(3,5)$"
  hint="Where the slope of the graph of $y=\int_0^x\ell(t)\,dt$ grows, $\ell$ increases; where the graph is a straight segment, its slope does not change."
>}}

{{< multiplechoice
  question="Use the graph above. Over which intervals, if any, is $\ell$ decreasing?"
  answer="none"
  hint="$\ell$ decreases where the slope of the graph of $y=\int_0^x\ell(t)\,dt$ shrinks."
>}}
$(1,2)$
$(2,3)$
$(2,3+\sqrt{2})$
none
{{< /multiplechoice >}}

{{< fillin
  question="Use the graph above. Over which intervals, if any, is $\ell$ constant? Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(1,3)\cup(5,6)"
  answerForm="decimal"
  answerDisplay="$(1,3)\cup(5,6)$"
  hint="Where the slope of the graph of $y=\int_0^x\ell(t)\,dt$ grows, $\ell$ increases; where the graph is a straight segment, its slope does not change."
>}}

{{< fillin
  question="Use the graph above. What is the average value of $\ell$? Enter the exact value."
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{3}$"
  hint="The average value of $\ell$ over $[0,6]$ is $\tfrac{1}{6}\int_0^6\ell(t)\,dt;$ read that integral off the graph at $x=6.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 5.3: The Fundamental Theorem of Calculus](https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, drawn in one color. The $y$-axis of the graph of $f(t)=t^2-4$ is numbered at every unit, where the source numbers $1$ to $4,$ $-2,$ and $-4.$ The two photographs of the Student Project are omitted, and its reference to the wingsuit photograph is dropped. Theorem and equation numbers are dropped, and cross-references to numbered examples, figures, and theorems are reworded to point to them in place or by title. In the roller-skating example, the value of the antiderivative at $t=0$ is written $0+\tfrac{2}{\pi}\sin0$ where the source prints $0-\tfrac{2}{\pi}\sin0$ (see the source note there). Each checkpoint is an interactive component: the average value and the point $c$ are asked as separate items, and the rematch checkpoint asks each skater’s distance, Kathy’s rounded to four decimal places, before whether the outcome changes. Selected end-of-section exercises are adapted into interactive practice: the exercises that find derivatives with the Fundamental Theorem of Calculus, Part 1, print each integral as a function $F(x)$ and ask for $F'(x);$ the exercises on the graphs of $\int_0^xf(t)\,dt$ and $\int_0^x\ell(t)\,dt$ ask each set of intervals in interval notation, except where $f$ and $\ell$ are zero and where $\ell$ is decreasing, which are each a choice among descriptions with “none” last; the gasoline exercise asks its average and its total consumption in scientific notation, asks the times in one year of the model, and asks its integral as a choice among four; the gravitational-force exercise is asked as a choice among four integrals; the ellipse exercise and the explanation exercise on a nonconstant function are self-checks; the mountain-climber exercise asks yes or no, without an explanation; and a rounding instruction is added to the two $T_{10}$ estimates and the yearly gasoline total the source rounds. The [T] technology marker is dropped. Further corrections have a source note at their place: the function that Part 1 guarantees an antiderivative is continuous, the list of points $c_i$ in the proof of Part 2 starts at $i=1,$ the power rule carries its condition $n\ne-1,$ and the square of the distance on the ellipse is written $[d(\theta)]^2.$ In the proof of Part 1 the variable of integration is $t$ throughout, where the source changes it to $x;$ the integrand of Kathy’s distance is set in parentheses; two hints take their missing period; the two exercises on the area for $\tfrac{4}{x^2}$ name the curve as $y=\tfrac{4}{x^2},$ where the source writes an indefinite integral; and an antiderivative found in $t$ is named $F(t).$</small>
