---
title: Newton’s Method
description: >-
  Approximating the roots of an equation with Newton’s method, iterative processes and their fixed points, and the ways Newton’s method can fail — adapted from OpenStax Calculus Volume 1, Section 4.9.
source_section: "4.9"
weight: 9
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Describe the steps of Newton’s method.
- Explain what an iterative process means.
- Recognize when Newton’s method does not work.
- Apply iterative processes to various situations.
{{< /callout >}}

In many areas of pure and applied mathematics, we are interested in finding solutions to an equation of the form $f(x)=0.$ For most functions, however, it is difficult—if not impossible—to calculate their zeroes explicitly. In this section, we take a look at a technique that provides a very efficient way of approximating the zeroes of functions. This technique makes use of tangent line approximations and is behind the method used often by calculators and computers to find zeroes.

## Describing Newton’s Method

Consider the task of finding the solutions of $f(x)=0.$ If $f$ is the first-degree polynomial $f(x)=ax+b,$ then the solution of $f(x)=0$ is given by the formula $x=-\tfrac{b}{a}.$ If $f$ is the second-degree polynomial $f(x)=ax^2+bx+c,$ the solutions of $f(x)=0$ can be found by using the quadratic formula. However, for polynomials of degree $3$ or more, finding roots of $f$ becomes more complicated. Although formulas exist for third- and fourth-degree polynomials, they are quite complicated. Also, if $f$ is a polynomial of degree $5$ or greater, it is known that no such formulas exist. For example, consider the function

$$f(x)=x^5+8x^4+4x^3-2x-7.$$

No formula exists that allows us to find the solutions of $f(x)=0.$ Similar difficulties exist for nonpolynomial functions. For example, consider the task of finding solutions of $\tan(x)-x=0.$ No simple formula exists for the solutions of this equation. In cases such as these, we can use Newton’s method to approximate the roots.

**Newton’s method** makes use of the following idea to approximate the solutions of $f(x)=0.$ By sketching a graph of $f,$ we can estimate a root of $f(x)=0.$ Let’s call this estimate $x_0.$ We then draw the tangent line to $f$ at $x_0.$ If $f'(x_0)\ne0,$ this tangent line intersects the $x$-axis at some point $(x_1,0).$ Now let $x_1$ be the next approximation to the actual root. Typically, $x_1$ is closer than $x_0$ to an actual root. Next we draw the tangent line to $f$ at $x_1.$ If $f'(x_1)\ne0,$ this tangent line also intersects the $x$-axis, producing another approximation, $x_2.$ We continue in this way, deriving a list of approximations: $x_0,x_1,x_2,\ldots.$ Typically, the numbers $x_0,x_1,x_2,\ldots$ quickly approach an actual root $x^*,$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = f(x) that dips just below the x-axis near the y-axis, crosses the x-axis at x*, and rises steeply to the right. The tangent line to the curve at the point (x₀, f(x₀)) high on the right meets the x-axis at x₁; the tangent line at (x₁, f(x₁)) meets the x-axis at x₂, which lies between x* and x₁. Dashed vertical lines join x₀, x₁, and x₂ on the x-axis to the curve. The marks on the x-axis read, from left to right, x*, x₂, x₁, x₀.","xMin":-1.4,"xMax":8.6,"yMin":-0.6,"yMax":7.6,"unit":46,"grid":false,"quadratics":[{"a":0.1666667,"c":-0.45,"from":-1.15,"to":6.75,"arrows":false}],"segments":[{"from":[6.6,6.81],"to":[3.5045,0]},{"from":[3.5045,1.597],"to":[2.1375,0]},{"from":[6.6,0],"to":[6.6,6.81],"dashed":true},{"from":[3.5045,0],"to":[3.5045,1.597],"dashed":true},{"from":[2.1375,0],"to":[2.1375,0.3115],"dashed":true},{"from":[2.9,3.15],"to":[4.3,1.75]},{"from":[2.3,1.42],"to":[3.0,1.0076]}],"xMarks":[{"at":1.6432,"label":"x*"},{"at":2.1375,"label":"x₂"},{"at":3.5045,"label":"x₁"},{"at":6.6,"label":"x₀"}],"texts":[{"at":[6.4,7.05],"text":"(x₀, f(x₀))","italic":true,"anchor":"end"},{"at":[4.6,3.9],"text":"f(x)","italic":true,"anchor":"end"},{"at":[0.1,3.4],"text":"Tangent line at \\mathit{x}₀","anchor":"start"},{"at":[0.12,1.5],"text":"Tangent line","anchor":"start"},{"at":[0.12,1.08],"text":"at \\mathit{x}₁","anchor":"start"},{"at":[3.3,2.05],"text":"(x₁, f(x₁))","italic":true,"anchor":"end"},{"at":[1.95,0.55],"text":"(x₂, f(x₂))","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*The approximations $x_0,x_1,x_2,\ldots$ approach the actual root $x^*.$ The approximations are derived by looking at tangent lines to the graph of $f.$*

Now let’s look at how to calculate the approximations $x_0,x_1,x_2,\ldots.$ If $x_0$ is our first approximation, the approximation $x_1$ is defined by letting $(x_1,0)$ be the $x$-intercept of the tangent line to $f$ at $x_0.$ The equation of this tangent line is given by

$$y=f(x_0)+f'(x_0)(x-x_0).$$

Therefore, $x_1$ must satisfy

$$f(x_0)+f'(x_0)(x_1-x_0)=0.$$

Solving this equation for $x_1,$ we conclude that

$$x_1=x_0-\tfrac{f(x_0)}{f'(x_0)}.$$

Similarly, the point $(x_2,0)$ is the $x$-intercept of the tangent line to $f$ at $x_1.$ Therefore, $x_2$ satisfies the equation

$$x_2=x_1-\tfrac{f(x_1)}{f'(x_1)}.$$

In general, for $n>0,$ $x_n$ satisfies

$$x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}.$$

Next we see how to make use of this technique to approximate the root of the polynomial $f(x)=x^3-3x+1.$

### Example: Finding a Root of a Polynomial

Use Newton’s method to approximate a root of $f(x)=x^3-3x+1$ in the interval $[1,2].$ Let $x_0=2$ and find $x_1,x_2,x_3,x_4,$ and $x_5.$

**Solution**

From the graph below, we see that $f$ has one root over the interval $(1,2).$ Therefore $x_0=2$ seems like a reasonable first approximation. To find the next approximation, we use the formula for $x_n$ above. Since $f(x)=x^3-3x+1,$ the derivative is $f'(x)=3x^2-3.$ Using that formula with $n=1$ (and a calculator that displays $10$ digits), we obtain

$$x_1=x_0-\tfrac{f(x_0)}{f'(x_0)}=2-\tfrac{f(2)}{f'(2)}=2-\tfrac{3}{9}\approx1.666666667.$$

To find the next approximation, $x_2,$ we use the formula with $n=2$ and the value of $x_1$ stored on the calculator. We find that

$$x_2=x_1-\tfrac{f(x_1)}{f'(x_1)}\approx1.548611111.$$

Continuing in this way, we obtain the following results:

$$\begin{array}{l}x_1\approx1.666666667\\x_2\approx1.548611111\\x_3\approx1.532390162\\x_4\approx1.532088989\\x_5\approx1.532088886\\x_6\approx1.532088886.\end{array}$$

We note that we obtained the same value for $x_5$ and $x_6.$ Therefore, any subsequent application of Newton’s method will most likely give the same value for $x_n.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 3x + 1 for x from about −2.1 to 2.3. The curve rises from (−2.1, −2) through a root between −2 and −1 to a local maximum at (−1, 3), falls through (0, 1) and a root between 0 and 1 to a local minimum at (1, −1), and rises again through a root between 1 and 2 to about (2.3, 6).","xMin":-2.7,"xMax":2.8,"yMin":-2.6,"yMax":6.6,"xUnit":50,"yUnit":25,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"xMarks":[{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5}],"yMarks":[{"at":-1},{"at":1},{"at":3},{"at":5}],"cubics":[{"a":1,"c":-3,"d":1,"from":-2.1,"to":2.28,"arrows":false}],"texts":[{"at":[0.15,5.6],"text":"f(x) = x³ − 3x + 1","italic":true}]}
{{< /apfigure >}}

*The function $f(x)=x^3-3x+1$ has one root over the interval $[1,2].$*

{{< fillin
  question="Letting $x_0=0,$ let’s use Newton’s method to approximate the root of $f(x)=x^3-3x+1$ over the interval $[0,1]$ by calculating $x_1$ and $x_2.$ Enter $x_1.$ Enter the exact value as a fraction."
  answer="\frac{1}{3}"
  answerForm="fraction lowest-terms"
  answerDisplay="$x_1=\tfrac13$"
  hint="Use the formula $x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}.$"
>}}

{{< fillin
  question="Letting $x_0=0,$ let’s use Newton’s method to approximate the root of $f(x)=x^3-3x+1$ over the interval $[0,1]$ by calculating $x_1$ and $x_2.$ Enter $x_2.$ Enter the exact value as a fraction."
  answer="\frac{25}{72}"
  answerForm="fraction lowest-terms"
  answerDisplay="$x_2=\tfrac{25}{72}$"
  hint="Use the formula $x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}.$"
>}}

Newton’s method can also be used to approximate square roots. Here we show how to approximate $\sqrt{2}.$ This method can be modified to approximate the square root of any positive number.

### Example: Finding a Square Root

Use Newton’s method to approximate $\sqrt{2}$ (see the figure at the end of this example). Let $f(x)=x^2-2,$ let $x_0=2,$ and calculate $x_1,x_2,x_3,x_4,x_5.$ (We note that since $f(x)=x^2-2$ has a zero at $\sqrt{2},$ the initial value $x_0=2$ is a reasonable choice to approximate $\sqrt{2}.$)

**Solution**

For $f(x)=x^2-2,$ $f'(x)=2x.$ From the formula for $x_n$ above, we know that

$$\begin{aligned}x_n&=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}\\&=x_{n-1}-\tfrac{x_{n-1}^2-2}{2x_{n-1}}\\&=\tfrac{1}{2}x_{n-1}+\tfrac{1}{x_{n-1}}\\&=\tfrac{1}{2}\left(x_{n-1}+\tfrac{2}{x_{n-1}}\right).\end{aligned}$$

Therefore,

$$\begin{array}{l}x_1=\tfrac{1}{2}\left(x_0+\tfrac{2}{x_0}\right)=\tfrac{1}{2}\left(2+\tfrac{2}{2}\right)=1.5\\x_2=\tfrac{1}{2}\left(x_1+\tfrac{2}{x_1}\right)=\tfrac{1}{2}\left(1.5+\tfrac{2}{1.5}\right)\approx1.416666667.\end{array}$$

Continuing in this way, we find that

$$\begin{array}{l}x_1=1.5\\x_2\approx1.416666667\\x_3\approx1.414215686\\x_4\approx1.414213562\\x_5\approx1.414213562.\end{array}$$

Since we obtained the same value for $x_4$ and $x_5,$ it is unlikely that the value $x_n$ will change on any subsequent application of Newton’s method. We conclude that $\sqrt{2}\approx1.414213562.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of y = x² − 2 for x from 0 to 2, rising from (0, −2) through the point x* = √2 on the x-axis to (2, 2). A dashed vertical line rises from x₀ = 2 on the x-axis to the point (2, 2), and the tangent line to the curve there runs down to x₁ = 1.5 on the x-axis, just to the right of √2.","xMin":0,"xMax":2.25,"yMin":-2.15,"yMax":2.3,"xUnit":120,"yUnit":60,"grid":false,"tickLabels":"y","yTickStep":2,"quadratics":[{"a":1,"c":-2,"from":0,"to":2,"arrows":false}],"segments":[{"from":[2,2],"to":[1.5,0]},{"from":[2,0],"to":[2,2],"dashed":true}],"points":[{"at":[1.41421,0],"label":"\\mathit{x}* = √2","labelSide":"nw"}],"xMarks":[{"at":1.5},{"at":2,"label":"x₀ = 2","italic":true}],"texts":[{"at":[1.25,1.1],"text":"y = x² − 2","italic":true},{"at":[1.437,-0.3],"text":"x₁ = 1.5","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*We can use Newton’s method to find $\sqrt{2}.$*

{{< fillin
  question="Use Newton’s method to approximate $\sqrt{3}$ by letting $f(x)=x^2-3$ and $x_0=3.$ Find $x_1$ and $x_2.$ Enter $x_1.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=2$"
  hint="For $f(x)=x^2-3,$ the formula for $x_n$ reduces to $x_n=\tfrac{x_{n-1}}{2}+\tfrac{3}{2x_{n-1}}.$"
>}}

{{< fillin
  question="Use Newton’s method to approximate $\sqrt{3}$ by letting $f(x)=x^2-3$ and $x_0=3.$ Find $x_1$ and $x_2.$ Enter $x_2.$"
  answer="1.75"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=1.75$"
  hint="For $f(x)=x^2-3,$ the formula for $x_n$ reduces to $x_n=\tfrac{x_{n-1}}{2}+\tfrac{3}{2x_{n-1}}.$"
>}}

When using Newton’s method, each approximation after the initial guess is defined in terms of the previous approximation by using the same formula. In particular, by defining the function $F(x)=x-\left[\tfrac{f(x)}{f'(x)}\right],$ we can rewrite the formula for $x_n$ above as $x_n=F(x_{n-1}).$ This type of process, where each $x_n$ is defined in terms of $x_{n-1}$ by repeating the same function, is an example of an **iterative process**. Shortly, we examine other iterative processes. First, let’s look at the reasons why Newton’s method could fail to find a root.

## Failures of Newton’s Method

Typically, Newton’s method is used to find roots fairly quickly. However, things can go wrong. Some reasons why Newton’s method might fail include the following:

1. At one of the approximations $x_n,$ the derivative $f'$ is zero at $x_n,$ but $f(x_n)\ne0.$ As a result, the tangent line of $f$ at $x_n$ does not intersect the $x$-axis. Therefore, we cannot continue the iterative process.
2. The approximations $x_0,x_1,x_2,\ldots$ may approach a different root. If the function $f$ has more than one root, it is possible that our approximations do not approach the one for which we are looking, but approach a different root (see the figure below). This event most often occurs when we do not choose the approximation $x_0$ close enough to the desired root.
3. The approximations may fail to approach a root entirely. In the next example, we provide an example of a function and an initial guess $x_0$ such that the successive approximations never approach a root because the successive approximations continue to alternate back and forth between two values.

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve with three roots: it rises from its leftmost root to a local maximum, falls through a root, the root sought, to a local minimum, and rises through a third root, the root found, to the upper right. A dashed vertical line rises from x₀, just right of the local maximum and nearer the root sought, to the curve, and the tangent line to the curve there runs down to the x-axis at the root found.","xMin":0.6,"xMax":9.6,"yMin":-1.0,"yMax":4.6,"unit":40,"grid":false,"cubics":[{"a":0.11,"b":-1.496,"c":5.613916,"d":-4.227916,"from":0.95,"to":8.85,"arrows":false}],"segments":[{"from":[3.1,2.0757],"to":[7.3362,0]},{"from":[3.1,0],"to":[3.1,2.0757],"dashed":true}],"xMarks":[{"at":3.1,"label":"x₀"}],"texts":[{"at":[3.5,-0.6],"text":"root sought"},{"at":[8.3,-0.45],"text":"root found"}]}
{{< /apfigure >}}

*If the initial guess $x_0$ is too far from the root sought, it may lead to approximations that approach a different root.*

### Example: When Newton’s Method Fails

Consider the function $f(x)=x^3-2x+2.$ Let $x_0=0.$ Show that the sequence $x_1,x_2,\ldots$ fails to approach a root of $f.$

**Solution**

For $f(x)=x^3-2x+2,$ the derivative is $f'(x)=3x^2-2.$ Therefore,

$$x_1=x_0-\tfrac{f(x_0)}{f'(x_0)}=0-\tfrac{f(0)}{f'(0)}=-\tfrac{2}{-2}=1.$$

In the next step,

$$x_2=x_1-\tfrac{f(x_1)}{f'(x_1)}=1-\tfrac{f(1)}{f'(1)}=1-\tfrac{1}{1}=0.$$

Consequently, the numbers $x_0,x_1,x_2,\ldots$ continue to bounce back and forth between $0$ and $1$ and never get closer to the root of $f$ which is over the interval $[-2,-1]$ (see the figure below). Fortunately, if we choose an initial approximation $x_0$ closer to the actual root, we can avoid this situation.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 2x + 2 for x from −2 to about 1.9. The curve rises from (−2, −2) through its root between −2 and −1 to a local maximum near (−0.8, 3.1), falls through (0, 2) to a local minimum near (0.8, 0.9), and rises steeply. The tangent line at (0, 2) runs down to (1, 0), and the tangent line at (1, 1) runs down to the origin. Dashed vertical lines join (0, 0) to (0, 2) and (1, 0) to (1, 1).","xMin":-2.7,"xMax":2.7,"yMin":-2.6,"yMax":5.4,"xUnit":50,"yUnit":25,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"xMarks":[{"at":-2.5},{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5},{"at":2.5}],"yMarks":[{"at":-1},{"at":1},{"at":3},{"at":5}],"cubics":[{"a":1,"c":-2,"d":2,"from":-2,"to":1.88,"arrows":false}],"segments":[{"from":[0,2],"to":[1,0]},{"from":[1,1],"to":[0,0]},{"from":[0,0],"to":[0,2],"dashed":true},{"from":[1,0],"to":[1,1],"dashed":true}],"texts":[{"at":[-0.12,4.6],"text":"f(x) = x³ − 2x + 2","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*The approximations continue to alternate between $0$ and $1$ and never approach the root of $f.$*

{{< fillin
  question="For $f(x)=x^3-2x+2,$ let $x_0=-1.5$ and find $x_1$ and $x_2.$ Enter $x_1.$ Round to 9 decimal places."
  answer="-1.842105263"
  answerForm="decimal"
  answerDisplay="$x_1\approx-1.842105263$"
  hint="Use the formula $x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}.$"
>}}

{{< fillin
  question="For $f(x)=x^3-2x+2,$ let $x_0=-1.5$ and find $x_1$ and $x_2.$ Enter $x_2.$ Round to 9 decimal places."
  answer="-1.772826920"
  answerForm="decimal"
  answerDisplay="$x_2\approx-1.772826920$"
  hint="Use the formula $x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}.$"
>}}

From the previous example, we see that Newton’s method does not always work. However, when it does work, the sequence of approximations approaches the root very quickly. Discussions of how quickly the sequence of approximations approaches a root found using Newton’s method are included in texts on numerical analysis.

## Other Iterative Processes

As mentioned earlier, Newton’s method is a type of iterative process. We now look at an example of a different type of iterative process.

Consider a function $F$ and an initial number $x_0.$ Define the subsequent numbers $x_n$ by the formula $x_n=F(x_{n-1}).$ This process is an iterative process that creates a list of numbers $x_0,x_1,x_2,\ldots,x_n,\ldots.$ This list of numbers may approach a finite number $x^*$ as $n$ gets larger, or it may not. In the next example, we see an example of a function $F$ and an initial guess $x_0$ such that the resulting list of numbers approaches a finite value.

### Example: Finding a Limit for an Iterative Process

Let $F(x)=\tfrac{1}{2}x+4$ and let $x_0=0.$ For all $n\ge1,$ let $x_n=F(x_{n-1}).$ Find the values $x_1,x_2,x_3,x_4,x_5.$ Make a conjecture about what happens to this list of numbers $x_1,x_2,x_3,\ldots,x_n,\ldots$ as $n\to\infty.$ If the list of numbers $x_1,x_2,x_3,\ldots$ approaches a finite number $x^*,$ then $x^*$ satisfies $x^*=F(x^*),$ and $x^*$ is called a fixed point of $F.$

**Solution**

If $x_0=0,$ then

$$\begin{array}{l}x_1=\tfrac{1}{2}(0)+4=4\\[6pt]x_2=\tfrac{1}{2}(4)+4=6\\[6pt]x_3=\tfrac{1}{2}(6)+4=7\\[6pt]x_4=\tfrac{1}{2}(7)+4=7.5\\[6pt]x_5=\tfrac{1}{2}(7.5)+4=7.75\\[6pt]x_6=\tfrac{1}{2}(7.75)+4=7.875\\[6pt]x_7=\tfrac{1}{2}(7.875)+4=7.9375\\[6pt]x_8=\tfrac{1}{2}(7.9375)+4=7.96875\\[6pt]x_9=\tfrac{1}{2}(7.96875)+4=7.984375.\end{array}$$

From this list, we conjecture that the values $x_n$ approach $8.$

The figure below provides a graphical argument that the values approach $8$ as $n\to\infty.$ Starting at the point $(x_0,x_0),$ we draw a vertical line to the point $(x_0,F(x_0)).$ The next number in our list is $x_1=F(x_0).$ We use $x_1$ to calculate $x_2.$ Therefore, we draw a horizontal line connecting $(x_0,x_1)$ to the point $(x_1,x_1)$ on the line $y=x,$ and then draw a vertical line connecting $(x_1,x_1)$ to the point $(x_1,F(x_1)).$ The output $F(x_1)$ becomes $x_2.$ Continuing in this way, we could create an infinite number of line segments. These line segments are trapped between the lines $F(x)=\tfrac{x}{2}+4$ and $y=x.$ The line segments get closer to the intersection point of these two lines, which occurs when $x=F(x).$ Solving the equation $x=\tfrac{x}{2}+4,$ we conclude they intersect at $x=8.$ Therefore, our graphical evidence agrees with our numerical evidence that the list of numbers $x_0,x_1,x_2,\ldots$ approaches $x^*=8$ as $n\to\infty.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The line F(x) = (1/2)x + 4 from (0, 4) to (8, 8) and the line y = x from the origin to (8, 8), with a dot where they meet at (8, 8). A staircase path starts at x₀ = 0, rises with an arrow to F(x₀) = x₁ = 4 on the line F, runs right with an arrow to the line y = x at x₁ = 4, rises with an arrow to x₂ = F(x₁) = 6, and continues right to 6, up to x₃ = F(x₂) = 7, right to 7, and up to 7.5, closing in on the meeting point. The y-axis is marked x₁ = F(x₀), x₂ = F(x₁), x₃ = F(x₂), and F(x*) at 4, 6, 7, and 8; the x-axis is marked x₀, x₁, x₂, x₃, and x* at 0, 4, 6, 7, and 8.","xMin":-0.6,"xMax":8.9,"yMin":0,"yMax":9.2,"unit":28,"grid":false,"segments":[{"from":[0,0],"to":[0,2],"arrows":"end"},{"from":[0,2],"to":[0,4]},{"from":[0,4],"to":[2,4],"arrows":"end"},{"from":[2,4],"to":[4,4]},{"from":[4,4],"to":[4,5],"arrows":"end"},{"from":[4,5],"to":[4,6]},{"from":[4,6],"to":[6,6]},{"from":[6,6],"to":[6,7]},{"from":[6,7],"to":[7,7]},{"from":[7,7],"to":[7,7.5]},{"from":[0,4],"to":[8,8]},{"from":[0,0],"to":[8,8]}],"points":[{"at":[8,8]}],"xMarks":[{"at":0,"label":"x₀"},{"at":4,"label":"x₁"},{"at":6,"label":"x₂"},{"at":7,"label":"x₃"},{"at":8,"label":"x*"}],"yMarks":[{"at":4,"label":"x₁ = F(x₀)"},{"at":6,"label":"x₂ = F(x₁)"},{"at":7,"label":"x₃ = F(x₂)"},{"at":8,"label":"F(x*)"}],"texts":[{"at":[1.2,7.0],"text":"F(x) = ½x + 4","italic":true,"anchor":"start"},{"at":[5.4,4.5],"text":"y = x","italic":true}]}
{{< /apfigure >}}

*This iterative process approaches the value $x^*=8.$*

{{< fillin
  question="Consider the function $F(x)=\tfrac{1}{3}x+6.$ Let $x_0=0$ and let $x_n=F(x_{n-1})$ for $n\ge1.$ Find $x_1,x_2,x_3,x_4,x_5.$ Enter $x_1,$ $x_2,$ $x_3,$ $x_4,$ $x_5$ in that order, separated by commas. Enter the exact values."
  answer="6,8,\frac{26}{3},\frac{80}{9},\frac{242}{27}"
  answerForm="lowest-terms"
  answerDisplay="$x_1=6,$ $x_2=8,$ $x_3=\tfrac{26}{3},$ $x_4=\tfrac{80}{9},$ $x_5=\tfrac{242}{27}$"
  hint="Apply $F$ to each value in turn, starting from $x_0=0.$"
>}}

{{< fillin
  question="Consider the function $F(x)=\tfrac{1}{3}x+6.$ Let $x_0=0$ and let $x_n=F(x_{n-1})$ for $n\ge1.$ Make a conjecture about what happens to the list of numbers $x_1,x_2,x_3,\ldots,x_n,\ldots$ as $n\to\infty.$ Enter the number the list approaches."
  answer="9"
  answerForm="decimal-or-fraction"
  answerDisplay="$x^*=9$"
  hint="Consider the point where the lines $y=x$ and $y=F(x)$ intersect."
>}}

*Source note:* the source’s checkpoint defines $x_n=F(x_{n-1})$ “for $n\ge2,$” which leaves $x_1$ undefined; its own answer, $x_1=6=F(x_0),$ uses the rule from $n=1$ on, as the example above does, and the two items above say $n\ge1.$

### Student Project: Iterative Processes and Chaos

Iterative processes can yield some very interesting behavior. In this section, we have seen several examples of iterative processes that converge to a fixed point. We also saw in the example When Newton’s Method Fails that the iterative process bounced back and forth between two values. We call this kind of behavior a $2$-*cycle*. Iterative processes can converge to cycles with various periodicities, such as $2$-cycles, $4$-cycles (where the iterative process repeats a sequence of four values), 8-cycles, and so on.

Some iterative processes yield what mathematicians call *chaos*. In this case, the iterative process jumps from value to value in a seemingly random fashion and never converges or settles into a cycle. Although a complete exploration of chaos is beyond the scope of this text, in this project we look at one of the key properties of a chaotic iterative process: sensitive dependence on initial conditions. This property refers to the concept that small changes in initial conditions can generate drastically different behavior in the iterative process.

Probably the best-known example of chaos is the Mandelbrot set, named after Benoit Mandelbrot (1924–2010), who investigated its properties and helped popularize the field of chaos theory. The Mandelbrot set is usually generated by computer and shows fascinating details on enlargement, including self-replication of the set. Several colorized versions of the set have been shown in museums and can be found online and in popular books on the subject.

In this project we use the logistic map

$$f(x)=rx(1-x),\ \text{where}\ x\in[0,1]\ \text{and}\ r>0$$

as the function in our iterative process. The logistic map is a deceptively simple function; but, depending on the value of $r,$ the resulting iterative process displays some very interesting behavior. It can lead to fixed points, cycles, and even chaos.

To visualize the long-term behavior of the iterative process associated with the logistic map, we will use a tool called a *cobweb diagram*. As we did with the iterative process we examined earlier in this section, we first draw a vertical line from the point $(x_0,0)$ to the point $(x_0,f(x_0))=(x_0,x_1).$ We then draw a horizontal line from that point to the point $(x_1,x_1),$ then draw a vertical line to $(x_1,f(x_1))=(x_1,x_2),$ and continue the process until the long-term behavior of the system becomes apparent. The figure below shows the long-term behavior of the logistic map when $r=3.55$ and $x_0=0.2.$ (The first $100$ iterations are not plotted.) The long-term behavior of this iterative process is an $8$-cycle.

{{< apfigure kind="graph" >}}
{"ariaLabel":"In the first quadrant, the parabola f(x) = 3.55x(1 − x) from the origin up to its top at about (0.5, 0.89) and back down to (1, 0), and the line y = x from the origin to (1, 1). A cobweb path starts with a vertical line from the x-axis at about 0.81 up to the parabola, then turns horizontal to the line y = x, vertical to the parabola, and so on; its horizontal and vertical lines form nested boxes that repeat the same eight values, about 0.35, 0.37, 0.51, 0.54, 0.81, 0.83, 0.88, and 0.89.","xMin":0,"xMax":1.06,"yMin":0,"yMax":1.08,"unit":240,"grid":false,"quadratics":[{"a":-3.55,"b":3.55,"from":0,"to":1,"arrows":false}],"segments":[{"from":[0,0],"to":[1.0,1.0]}],"polylines":[{"through":[[0.8127,0],[0.8127,0.5405],[0.5405,0.5405],[0.5405,0.8817],[0.8817,0.8817],[0.8817,0.3703],[0.3703,0.3703],[0.3703,0.8278],[0.8278,0.8278],[0.8278,0.506],[0.506,0.506],[0.506,0.8874],[0.8874,0.8874],[0.8874,0.3548],[0.3548,0.3548],[0.3548,0.8127],[0.8127,0.8127],[0.8127,0.5405]]}],"texts":[{"at":[0.25,0.97],"text":"f(x) = 3.55x(1 − x)","italic":true},{"at":[0.2,0.08],"text":"y = x","italic":true}]}
{{< /apfigure >}}

*A cobweb diagram for $f(x)=3.55x(1-x)$ is presented here. The sequence of values results in an $8$-cycle.*

1. Let $r=0.5$ and choose $x_0=0.2.$ Either by hand or by using a computer, calculate the first $10$ values in the sequence. Does the sequence appear to converge? If so, to what value? Does it result in a cycle? If so, what kind of cycle (for example, $2$-cycle, $4$-cycle.)?
2. What happens when $r=2?$
3. For $r=3.2$ and $r=3.5,$ calculate the first $100$ sequence values. Generate a cobweb diagram for each iterative process. (Several free applets are available online that generate cobweb diagrams for the logistic map.) What is the long-term behavior in each of these cases?
4. Now let $r=4.$ Calculate the first $100$ sequence values and generate a cobweb diagram. What is the long-term behavior in this case?
5. Repeat the process for $r=4,$ but let $x_0=0.201.$ How does this behavior compare with the behavior for $x_0=0.2?$

## Key concepts

- Newton’s method approximates roots of $f(x)=0$ by starting with an initial approximation $x_0,$ then uses tangent lines to the graph of $f$ to create a sequence of approximations $x_1,x_2,x_3,\ldots.$
- Typically, Newton’s method is an efficient method for finding a particular root. In certain cases, Newton’s method fails to work because the list of numbers $x_0,x_1,x_2,\ldots$ does not approach a finite value or it approaches a value other than the root sought.
- Any process in which a list of numbers $x_0,x_1,x_2,\ldots$ is generated by defining an initial number $x_0$ and defining the subsequent numbers by the equation $x_n=F(x_{n-1})$ for some function $F$ is an iterative process. Newton’s method is an example of an iterative process, where the function $F(x)=x-\left[\tfrac{f(x)}{f'(x)}\right]$ for a given function $f.$

## Key terms

- **iterative process** — process in which a list of numbers $x_0,x_1,x_2,x_3,\ldots$ is generated by starting with a number $x_0$ and defining $x_n=F(x_{n-1})$ for $n\ge1$
- **Newton’s method** — method for approximating roots of $f(x)=0;$ using an initial guess $x_0,$ each subsequent approximation is defined by the equation $x_n=x_{n-1}-\tfrac{f(x_{n-1})}{f'(x_{n-1})}$

## Practice

### Describe the steps of Newton’s method

{{< fillin
  question="Write Newton’s formula as $x_{n+1}=F(x_n)$ for solving $f(x)=0,$ where $f(x)=x^3+2x+1.$ Enter $F(x_n)$ in terms of $x_n.$"
  answer="x_n-\frac{x_n^3+2x_n+1}{3x_n^2+2}"
  answerDisplay="$F(x_n)=x_n-\tfrac{x_n^3+2x_n+1}{3x_n^2+2}$"
  hint="Find $f'(x),$ then put $f(x_n)$ and $f'(x_n)$ into $x_{n+1}=x_n-\tfrac{f(x_n)}{f'(x_n)}.$"
>}}

{{< fillin
  question="Write Newton’s formula as $x_{n+1}=F(x_n)$ for solving $f(x)=0,$ where $f(x)=e^x.$ Enter $F(x_n)$ in terms of $x_n.$"
  answer="x_n-\frac{e^{x_n}}{e^{x_n}}"
  answerDisplay="$F(x_n)=x_n-\tfrac{e^{x_n}}{e^{x_n}}$"
  hint="Differentiate $f,$ then put $f(x_n)$ and $f'(x_n)$ into $x_{n+1}=x_n-\tfrac{f(x_n)}{f'(x_n)}.$"
>}}

{{< fillin
  question="Solve $x^4-100=0$ to four decimal places using Newton’s method and a computer or calculator, choosing any initial guess $x_0$ that is not the exact root. Enter every real solution, separated by commas."
  answer="3.1623,-3.1623"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x\approx3.1623$ or $x\approx-3.1623$"
  hint="Iterate $x_{n+1}=x_n-\tfrac{x_n^4-100}{4x_n^3}$ from a positive guess and from a negative guess, until the fourth decimal place stops changing."
>}}

{{< fillin
  question="Solve $x+\tan(x)=0$ to four decimal places using Newton’s method and a computer or calculator, choosing an initial guess $x_0\in(-\tfrac{\pi}{2},\tfrac{\pi}{2})$ that is not the exact root."
  answer="0"
  answerForm="decimal"
  answerDisplay="$x=0$"
  hint="Here $f(x)=x+\tan(x)$ and $f'(x)=1+\sec^2(x);$ iterate from your guess until the fourth decimal place stops changing."
>}}

{{< fillin
  question="Solve $1+x+x^2+x^3+x^4=2$ to four decimal places using Newton’s method and a computer or calculator, choosing any initial guess $x_0$ that is not the exact root. Enter every real solution, separated by commas."
  answer="0.5188,-1.2906"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x\approx0.5188$ or $x\approx-1.2906$"
  hint="Write the equation as $f(x)=x^4+x^3+x^2+x-1=0,$ sketch $f$ to see where it crosses the $x$-axis, and start Newton’s method near each crossing."
>}}

### Explain what an iterative process means

{{< fillin
  question="Solve $f(x)=0$ using the iteration $x_{n+1}=x_n-cf(x_n),$ which differs slightly from Newton’s method. What is the value of “$c$” for Newton’s method?"
  answer="\frac{1}{f'(x_n)}"
  answerDisplay="$c=\tfrac{1}{f'(x_n)}$"
  hint="Write Newton’s formula $x_{n+1}=x_n-\tfrac{f(x_n)}{f'(x_n)}$ in the form $x_{n+1}=x_n-cf(x_n)$ and compare."
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=2x_n(1-x_n),$ starting at $x_0=0.6.$"
  answer="\frac{12}{25}"
  answerForm="lowest-terms"
  answerDisplay="$x_1=\tfrac{12}{25}$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=2x_n(1-x_n),$ starting at $x_0=0.6.$"
  answer="\frac{312}{625}"
  answerForm="lowest-terms"
  answerDisplay="$x_2=\tfrac{312}{625}$"
  hint="Apply the iteration twice, starting from $x_0=0.6.$"
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=2x_n(1-x_n),$ starting at $x_0=2.$"
  answer="-4"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=-4$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=2x_n(1-x_n),$ starting at $x_0=2.$"
  answer="-40"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=-40$"
  hint="Apply the iteration twice, starting from $x_0=2.$"
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=\tfrac{1}{\sqrt{x_n}},$ starting at $x_0=0.6.$ Round to 3 decimal places."
  answer="1.291"
  answerForm="decimal"
  answerDisplay="$x_1\approx1.291$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=\tfrac{1}{\sqrt{x_n}},$ starting at $x_0=0.6.$ Round to 4 decimal places."
  answer="0.8801"
  answerForm="decimal"
  answerDisplay="$x_2\approx0.8801$"
  hint="Apply the iteration twice, starting from $x_0=0.6,$ and round only at the end."
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=\tfrac{1}{\sqrt{x_n}},$ starting at $x_0=2.$ Round to 4 decimal places."
  answer="0.7071"
  answerForm="decimal"
  answerDisplay="$x_1\approx0.7071$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=\tfrac{1}{\sqrt{x_n}},$ starting at $x_0=2.$ Round to 3 decimal places."
  answer="1.189"
  answerForm="decimal"
  answerDisplay="$x_2\approx1.189$"
  hint="Apply the iteration twice, starting from $x_0=2,$ and round only at the end."
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=x_n^2+x_n-2,$ starting at $x_0=0.6.$"
  answer="-\frac{26}{25}"
  answerForm="lowest-terms"
  answerDisplay="$x_1=-\tfrac{26}{25}$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=x_n^2+x_n-2,$ starting at $x_0=0.6.$"
  answer="-\frac{1224}{625}"
  answerForm="lowest-terms"
  answerDisplay="$x_2=-\tfrac{1{,}224}{625}$"
  hint="Apply the iteration twice, starting from $x_0=0.6.$"
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=x_n^2+x_n-2,$ starting at $x_0=2.$"
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=4$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=x_n^2+x_n-2,$ starting at $x_0=2.$"
  answer="18"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=18$"
  hint="Apply the iteration twice, starting from $x_0=2.$"
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=\lvert x_n\rvert,$ starting at $x_0=0.6.$"
  answer="\frac{3}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=\tfrac35$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=\lvert x_n\rvert,$ starting at $x_0=0.6.$"
  answer="\frac{3}{5}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=\tfrac35$"
  hint="Apply the iteration twice, starting from $x_0=0.6.$"
>}}

{{< fillin
  question="Compute $x_1$ using the iterative method $x_{n+1}=\lvert x_n\rvert,$ starting at $x_0=2.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_1=2$"
  hint="Substitute $x_0$ for $x_n$ on the right-hand side."
>}}

{{< fillin
  question="Compute $x_2$ using the iterative method $x_{n+1}=\lvert x_n\rvert,$ starting at $x_0=2.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$x_2=2$"
  hint="Apply the iteration twice, starting from $x_0=2.$"
>}}

### Recognize when Newton’s method does not work

{{< multiplechoice
  question="Use Newton’s method to solve the equation $0=e^x.$ If it does not work, explain why it does not work: choose what happens."
  answer="there is no solution to find"
  hint="Check whether the equation has a solution at all, then compute a few iterates and see whether they settle on a value, repeat, or cannot be computed."
>}}
converges to a root
enters a cycle
the iterates are undefined
there is no solution to find
{{< /multiplechoice >}}

{{< multiplechoice
  question="Solve by iterating $x_{n+1}=-x_n^3$ starting at $x_0=-1.$ If it does not work, explain why it does not work: choose what happens."
  answer="enters a cycle"
  hint="Check whether the equation has a solution at all, then compute a few iterates and see whether they settle on a value, repeat, or cannot be computed."
>}}
converges to a root
enters a cycle
the iterates are undefined
there is no solution to find
{{< /multiplechoice >}}

### Apply iterative processes to various situations

{{< fillin
  question="Use Newton’s method to find the fixed point of the function $\tan(x)$ on $x\in(\tfrac{\pi}{2},\tfrac{3\pi}{2}),$ the point where $f(x)=x;$ round to three decimals."
  answer="4.493"
  answerForm="decimal"
  answerDisplay="$x\approx4.493$"
  hint="Apply Newton’s method to $g(x)=\tan(x)-x,$ starting near the right end of the interval, for example at $x_0=4.6;$ many other starting values in the interval fail."
>}}

{{< fillin
  question="Use Newton’s method to find the fixed points of the function $\ln(x)+2,$ the points where $f(x)=x;$ round to three decimals. Enter every fixed point, separated by commas."
  answer="0.159,3.146"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x\approx0.159$ and $x\approx3.146$"
  hint="Apply Newton’s method to $g(x)=\ln(x)+2-x,$ once from a small positive starting value and once from a larger one."
>}}

{{< selfcheck question="Newton’s method can be used to find maxima and minima of functions in addition to the roots: apply Newton’s method to the derivative function $f'(x)$ to find its roots, instead of the original function, so that $x_{n+1}=x_n-\tfrac{f'(x_n)}{f''(x_n)}.$ What additional restrictions are necessary on the function $f?$" hint="Look at which derivatives of $f$ the iteration evaluates at every step, and what the iteration needs from them near the critical point." >}}
We need $f$ to be twice continuously differentiable.
===CHECKS===
f to be twice continuously differentiable
{{< /selfcheck >}}

{{< fillin
  question="Use Newton’s method to find the location of the local maximum of $f(x)=x+\tfrac{1}{x};$ round to three decimals. Enter the $x$-value."
  answer="-1"
  answerForm="decimal"
  answerDisplay="$x=-1$"
  hint="Apply $x_{n+1}=x_n-\tfrac{f'(x_n)}{f''(x_n)},$ then check the sign of $f''$ at the critical point you reach."
>}}

{{< fillin
  question="Use Newton’s method to find the location of the local maximum of $f(x)=\tfrac{\sqrt{x}-\sqrt[3]{x}}{x};$ round to three decimals. Enter the $x$-value."
  answer="5.619"
  answerForm="decimal"
  answerDisplay="$x\approx5.619$"
  hint="Write $f(x)=x^{-1/2}-x^{-2/3},$ apply $x_{n+1}=x_n-\tfrac{f'(x_n)}{f''(x_n)},$ and check the sign of $f''$ at the critical point you reach."
>}}

{{< fillin
  question="Use Newton’s method to find the location of the local minimum of $f(x)=x^4+x^3+3x^2+12x+6;$ round to three decimals. Enter the $x$-value."
  answer="-1.326"
  answerForm="decimal"
  answerDisplay="$x\approx-1.326$"
  hint="Apply $x_{n+1}=x_n-\tfrac{f'(x_n)}{f''(x_n)}$ to find where $f'(x)=4x^3+3x^2+6x+12$ is zero."
>}}

{{< fillin
  question="Use the secant method, an alternative iterative method to Newton’s method, given by $x_n=x_{n-1}-f(x_{n-1})\tfrac{x_{n-1}-x_{n-2}}{f(x_{n-1})-f(x_{n-2})},$ to find a root to $\ln(x+2)=\tfrac{1}{2}$ accurate to four decimal places."
  answer="-0.3513"
  answerForm="decimal"
  answerDisplay="$x\approx-0.3513$"
  hint="Write the equation as $f(x)=\ln(x+2)-\tfrac{1}{2}=0$ and start the secant method from two guesses near the root."
>}}

{{< fillin
  question="Consider Kepler’s equation regarding planetary orbits, $M=E-\varepsilon\sin(E),$ where $M$ is the mean anomaly, $E$ is eccentric anomaly, and $\varepsilon$ measures eccentricity. Use Newton’s method to solve for the eccentric anomaly $E$ when the mean anomaly $M=\tfrac{3\pi}{2}$ and the eccentricity of the orbit $\varepsilon=0.8;$ round to three decimals."
  answer="4.071"
  answerForm="decimal"
  answerDisplay="$E\approx4.071$"
  hint="Apply Newton’s method to $g(E)=E-0.8\sin(E)-\tfrac{3\pi}{2},$ starting from $E_0=\tfrac{3\pi}{2}.$"
>}}

{{< fillin
  question="A bank investment: the initial investment is \$10,000. After 25 years, the investment has tripled to \$30,000. Use Newton’s method to determine the interest rate if the interest was compounded continuously. Enter the percent, including the % sign. Round to 3 decimal places."
  answer="4.394\%"
  answerForm="percent"
  answerDisplay="$4.394\%$"
  hint="Set up $10{,}000e^{25r}=30{,}000$ and apply Newton’s method to $g(r)=e^{25r}-3.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.9: Newton’s Method](https://openstax.org/books/calculus-volume-1/pages/4-9-newtons-method) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec in one color. The curve of the opening figure is fitted to $y=\tfrac{x^2}{6}-0.45$ and the curve of the figure on approaching a different root to $y=0.11(x-1)(x-5.18)(x-7.42),$ both read off the source art, and the tangent lines of both are drawn as true tangents, so the marked points $x_1$ and $x_0$ stand a few pixels from where the source art puts them; the figure on approaching a different root draws a vertical axis that the source art leaves out, and the label the square-root figure prints as “X* = √2” reads “x* = √2”. The cobweb diagram of the logistic map is drawn from the computed 8-cycle after the first 100 iterations, so its boxes are single lines where the source art doubles them. The image of the Mandelbrot set in the Student Project is omitted, with the reference to it. The equation number is dropped, and cross-references to numbered figures, examples, and the equation are reworded to point to them in place; the checkpoint hints that say “Use Equation 4.8” print the formula. The interval in the exercise on the fixed point of $\tan(x)$ is written with $\in$ where the source writes an equals sign, and small slips of grammar and punctuation are corrected. In the Student Project, “2-cycles” and “4-cycles,” which the source sets in math with minus signs, are written with hyphens. Each checkpoint is an interactive component: $x_1$ and $x_2$ are asked as separate items, rounded to the decimal places the source prints, except in the first checkpoint, whose two iterates the source prints as decimals and which asks them as exact fractions; the last checkpoint asks $x_1$ through $x_5$ as one ordered list and its conjecture as the number the list approaches; that checkpoint defines $x_n$ for $n\ge1$ where the source prints $n\ge2$ (a note marks it). Selected end-of-section exercises are adapted into interactive practice: an exercise that says to choose any initial guess asks for every real solution; an exercise that leaves its instruction for another group carries the instruction’s given data in its own stem; the exercises that ask why a method does not work are asked as a choice among what the iterates do; the exercise on the restrictions needed on $f$ carries the formulation of the exercise before it and is asked as a self-check with the source’s answer as its model answer; an iterate the source keys as an unreduced fraction is keyed reduced, and either form is accepted; and instructions to round, to enter every solution, or to enter a percent are added.</small>
