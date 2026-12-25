---
title: Defining the Derivative
description: >-
  Tangent lines, the derivative as a limit of a difference quotient, velocity as a rate of change, and estimating a derivative from a table — adapted from OpenStax Calculus Volume 1, Section 3.1.
source_section: "3.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Recognize the meaning of the tangent to a curve at a point.
- Calculate the slope of a tangent line.
- Identify the derivative as the limit of a difference quotient.
- Calculate the derivative of a given function at a point.
- Describe the velocity as a rate of change.
- Explain the difference between average velocity and instantaneous velocity.
- Estimate the derivative from a table of values.
{{< /callout >}}

Now that we have both a conceptual understanding of a limit and the practical ability to compute limits, we have established the foundation for our study of calculus, the branch of mathematics in which we compute derivatives and integrals. Most mathematicians and historians agree that calculus was developed independently by the Englishman Isaac Newton (1643–1727) and the German Gottfried Leibniz (1646–1716). When we credit Newton and Leibniz with developing calculus, we are really referring to the fact that Newton and Leibniz were the first to understand the relationship between the derivative and the integral. Both mathematicians benefited from the work of predecessors, such as Barrow, Fermat, and Cavalieri. The initial relationship between the two mathematicians appears to have been amicable; however, in later years a bitter controversy erupted over whose work took precedence. Although it seems likely that Newton did, indeed, arrive at the ideas behind calculus first, we are indebted to Leibniz for the notation that we commonly use today.

## Tangent Lines

We begin our study of calculus by revisiting the notion of secant lines and tangent lines. Recall that we used the slope of a secant line to a function at a point $(a,f(a))$ to estimate the rate of change, or the rate at which one variable changes in relation to another variable. We can obtain the slope of the secant by choosing a value of $x$ near $a$ and drawing a line through the points $(a,f(a))$ and $(x,f(x)),$ as shown in the figure below. The slope of this line is given by an equation in the form of a difference quotient:

$$m_{\text{sec}}=\tfrac{f(x)-f(a)}{x-a}.$$

We can also calculate the slope of a secant line to a function at a value $a$ by using this equation and replacing $x$ with $a+h,$ where $h$ is a value close to $0.$ We can then calculate the slope of the line through the points $(a,f(a))$ and $(a+h,f(a+h)).$ In this case, we find the secant line has a slope given by the following difference quotient with increment $h\text{:}$

$$m_{\text{sec}}=\tfrac{f(a+h)-f(a)}{a+h-a}=\tfrac{f(a+h)-f(a)}{h}.$$

{{< callout type="info" >}}
**Definition.** Let $f$ be a function defined on an interval $I$ containing $a.$ If $x\ne a$ is in $I,$ then

$$Q=\tfrac{f(x)-f(a)}{x-a}$$

is a **difference quotient**.

Also, if $h\ne0$ is chosen so that $a+h$ is in $I,$ then

$$Q=\tfrac{f(a+h)-f(a)}{h}$$

is a difference quotient with increment $h.$
{{< /callout >}}

View the development of the [derivative](http://www.openstax.org/l/20_calcapplets) with this applet.

These two expressions for calculating the slope of a secant line are illustrated in the figure below. We will see that each of these two methods for finding the slope of a secant line is of value. Depending on the setting, we can choose one or the other. The primary consideration in our choice usually depends on ease of calculation.

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":5.2,"yMin":-0.9,"yMax":4.3,"unit":44,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.469363,0.047967,0.023562,0.013659,0.002969],"from":-1.15,"to":4.7,"arrows":false}],"segments":[{"from":[-1.15,-0.6461],"to":[4.7,2.6288]}],"ariaLabel":"Panel (a): a curve y = f(x) that rises slowly from the left, then bends upward and rises steeply. A secant line crosses the curve at the points (a, f(a)) and (x, f(x)), marked a and x on the x-axis.","caption":"(a)","points":[{"at":[1.0,0.5575],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"se"},{"at":[3.5,1.957],"label":"(\\mathit{x}, \\mathit{f}(\\mathit{x}))","labelSide":"nw"}],"texts":[{"at":[-0.15,1.15],"text":"y = f(x)","italic":true,"anchor":"end"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":1.0,"label":"a"},{"at":3.5,"label":"x"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":5.2,"yMin":-0.9,"yMax":4.3,"unit":44,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.469363,0.047967,0.023562,0.013659,0.002969],"from":-1.15,"to":4.7,"arrows":false}],"segments":[{"from":[-1.15,-0.6461],"to":[4.7,2.6288]}],"ariaLabel":"Panel (b): the same curve y = f(x). A secant line crosses the curve at the points (a, f(a)) and (a + h, f(a + h)), marked a and a + h on the x-axis.","caption":"(b)","points":[{"at":[1.0,0.5575],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"se"},{"at":[3.5,1.957],"label":"(\\mathit{a} + \\mathit{h}, \\mathit{f}(\\mathit{a} + \\mathit{h}))","labelSide":"nw"}],"texts":[{"at":[-0.15,1.15],"text":"y = f(x)","italic":true,"anchor":"end"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":1.0,"label":"a"},{"at":3.5,"label":"a + h"}]}
{{< /apfigure >}}

*We can calculate the slope of a secant line in either of two ways: (a) $m_{\text{sec}}=\tfrac{f(x)-f(a)}{x-a};$ (b) $m_{\text{sec}}=\tfrac{f(a+h)-f(a)}{h}.$*

In panel (a) of the figure below we see that, as the values of $x$ approach $a,$ the slopes of the secant lines provide better estimates of the rate of change of the function at $a.$ Furthermore, the secant lines themselves approach the tangent line to the function at $a,$ which represents the limit of the secant lines. Similarly, panel (b) shows that as the values of $h$ get closer to $0,$ the secant lines also approach the tangent line. The slope of the tangent line at $a$ is the rate of change of the function at $a,$ as shown in panel (c).

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":6.2,"yMin":-1.6,"yMax":5.2,"unit":46,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.538924,0.035936,0.035556,0.015762,0.001955],"from":-1.0,"to":5.0,"arrows":false}],"ariaLabel":"Panel (a): a curve y = f(x) with the point (a, f(a)) and two more points on it, (x₂, f(x₂)) and (x₁, f(x₁)), at x₂ and x₁ to the right of a with x₁ the farther. Two secant lines run from (a, f(a)) through each of the other points, the one through x₁ steeper, and a third line touches the curve only at (a, f(a)): the tangent line.","caption":"(a)","segments":[{"from":[-1.0,-0.5755],"to":[5.0,3.0354]},{"from":[-1.0,-0.0992],"to":[5.0,2.0828]},{"from":[-1.0,0.3038],"to":[5.0,1.2767]}],"points":[{"at":[1.0,0.6281],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"nw","labelNudge":[18,-10]},{"at":[2.5,1.1736],"label":"(\\mathit{x}₂, \\mathit{f}(\\mathit{x}₂))","labelSide":"se","labelNudge":[6,0]},{"at":[3.6,2.1929],"label":"(\\mathit{x}₁, \\mathit{f}(\\mathit{x}₁))","labelSide":"nw"}],"texts":[{"at":[-0.15,2.4],"text":"y = f(x)","italic":true,"anchor":"end"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":1.0,"label":"a"},{"at":2.5,"label":"x₂"},{"at":3.6,"label":"x₁"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":6.2,"yMin":-1.6,"yMax":5.2,"unit":46,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.538924,0.035936,0.035556,0.015762,0.001955],"from":-1.0,"to":5.0,"arrows":false}],"ariaLabel":"Panel (b): the same curve y = f(x) with the point (a, f(a)) and two more points on it, (a + h₂, f(a + h₂)) and (a + h₁, f(a + h₁)), at a + h₂ and a + h₁ to the right of a. Two secant lines run from (a, f(a)) through each of the other points, and a third line touches the curve only at (a, f(a)): the tangent line.","caption":"(b)","segments":[{"from":[-1.0,-0.5755],"to":[5.0,3.0354]},{"from":[-1.0,-0.0992],"to":[5.0,2.0828]},{"from":[-1.0,0.3038],"to":[5.0,1.2767]}],"points":[{"at":[1.0,0.6281],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"nw","labelNudge":[18,-10]},{"at":[2.5,1.1736],"label":"(\\mathit{a} + \\mathit{h}₂, \\mathit{f}(\\mathit{a} + \\mathit{h}₂))","labelSide":"se","labelNudge":[6,0]},{"at":[3.6,2.1929],"label":"(\\mathit{a} + \\mathit{h}₁, \\mathit{f}(\\mathit{a} + \\mathit{h}₁))","labelSide":"nw"}],"texts":[{"at":[-0.15,2.4],"text":"y = f(x)","italic":true,"anchor":"end"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":1.0,"label":"a"},{"at":2.5,"label":"a + h₂"},{"at":3.6,"label":"a + h₁"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-1.5,"xMax":6.2,"yMin":-1.6,"yMax":5.2,"unit":46,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[0.538924,0.035936,0.035556,0.015762,0.001955],"from":-1.0,"to":5.0,"arrows":false}],"ariaLabel":"Panel (c): the same curve y = f(x) and its tangent line at the point (a, f(a)), a line that touches the curve there and runs close beside it near a.","caption":"(c)","segments":[{"from":[-1.0,0.3038],"to":[5.0,1.2767]}],"points":[{"at":[1.0,0.6281],"label":"(\\mathit{a}, \\mathit{f}(\\mathit{a}))","labelSide":"nw","labelNudge":[18,-10]}],"texts":[{"at":[-0.15,2.4],"text":"y = f(x)","italic":true,"anchor":"end"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":1.0,"label":"a"}]}
{{< /apfigure >}}

*The secant lines approach the tangent line (the line that touches the curve only at $(a,f(a))$) as the second point approaches the first: (a) $m_{\tan}=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a};$ (b) $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$*

You can use this [site](http://www.openstax.org/l/20_diffmicros) to explore graphs to see if they have a tangent line at a point.

In the figure below we show the graph of $f(x)=\sqrt{x}$ and its tangent line at $(1,1)$ in a series of tighter intervals about $x=1.$ As the intervals become narrower, the graph of the function and its tangent line appear to coincide, making the values on the tangent line a good approximation to the values of the function for choices of $x$ close to $1.$ In fact, the graph of $f(x)$ itself appears to be locally linear in the immediate vicinity of $x=1.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graphs of y = √x and of its tangent line y = (x + 1)/2 for x from 0 to 4. The line starts at height 0.5 on the y-axis and touches the curve at (1, 1); a rectangle marks the region from x = 0 to 2 and y = 0 to 1.45, where the two graphs look close.","caption":"(a)","xMin":0,"xMax":4.3,"yMin":0,"yMax":2.6,"xUnit":52,"yUnit":52,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"curves":[{"kind":"sqrt","from":0,"to":4,"arrows":false}],"segments":[{"from":[0,0.5],"to":[4,2.5]}],"polylines":[{"through":[[0,0],[2,0],[2,1.45],[0,1.45],[0,0]]}],"texts":[{"at":[2.45,2.4],"text":"(x + 1)/2","italic":true},{"at":[3.05,1.45],"text":"√x","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the region of the rectangle enlarged, x from 0 to 2 and y from 0 to 1.4. The curve y = √x rises from the origin, and the line y = (x + 1)/2, starting at 0.5 on the y-axis, touches it at (1, 1) and runs close beside it between about x = 0.7 and x = 1.4.","caption":"(b)","xMin":0,"xMax":2.1,"yMin":0,"yMax":1.45,"xUnit":110,"yUnit":160,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.2,"curves":[{"kind":"sqrt","from":0,"to":1.96,"arrows":false}],"segments":[{"from":[0,0.5],"to":[1.8,1.4]}],"texts":[{"at":[1.25,1.35],"text":"(x + 1)/2","italic":true},{"at":[1.5,1.08],"text":"√x","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): the same graphs as panel (b), with a rectangle marking the region from x = 0 to 1.1 and y = 0.83 to 1.03 around the point (1, 1).","caption":"(c)","xMin":0,"xMax":2.1,"yMin":0,"yMax":1.45,"xUnit":110,"yUnit":160,"grid":false,"tickLabels":true,"xTickStep":0.5,"yTickStep":0.2,"curves":[{"kind":"sqrt","from":0,"to":1.96,"arrows":false}],"segments":[{"from":[0,0.5],"to":[1.8,1.4]}],"polylines":[{"through":[[0,0.83],[1.1,0.83],[1.1,1.03],[0,1.03],[0,0.83]]}],"texts":[{"at":[1.25,1.35],"text":"(x + 1)/2","italic":true},{"at":[1.5,1.08],"text":"√x","italic":true}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): the region near (1, 1) enlarged further, x from 0.85 to 1.1 and y from 0.92 to 1.04. The curve y = √x and the line y = (x + 1)/2 are almost indistinguishable, the line lying just above the curve at the left end.","caption":"(d)","xMin":0.85,"xMax":1.1,"yMin":0.92,"yMax":1.045,"xUnit":1300,"yUnit":2300,"grid":false,"tickLabels":true,"xTickStep":0.05,"yTickStep":0.02,"curves":[{"kind":"sqrt","from":0.855,"to":1.08,"arrows":false}],"segments":[{"from":[0.855,0.9275],"to":[1.08,1.04]}],"texts":[{"at":[0.875,0.962],"text":"(x + 1)/2","italic":true},{"at":[0.895,0.93],"text":"√x","italic":true}]}
{{< /apfigure >}}

*For values of $x$ close to $1,$ the graph of $f(x)=\sqrt{x}$ and its tangent line appear to coincide.*

Formally we may define the tangent line to the graph of a function as follows.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be a function defined in an open interval containing $a.$ The *tangent line* to $f(x)$ at $a$ is the line passing through the point $(a,f(a))$ having slope

$$m_{\tan}=\lim\limits_{x\to a}\tfrac{f(x)-f(a)}{x-a}$$

provided this limit exists.

Equivalently, we may define the tangent line to $f(x)$ at $a$ to be the line passing through the point $(a,f(a))$ having slope

$$m_{\tan}=\lim\limits_{h\to0}\tfrac{f(a+h)-f(a)}{h}$$

provided this limit exists.
{{< /callout >}}

Just as we have used two different expressions to define the slope of a secant line, we use two different forms to define the slope of the tangent line. In this text we use both forms of the definition. As before, the choice of definition will depend on the setting. Now that we have formally defined a tangent line to a function at a point, we can use this definition to find equations of tangent lines.

### Example: Finding a Tangent Line

Find an equation of the line tangent to the graph of $f(x)=x^2$ at $x=3.$

**Solution**

First find the slope of the tangent line. In this example, use $m_{\tan}=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$

$$\begin{array}{rcll}m_{\tan}&=&\lim\limits_{x\to3}\tfrac{f(x)-f(3)}{x-3}&\quad\text{Apply the definition.}\\[10pt] &=&\lim\limits_{x\to3}\tfrac{x^2-9}{x-3}&\quad\text{Substitute }f(x)=x^2\text{ and }f(3)=9.\\[10pt] &=&\lim\limits_{x\to3}\tfrac{(x-3)(x+3)}{x-3}=\lim\limits_{x\to3}(x+3)=6&\quad\kern-5pt\begin{array}{l}\text{Factor the numerator}\\[2pt] \text{to evaluate the limit.}\end{array}\end{array}$$

Next, find a point on the tangent line. Since the line is tangent to the graph of $f(x)$ at $x=3,$ it passes through the point $(3,f(3)).$ We have $f(3)=9,$ so the tangent line passes through the point $(3,9).$

Using the point-slope equation of the line with the slope $m=6$ and the point $(3,9),$ we obtain the line $y-9=6(x-3).$ Simplifying, we have $y=6x-9.$ The graph of $f(x)=x^2$ and its tangent line at $3$ are shown in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = x² and the line y = 6x − 9, which touches it at the point (3, 9) and lies below it everywhere else. The line crosses the x-axis at 1.5 and the y-axis at −9.","xMin":-1.2,"xMax":4.6,"yMin":-16,"yMax":21,"xUnit":50,"yUnit":5.5,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":5,"quadratics":[{"a":1,"from":-1,"to":4.15,"arrows":false}],"segments":[{"from":[-1,-15],"to":[4,15]}],"texts":[{"at":[3.2,18],"text":"f(x) = x²","italic":true},{"at":[4.05,10],"text":"y = 6x − 9","italic":true}],"xTickSides":[{"at":1,"side":"sw"}]}
{{< /apfigure >}}

*The tangent line to $f(x)$ at $x=3.$*

### Example: The Slope of a Tangent Line Revisited

Use $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ to find the slope of the line tangent to the graph of $f(x)=x^2$ at $x=3.$

**Solution**

The steps are very similar to the example Finding a Tangent Line above. See $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ in the definition of the tangent line for the definition.

$$\begin{array}{rcll}m_{\tan}&=&\lim\limits_{h\to0}\tfrac{f(3+h)-f(3)}{h}&\quad\text{Apply the definition.}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{(3+h)^2-9}{h}&\quad\kern-5pt\begin{array}{l}\text{Substitute }f(3+h)=(3+h)^2\\[2pt] \text{and }f(3)=9.\\[7pt]\end{array}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{9+6h+h^2-9}{h}&\quad\kern-5pt\begin{array}{l}\text{Expand and simplify}\\[2pt] \text{to evaluate the limit.}\\[7pt]\end{array}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{h(6+h)}{h}=\lim\limits_{h\to0}(6+h)=6&\end{array}$$

We obtained the same value for the slope of the tangent line by using the other definition, demonstrating that the formulas can be interchanged.

### Example: Finding the Equation of a Tangent Line

Find an equation of the line tangent to the graph of $f(x)=1/x$ at $x=2.$

**Solution**

We can use $m_{\tan}=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a},$ but as we have seen, the results are the same if we use $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$

$$\begin{array}{rcll}m_{\tan}&=&\lim\limits_{x\to2}\tfrac{f(x)-f(2)}{x-2}&\quad\text{Apply the definition.}\\[8pt] &=&\lim\limits_{x\to2}\cfrac{\tfrac{1}{x}-\tfrac{1}{2}}{x-2}&\quad\text{Substitute }f(x)=\tfrac{1}{x}\text{ and }f(2)=\tfrac{1}{2}.\\[8pt] &=&\lim\limits_{x\to2}\cfrac{\tfrac{1}{x}-\tfrac{1}{2}}{x-2}\cdot\tfrac{2x}{2x}&\quad\kern-5pt\begin{array}{l}\text{Multiply numerator and}\\[2pt] \text{denominator by }2x\text{ to}\\[2pt] \text{simplify fractions.}\\[7pt]\end{array}\\[8pt] &=&\lim\limits_{x\to2}\tfrac{(2-x)}{(x-2)(2x)}&\quad\text{Simplify.}\\[8pt] &=&\lim\limits_{x\to2}\tfrac{-1}{2x}&\quad\text{Simplify using }\tfrac{2-x}{x-2}=-1,\text{ for }x\ne2.\\[8pt] &=&-\tfrac{1}{4}&\quad\text{Evaluate the limit.}\end{array}$$

We now know that the slope of the tangent line is $-\tfrac{1}{4}.$ To find an equation of the tangent line, we also need a point on the line. We know that $f(2)=\tfrac{1}{2}.$ Since the tangent line passes through the point $(2,\tfrac{1}{2})$ we can use the point-slope equation of a line to find an equation of the tangent line. Thus the tangent line has the equation $y=-\tfrac{1}{4}x+1.$ The graphs of $f(x)=\tfrac{1}{x}$ and $y=-\tfrac{1}{4}x+1$ are shown in the figure below.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x, a branch in the first quadrant and a branch in the third, and the line y = −x/4 + 1, which crosses the y-axis at 1 and the x-axis at 4 and touches the first-quadrant branch at the point (2, 1/2).","xMin":-6.3,"xMax":6.5,"yMin":-3.2,"yMax":4.3,"unit":28,"grid":false,"tickLabels":true,"tickStep":2,"curves":[{"kind":"reciprocal","from":-6,"to":-0.3,"arrows":false},{"kind":"reciprocal","from":0.24,"to":6,"arrows":false}],"segments":[{"from":[-6,2.5],"to":[5.3,-0.325]}],"texts":[{"at":[-4.5,3.0],"text":"y = −x/4 + 1","italic":true},{"at":[3.1,2.1],"text":"f(x) = 1/x","italic":true}]}
{{< /apfigure >}}

*The line is tangent to $f(x)$ at $x=2.$*

{{< fillin
  question="Find the slope of the line tangent to the graph of $f(x)=\sqrt{x}$ at $x=4.$"
  answer="\frac{1}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{4}$"
  hint="Use either $m_{\tan}=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}$ or $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$ Multiply the numerator and the denominator by a conjugate."
>}}

## The Derivative of a Function at a Point

The type of limit we compute in order to find the slope of the line tangent to a function at a point occurs in many applications across many disciplines. These applications include velocity and acceleration in physics, marginal profit functions in business, and growth rates in biology. This limit occurs so frequently that we give this value a special name: the **derivative**. The process of finding a derivative is called **differentiation**.

{{< callout type="info" >}}
**Definition.** Let $f(x)$ be a function defined in an open interval containing $a.$ The derivative of the function $f(x)$ at $a,$ denoted by $f'(a),$ is defined by

$$f'(a)=\lim\limits_{x\to a}\tfrac{f(x)-f(a)}{x-a}$$

provided this limit exists.

Alternatively, we may also define the derivative of $f(x)$ at $a$ as

$$f'(a)=\lim\limits_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$$
{{< /callout >}}

### Example: Estimating a Derivative

For $f(x)=x^2,$ use a table to estimate $f'(3)$ using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$

**Solution**

Create a table using values of $x$ just below $3$ and just above $3.$

| $x$ | $\tfrac{x^2-9}{x-3}$ |
| :--- | :--- |
| $2.9$ | $5.9$ |
| $2.99$ | $5.99$ |
| $2.999$ | $5.999$ |
| $3.001$ | $6.001$ |
| $3.01$ | $6.01$ |
| $3.1$ | $6.1$ |

After examining the table, we see that a good estimate is $f'(3)=6.$

For $f(x)=x^2+3x+4$ and the point $P(1,8),$ the table below lists values of $x$ approaching $1$ from each side. Each entry (i)–(xii) is the slope $m_{PQ}$ of the secant line through $P$ and the point $Q(x,f(x)).$

| $x$ | Slope $m_{PQ}$ | $x$ | Slope $m_{PQ}$ |
| :--- | :--- | :--- | :--- |
| $1.1$ | (i) | $0.9$ | (vii) |
| $1.01$ | (ii) | $0.99$ | (viii) |
| $1.001$ | (iii) | $0.999$ | (ix) |
| $1.0001$ | (iv) | $0.9999$ | (x) |
| $1.00001$ | (v) | $0.99999$ | (xi) |
| $1.000001$ | (vi) | $0.999999$ | (xii) |

{{< fillin
  question="For $f(x)=x^2+3x+4$ and $P(1,8),$ find the slope of the secant line $PQ$ for each point $Q(x,f(x))$ with $x$ value given in the table above (round to $6$ decimal places), and use those slopes to estimate the value of the slope of the tangent line at $P.$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$m_{\tan}=5$"
  hint="Compute $\tfrac{f(x)-8}{x-1}$ at each $x$ in the table, then see what value the slopes approach from both sides of $1.$"
>}}

### Example: Finding a Derivative

For $f(x)=3x^2-4x+1,$ find $f'(2)$ by using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$

**Solution**

Substitute the given function and value directly into the equation.

$$\begin{array}{rcll}f'(2)&=&\lim\limits_{x\to2}\tfrac{f(x)-f(2)}{x-2}&\quad\text{Apply the definition.}\\[10pt] &=&\lim\limits_{x\to2}\tfrac{(3x^2-4x+1)-5}{x-2}&\quad\text{Substitute }f(x)=3x^2-4x+1\text{ and }f(2)=5.\\[10pt] &=&\lim\limits_{x\to2}\tfrac{(x-2)(3x+2)}{x-2}&\quad\text{Simplify and factor the numerator.}\\[10pt] &=&\lim\limits_{x\to2}(3x+2)&\quad\text{Cancel the common factor.}\\[10pt] &=&8&\quad\text{Evaluate the limit.}\end{array}$$

### Example: Revisiting the Derivative

For $f(x)=3x^2-4x+1,$ find $f'(2)$ by using $f'(a)=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$

**Solution**

Using this equation, we can substitute two values of the function into the equation, and we should get the same value as in the example Finding a Derivative above.

$$\begin{array}{rcll}f'(2)&=&\lim\limits_{h\to0}\tfrac{f(2+h)-f(2)}{h}&\quad\text{Apply the definition.}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{(3(2+h)^2-4(2+h)+1)-5}{h}&\quad\kern-5pt\begin{array}{l}\text{Substitute }f(2)=5\text{ and}\\[2pt] f(2+h)=3(2+h)^2-4(2+h)+1.\\[7pt]\end{array}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{3h^2+8h}{h}&\quad\text{Simplify the numerator.}\\[10pt] &=&\lim\limits_{h\to0}\tfrac{h(3h+8)}{h}&\quad\text{Factor the numerator.}\\[10pt] &=&\lim\limits_{h\to0}(3h+8)&\quad\text{Cancel the common factor.}\\[10pt] &=&8&\quad\text{Evaluate the limit.}\end{array}$$

The results are the same whether we use $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}$ or $f'(a)=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}.$

{{< fillin
  question="For $f(x)=x^2+3x+2,$ find $f'(1).$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$f'(1)=5$"
  hint="Use either $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a},$ $f'(a)=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h},$ or try both. Use the examples Finding a Derivative and Revisiting the Derivative as a guide."
>}}

## Velocities and Rates of Change

Now that we can evaluate a derivative, we can use it in velocity applications. Recall that if $s(t)$ is the position of an object moving along a coordinate axis, the average velocity of the object over a time interval $[a,t]$ if $t>a$ or $[t,a]$ if $t<a$ is given by the difference quotient

$$v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}.$$

As the values of $t$ approach $a,$ the values of $v_{\text{ave}}$ approach the value we call the instantaneous velocity at $a.$ That is, instantaneous velocity at $a,$ denoted $v(a),$ is given by

$$v(a)=s'(a)=\lim\limits_{t\to a}\tfrac{s(t)-s(a)}{t-a}.$$

To better understand the relationship between average velocity and instantaneous velocity, see the figure below. In this figure, the slope of the tangent line (labeled Tangent) is the instantaneous velocity of the object at time $t=a$ whose position at time $t$ is given by the function $s(t).$ The slope of the secant line (labeled Secant) is the average velocity of the object over the time interval $[a,t].$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve y = s(t) that starts on the vertical axis at the height marked s(0) and rises, bending over as it levels off. A tangent line touches the curve at the time a, and a secant line crosses the curve at the times a and t, both marked on the t-axis; the tangent is the steeper of the two lines.","xMin":0,"xMax":10,"yMin":0,"yMax":6.4,"unit":32,"grid":false,"tickLabels":false,"xLabel":"t","polynomials":[{"coeffs":[0.99883,0.87398,-0.05302],"from":0,"to":9.3,"arrows":false}],"segments":[{"from":[0,1.476],"to":[7.6,5.7005]},{"from":[0,2.3667],"to":[9.6,4.8526]}],"texts":[{"at":[5.6,5.8],"text":"Tangent"},{"at":[6.4,3.45],"text":"Secant"},{"at":[8.9,4.05],"text":"y = s(t)","italic":true}],"yMarks":[{"at":0.999,"label":"s(0)"}],"xMarks":[{"at":0,"label":"0","italic":false},{"at":3.0,"label":"a"},{"at":8.6,"label":"t"}]}
{{< /apfigure >}}

*The slope of the secant line is the average velocity over the interval $[a,t].$ The slope of the tangent line is the instantaneous velocity.*

*Source note:* the source labels the height at which the curve meets the vertical axis $s(t);$ the curve is there at $t=0,$ so the height is labeled $s(0)$ here.

We can use $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}$ to calculate the instantaneous velocity, or we can estimate the velocity of a moving object by using a table of values. We can then confirm the estimate by using $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}.$

### Example: Estimating Velocity

A lead weight on a spring is oscillating up and down. Its position at time $t$ with respect to a fixed horizontal line is given by $s(t)=\sin t$ (see the figure below). Use a table of values to estimate $v(0).$ Check the estimate by using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A spring hanging from a horizontal ceiling, drawn as a coil, with a block-shaped weight attached to its lower end. A dashed horizontal line marked 0 crosses the lower part of the spring a little above the weight; a vertical wall line runs down the left side.","unit":4,"segments":[{"from":[29.0,-2.6],"to":[29.915,-2.653]},{"from":[29.915,-2.653],"to":[30.79,-2.664]},{"from":[30.79,-2.664],"to":[31.586,-2.634]},{"from":[31.586,-2.634],"to":[32.27,-2.57]},{"from":[32.27,-2.57],"to":[32.811,-2.476]},{"from":[32.811,-2.476],"to":[33.185,-2.36]},{"from":[33.185,-2.36],"to":[33.376,-2.231]},{"from":[33.376,-2.231],"to":[33.376,-2.097]},{"from":[33.376,-2.097],"to":[33.185,-1.967]},{"from":[33.185,-1.967],"to":[32.811,-1.852]},{"from":[32.811,-1.852],"to":[32.27,-1.758]},{"from":[32.27,-1.758],"to":[31.586,-1.693]},{"from":[31.586,-1.693],"to":[30.79,-1.663]},{"from":[30.79,-1.663],"to":[29.915,-1.674]},{"from":[29.915,-1.674],"to":[29.0,-1.727]},{"from":[29.0,-1.727],"to":[28.085,-1.824]},{"from":[28.085,-1.824],"to":[27.21,-1.964]},{"from":[27.21,-1.964],"to":[26.414,-2.144]},{"from":[26.414,-2.144],"to":[25.73,-2.359]},{"from":[25.73,-2.359],"to":[25.189,-2.603]},{"from":[25.189,-2.603],"to":[24.815,-2.869]},{"from":[24.815,-2.869],"to":[24.624,-3.149]},{"from":[24.624,-3.149],"to":[24.624,-3.433]},{"from":[24.624,-3.433],"to":[24.815,-3.713]},{"from":[24.815,-3.713],"to":[25.189,-3.979]},{"from":[25.189,-3.979],"to":[25.73,-4.223]},{"from":[25.73,-4.223],"to":[26.414,-4.438]},{"from":[26.414,-4.438],"to":[27.21,-4.618]},{"from":[27.21,-4.618],"to":[28.085,-4.758]},{"from":[28.085,-4.758],"to":[29.0,-4.855]},{"from":[29.0,-4.855],"to":[29.915,-4.908]},{"from":[29.915,-4.908],"to":[30.79,-4.918]},{"from":[30.79,-4.918],"to":[31.586,-4.889]},{"from":[31.586,-4.889],"to":[32.27,-4.824]},{"from":[32.27,-4.824],"to":[32.811,-4.73]},{"from":[32.811,-4.73],"to":[33.185,-4.614]},{"from":[33.185,-4.614],"to":[33.376,-4.485]},{"from":[33.376,-4.485],"to":[33.376,-4.351]},{"from":[33.376,-4.351],"to":[33.185,-4.222]},{"from":[33.185,-4.222],"to":[32.811,-4.106]},{"from":[32.811,-4.106],"to":[32.27,-4.012]},{"from":[32.27,-4.012],"to":[31.586,-3.947]},{"from":[31.586,-3.947],"to":[30.79,-3.918]},{"from":[30.79,-3.918],"to":[29.915,-3.929]},{"from":[29.915,-3.929],"to":[29.0,-3.982]},{"from":[29.0,-3.982],"to":[28.085,-4.079]},{"from":[28.085,-4.079],"to":[27.21,-4.219]},{"from":[27.21,-4.219],"to":[26.414,-4.398]},{"from":[26.414,-4.398],"to":[25.73,-4.613]},{"from":[25.73,-4.613],"to":[25.189,-4.858]},{"from":[25.189,-4.858],"to":[24.815,-5.124]},{"from":[24.815,-5.124],"to":[24.624,-5.403]},{"from":[24.624,-5.403],"to":[24.624,-5.688]},{"from":[24.624,-5.688],"to":[24.815,-5.967]},{"from":[24.815,-5.967],"to":[25.189,-6.233]},{"from":[25.189,-6.233],"to":[25.73,-6.478]},{"from":[25.73,-6.478],"to":[26.414,-6.693]},{"from":[26.414,-6.693],"to":[27.21,-6.872]},{"from":[27.21,-6.872],"to":[28.085,-7.012]},{"from":[28.085,-7.012],"to":[29.0,-7.109]},{"from":[29.0,-7.109],"to":[29.915,-7.162]},{"from":[29.915,-7.162],"to":[30.79,-7.173]},{"from":[30.79,-7.173],"to":[31.586,-7.144]},{"from":[31.586,-7.144],"to":[32.27,-7.079]},{"from":[32.27,-7.079],"to":[32.811,-6.985]},{"from":[32.811,-6.985],"to":[33.185,-6.869]},{"from":[33.185,-6.869],"to":[33.376,-6.74]},{"from":[33.376,-6.74],"to":[33.376,-6.606]},{"from":[33.376,-6.606],"to":[33.185,-6.476]},{"from":[33.185,-6.476],"to":[32.811,-6.361]},{"from":[32.811,-6.361],"to":[32.27,-6.267]},{"from":[32.27,-6.267],"to":[31.586,-6.202]},{"from":[31.586,-6.202],"to":[30.79,-6.173]},{"from":[30.79,-6.173],"to":[29.915,-6.183]},{"from":[29.915,-6.183],"to":[29.0,-6.236]},{"from":[29.0,-6.236],"to":[28.085,-6.333]},{"from":[28.085,-6.333],"to":[27.21,-6.473]},{"from":[27.21,-6.473],"to":[26.414,-6.653]},{"from":[26.414,-6.653],"to":[25.73,-6.868]},{"from":[25.73,-6.868],"to":[25.189,-7.112]},{"from":[25.189,-7.112],"to":[24.815,-7.378]},{"from":[24.815,-7.378],"to":[24.624,-7.658]},{"from":[24.624,-7.658],"to":[24.624,-7.942]},{"from":[24.624,-7.942],"to":[24.815,-8.222]},{"from":[24.815,-8.222],"to":[25.189,-8.488]},{"from":[25.189,-8.488],"to":[25.73,-8.732]},{"from":[25.73,-8.732],"to":[26.414,-8.947]},{"from":[26.414,-8.947],"to":[27.21,-9.127]},{"from":[27.21,-9.127],"to":[28.085,-9.267]},{"from":[28.085,-9.267],"to":[29.0,-9.364]},{"from":[29.0,-9.364],"to":[29.915,-9.417]},{"from":[29.915,-9.417],"to":[30.79,-9.427]},{"from":[30.79,-9.427],"to":[31.586,-9.398]},{"from":[31.586,-9.398],"to":[32.27,-9.333]},{"from":[32.27,-9.333],"to":[32.811,-9.239]},{"from":[32.811,-9.239],"to":[33.185,-9.124]},{"from":[33.185,-9.124],"to":[33.376,-8.994]},{"from":[33.376,-8.994],"to":[33.376,-8.86]},{"from":[33.376,-8.86],"to":[33.185,-8.731]},{"from":[33.185,-8.731],"to":[32.811,-8.615]},{"from":[32.811,-8.615],"to":[32.27,-8.521]},{"from":[32.27,-8.521],"to":[31.586,-8.456]},{"from":[31.586,-8.456],"to":[30.79,-8.427]},{"from":[30.79,-8.427],"to":[29.915,-8.438]},{"from":[29.915,-8.438],"to":[29.0,-8.491]},{"from":[29.0,-8.491],"to":[28.085,-8.588]},{"from":[28.085,-8.588],"to":[27.21,-8.728]},{"from":[27.21,-8.728],"to":[26.414,-8.907]},{"from":[26.414,-8.907],"to":[25.73,-9.122]},{"from":[25.73,-9.122],"to":[25.189,-9.367]},{"from":[25.189,-9.367],"to":[24.815,-9.633]},{"from":[24.815,-9.633],"to":[24.624,-9.912]},{"from":[24.624,-9.912],"to":[24.624,-10.197]},{"from":[24.624,-10.197],"to":[24.815,-10.476]},{"from":[24.815,-10.476],"to":[25.189,-10.742]},{"from":[25.189,-10.742],"to":[25.73,-10.987]},{"from":[25.73,-10.987],"to":[26.414,-11.202]},{"from":[26.414,-11.202],"to":[27.21,-11.381]},{"from":[27.21,-11.381],"to":[28.085,-11.521]},{"from":[28.085,-11.521],"to":[29.0,-11.618]},{"from":[29.0,-11.618],"to":[29.915,-11.671]},{"from":[29.915,-11.671],"to":[30.79,-11.682]},{"from":[30.79,-11.682],"to":[31.586,-11.653]},{"from":[31.586,-11.653],"to":[32.27,-11.588]},{"from":[32.27,-11.588],"to":[32.811,-11.494]},{"from":[32.811,-11.494],"to":[33.185,-11.378]},{"from":[33.185,-11.378],"to":[33.376,-11.249]},{"from":[33.376,-11.249],"to":[33.376,-11.115]},{"from":[33.376,-11.115],"to":[33.185,-10.986]},{"from":[33.185,-10.986],"to":[32.811,-10.87]},{"from":[32.811,-10.87],"to":[32.27,-10.776]},{"from":[32.27,-10.776],"to":[31.586,-10.711]},{"from":[31.586,-10.711],"to":[30.79,-10.682]},{"from":[30.79,-10.682],"to":[29.915,-10.692]},{"from":[29.915,-10.692],"to":[29.0,-10.745]},{"from":[29.0,-10.745],"to":[28.085,-10.842]},{"from":[28.085,-10.842],"to":[27.21,-10.982]},{"from":[27.21,-10.982],"to":[26.414,-11.162]},{"from":[26.414,-11.162],"to":[25.73,-11.377]},{"from":[25.73,-11.377],"to":[25.189,-11.621]},{"from":[25.189,-11.621],"to":[24.815,-11.887]},{"from":[24.815,-11.887],"to":[24.624,-12.167]},{"from":[24.624,-12.167],"to":[24.624,-12.451]},{"from":[24.624,-12.451],"to":[24.815,-12.731]},{"from":[24.815,-12.731],"to":[25.189,-12.997]},{"from":[25.189,-12.997],"to":[25.73,-13.241]},{"from":[25.73,-13.241],"to":[26.414,-13.456]},{"from":[26.414,-13.456],"to":[27.21,-13.636]},{"from":[27.21,-13.636],"to":[28.085,-13.776]},{"from":[28.085,-13.776],"to":[29.0,-13.873]},{"from":[29.0,-13.873],"to":[29.915,-13.926]},{"from":[29.915,-13.926],"to":[30.79,-13.937]},{"from":[30.79,-13.937],"to":[31.586,-13.907]},{"from":[31.586,-13.907],"to":[32.27,-13.842]},{"from":[32.27,-13.842],"to":[32.811,-13.748]},{"from":[32.811,-13.748],"to":[33.185,-13.633]},{"from":[33.185,-13.633],"to":[33.376,-13.503]},{"from":[33.376,-13.503],"to":[33.376,-13.369]},{"from":[33.376,-13.369],"to":[33.185,-13.24]},{"from":[33.185,-13.24],"to":[32.811,-13.124]},{"from":[32.811,-13.124],"to":[32.27,-13.03]},{"from":[32.27,-13.03],"to":[31.586,-12.966]},{"from":[31.586,-12.966],"to":[30.79,-12.936]},{"from":[30.79,-12.936],"to":[29.915,-12.947]},{"from":[29.915,-12.947],"to":[29.0,-13.0]},{"from":[29.0,-13.0],"to":[28.085,-13.097]},{"from":[28.085,-13.097],"to":[27.21,-13.237]},{"from":[27.21,-13.237],"to":[26.414,-13.416]},{"from":[26.414,-13.416],"to":[25.73,-13.631]},{"from":[25.73,-13.631],"to":[25.189,-13.876]},{"from":[25.189,-13.876],"to":[24.815,-14.142]},{"from":[24.815,-14.142],"to":[24.624,-14.422]},{"from":[24.624,-14.422],"to":[24.624,-14.706]},{"from":[24.624,-14.706],"to":[24.815,-14.985]},{"from":[24.815,-14.985],"to":[25.189,-15.252]},{"from":[25.189,-15.252],"to":[25.73,-15.496]},{"from":[25.73,-15.496],"to":[26.414,-15.711]},{"from":[26.414,-15.711],"to":[27.21,-15.891]},{"from":[27.21,-15.891],"to":[28.085,-16.03]},{"from":[28.085,-16.03],"to":[29.0,-16.127]},{"from":[29.0,-16.127],"to":[29.915,-16.181]},{"from":[29.915,-16.181],"to":[30.79,-16.191]},{"from":[30.79,-16.191],"to":[31.586,-16.162]},{"from":[31.586,-16.162],"to":[32.27,-16.097]},{"from":[32.27,-16.097],"to":[32.811,-16.003]},{"from":[32.811,-16.003],"to":[33.185,-15.887]},{"from":[33.185,-15.887],"to":[33.376,-15.758]},{"from":[33.376,-15.758],"to":[33.376,-15.624]},{"from":[33.376,-15.624],"to":[33.185,-15.495]},{"from":[33.185,-15.495],"to":[32.811,-15.379]},{"from":[32.811,-15.379],"to":[32.27,-15.285]},{"from":[32.27,-15.285],"to":[31.586,-15.22]},{"from":[31.586,-15.22],"to":[30.79,-15.191]},{"from":[30.79,-15.191],"to":[29.915,-15.201]},{"from":[29.915,-15.201],"to":[29.0,-15.255]},{"from":[29.0,-15.255],"to":[28.085,-15.352]},{"from":[28.085,-15.352],"to":[27.21,-15.491]},{"from":[27.21,-15.491],"to":[26.414,-15.671]},{"from":[26.414,-15.671],"to":[25.73,-15.886]},{"from":[25.73,-15.886],"to":[25.189,-16.13]},{"from":[25.189,-16.13],"to":[24.815,-16.396]},{"from":[24.815,-16.396],"to":[24.624,-16.676]},{"from":[24.624,-16.676],"to":[24.624,-16.96]},{"from":[24.624,-16.96],"to":[24.815,-17.24]},{"from":[24.815,-17.24],"to":[25.189,-17.506]},{"from":[25.189,-17.506],"to":[25.73,-17.75]},{"from":[25.73,-17.75],"to":[26.414,-17.965]},{"from":[26.414,-17.965],"to":[27.21,-18.145]},{"from":[27.21,-18.145],"to":[28.085,-18.285]},{"from":[28.085,-18.285],"to":[29.0,-18.382]},{"from":[29.0,-18.382],"to":[29.915,-18.435]},{"from":[29.915,-18.435],"to":[30.79,-18.446]},{"from":[30.79,-18.446],"to":[31.586,-18.416]},{"from":[31.586,-18.416],"to":[32.27,-18.352]},{"from":[32.27,-18.352],"to":[32.811,-18.258]},{"from":[32.811,-18.258],"to":[33.185,-18.142]},{"from":[33.185,-18.142],"to":[33.376,-18.012]},{"from":[33.376,-18.012],"to":[33.376,-17.879]},{"from":[33.376,-17.879],"to":[33.185,-17.749]},{"from":[33.185,-17.749],"to":[32.811,-17.633]},{"from":[32.811,-17.633],"to":[32.27,-17.539]},{"from":[32.27,-17.539],"to":[31.586,-17.475]},{"from":[31.586,-17.475],"to":[30.79,-17.445]},{"from":[30.79,-17.445],"to":[29.915,-17.456]},{"from":[29.915,-17.456],"to":[29.0,-17.509]},{"from":[29.0,-17.509],"to":[28.085,-17.606]},{"from":[28.085,-17.606],"to":[27.21,-17.746]},{"from":[27.21,-17.746],"to":[26.414,-17.926]},{"from":[26.414,-17.926],"to":[25.73,-18.141]},{"from":[25.73,-18.141],"to":[25.189,-18.385]},{"from":[25.189,-18.385],"to":[24.815,-18.651]},{"from":[24.815,-18.651],"to":[24.624,-18.931]},{"from":[24.624,-18.931],"to":[24.624,-19.215]},{"from":[24.624,-19.215],"to":[24.815,-19.494]},{"from":[24.815,-19.494],"to":[25.189,-19.761]},{"from":[25.189,-19.761],"to":[25.73,-20.005]},{"from":[25.73,-20.005],"to":[26.414,-20.22]},{"from":[26.414,-20.22],"to":[27.21,-20.4]},{"from":[27.21,-20.4],"to":[28.085,-20.539]},{"from":[28.085,-20.539],"to":[29.0,-20.636]},{"from":[29.0,-20.636],"to":[29.915,-20.69]},{"from":[29.915,-20.69],"to":[30.79,-20.7]},{"from":[30.79,-20.7],"to":[31.586,-20.671]},{"from":[31.586,-20.671],"to":[32.27,-20.606]},{"from":[32.27,-20.606],"to":[32.811,-20.512]},{"from":[32.811,-20.512],"to":[33.185,-20.396]},{"from":[33.185,-20.396],"to":[33.376,-20.267]},{"from":[33.376,-20.267],"to":[33.376,-20.133]},{"from":[33.376,-20.133],"to":[33.185,-20.004]},{"from":[33.185,-20.004],"to":[32.811,-19.888]},{"from":[32.811,-19.888],"to":[32.27,-19.794]},{"from":[32.27,-19.794],"to":[31.586,-19.729]},{"from":[31.586,-19.729],"to":[30.79,-19.7]},{"from":[30.79,-19.7],"to":[29.915,-19.71]},{"from":[29.915,-19.71],"to":[29.0,-19.764]},{"from":[29.0,-19.764],"to":[28.085,-19.861]},{"from":[28.085,-19.861],"to":[27.21,-20.0]},{"from":[27.21,-20.0],"to":[26.414,-20.18]},{"from":[26.414,-20.18],"to":[25.73,-20.395]},{"from":[25.73,-20.395],"to":[25.189,-20.639]},{"from":[25.189,-20.639],"to":[24.815,-20.906]},{"from":[24.815,-20.906],"to":[24.624,-21.185]},{"from":[24.624,-21.185],"to":[24.624,-21.469]},{"from":[24.624,-21.469],"to":[24.815,-21.749]},{"from":[24.815,-21.749],"to":[25.189,-22.015]},{"from":[25.189,-22.015],"to":[25.73,-22.259]},{"from":[25.73,-22.259],"to":[26.414,-22.474]},{"from":[26.414,-22.474],"to":[27.21,-22.654]},{"from":[27.21,-22.654],"to":[28.085,-22.794]},{"from":[28.085,-22.794],"to":[29.0,-22.891]},{"from":[29.0,-22.891],"to":[29.915,-22.944]},{"from":[29.915,-22.944],"to":[30.79,-22.955]},{"from":[30.79,-22.955],"to":[31.586,-22.925]},{"from":[31.586,-22.925],"to":[32.27,-22.861]},{"from":[32.27,-22.861],"to":[32.811,-22.767]},{"from":[32.811,-22.767],"to":[33.185,-22.651]},{"from":[33.185,-22.651],"to":[33.376,-22.521]},{"from":[33.376,-22.521],"to":[33.376,-22.388]},{"from":[33.376,-22.388],"to":[33.185,-22.258]},{"from":[33.185,-22.258],"to":[32.811,-22.142]},{"from":[32.811,-22.142],"to":[32.27,-22.048]},{"from":[32.27,-22.048],"to":[31.586,-21.984]},{"from":[31.586,-21.984],"to":[30.79,-21.954]},{"from":[30.79,-21.954],"to":[29.915,-21.965]},{"from":[29.915,-21.965],"to":[29.0,-22.018]},{"from":[29.0,-22.018],"to":[28.085,-22.115]},{"from":[28.085,-22.115],"to":[27.21,-22.255]},{"from":[27.21,-22.255],"to":[26.414,-22.435]},{"from":[26.414,-22.435],"to":[25.73,-22.65]},{"from":[25.73,-22.65],"to":[25.189,-22.894]},{"from":[25.189,-22.894],"to":[24.815,-23.16]},{"from":[24.815,-23.16],"to":[24.624,-23.44]},{"from":[24.624,-23.44],"to":[24.624,-23.724]},{"from":[24.624,-23.724],"to":[24.815,-24.004]},{"from":[24.815,-24.004],"to":[25.189,-24.27]},{"from":[25.189,-24.27],"to":[25.73,-24.514]},{"from":[25.73,-24.514],"to":[26.414,-24.729]},{"from":[26.414,-24.729],"to":[27.21,-24.909]},{"from":[27.21,-24.909],"to":[28.085,-25.048]},{"from":[28.085,-25.048],"to":[29.0,-25.145]},{"from":[29.0,-25.145],"to":[29.915,-25.199]},{"from":[29.915,-25.199],"to":[30.79,-25.209]},{"from":[30.79,-25.209],"to":[31.586,-25.18]},{"from":[31.586,-25.18],"to":[32.27,-25.115]},{"from":[32.27,-25.115],"to":[32.811,-25.021]},{"from":[32.811,-25.021],"to":[33.185,-24.905]},{"from":[33.185,-24.905],"to":[33.376,-24.776]},{"from":[33.376,-24.776],"to":[33.376,-24.642]},{"from":[33.376,-24.642],"to":[33.185,-24.513]},{"from":[33.185,-24.513],"to":[32.811,-24.397]},{"from":[32.811,-24.397],"to":[32.27,-24.303]},{"from":[32.27,-24.303],"to":[31.586,-24.238]},{"from":[31.586,-24.238],"to":[30.79,-24.209]},{"from":[30.79,-24.209],"to":[29.915,-24.219]},{"from":[29.915,-24.219],"to":[29.0,-24.273]},{"from":[29.0,-24.273],"to":[28.085,-24.37]},{"from":[28.085,-24.37],"to":[27.21,-24.509]},{"from":[27.21,-24.509],"to":[26.414,-24.689]},{"from":[26.414,-24.689],"to":[25.73,-24.904]},{"from":[25.73,-24.904],"to":[25.189,-25.148]},{"from":[25.189,-25.148],"to":[24.815,-25.415]},{"from":[24.815,-25.415],"to":[24.624,-25.694]},{"from":[24.624,-25.694],"to":[24.624,-25.978]},{"from":[24.624,-25.978],"to":[24.815,-26.258]},{"from":[24.815,-26.258],"to":[25.189,-26.524]},{"from":[25.189,-26.524],"to":[25.73,-26.769]},{"from":[25.73,-26.769],"to":[26.414,-26.984]},{"from":[26.414,-26.984],"to":[27.21,-27.163]},{"from":[27.21,-27.163],"to":[28.085,-27.303]},{"from":[28.085,-27.303],"to":[29.0,-27.4]},{"from":[29.0,0],"to":[29.0,-2.6]},{"from":[0,0],"to":[58.5,0]},{"from":[0,0],"to":[0,-38.7]},{"from":[0,-21.1],"to":[58.5,-21.1],"dashed":true},{"from":[23.7,-28.8],"to":[35.3,-28.8]}],"polygons":[{"points":[[23.7,-27.4],[35.3,-27.4],[35.3,-34.2],[23.7,-34.2]],"fill":true}],"texts":[{"at":[-2.5,-21.1],"text":"0"}]}
{{< /apfigure >}}

*A lead weight suspended from a spring in vertical oscillatory motion.*

**Solution**

We can estimate the instantaneous velocity at $t=0$ by computing a table of average velocities using values of $t$ approaching $0,$ as shown in the table below.

| $t$ | $\tfrac{\sin t-\sin0}{t-0}=\tfrac{\sin t}{t}$ |
| :--- | :--- |
| $-0.1$ | $0.998334166$ |
| $-0.01$ | $0.9999833333$ |
| $-0.001$ | $0.999999833$ |
| $0.001$ | $0.999999833$ |
| $0.01$ | $0.9999833333$ |
| $0.1$ | $0.998334166$ |

*Average velocities using values of $t$ approaching $0$*

From the table we see that the average velocity over the time interval $[-0.1,0]$ is $0.998334166,$ the average velocity over the time interval $[-0.01,0]$ is $0.9999833333,$ and so forth. Using this table of values, it appears that a good estimate is $v(0)=1.$

By using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a},$ we can see that

$$v(0)=s'(0)=\lim\limits_{t\to0}\tfrac{\sin t-\sin0}{t-0}=\lim\limits_{t\to0}\tfrac{\sin t}{t}=1.$$

Thus, in fact, $v(0)=1.$

{{< fillin
  question="A rock is dropped from a height of $64$ feet. Its height above ground at time $t$ seconds later is given by $s(t)=-16t^2+64,$ $0\le t\le2.$ Find its instantaneous velocity $1$ second after it is dropped, using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$ Give the velocity in feet per second."
  answer="-32"
  answerForm="decimal"
  answerDisplay="$-32$ ft/s"
  hint="$v(t)=s'(t).$ Follow the earlier examples of the derivative using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$"
>}}

As we have seen throughout this section, the slope of a tangent line to a function and instantaneous velocity are related concepts. Each is calculated by computing a derivative and each measures the instantaneous rate of change of a function, or the rate of change of a function at any point along the function.

{{< callout type="info" >}}
**Definition.** The **instantaneous rate of change** of a function $f(x)$ at a value $a$ is its derivative $f'(a).$
{{< /callout >}}

### Example: Chapter Opener: Estimating Rate of Change of Velocity

Reaching a top speed of $270.49$ mph, the Hennessey Venom GT is one of the fastest cars in the world. In tests it went from $0$ to $60$ mph in $3.05$ seconds, from $0$ to $100$ mph in $5.88$ seconds, from $0$ to $200$ mph in $14.51$ seconds, and from $0$ to $229.9$ mph in $19.96$ seconds. Use this data to draw a conclusion about the rate of change of velocity (that is, its acceleration) as it approaches $229.9$ mph. Does the rate at which the car is accelerating appear to be increasing, decreasing, or constant?

**Solution**

First observe that $60$ mph = $88$ ft/s, $100$ mph $\approx146.67$ ft/s, $200$ mph $\approx293.33$ ft/s, and $229.9$ mph $\approx337.19$ ft/s. We can summarize the information in a table.

| $t$ | $v(t)$ |
| :--- | :--- |
| $0$ | $0$ |
| $3.05$ | $88$ |
| $5.88$ | $146.67$ |
| $14.51$ | $293.33$ |
| $19.96$ | $337.19$ |

*$v(t)$ at different values of $t$*

Now compute the average acceleration of the car in feet per second per second on intervals of the form $[t,19.96]$ as $t$ approaches $19.96,$ as shown in the following table.

| $t$ | $\tfrac{v(t)-v(19.96)}{t-19.96}=\tfrac{v(t)-337.19}{t-19.96}$ |
| :--- | :--- |
| $0.0$ | $16.89$ |
| $3.05$ | $14.74$ |
| $5.88$ | $13.53$ |
| $14.51$ | $8.05$ |

*Average acceleration*

The rate at which the car is accelerating is decreasing as its velocity approaches $229.9$ mph ($337.19$ ft/s).

### Example: Rate of Change of Temperature

A homeowner sets the thermostat so that the temperature in the house begins to drop from $70^\circ\text{F}$ at $9$ p.m., reaches a low of $60^\circ$ during the night, and rises back to $70^\circ$ by $7$ a.m. the next morning. Suppose that the temperature in the house is given by $T(t)=0.4t^2-4t+70$ for $0\le t\le10,$ where $t$ is the number of hours past $9$ p.m. Find the instantaneous rate of change of the temperature at midnight.

**Solution**

Since midnight is $3$ hours past $9$ p.m., we want to compute $T'(3).$ Refer to $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$

$$\begin{array}{rcll}T'(3)&=&\lim\limits_{t\to3}\tfrac{T(t)-T(3)}{t-3}&\quad\text{Apply the definition.}\\[10pt] &=&\lim\limits_{t\to3}\tfrac{0.4t^2-4t+70-61.6}{t-3}&\quad\kern-5pt\begin{array}{l}\text{Substitute }T(t)=0.4t^2-4t+70\\[2pt] \text{and }T(3)=61.6.\\[7pt]\end{array}\\[10pt] &=&\lim\limits_{t\to3}\tfrac{0.4t^2-4t+8.4}{t-3}&\quad\text{Simplify.}\\[10pt] &=&\lim\limits_{t\to3}\tfrac{0.4(t-3)(t-7)}{t-3}&\quad\text{Factor the numerator.}\\[10pt] &=&\lim\limits_{t\to3}0.4(t-7)&\quad\text{Cancel.}\\[10pt] &=&-1.6&\quad\text{Evaluate the limit.}\end{array}$$

The instantaneous rate of change of the temperature at midnight is $-1.6^\circ\text{F}$ per hour.

*Source note:* beside the fourth line of this derivation the source prints the same limit again where the other lines give a reason; the reason is written here.

### Example: Rate of Change of Profit

A toy company can sell $x$ electronic gaming systems at a price of $p=-0.01x+400$ dollars per gaming system. The cost of manufacturing $x$ systems is given by $C(x)=100x+10{,}000$ dollars. Find the rate of change of profit when $10{,}000$ games are produced. Should the toy company increase or decrease production?

**Solution**

The profit $P(x)$ earned by producing $x$ gaming systems is $R(x)-C(x),$ where $R(x)$ is the revenue obtained from the sale of $x$ games. Since the company can sell $x$ games at $p=-0.01x+400$ per game,

$$R(x)=xp=x(-0.01x+400)=-0.01x^2+400x.$$

Consequently,

$$P(x)=-0.01x^2+300x-10{,}000.$$

Therefore, evaluating the rate of change of profit gives

$$\begin{array}{rcl}P'(10{,}000)&=&\lim\limits_{x\to10{,}000}\tfrac{P(x)-P(10{,}000)}{x-10{,}000}\\[10pt] &=&\lim\limits_{x\to10{,}000}\tfrac{-0.01x^2+300x-10{,}000-1{,}990{,}000}{x-10{,}000}\\[10pt] &=&\lim\limits_{x\to10{,}000}\tfrac{-0.01x^2+300x-2{,}000{,}000}{x-10{,}000}\\[10pt] &=&100.\end{array}$$

Since the rate of change of profit $P'(10{,}000)>0$ and $P(10{,}000)>0,$ the company should increase production.

{{< fillin
  question="A coffee shop determines that the daily profit on scones obtained by charging $s$ dollars per scone is $P(s)=-20s^2+150s-10.$ The coffee shop currently charges \$3.25 per scone. Find $P'(3.25),$ the rate of change of profit when the price is \$3.25."
  answer="20"
  answerForm="decimal"
  answerDisplay="$P'(3.25)=20$"
  hint="Follow the example Rate of Change of Profit: apply the limit definition of the derivative at $s=3.25.$"
>}}

{{< multiplechoice
  question="A coffee shop determines that the daily profit on scones obtained by charging $s$ dollars per scone is $P(s)=-20s^2+150s-10.$ The coffee shop currently charges \$3.25 per scone. Decide whether or not the coffee shop should consider raising or lowering its prices on scones."
  answer="raise prices"
  hint="Look at the sign of $P'(3.25)$: it tells whether profit grows or shrinks as the price goes up from \$3.25."
>}}
raise prices
lower prices
{{< /multiplechoice >}}

## Key concepts

- The slope of the tangent line to a curve measures the instantaneous rate of change of a curve. We can calculate it by finding the limit of the difference quotient or the difference quotient with increment $h.$
- The derivative of a function $f(x)$ at a value $a$ is found using either of the definitions for the slope of the tangent line.
- Velocity is the rate of change of position. As such, the velocity $v(t)$ at time $t$ is the derivative of the position $s(t)$ at time $t.$ Average velocity is given by $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}.$ Instantaneous velocity is given by $v(a)=s'(a)=\lim_{t\to a}\tfrac{s(t)-s(a)}{t-a}.$
- We may estimate a derivative by using a table of values.

## Key equations

| | |
| :--- | :--- |
| **Difference quotient** | $Q=\tfrac{f(x)-f(a)}{x-a}$ |
| **Difference quotient with increment** $h$ | $Q=\tfrac{f(a+h)-f(a)}{a+h-a}=\tfrac{f(a+h)-f(a)}{h}$ |
| **Slope of tangent line** | $m_{\tan}=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}\qquad m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ |
| **Derivative of** $f(x)$ **at** $a$ | $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}\qquad f'(a)=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ |
| **Average velocity** | $v_{\text{ave}}=\tfrac{s(t)-s(a)}{t-a}$ |
| **Instantaneous velocity** | $v(a)=s'(a)=\lim_{t\to a}\tfrac{s(t)-s(a)}{t-a}$ |

## Key terms

- **derivative** — the slope of the tangent line to a function at a point, calculated by taking the limit of the difference quotient, is the derivative
- **difference quotient** — of a function $f(x)$ at $a$ is given by $\tfrac{f(a+h)-f(a)}{h}$ or $\tfrac{f(x)-f(a)}{x-a}$
- **differentiation** — the process of taking a derivative
- **instantaneous rate of change** — the rate of change of a function at any point along the function $a,$ also called $f'(a),$ or the derivative of the function at $a$

## Practice

### Recognize the meaning of the tangent to a curve at a point

{{< fillin
  question="For $f(x)=x^2+2x+1;$ $x_1=3,$ $x_2=3.5,$ use $Q=\tfrac{f(x)-f(a)}{x-a}$ to find the slope of the secant line between the values $x_1$ and $x_2.$"
  answer="8.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$8.5$"
  hint="Evaluate $f$ at both values, then divide the change in $f$ by the change in $x.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{4}{3x-1};$ $x_1=1,$ $x_2=3,$ use $Q=\tfrac{f(x)-f(a)}{x-a}$ to find the slope of the secant line between the values $x_1$ and $x_2.$"
  answer="-\frac{3}{4}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{3}{4}$"
  hint="Evaluate $f$ at both values, then divide the change in $f$ by the change in $x.$"
>}}

Use the following graph to evaluate $f'(1)$ and $f'(6).$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A graph on a grid from −8 to 8 on both axes, ticks every 2. It is made of two line segments: one from (0, 1) up to (4, 6), and a less steep one from (4, 6) to (8, 8).","xMin":-8.5,"xMax":8.5,"yMin":-8.5,"yMax":8.5,"unit":14,"gridStep":2,"tickLabels":true,"tickStep":2,"polylines":[{"through":[[0,1],[4,6],[8,8]]}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph above to evaluate $f'(1).$"
  answer="1.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$1.25$"
  hint="Near $x=1$ the graph is a straight segment, so its tangent line is the segment itself: find the slope of that segment from two points on it."
>}}

{{< fillin
  question="Use the graph above to evaluate $f'(6).$"
  answer="0.5"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.5$"
  hint="Find the slope of the segment of the graph that contains $x=6$ from two points on it."
>}}

### Calculate the slope of a tangent line

{{< fillin
  question="For $f(x)=x^2+x,$ $a=1,$ use $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ to find the slope of the tangent line $m_{\tan}=f'(a).$"
  answer="3"
  answerForm="decimal"
  answerDisplay="$m_{\tan}=3$"
  hint="Expand $f(1+h)-f(1),$ factor out $h,$ cancel it, and let $h$ approach $0.$"
>}}

{{< fillin
  question="For $f(x)=x^2+x,$ find an equation of the tangent line to $f$ at $x=1.$ Enter the equation in the form $y=mx+b.$"
  answer="y=3x-1"
  answerForm="slope-intercept-form"
  answerDisplay="$y=3x-1$"
  hint="Find the slope $f'(1)$ and the point $(1,f(1)),$ write the point-slope equation, and solve it for $y.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{7}{x},$ $a=3,$ use $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ to find the slope of the tangent line $m_{\tan}=f'(a).$ Enter the exact value."
  answer="-\frac{7}{9}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{7}{9}$"
  hint="Write $\tfrac{7}{3+h}-\tfrac{7}{3}$ over a common denominator before dividing by $h,$ then let $h$ approach $0.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{7}{x},$ find an equation of the tangent line to $f$ at $x=3.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-\frac{7}{9}x+\frac{14}{3}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=\tfrac{-7}{9}x+\tfrac{14}{3}$"
  hint="Use the slope $f'(3)$ and the point $(3,f(3))$ in the point-slope equation, then solve for $y.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{2}{x+3},$ $a=-4,$ use $m_{\tan}=\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ to find the slope of the tangent line $m_{\tan}=f'(a).$"
  answer="-2"
  answerForm="decimal"
  answerDisplay="$m_{\tan}=-2$"
  hint="Write $f(-4+h)-f(-4)$ over a common denominator before dividing by $h,$ then let $h$ approach $0.$"
>}}

{{< fillin
  question="For $f(x)=\tfrac{2}{x+3},$ find an equation of the tangent line to $f$ at $x=-4.$ Enter the equation in the form $y=mx+b.$"
  answer="y=-2x-10"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-2x-10$"
  hint="Use the slope $f'(-4)$ and the point $(-4,f(-4))$ in the point-slope equation, then solve for $y.$"
>}}

### Identify the derivative as the limit of a difference quotient

{{< fillin
  question="For $f(x)=\sqrt{x};$ $x_1=1,$ $x_2=16,$ use $Q=\tfrac{f(x)-f(a)}{x-a}$ to find the slope of the secant line between the values $x_1$ and $x_2.$"
  answer="0.2"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.2$"
  hint="Take $a=x_1$ and $x=x_2$ in the difference quotient."
>}}

{{< fillin
  question="For $f(x)=x^{1/3}+1;$ $x_1=0,$ $x_2=8,$ use $Q=\tfrac{f(x)-f(a)}{x-a}$ to find the slope of the secant line between the values $x_1$ and $x_2.$"
  answer="0.25"
  answerForm="decimal-or-fraction"
  answerDisplay="$0.25$"
  hint="Take $a=x_1$ and $x=x_2$ in the difference quotient; a cube root of $8$ is a whole number."
>}}

{{< fillin
  question="Use the limit definition of derivative to show that the derivative does not exist at $x=0$ for $f(x)=x^{1/3}.$ Find the limit of $\tfrac{f(x)-f(0)}{x-0}$ as $x$ approaches $0$ from the left. Enter a number, $\infty$, or $-\infty$."
  answer="\infty"
  answerDisplay="$\lim_{x\to0^-}\tfrac{x^{1/3}-0}{x-0}=\lim_{x\to0^-}\tfrac{1}{x^{2/3}}=\infty$"
  hint="Simplify the difference quotient to a single power of $x,$ then ask what happens to it as $x$ nears $0$ through negative values."
>}}

{{< fillin
  question="Use the limit definition of derivative to show that the derivative does not exist at $x=1$ for $f(x)=\begin{cases}1,&x<1\\x,&x\ge1\end{cases}.$ Find the limit of $\tfrac{f(x)-f(1)}{x-1}$ as $x$ approaches $1$ from the left. Enter a number, $\infty$, or $-\infty$."
  answer="0"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to1^-}\tfrac{1-1}{x-1}=0$"
  hint="For $x<1$ use the piece of $f$ that holds there, together with $f(1)$ from the piece that holds at $x=1.$"
>}}

{{< fillin
  question="Use the limit definition of derivative to show that the derivative does not exist at $x=1$ for $f(x)=\begin{cases}1,&x<1\\x,&x\ge1\end{cases}.$ Find the limit of $\tfrac{f(x)-f(1)}{x-1}$ as $x$ approaches $1$ from the right. Enter a number, $\infty$, or $-\infty$."
  answer="1"
  answerForm="decimal"
  answerDisplay="$\lim_{x\to1^+}\tfrac{x-1}{x-1}=1$"
  hint="For $x>1$ use the piece of $f$ that holds there, and simplify the quotient before taking the limit."
>}}

### Calculate the derivative of a given function at a point

{{< fillin
  question="For $f(x)=5x+4,$ $a=-1,$ find $f'(a)$ using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$f'(-1)=5$"
  hint="Substitute $f(x)$ and $f(-1)$ into the quotient and factor $x+1$ out of the numerator."
>}}

{{< fillin
  question="For $f(x)=x^2+9x,$ $a=2,$ find $f'(a)$ using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$"
  answer="13"
  answerForm="decimal"
  answerDisplay="$f'(2)=13$"
  hint="Substitute $f(2),$ factor the numerator so that $x-2$ cancels, then evaluate the limit."
>}}

{{< fillin
  question="For $f(x)=\tfrac{1}{x^3},$ $a=1,$ find $f'(a)$ using $f'(a)=\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}.$"
  answer="-3"
  answerForm="decimal"
  answerDisplay="$f'(1)=-3$"
  hint="Combine $\tfrac{1}{x^3}-1$ into one fraction, factor $1-x^3$ as a difference of cubes, and cancel $x-1.$"
>}}

### Describe the velocity as a rate of change

{{< fillin
  question="The position in feet of a race car along a straight track after $t$ seconds is modeled by the function $s(t)=8t^2-\tfrac{1}{16}t^3.$ Find the average velocity of the vehicle over the time interval $[4,4.1]$ to four decimal places. Give the velocity in feet per second."
  answer="61.7244"
  answerForm="decimal"
  answerDisplay="$61.7244$ ft/s"
  hint="Divide the change in position, $s(4.1)-s(4),$ by the length of the interval."
>}}

{{< fillin
  question="The position in feet of a race car along a straight track after $t$ seconds is modeled by the function $s(t)=8t^2-\tfrac{1}{16}t^3.$ Find the average velocity of the vehicle over the time interval $[4,4.0001]$ to four decimal places. Give the velocity in feet per second."
  answer="61.0007"
  answerForm="decimal"
  answerDisplay="$61.0007$ ft/s"
  hint="Divide the change in position, $s(4.0001)-s(4),$ by the length of the interval, keeping enough digits to round to four places."
>}}

{{< fillin
  question="The position in feet of a race car along a straight track after $t$ seconds is modeled by the function $s(t)=8t^2-\tfrac{1}{16}t^3.$ Use the average velocities over the intervals $[4,4.1],$ $[4,4.01],$ $[4,4.001],$ and $[4,4.0001]$ to draw a conclusion about the instantaneous velocity of the vehicle at $t=4$ seconds. Give the velocity in feet per second."
  answer="61"
  answerForm="decimal"
  answerDisplay="$61$ ft/s"
  hint="Compute the four average velocities and see what value they approach as the interval shrinks."
>}}

{{< fillin
  question="Suppose that $N(x)$ computes the number of gallons of gas used by a vehicle traveling $x$ miles. Suppose the vehicle gets $30$ mpg. Find a mathematical expression for $N(x).$"
  answer="\frac{x}{30}"
  answerDisplay="$N(x)=\tfrac{x}{30}$"
  hint="Each gallon carries the vehicle a fixed number of miles; divide the distance by that number."
>}}

{{< fillin
  question="Suppose that $N(x)$ computes the number of gallons of gas used by a vehicle traveling $x$ miles. Suppose the vehicle gets $30$ mpg. What is $N'(100)?$ Enter the exact value."
  answer="\frac{1}{30}"
  answerForm="decimal-or-fraction"
  answerDisplay="$N'(100)=\tfrac{1}{30}$"
  hint="Write $N(x)$ first; it is a linear function, so its derivative at any point is its slope."
>}}

{{< multiplechoice
  question="Suppose that $N(x)$ computes the number of gallons of gas used by a vehicle traveling $x$ miles. Suppose the vehicle gets $30$ mpg. Explain the physical meaning of $N'(100).$"
  answer="the rate of gas consumption, in gallons per mile, that the vehicle is achieving after having traveled $100$ miles"
  hint="Check what $N$ measures and what $x$ measures, and decide whether $N'(100)$ is an amount of gas, a rate in gallons per mile, or a rate in miles per gallon."
>}}
the number of gallons of gas the vehicle has used after having traveled $100$ miles
the rate of gas consumption, in gallons per mile, that the vehicle is achieving after having traveled $100$ miles
the number of miles per gallon that the vehicle is achieving after having traveled $100$ miles
{{< /multiplechoice >}}

### Explain the difference between average velocity and instantaneous velocity

{{< fillin
  question="An object is moving along a straight line with position function $s(t)=\tfrac{1}{3}t+5,$ where $t$ is in seconds and $s$ is in meters. Find the simplified expression for the average velocity from $t=2$ to $t=2+h.$"
  answer="\frac{1}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{3}$"
  hint="Write $\tfrac{s(2+h)-s(2)}{h}$ and simplify the numerator before dividing by $h.$"
>}}

{{< fillin
  question="An object is moving along a straight line with position function $s(t)=2t^3+3,$ where $t$ is in seconds and $s$ is in meters. Find the simplified expression for the average velocity from $t=2$ to $t=2+h.$"
  answer="2(h^2+6h+12)"
  answerForm="polynomial"
  answerDisplay="$2(h^2+6h+12)$"
  hint="Expand $(2+h)^3$ in $\tfrac{s(2+h)-s(2)}{h},$ cancel the constant terms, and divide every remaining term by $h.$"
>}}

{{< fillin
  question="An object is moving along a straight line with position function $s(t)=2t^3+3,$ where $t$ is in seconds and $s$ is in meters. Find the average velocity between $t=2$ and $t=2+h,$ where $h=0.1.$ Give the velocity in meters per second."
  answer="25.22"
  answerForm="decimal-or-fraction"
  answerDisplay="$25.22$ m/s"
  hint="Evaluate the simplified average-velocity expression in $h,$ or compute $\tfrac{s(2.1)-s(2)}{0.1}$ directly."
>}}

{{< fillin
  question="An object is moving along a straight line with position function $s(t)=2t^3+3,$ where $t$ is in seconds and $s$ is in meters. Use the simplified expression for the average velocity from $t=2$ to $t=2+h$ to estimate the instantaneous velocity at $t=2$ seconds. Give the velocity in meters per second."
  answer="24"
  answerForm="decimal"
  answerDisplay="$24$ m/s"
  hint="Let $h$ approach $0$ in the simplified expression for the average velocity."
>}}

### Estimate the derivative from a table of values

For $f(x)=10e^{0.5x}$ and the point $P(0,10),$ the table below lists values of $x$ approaching $0$ from the left. Each entry (i)–(vi) is the slope $m_{PQ}$ of the secant line through $P$ and the point $Q(x,f(x)).$

| $x$ | Slope $m_{PQ}$ |
| :--- | :--- |
| $-0.1$ | (i) |
| $-0.01$ | (ii) |
| $-0.001$ | (iii) |
| $-0.0001$ | (iv) |
| $-0.00001$ | (v) |
| $-0.000001$ | (vi) |

{{< fillin
  question="For $f(x)=10e^{0.5x}$ and $P(0,10),$ find the slope of the secant line $PQ$ for the point $Q(x,f(x))$ with $x=-0.1,$ entry (i) of the table above. Round to $4$ decimal places."
  answer="4.8771"
  answerForm="decimal"
  answerDisplay="$4.8771$"
  hint="Evaluate $\tfrac{f(x)-10}{x-0}$ at $x=-0.1$ with a calculator."
>}}

{{< fillin
  question="For $f(x)=10e^{0.5x}$ and $P(0,10),$ find the slope of the secant line $PQ$ for the point $Q(x,f(x))$ with $x=-0.01,$ entry (ii) of the table above. Round to $4$ decimal places."
  answer="4.9875"
  answerForm="decimal"
  answerDisplay="$4.9875$"
  hint="Evaluate $\tfrac{f(x)-10}{x-0}$ at $x=-0.01$ with a calculator."
>}}

{{< fillin
  question="For $f(x)=10e^{0.5x}$ and $P(0,10),$ use the slopes of the secant lines in the table above to estimate the value of the slope of the tangent line at $P.$"
  answer="5"
  answerForm="decimal"
  answerDisplay="$m_{\tan}=5$"
  hint="Fill in all six entries and see what value the slopes approach as $x$ approaches $0.$"
>}}

{{< fillin
  question="For $f(x)=10e^{0.5x},$ use the estimated slope of the tangent line at $P(0,10)$ to find an equation of the tangent line to $f$ at point $P.$ Enter the equation in the form $y=mx+b.$"
  answer="y=5x+10"
  answerForm="slope-intercept-form"
  answerDisplay="$y=5x+10$"
  hint="Use the estimated slope and the point $P$ in the point-slope equation, then solve for $y.$"
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.1: Defining the Derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window, in one color; the curves $y=f(x)$ of the two secant-and-tangent figures and the position curve $y=s(t)$ are fitted to polynomials read off the source art, and the formulas the source prints under the panels of the secant and tangent figures are set in the captions. In the four-panel figure on $\sqrt{x},$ the arrows that lead from each box to the enlarged panel and the axis-break mark of the last panel are not drawn, and the height that the source labels $s(t)$ beside the vertical axis of the position figure is labeled $s(0)$ and stands at a tick mark (a note marks it). The spring figure is redrawn from a sampled coil. The photographs of Newton and Leibniz, with the clause that points to them, and of the sports car in the chapter-opener example are omitted. The figures are drawn in one color, so the tangent and secant lines that the source names by color (“shown in green”, “shown in red”) are named by their labels or by where they touch the curve. In the example on the rate of change of temperature, one line of the derivation is given a reason where the source prints its limit a second time (a note marks it). Equation numbers are dropped, and each reference to a numbered equation writes the equation out; cross-references to numbered figures, tables, and examples are reworded to point to them in place. Each checkpoint is an interactive component; the checkpoint that repeats the example Estimating a Derivative, whose estimate $f'(3)=6$ the example prints, is replaced by end-of-section exercise 31 on the same skill, with its table printed and only the estimate of the tangent slope asked; the hint of the checkpoint on $f(x)=x^2+3x+2$ names the examples Finding a Derivative and Revisiting the Derivative as its guides, where the source names the examples Finding the Equation of a Tangent Line and Estimating a Derivative; and the coffee-shop checkpoint asks for $P'(3.25)$ and then for the decision as a choice. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: each lettered part is its own item, a part that uses the answer of an earlier part restates that part’s given data, a velocity is entered in the unit the stem names, the table exercise asks two of its entries and then the estimate, and the exercises that ask to show that a derivative does not exist ask for the one-sided limits of the difference quotient that the printed solution computes.</small>
