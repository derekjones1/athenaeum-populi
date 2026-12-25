---
title: Inverse Functions
description: >-
  Inverse functions and the condition for one to exist, one-to-one functions
  and the horizontal line test, finding and graphing an inverse, restricting
  a domain, and the inverse trigonometric functions — adapted from OpenStax
  Calculus Volume 1, Section 1.4.
source_section: "1.4"
weight: 4
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Determine the conditions for when a function has an inverse.
- Use the horizontal line test to recognize when a function is one-to-one.
- Find the inverse of a given function.
- Draw the graph of an inverse function.
- Evaluate inverse trigonometric functions.
{{< /callout >}}

An inverse function reverses the operation done by a particular function. In other words, whatever a function does, the inverse function undoes it. In this section, we define an inverse function formally and state the necessary conditions for an inverse function to exist. We examine how to find an inverse function and study the relationship between the graph of a function and the graph of its inverse. Then we apply these ideas to define and discuss properties of the inverse trigonometric functions.

## Existence of an Inverse Function

We begin with an example. Given a function $f$ and an output $y=f(x),$ we are often interested in finding what value or values $x$ were mapped to $y$ by $f.$ For example, consider the function $f(x)=x^3+4.$ Since any output $y=x^3+4,$ we can solve this equation for $x$ to find that the input is $x=\sqrt[3]{y-4}.$ This equation defines $x$ as a function of $y.$ Denoting this function as $f^{-1},$ and writing $x=f^{-1}(y)=\sqrt[3]{y-4},$ we see that for any $x$ in the domain of $f,$ $f^{-1}(f(x))=f^{-1}(x^3+4)=x.$ Thus, this new function, $f^{-1},$ “undid” what the original function $f$ did. A function with this property is called the inverse function of the original function.

{{< callout type="info" >}}
**Definition.** Given a function $f$ with domain $D$ and range $R,$ its **inverse function** (if it exists) is the function $f^{-1}$ with domain $R$ and range $D$ such that $f^{-1}(y)=x$ if $f(x)=y.$ In other words, for a function $f$ and its inverse $f^{-1},$

$$f^{-1}(f(x))=x\ \text{for all}\ x\ \text{in}\ D,\ \text{and}\ f(f^{-1}(y))=y\ \text{for all}\ y\ \text{in}\ R.$$
{{< /callout >}}

Note that $f^{-1}$ is read as “f inverse.” Here, the $-1$ is not used as an exponent and $f^{-1}(x)\ne1/f(x).$ The figure below shows the relationship between the domain and range of $f$ and the domain and range of $f^{-1}.$

<div class="ap-figure">
<svg data-pictorial role="img" aria-label="Two rounded boxes side by side. The left box holds x; above it is the label Domain of f and below it Range of f inverse. The right box holds y; above it is the label Range of f and below it Domain of f inverse. An arrow labeled f curves along the bottom from the left box to the right box, and an arrow labeled f inverse curves along the top from the right box back to the left box." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 176" width="380" height="176" font-family="Helvetica, Arial, sans-serif">
  <rect x="60" y="58" width="60" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="260" y="58" width="60" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="90" y="93" font-size="14" fill="currentColor" text-anchor="middle" font-style="italic">x</text>
  <text x="290" y="93" font-size="14" fill="currentColor" text-anchor="middle" font-style="italic">y</text>
  <text x="90" y="44" font-size="12" fill="currentColor" text-anchor="middle">Domain of&#160;<tspan font-style="italic">f</tspan></text>
  <text x="290" y="44" font-size="12" fill="currentColor" text-anchor="middle">Range of&#160;<tspan font-style="italic">f</tspan></text>
  <text x="90" y="146" font-size="12" fill="currentColor" text-anchor="middle">Range of&#160;<tspan font-style="italic">f</tspan><tspan font-size="9" dy="-5">−1</tspan></text>
  <text x="290" y="146" font-size="12" fill="currentColor" text-anchor="middle">Domain of&#160;<tspan font-style="italic">f</tspan><tspan font-size="9" dy="-5">−1</tspan></text>
  <path d="M 268 64 Q 190 4 120.5 66.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="113,73 118.6,62.3 124.8,69.4" fill="currentColor"/>
  <path d="M 112 112 Q 190 172 259.5 109.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="267,103 261.4,113.7 255.2,106.6" fill="currentColor"/>
  <text x="190" y="26" font-size="13" fill="currentColor" text-anchor="middle" font-style="italic">f<tspan font-size="9" dy="-5" font-style="normal">−1</tspan></text>
  <text x="190" y="128" font-size="13" fill="currentColor" text-anchor="middle" font-style="italic">f</text>
</svg>
</div>

*Given a function $f$ and its inverse $f^{-1},$ $f^{-1}(y)=x$ if and only if $f(x)=y.$ The range of $f$ becomes the domain of $f^{-1}$ and the domain of $f$ becomes the range of $f^{-1}.$*

Recall that a function has exactly one output for each input. Therefore, to define an inverse function, we need to map each input to exactly one output. For example, let’s try to find the inverse function for $f(x)=x^2.$ Solving the equation $y=x^2$ for $x,$ we arrive at the equation $x=\pm\sqrt{y}.$ This equation does not describe $x$ as a function of $y$ because there are two solutions to this equation for every $y>0.$ The problem with trying to find an inverse function for $f(x)=x^2$ is that two inputs are sent to the same output for each output $y>0.$ The function $f(x)=x^3+4$ discussed earlier did not have this problem. For that function, each input was sent to a different output. A function that sends each input to a *different* output is called a one-to-one function.

{{< callout type="info" >}}
**Definition.** We say $f$ is a **one-to-one function** if $f(x_1)\ne f(x_2)$ when $x_1\ne x_2.$
{{< /callout >}}

One way to determine whether a function is one-to-one is by looking at its graph. If a function is one-to-one, then no two inputs can be sent to the same output. Therefore, if we draw a horizontal line anywhere in the $xy$-plane, according to the **horizontal line test**, it cannot intersect the graph more than once. We note that the horizontal line test is different from the vertical line test. The vertical line test determines whether a graph is the graph of a function. The horizontal line test determines whether a function is one-to-one (see the figure below).

{{< callout type="info" >}}
**Rule: Horizontal Line Test.** A function $f$ is one-to-one if and only if every horizontal line intersects the graph of $f$ no more than once.
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the parabola f(x) = x², opening upward from its vertex at the origin, crossed by two horizontal lines at heights 1.5 and 2.5; each line meets the parabola at two points, marked with dots.","caption":"(a)","xMin":-3,"xMax":3,"yMin":-3.4,"yMax":4.4,"unit":26,"grid":false,"tickLabels":"y","quadratics":[{"a":1,"from":-2.07,"to":2.07,"arrows":false}],"segments":[{"from":[-2.6,2.5],"to":[2.6,2.5]},{"from":[-2.6,1.5],"to":[2.6,1.5]}],"points":[{"at":[-1.5811,2.5]},{"at":[1.5811,2.5]},{"at":[-1.2247,1.5]},{"at":[1.2247,1.5]}],"texts":[{"at":[2.2,4],"text":"f(x) = x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the cubic f(x) = x³, rising from the lower left through the origin to the upper right, crossed by three horizontal lines at heights 2.5, 1.5, and −2; each line meets the curve at exactly one point, marked with a dot.","caption":"(b)","xMin":-3,"xMax":3,"yMin":-3.4,"yMax":4.4,"unit":26,"grid":false,"tickLabels":"y","cubics":[{"a":1,"from":-1.5,"to":1.61,"arrows":false}],"segments":[{"from":[-2.6,2.5],"to":[2.6,2.5]},{"from":[-2.6,1.5],"to":[2.6,1.5]},{"from":[-2.6,-2],"to":[2.6,-2]}],"points":[{"at":[1.3572,2.5]},{"at":[1.1447,1.5]},{"at":[-1.2599,-2]}],"texts":[{"at":[1.8,4],"text":"f(x) = x³","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a) The function $f(x)=x^2$ is not one-to-one because it fails the horizontal line test. (b) The function $f(x)=x^3$ is one-to-one because it passes the horizontal line test.*

### Example: Determining Whether a Function Is One-to-One

For each of the following functions, use the horizontal line test to determine whether it is one-to-one.

a.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph a: a staircase of ten horizontal steps, each one unit long. Each step starts with a closed dot and ends with an open dot: the first runs from (0, 0) to (1, 0), the second from (1, 1) to (2, 1), and so on, each one unit higher than the last, up to the tenth from (9, 9) to (10, 9).","xMin":-3,"xMax":11,"yMin":-3,"yMax":11,"unit":20,"grid":false,"tickLabels":true,"tickStep":2,"segments":[{"from":[0,0],"to":[1,0]},{"from":[1,1],"to":[2,1]},{"from":[2,2],"to":[3,2]},{"from":[3,3],"to":[4,3]},{"from":[4,4],"to":[5,4]},{"from":[5,5],"to":[6,5]},{"from":[6,6],"to":[7,6]},{"from":[7,7],"to":[8,7]},{"from":[8,8],"to":[9,8]},{"from":[9,9],"to":[10,9]}],"points":[{"at":[0,0]},{"at":[1,0],"open":true},{"at":[1,1]},{"at":[2,1],"open":true},{"at":[2,2]},{"at":[3,2],"open":true},{"at":[3,3]},{"at":[4,3],"open":true},{"at":[4,4]},{"at":[5,4],"open":true},{"at":[5,5]},{"at":[6,5],"open":true},{"at":[6,6]},{"at":[7,6],"open":true},{"at":[7,7]},{"at":[8,7],"open":true},{"at":[8,8]},{"at":[9,8],"open":true},{"at":[9,9]},{"at":[10,9],"open":true}]}
{{< /apfigure >}}

b.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Graph b: the graph of f(x) = 1/x. In the first quadrant it falls from high beside the y-axis toward the x-axis; in the third quadrant it falls from just below the x-axis down along the y-axis. It touches neither axis.","xMin":-3,"xMax":6,"yMin":-3,"yMax":6,"unit":24,"grid":false,"tickLabels":"y","xMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}],"rationals":[{"num":[1],"den":[0,1],"from":-3,"to":6,"arrows":false}],"texts":[{"at":[2,4],"text":"f(x) = 1/x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

**Solution**

a. Since the horizontal line $y=n$ for any integer $n\ge0$ intersects the graph more than once, this function is not one-to-one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The same staircase of ten steps from (0, 0) to (10, 9), with two horizontal lines added at heights 2 and 6; each line lies along a whole step of the graph.","xMin":-3,"xMax":11,"yMin":-3,"yMax":11,"unit":20,"grid":false,"tickLabels":true,"tickStep":2,"segments":[{"from":[0,0],"to":[1,0]},{"from":[1,1],"to":[2,1]},{"from":[2,2],"to":[3,2]},{"from":[3,3],"to":[4,3]},{"from":[4,4],"to":[5,4]},{"from":[5,5],"to":[6,5]},{"from":[6,6],"to":[7,6]},{"from":[7,7],"to":[8,7]},{"from":[8,8],"to":[9,8]},{"from":[9,9],"to":[10,9]},{"from":[-3,2],"to":[11,2]},{"from":[-3,6],"to":[11,6]}],"points":[{"at":[0,0]},{"at":[1,0],"open":true},{"at":[1,1]},{"at":[2,1],"open":true},{"at":[2,2]},{"at":[3,2],"open":true},{"at":[3,3]},{"at":[4,3],"open":true},{"at":[4,4]},{"at":[5,4],"open":true},{"at":[5,5]},{"at":[6,5],"open":true},{"at":[6,6]},{"at":[7,6],"open":true},{"at":[7,7]},{"at":[8,7],"open":true},{"at":[8,8]},{"at":[9,8],"open":true},{"at":[9,9]},{"at":[10,9],"open":true}]}
{{< /apfigure >}}

b. Since every horizontal line intersects the graph once (at most), this function is one-to-one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 1/x with three horizontal lines added, at heights 3, 0.5, and −1.5. Each line meets the graph at one point, marked with a dot: (1/3, 3), (2, 0.5), and (−2/3, −1.5).","xMin":-3,"xMax":6,"yMin":-3,"yMax":6,"unit":24,"grid":false,"tickLabels":"y","xMarks":[{"at":-2},{"at":-1},{"at":1},{"at":2},{"at":3},{"at":4},{"at":5}],"rationals":[{"num":[1],"den":[0,1],"from":-3,"to":6,"arrows":false}],"segments":[{"from":[-3,3],"to":[5.6,3]},{"from":[-3,0.5],"to":[5.6,0.5]},{"from":[-3,-1.5],"to":[5.6,-1.5]}],"points":[{"at":[0.3333,3]},{"at":[2,0.5]},{"at":[-0.6667,-1.5]}],"texts":[{"at":[2,4],"text":"f(x) = 1/x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − x: a curve rising from the lower left, crossing the x-axis at −1, turning down to cross at the origin, dipping below the axis, and rising again through x = 1 to the upper right.","xMin":-3,"xMax":4,"yMin":-4,"yMax":5,"unit":24,"grid":false,"tickLabels":true,"cubics":[{"a":1,"c":-1,"from":-1.75,"to":1.8,"arrows":false}],"texts":[{"at":[0.9,4.6],"text":"f(x) = x³ − x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Is the function $f$ graphed above one-to-one?"
  answer="no"
  hint="Use the horizontal line test."
>}}
yes
no
{{< /multiplechoice >}}

## Finding a Function’s Inverse

We can now consider one-to-one functions and show how to find their inverses. Recall that a function maps elements in the domain of $f$ to elements in the range of $f.$ The inverse function maps each element from the range of $f$ back to its corresponding element from the domain of $f.$ Therefore, to find the inverse function of a one-to-one function $f,$ given any $y$ in the range of $f,$ we need to determine which $x$ in the domain of $f$ satisfies $f(x)=y.$ Since $f$ is one-to-one, there is exactly one such value $x.$ We can find that value $x$ by solving the equation $f(x)=y$ for $x.$ Doing so, we are able to write $x$ as a function of $y$ where the domain of this function is the range of $f$ and the range of this new function is the domain of $f.$ Consequently, this function is the inverse of $f,$ and we write $x=f^{-1}(y).$ Since we typically use the variable $x$ to denote the independent variable and $y$ to denote the dependent variable, we often interchange the roles of $x$ and $y,$ and write $y=f^{-1}(x).$ Representing the inverse function in this way is also helpful later when we graph a function $f$ and its inverse $f^{-1}$ on the same axes.

{{< callout type="info" >}}
**Problem-Solving Strategy: Finding an Inverse Function**

1. Solve the equation $y=f(x)$ for $x.$
2. Interchange the variables $x$ and $y$ and write $y=f^{-1}(x).$
{{< /callout >}}

### Example: Finding an Inverse Function

Find the inverse for the function $f(x)=3x-4.$ State the domain and range of the inverse function. Verify that $f^{-1}(f(x))=x.$

**Solution**

Follow the steps outlined in the strategy.

Step 1. If $y=3x-4,$ then $3x=y+4$ and $x=\tfrac{1}{3}y+\tfrac{4}{3}.$

Step 2. Rewrite as $y=\tfrac{1}{3}x+\tfrac{4}{3}$ and let $y=f^{-1}(x).$

Therefore, $f^{-1}(x)=\tfrac{1}{3}x+\tfrac{4}{3}.$

Since the domain of $f$ is $(-\infty,\infty),$ the range of $f^{-1}$ is $(-\infty,\infty).$ Since the range of $f$ is $(-\infty,\infty),$ the domain of $f^{-1}$ is $(-\infty,\infty).$

You can verify that $f^{-1}(f(x))=x$ by writing

$$f^{-1}(f(x))=f^{-1}(3x-4)=\tfrac{1}{3}(3x-4)+\tfrac{4}{3}=x-\tfrac{4}{3}+\tfrac{4}{3}=x.$$

Note that for $f^{-1}(x)$ to be the inverse of $f(x),$ both $f^{-1}(f(x))=x$ and $f(f^{-1}(x))=x$ for all *x* in the domain of the inside function.

{{< fillin
  question="Find the inverse of the function $f(x)=3x/(x-2).$"
  answer="\frac{2x}{x-3}"
  answerDisplay="$f^{-1}(x)=\tfrac{2x}{x-3}$"
  hint="Use the Problem-Solving Strategy for finding inverse functions."
>}}

{{< fillin
  question="For the function $f(x)=3x/(x-2),$ state the domain of the inverse function. Enter the domain in interval notation."
  answer="(-\infty,3)\cup(3,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,3)\cup(3,\infty)$"
  hint="The domain of $f^{-1}$ is the range of $f;$ look for the one output value that $\tfrac{3x}{x-2}$ never takes."
>}}

{{< fillin
  question="For the function $f(x)=3x/(x-2),$ state the range of the inverse function. Enter the range in interval notation."
  answer="(-\infty,2)\cup(2,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,2)\cup(2,\infty)$"
  hint="The range of $f^{-1}$ is the domain of $f.$"
>}}

## Graphing Inverse Functions

Let’s consider the relationship between the graph of a function $f$ and the graph of its inverse. Consider the graph of $f$ shown in the figure below and a point $(a,b)$ on the graph. Since $b=f(a),$ then $f^{-1}(b)=a.$ Therefore, when we graph $f^{-1},$ the point $(b,a)$ is on the graph. As a result, the graph of $f^{-1}$ is a reflection of the graph of $f$ about the line $y=x.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of an increasing function y = f(x), nearly flat far to the left and rising more and more steeply to the right; a marked point (a, b) lies on it in the first quadrant, with a marked on the x-axis and b on the y-axis.","caption":"(a)","xMin":-7.5,"xMax":7.5,"yMin":-7.5,"yMax":7.5,"unit":16,"grid":false,"tickLabels":false,"curves":[{"kind":"exp","a":2,"b":1.462285,"h":0,"k":-5,"from":-6.8,"to":4.85,"arrows":false}],"points":[{"at":[3.2,1.7473],"label":"(\\mathit{a}, \\mathit{b})","labelSide":"se"}],"xMarks":[{"at":3.2,"label":"a"}],"texts":[{"at":[4.8,4.6],"text":"y = f(x)","italic":true,"anchor":"start"}],"yMarks":[{"at":1.7473,"label":"b"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the same graph of y = f(x) with its point (a, b), the dashed line y = x, and the graph of y = f⁻¹(x), which rises steeply at the left and then more and more slowly; the point (b, a) lies on it. The two graphs are mirror images across the dashed line and cross each other on it twice. Positions a and b are marked on both axes.","caption":"(b)","xMin":-7.5,"xMax":7.5,"yMin":-7.5,"yMax":7.5,"unit":16,"grid":false,"tickLabels":false,"curves":[{"kind":"exp","a":2,"b":1.462285,"h":0,"k":-5,"from":-6.8,"to":4.85,"arrows":false},{"kind":"log","a":2.631579,"b":2.718281828459045,"h":-5,"k":-1.824072,"from":-4.8601,"to":6.9,"arrows":false}],"segments":[{"from":[-7,-7],"to":[6.6,6.6],"dashed":true}],"points":[{"at":[3.2,1.7473],"label":"(\\mathit{a}, \\mathit{b})","labelSide":"se"},{"at":[1.7473,3.2],"label":"(\\mathit{b}, \\mathit{a})","labelSide":"n","labelNudge":[4,-4]}],"xMarks":[{"at":1.7473,"label":"b"},{"at":3.2,"label":"a"}],"yMarks":[{"at":1.7473,"label":"b"},{"at":3.2,"label":"a"}],"texts":[{"at":[6.9,7],"text":"y = x","italic":true,"anchor":"start"},{"at":[4.6,2.2],"text":"y = f(x)","italic":true,"anchor":"start"},{"at":[-2.2,1.2],"text":"y = f⁻¹(x)","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*(a) The graph of this function $f$ shows point $(a,b)$ on the graph of $f.$ (b) Since $(a,b)$ is on the graph of $f,$ the point $(b,a)$ is on the graph of $f^{-1}.$ The graph of $f^{-1}$ is a reflection of the graph of $f$ about the line $y=x.$*

### Example: Sketching Graphs of Inverse Functions

For the graph of $f$ in the following image, sketch a graph of $f^{-1}$ by sketching the line $y=x$ and using symmetry. Identify the domain and range of $f^{-1}.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(x + 2): it starts at (−2, 0) and rises, more and more slowly, through about (0, 1.4) and (2, 2) to the right.","xMin":-2.5,"xMax":5.3,"yMin":-2.3,"yMax":6,"unit":28,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","h":-2,"from":-2,"to":4.9,"arrows":false}],"texts":[{"at":[1.8,3.1],"text":"f(x) = √(x + 2)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

**Solution**

Reflect the graph about the line $y=x.$ The domain of $f^{-1}$ is $[0,\infty).$ The range of $f^{-1}$ is $[-2,\infty).$ By using the preceding strategy for finding inverse functions, we can verify that the inverse function is $f^{-1}(x)=x^2-2,$ as shown in the graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = √(x + 2), starting at (−2, 0), together with the graph of f⁻¹(x) = x² − 2, which starts at (0, −2) and rises steeply, and the dashed line y = x. The two graphs are mirror images across the dashed line and meet on it at (2, 2).","xMin":-2.5,"xMax":5.3,"yMin":-2.3,"yMax":6,"unit":28,"grid":false,"tickLabels":true,"curves":[{"kind":"sqrt","h":-2,"from":-2,"to":4.9,"arrows":false}],"quadratics":[{"a":1,"c":-2,"from":0,"to":2.66,"arrows":false}],"segments":[{"from":[-2,-2],"to":[5,5],"dashed":true}],"texts":[{"at":[2.66,5.65],"text":"f⁻¹(x) = x² − 2","italic":true,"anchor":"middle"},{"at":[2.9,1.65],"text":"f(x) = √(x + 2)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Sketch the graph of $f(x)=2x+3$ and the graph of its inverse using the symmetry property of inverse functions. Which graph shows $f,$ the line $y=x,$ and the graph of $f^{-1}$?"
  mode="graph"
  answerIndex="0"
  hint="The graphs are symmetric about the line $y=x.$"
>}}
{"ariaLabel":"The line f(x) = 2x + 3, the dashed line y = x, and a second line rising gently from (−4, −3.5) through (0, −1.5) and (3, 0) to (5, 1).","xMin":-4,"xMax":5,"yMin":-4,"yMax":5,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-3.5,-4],"to":[1,5]},{"from":[-4,-4],"to":[5,5],"dashed":true},{"from":[-4,-3.5],"to":[5,1]}],"texts":[{"at":[1.3,4.5],"text":"f","italic":true,"anchor":"start"},{"at":[5.15,5],"text":"y = x","italic":true,"anchor":"start"}]}
===OPT===
{"ariaLabel":"The line f(x) = 2x + 3, the dashed line y = x, and a second line rising gently from (−4, −0.5) through (−3, 0) and (0, 1.5) to (5, 4).","xMin":-4,"xMax":5,"yMin":-4,"yMax":5,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-3.5,-4],"to":[1,5]},{"from":[-4,-4],"to":[5,5],"dashed":true},{"from":[-4,-0.5],"to":[5,4]}],"texts":[{"at":[1.3,4.5],"text":"f","italic":true,"anchor":"start"},{"at":[5.15,5],"text":"y = x","italic":true,"anchor":"start"}]}
===OPT===
{"ariaLabel":"The line f(x) = 2x + 3, the dashed line y = x, and a second line falling steeply from (−1, 5) through (0, 3) and (1.5, 0) to (3.5, −4).","xMin":-4,"xMax":5,"yMin":-4,"yMax":5,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-3.5,-4],"to":[1,5]},{"from":[-4,-4],"to":[5,5],"dashed":true},{"from":[-1,5],"to":[3.5,-4]}],"texts":[{"at":[1.3,4.5],"text":"f","italic":true,"anchor":"start"},{"at":[5.15,5],"text":"y = x","italic":true,"anchor":"start"}]}
===OPT===
{"ariaLabel":"The line f(x) = 2x + 3, the dashed line y = x, and a second line falling steeply from (−4, 5) through (−1.5, 0) and (0, −3) to (0.5, −4).","xMin":-4,"xMax":5,"yMin":-4,"yMax":5,"unit":24,"grid":false,"tickLabels":true,"segments":[{"from":[-3.5,-4],"to":[1,5]},{"from":[-4,-4],"to":[5,5],"dashed":true},{"from":[-4,5],"to":[0.5,-4]}],"texts":[{"at":[1.3,4.5],"text":"f","italic":true,"anchor":"start"},{"at":[5.15,5],"text":"y = x","italic":true,"anchor":"start"}]}
{{< /multiplechoice >}}

## Restricting Domains

As we have seen, $f(x)=x^2$ does not have an inverse function because it is not one-to-one. However, we can choose a subset of the domain of $f$ such that the function is one-to-one. This subset is called a **restricted domain**. By restricting the domain of $f,$ we can define a new function $g$ such that the domain of $g$ is the restricted domain of $f$ and $g(x)=f(x)$ for all $x$ in the domain of $g.$ Then we can define an inverse function for $g$ on that domain. For example, since $f(x)=x^2$ is one-to-one on the interval $[0,\infty),$ we can define a new function $g$ such that the domain of $g$ is $[0,\infty)$ and $g(x)=x^2$ for all $x$ in its domain. Since $g$ is a one-to-one function, it has an inverse function, given by the formula $g^{-1}(x)=\sqrt{x}.$ On the other hand, the function $f(x)=x^2$ is also one-to-one on the domain $(-\infty,0].$ Therefore, we could also define a new function $h$ such that the domain of $h$ is $(-\infty,0]$ and $h(x)=x^2$ for all $x$ in the domain of $h.$ Then $h$ is a one-to-one function and must also have an inverse. Its inverse is given by the formula $h^{-1}(x)=-\sqrt{x}$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): the graph of g(x) = x² for x ≥ 0, rising steeply from the origin, and the graph of g⁻¹(x) = √x, rising more and more slowly from the origin, with the dashed line y = x between them; the two graphs are mirror images across it.","caption":"(a)","xMin":-2.4,"xMax":5.4,"yMin":-2.8,"yMax":5.9,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":0,"to":2.236,"arrows":false}],"curves":[{"kind":"sqrt","from":0,"to":5,"arrows":false}],"segments":[{"from":[0,0],"to":[5,5],"dashed":true}],"texts":[{"at":[1.6,5.55],"text":"g(x) = x²","italic":true,"anchor":"start"},{"at":[2.5,0.9],"text":"g⁻¹(x) = √x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): the graph of h(x) = x² for x ≤ 0, falling to the origin from the upper left, and the graph of h⁻¹(x) = −√x, falling more and more slowly from the origin into the fourth quadrant, with the dashed line y = x.","caption":"(b)","xMin":-2.4,"xMax":5.4,"yMin":-2.8,"yMax":5.9,"unit":26,"grid":false,"tickLabels":true,"quadratics":[{"a":1,"from":-2.236,"to":0,"arrows":false}],"curves":[{"kind":"sqrt","a":-1,"from":0,"to":4,"arrows":false}],"segments":[{"from":[0,0],"to":[5,5],"dashed":true}],"texts":[{"at":[-2,2.6],"text":"h(x) = x²","italic":true,"anchor":"end"},{"at":[1,-2.45],"text":"h⁻¹(x) = −√x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a) For $g(x)=x^2$ restricted to $[0,\infty),$ $g^{-1}(x)=\sqrt{x}.$ (b) For $h(x)=x^2$ restricted to $(-\infty,0],$ $h^{-1}(x)=-\sqrt{x}.$*

### Example: Restricting the Domain

Consider the function $f(x)=(x+1)^2.$

a. Sketch the graph of $f$ and use the horizontal line test to show that $f$ is not one-to-one.

b. Show that $f$ is one-to-one on the restricted domain $[-1,\infty).$ Determine the domain and range for the inverse of $f$ on this restricted domain and find a formula for $f^{-1}.$

**Solution**

a. The graph of $f$ is the graph of $y=x^2$ shifted left 1 unit. Since there exists a horizontal line intersecting the graph more than once, $f$ is not one-to-one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The parabola f(x) = (x + 1)², opening upward from its vertex at (−1, 0) and crossing the y-axis at 1, with a dashed horizontal line at height 5 that crosses it at two points.","xMin":-6,"xMax":6,"yMin":-2,"yMax":10.5,"xUnit":16,"yUnit":16,"grid":false,"tickLabels":true,"tickStep":2,"quadratics":[{"a":1,"b":2,"c":1,"from":-4.16,"to":2.16,"arrows":false}],"segments":[{"from":[-5.8,5],"to":[5.8,5],"dashed":true}],"texts":[{"at":[2.5,10],"text":"f(x) = (x + 1)²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

b. On the interval $[-1,\infty),$ $f$ is one-to-one.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The right half of the parabola f(x) = (x + 1)², starting at its vertex (−1, 0) and rising through (0, 1) to the upper right.","xMin":-6,"xMax":6,"yMin":-2,"yMax":10.5,"xUnit":16,"yUnit":16,"grid":false,"tickLabels":true,"tickStep":2,"quadratics":[{"a":1,"b":2,"c":1,"from":-1,"to":2.16,"arrows":false}],"texts":[{"at":[2.5,10],"text":"f(x) = (x + 1)²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

The domain and range of $f^{-1}$ are given by the range and domain of $f,$ respectively. Therefore, the domain of $f^{-1}$ is $[0,\infty)$ and the range of $f^{-1}$ is $[-1,\infty).$ To find a formula for $f^{-1},$ solve the equation $y=(x+1)^2$ for $x.$ If $y=(x+1)^2,$ then $x=-1\pm\sqrt{y}.$ Since we are restricting the domain to the interval where $x\ge-1,$ we need $\pm\sqrt{y}\ge0.$ Therefore, $x=-1+\sqrt{y}.$ Interchanging $x$ and $y,$ we write $y=-1+\sqrt{x}$ and conclude that $f^{-1}(x)=-1+\sqrt{x}.$

{{< fillin
  question="Consider $f(x)=1/x^2$ restricted to the domain $(-\infty,0).$ Determine the domain of the inverse of $f.$ Enter the domain in interval notation."
  answer="(0,\infty)"
  answerForm="decimal"
  answerDisplay="$(0,\infty)$"
  hint="The domain of $f^{-1}$ is given by the range of $f.$"
>}}

{{< fillin
  question="Consider $f(x)=1/x^2$ restricted to the domain $(-\infty,0).$ Determine the range of the inverse of $f.$ Enter the range in interval notation."
  answer="(-\infty,0)"
  answerForm="decimal"
  answerDisplay="$(-\infty,0)$"
  hint="The range of $f^{-1}$ is given by the domain of $f.$"
>}}

{{< fillin
  question="Consider $f(x)=1/x^2$ restricted to the domain $(-\infty,0).$ Find a formula for $f^{-1}.$"
  answer="-\frac{1}{\sqrt{x}}"
  answerDisplay="$f^{-1}(x)=-1/\sqrt{x}$"
  hint="To find $f^{-1},$ solve $y=1/x^2$ for $x,$ keeping the solution that lies in the domain of $f.$"
>}}

## Inverse Trigonometric Functions

The six basic trigonometric functions are periodic, and therefore they are not one-to-one. However, if we restrict the domain of a trigonometric function to an interval where it is one-to-one, we can define its inverse. Consider the sine function (its graph is in Section 1.3, Trigonometric Functions). The sine function is one-to-one on an infinite number of intervals, but the standard convention is to restrict the domain to the interval $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right].$ By doing so, we define the inverse sine function on the domain $[-1,1]$ such that for any $x$ in the interval $[-1,1],$ the inverse sine function tells us which angle $\theta$ in the interval $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right]$ satisfies $\sin\theta=x.$ Similarly, we can restrict the domains of the other trigonometric functions to define **inverse trigonometric functions**, which are functions that tell us which angle in a certain interval has a specified trigonometric value.

{{< callout type="info" >}}
**Definition.** The inverse sine function, denoted $\sin^{-1}$ or arcsin, and the inverse cosine function, denoted $\cos^{-1}$ or arccos, are defined on the domain $D=\{x\mid-1\le x\le1\}$ as follows:

$$\begin{array}{l}\sin^{-1}(x)=y\ \text{if and only if}\ \sin(y)=x\ \text{and}\ -\tfrac{\pi}{2}\le y\le\tfrac{\pi}{2};\\[4pt] \cos^{-1}(x)=y\ \text{if and only if}\ \cos(y)=x\ \text{and}\ 0\le y\le\pi.\end{array}$$

The inverse tangent function, denoted $\tan^{-1}$ or arctan, and inverse cotangent function, denoted $\cot^{-1}$ or arccot, are defined on the domain $D=\{x\mid-\infty<x<\infty\}$ as follows:

$$\begin{array}{l}\tan^{-1}(x)=y\ \text{if and only if}\ \tan(y)=x\ \text{and}\ -\tfrac{\pi}{2}<y<\tfrac{\pi}{2};\\[4pt] \cot^{-1}(x)=y\ \text{if and only if}\ \cot(y)=x\ \text{and}\ 0<y<\pi.\end{array}$$

The inverse cosecant function, denoted $\csc^{-1}$ or arccsc, and inverse secant function, denoted $\sec^{-1}$ or arcsec, are defined on the domain $D=\{x\mid\lvert x\rvert\ge1\}$ as follows:

$$\begin{array}{l}\csc^{-1}(x)=y\ \text{if and only if}\ \csc(y)=x\ \text{and}\ -\tfrac{\pi}{2}\le y\le\tfrac{\pi}{2},\ y\ne0;\\[4pt] \sec^{-1}(x)=y\ \text{if and only if}\ \sec(y)=x\ \text{and}\ 0\le y\le\pi,\ y\ne\pi/2.\end{array}$$
{{< /callout >}}

To graph the inverse trigonometric functions, we use the graphs of the trigonometric functions restricted to the domains defined earlier and reflect the graphs about the line $y=x$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = sin⁻¹(x): an increasing curve from (−1, −π/2) through the origin to (1, π/2), vertical at both ends.","xMin":-2,"xMax":2,"yMin":-2,"yMax":2,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":40,"curves":[{"kind":"arcsine"}],"texts":[{"at":[1.15,1],"text":"f(x) = sin⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = cos⁻¹(x): a decreasing curve from (−1, π) through (0, π/2) to (1, 0), vertical at both ends.","xMin":-2,"xMax":2,"yMin":-0.6,"yMax":3.6,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":40,"curves":[{"kind":"arccosine"}],"texts":[{"at":[0.15,2.3],"text":"f(x) = cos⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = tan⁻¹(x): an increasing curve through the origin that approaches the dashed horizontal line y = −π/2 on the left and the dashed line y = π/2 on the right without reaching either.","xMin":-5,"xMax":5,"yMin":-2,"yMax":2.4,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":32,"curves":[{"kind":"arctangent","from":-4.6,"to":4.6,"arrows":false}],"segments":[{"from":[-4.8,1.5707963267948966],"to":[4.8,1.5707963267948966],"dashed":true},{"from":[-4.8,-1.5707963267948966],"to":[4.8,-1.5707963267948966],"dashed":true}],"texts":[{"at":[1.2,2.1],"text":"f(x) = tan⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = cot⁻¹(x): a decreasing curve that approaches the dashed horizontal line y = π on the left, crosses the y-axis at π/2, and approaches the x-axis on the right without reaching it.","xMin":-5,"xMax":5,"yMin":-0.6,"yMax":3.6,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":32,"curves":[{"kind":"arctangent","a":-1,"k":1.5707963267948966,"from":-4.6,"to":4.6,"arrows":false}],"segments":[{"from":[-4.8,3.141592653589793],"to":[4.8,3.141592653589793],"dashed":true}],"texts":[{"at":[0.4,2.5],"text":"f(x) = cot⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = csc⁻¹(x) in two pieces: on the left, a curve that starts just below the x-axis and falls to a closed dot at (−1, −π/2); on the right, a curve that starts at a closed dot at (1, π/2) and falls toward the x-axis without reaching it.","xMin":-4.5,"xMax":4.5,"yMin":-2,"yMax":2,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":32,"polylines":[{"through":[[-4.2,-0.2404],[-3.8525,-0.2626],[-3.5598,-0.2848],[-3.3099,-0.3069],[-3.0942,-0.3291],[-2.9062,-0.3513],[-2.7411,-0.3734],[-2.5949,-0.3956],[-2.4646,-0.4178],[-2.3479,-0.44],[-2.2429,-0.4621],[-2.1478,-0.4843],[-2.0614,-0.5065],[-1.9827,-0.5287],[-1.9106,-0.5508],[-1.8445,-0.573],[-1.7836,-0.5952],[-1.7275,-0.6173],[-1.6756,-0.6395],[-1.6275,-0.6617],[-1.5828,-0.6839],[-1.5412,-0.706],[-1.5025,-0.7282],[-1.4664,-0.7504],[-1.4327,-0.7726],[-1.4012,-0.7947],[-1.3717,-0.8169],[-1.344,-0.8391],[-1.3181,-0.8613],[-1.2938,-0.8834],[-1.271,-0.9056],[-1.2496,-0.9278],[-1.2294,-0.9499],[-1.2105,-0.9721],[-1.1928,-0.9943],[-1.1761,-1.0165],[-1.1605,-1.0386],[-1.1458,-1.0608],[-1.132,-1.083],[-1.1191,-1.1052],[-1.1071,-1.1273],[-1.0958,-1.1495],[-1.0853,-1.1717],[-1.0755,-1.1939],[-1.0664,-1.216],[-1.058,-1.2382],[-1.0502,-1.2604],[-1.043,-1.2825],[-1.0365,-1.3047],[-1.0305,-1.3269],[-1.0251,-1.3491],[-1.0202,-1.3712],[-1.0159,-1.3934],[-1.0122,-1.4156],[-1.0089,-1.4378],[-1.0062,-1.4599],[-1.0039,-1.4821],[-1.0022,-1.5043],[-1.001,-1.5264],[-1.0002,-1.5486],[-1,-1.5708]]},{"through":[[1,1.5708],[1.0002,1.5486],[1.001,1.5264],[1.0022,1.5043],[1.0039,1.4821],[1.0062,1.4599],[1.0089,1.4378],[1.0122,1.4156],[1.0159,1.3934],[1.0202,1.3712],[1.0251,1.3491],[1.0305,1.3269],[1.0365,1.3047],[1.043,1.2825],[1.0502,1.2604],[1.058,1.2382],[1.0664,1.216],[1.0755,1.1939],[1.0853,1.1717],[1.0958,1.1495],[1.1071,1.1273],[1.1191,1.1052],[1.132,1.083],[1.1458,1.0608],[1.1605,1.0386],[1.1761,1.0165],[1.1928,0.9943],[1.2105,0.9721],[1.2294,0.9499],[1.2496,0.9278],[1.271,0.9056],[1.2938,0.8834],[1.3181,0.8613],[1.344,0.8391],[1.3717,0.8169],[1.4012,0.7947],[1.4327,0.7726],[1.4664,0.7504],[1.5025,0.7282],[1.5412,0.706],[1.5828,0.6839],[1.6275,0.6617],[1.6756,0.6395],[1.7275,0.6173],[1.7836,0.5952],[1.8445,0.573],[1.9106,0.5508],[1.9827,0.5287],[2.0614,0.5065],[2.1478,0.4843],[2.2429,0.4621],[2.3479,0.44],[2.4646,0.4178],[2.5949,0.3956],[2.7411,0.3734],[2.9062,0.3513],[3.0942,0.3291],[3.3099,0.3069],[3.5598,0.2848],[3.8525,0.2626],[4.2,0.2404]]}],"points":[{"at":[-1,-1.5708]},{"at":[1,1.5708]}],"texts":[{"at":[1.4,1],"text":"f(x) = csc⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = sec⁻¹(x) in two pieces: on the left, a curve that starts just above the dashed horizontal line y = π/2 and rises to a closed dot at (−1, π); on the right, a curve that starts at a closed dot at (1, 0) and rises toward the dashed line y = π/2 without reaching it.","xMin":-4.5,"xMax":4.5,"yMin":-0.6,"yMax":3.6,"grid":false,"tickLabels":true,"xTickStep":1,"yTickFormat":"pi","yTickStep":0.5,"unit":32,"polylines":[{"through":[[-4.2,1.8112],[-3.8525,1.8334],[-3.5598,1.8555],[-3.3099,1.8777],[-3.0942,1.8999],[-2.9062,1.9221],[-2.7411,1.9442],[-2.5949,1.9664],[-2.4646,1.9886],[-2.3479,2.0108],[-2.2429,2.0329],[-2.1478,2.0551],[-2.0614,2.0773],[-1.9827,2.0995],[-1.9106,2.1216],[-1.8445,2.1438],[-1.7836,2.166],[-1.7275,2.1881],[-1.6756,2.2103],[-1.6275,2.2325],[-1.5828,2.2547],[-1.5412,2.2768],[-1.5025,2.299],[-1.4664,2.3212],[-1.4327,2.3434],[-1.4012,2.3655],[-1.3717,2.3877],[-1.344,2.4099],[-1.3181,2.4321],[-1.2938,2.4542],[-1.271,2.4764],[-1.2496,2.4986],[-1.2294,2.5207],[-1.2105,2.5429],[-1.1928,2.5651],[-1.1761,2.5873],[-1.1605,2.6094],[-1.1458,2.6316],[-1.132,2.6538],[-1.1191,2.676],[-1.1071,2.6981],[-1.0958,2.7203],[-1.0853,2.7425],[-1.0755,2.7646],[-1.0664,2.7868],[-1.058,2.809],[-1.0502,2.8312],[-1.043,2.8533],[-1.0365,2.8755],[-1.0305,2.8977],[-1.0251,2.9199],[-1.0202,2.942],[-1.0159,2.9642],[-1.0122,2.9864],[-1.0089,3.0086],[-1.0062,3.0307],[-1.0039,3.0529],[-1.0022,3.0751],[-1.001,3.0972],[-1.0002,3.1194],[-1,3.1416]]},{"through":[[1,0],[1.0002,0.0222],[1.001,0.0443],[1.0022,0.0665],[1.0039,0.0887],[1.0062,0.1109],[1.0089,0.133],[1.0122,0.1552],[1.0159,0.1774],[1.0202,0.1996],[1.0251,0.2217],[1.0305,0.2439],[1.0365,0.2661],[1.043,0.2883],[1.0502,0.3104],[1.058,0.3326],[1.0664,0.3548],[1.0755,0.3769],[1.0853,0.3991],[1.0958,0.4213],[1.1071,0.4435],[1.1191,0.4656],[1.132,0.4878],[1.1458,0.51],[1.1605,0.5322],[1.1761,0.5543],[1.1928,0.5765],[1.2105,0.5987],[1.2294,0.6208],[1.2496,0.643],[1.271,0.6652],[1.2938,0.6874],[1.3181,0.7095],[1.344,0.7317],[1.3717,0.7539],[1.4012,0.7761],[1.4327,0.7982],[1.4664,0.8204],[1.5025,0.8426],[1.5412,0.8648],[1.5828,0.8869],[1.6275,0.9091],[1.6756,0.9313],[1.7275,0.9534],[1.7836,0.9756],[1.8445,0.9978],[1.9106,1.02],[1.9827,1.0421],[2.0614,1.0643],[2.1478,1.0865],[2.2429,1.1087],[2.3479,1.1308],[2.4646,1.153],[2.5949,1.1752],[2.7411,1.1974],[2.9062,1.2195],[3.0942,1.2417],[3.3099,1.2639],[3.5598,1.286],[3.8525,1.3082],[4.2,1.3304]]}],"points":[{"at":[-1,3.1416]},{"at":[1,0]}],"segments":[{"from":[-4.4,1.5707963267948966],"to":[4.4,1.5707963267948966],"dashed":true}],"texts":[{"at":[0.6,2.6],"text":"f(x) = sec⁻¹(x)","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The graph of each of the inverse trigonometric functions is a reflection about the line $y=x$ of the corresponding restricted trigonometric function.*

Go to the [following site](http://www.openstax.org/l/20_inversefun) for more comparisons of functions and their inverses.

When evaluating an inverse trigonometric function, the output is an angle. For example, to evaluate $\cos^{-1}\left(\tfrac{1}{2}\right),$ we need to find an angle $\theta$ such that $\cos\theta=\tfrac{1}{2}.$ Clearly, many angles have this property. However, given the definition of $\cos^{-1},$ we need the angle $\theta$ that not only solves this equation, but also lies in the interval $[0,\pi].$ We conclude that $\cos^{-1}\left(\tfrac{1}{2}\right)=\tfrac{\pi}{3}.$

We now consider a composition of a trigonometric function and its inverse. For example, consider the two expressions $\sin\left(\sin^{-1}\left(\tfrac{\sqrt{2}}{2}\right)\right)$ and $\sin^{-1}(\sin(\pi)).$ For the first one, we simplify as follows:

$$\sin\left(\sin^{-1}\left(\tfrac{\sqrt{2}}{2}\right)\right)=\sin\left(\tfrac{\pi}{4}\right)=\tfrac{\sqrt{2}}{2}.$$

For the second one, we have

$$\sin^{-1}(\sin(\pi))=\sin^{-1}(0)=0.$$

The inverse function is supposed to “undo” the original function, so why isn’t $\sin^{-1}(\sin(\pi))=\pi?$ Recalling our definition of inverse functions, a function $f$ and its inverse $f^{-1}$ satisfy the conditions $f(f^{-1}(y))=y$ for all $y$ in the domain of $f^{-1}$ and $f^{-1}(f(x))=x$ for all $x$ in the domain of $f,$ so what happened here? The issue is that the inverse sine function, $\sin^{-1},$ is the inverse of the *restricted* sine function defined on the domain $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right].$ Therefore, for $x$ in the interval $\left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right],$ it is true that $\sin^{-1}(\sin x)=x.$ However, for values of $x$ outside this interval, the equation does not hold, even though $\sin^{-1}(\sin x)$ is defined for all real numbers $x.$

What about $\sin(\sin^{-1}y)?$ Does that have a similar issue? The answer is *no*. Since the domain of $\sin^{-1}$ is the interval $[-1,1],$ we conclude that $\sin(\sin^{-1}y)=y$ if $-1\le y\le1$ and the expression is not defined for other values of $y.$ To summarize,

$$\sin(\sin^{-1}y)=y\ \text{if}\ -1\le y\le1$$

and

$$\sin^{-1}(\sin x)=x\ \text{if}\ -\tfrac{\pi}{2}\le x\le\tfrac{\pi}{2}.$$

Similarly, for the cosine function,

$$\cos(\cos^{-1}y)=y\ \text{if}\ -1\le y\le1$$

and

$$\cos^{-1}(\cos x)=x\ \text{if}\ 0\le x\le\pi.$$

Similar properties hold for the other trigonometric functions and their inverses.

### Example: Evaluating Expressions Involving Inverse Trigonometric Functions

Evaluate each of the following expressions.

a. $\sin^{-1}\left(-\tfrac{\sqrt{3}}{2}\right)$

b. $\tan\left(\tan^{-1}\left(-\tfrac{1}{\sqrt{3}}\right)\right)$

c. $\cos^{-1}\left(\cos\left(\tfrac{5\pi}{4}\right)\right)$

d. $\sin^{-1}\left(\cos\left(\tfrac{2\pi}{3}\right)\right)$

**Solution**

a. Evaluating $\sin^{-1}(-\sqrt{3}/2)$ is equivalent to finding the angle $\theta$ such that $\sin\theta=-\sqrt{3}/2$ and $-\pi/2\le\theta\le\pi/2.$ The angle $\theta=-\pi/3$ satisfies these two conditions. Therefore, $\sin^{-1}(-\sqrt{3}/2)=-\pi/3.$

b. First we use the fact that $\tan^{-1}(-1/\sqrt{3})=-\pi/6.$ Then $\tan(-\pi/6)=-1/\sqrt{3}.$ Therefore, $\tan(\tan^{-1}(-1/\sqrt{3}))=-1/\sqrt{3}.$

c. To evaluate $\cos^{-1}(\cos(5\pi/4)),$ first use the fact that $\cos(5\pi/4)=-\sqrt{2}/2.$ Then we need to find the angle $\theta$ such that $\cos(\theta)=-\sqrt{2}/2$ and $0\le\theta\le\pi.$ Since $3\pi/4$ satisfies both these conditions, we have $\cos^{-1}(\cos(5\pi/4))=\cos^{-1}(-\sqrt{2}/2)=3\pi/4.$

d. Since $\cos(2\pi/3)=-1/2,$ we need to evaluate $\sin^{-1}(-1/2).$ That is, we need to find the angle $\theta$ such that $\sin(\theta)=-1/2$ and $-\pi/2\le\theta\le\pi/2.$ Since $-\pi/6$ satisfies both these conditions, we can conclude that $\sin^{-1}(\cos(2\pi/3))=\sin^{-1}(-1/2)=-\pi/6.$

### Student Project: The Maximum Value of a Function

In many areas of science, engineering, and mathematics, it is useful to know the maximum value a function can obtain, even if we don’t know its exact value at a given instant. For instance, if we have a function describing the strength of a roof beam, we would want to know the maximum weight the beam can support without breaking. If we have a function that describes the speed of a train, we would want to know its maximum speed before it jumps off the rails. Safe design often depends on knowing maximum values.

This project describes a simple example of a function with a maximum value that depends on two equation coefficients. We will see that maximum values can depend on several factors other than the independent variable $x$.

1. Consider the graph below of the function $y=\sin x+\cos x.$ Describe its overall shape. Is it periodic? How do you know?

   {{< apfigure kind="graph" >}}
   {"ariaLabel":"The graph of y = sin x + cos x for x from −4 to 4: a wave through (0, 1) with a high point of about 1.4 near x = 0.8 and a low point of about −1.4 near x = −2.4, crossing the x-axis near −3.9, −0.8, and 2.4.","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":26,"grid":true,"tickLabels":true,"curves":[{"kind":"sine","a":1.414214,"h":-0.785398,"from":-4,"to":4,"arrows":false}],"texts":[{"at":[0.7,2],"text":"y = sin x + cos x","italic":true,"anchor":"start"}]}
   {{< /apfigure >}}

   *The graph of $y=\sin x+\cos x.$*

   Using a graphing calculator or other graphing device, estimate the $x$- and $y$-values of the maximum point for the graph (the first such point where $x>0$). It may be helpful to express the $x$-value as a multiple of π.

2. Now consider other graphs of the form $y=A\sin x+B\cos x$ for various values of $A$ and $B$. Sketch the graph when $A=2$ and $B=1$, and find the $x$- and $y$-values for the maximum point. (Remember to express the $x$-value as a multiple of π, if possible.) Has it moved?
3. Repeat for $A=1$, $B=2$. Is there any relationship to what you found in part (2)?
4. Complete the following table, adding a few choices of your own for $A$ and $B$:

| $A$ | $B$ | $x$ | $y$ | | $A$ | $B$ | $x$ | $y$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $1$ | | | | $\sqrt{3}$ | $1$ | | |
| $1$ | $0$ | | | | $1$ | $\sqrt{3}$ | | |
| $1$ | $1$ | | | | $12$ | $5$ | | |
| $1$ | $2$ | | | | $5$ | $12$ | | |
| $2$ | $1$ | | | | | | | |
| $2$ | $2$ | | | | | | | |
| $3$ | $4$ | | | | | | | |
| $4$ | $3$ | | | | | | | |

5. Try to figure out the formula for the $y$-values.
6. The formula for the $x$-values is a little harder. The most helpful points from the table are $(1,1),$ $(1,\sqrt{3}),$ $(\sqrt{3},1).$ (*Hint*: Consider inverse trigonometric functions.)
7. If you found formulas for parts (5) and (6), show that they work together. That is, substitute the $x$-value formula you found into $y=A\sin x+B\cos x$ and simplify it to arrive at the $y$-value formula you found.

## Key concepts

- For a function to have an inverse, the function must be one-to-one. Given the graph of a function, we can determine whether the function is one-to-one by using the horizontal line test.
- If a function is not one-to-one, we can restrict the domain to a smaller domain where the function is one-to-one and then define the inverse of the function on the smaller domain.
- For a function $f$ and its inverse $f^{-1},$ $f(f^{-1}(x))=x$ for all $x$ in the domain of $f^{-1}$ and $f^{-1}(f(x))=x$ for all $x$ in the domain of $f.$
- Since the trigonometric functions are periodic, we need to restrict their domains to define the inverse trigonometric functions.
- The graph of a function $f$ and its inverse $f^{-1}$ are symmetric about the line $y=x.$

## Key equations

| | |
| :--- | :--- |
| **Inverse functions** | $f^{-1}(f(x))=x\ \text{for all}\ x\ \text{in}\ D,\ \text{and}\ f(f^{-1}(y))=y\ \text{for all}\ y\ \text{in}\ R.$ |

## Key terms

- **horizontal line test** — a function $f$ is one-to-one if and only if every horizontal line intersects the graph of $f,$ at most, once
- **inverse function** — for a function $f,$ the inverse function $f^{-1}$ satisfies $f^{-1}(y)=x$ if $f(x)=y$
- **inverse trigonometric functions** — the inverses of the trigonometric functions are defined on restricted domains where they are one-to-one functions
- **one-to-one function** — a function $f$ is one-to-one if $f(x_1)\ne f(x_2)$ if $x_1\ne x_2$
- **restricted domain** — a subset of the domain of a function $f$

## Practice

### Determine the conditions for when a function has an inverse

{{< multiplechoice
  question="Use composition to determine whether this pair of functions are inverses: $f(x)=8x,$ $g(x)=\tfrac{x}{8}.$"
  answer="inverses"
  hint="Use composition: compute $f(g(x))$ and $g(f(x)),$ and compare each with $x.$"
>}}
inverses
not inverses
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use composition to determine whether this pair of functions are inverses: $f(x)=5x-7,$ $g(x)=\tfrac{x+5}{7}.$"
  answer="not inverses"
  hint="Compute $f(g(x))$ and $g(f(x))$ and check whether each one simplifies to $x.$"
>}}
inverses
not inverses
{{< /multiplechoice >}}

{{< multiplechoice
  question="Use composition to determine whether this pair of functions are inverses: $f(x)=\tfrac{1}{x-1},$ $x\ne1,$ $g(x)=\tfrac{1}{x}+1,$ $x\ne0.$"
  answer="inverses"
  hint="Substitute $g(x)$ into $f$ and $f(x)$ into $g,$ simplify each compound fraction, and compare the results with $x.$"
>}}
inverses
not inverses
{{< /multiplechoice >}}

### Use the horizontal line test to recognize when a function is one-to-one

{{< apfigure kind="graph" >}}
{"ariaLabel":"A V-shaped graph on a grid from −4 to 4: a straight line falling from (−4, 4) to the origin and a straight line rising from the origin to (4, 4).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"polylines":[{"through":[[-4,4],[0,0],[4,4]]}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the horizontal line test to determine whether the graph above is one-to-one."
  answer="not one-to-one"
  hint="Imagine horizontal lines drawn across the graph at different heights and count how many times each one meets it."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The upper half of a circle of radius 3 centered at the origin, on a grid from −4 to 4: it starts at (−3, 0), rises to (0, 3), and falls to (3, 0).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"circles":[{"at":[0,0],"r":3,"from":0,"to":180}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the horizontal line test to determine whether the graph above is one-to-one."
  answer="not one-to-one"
  hint="Sweep a horizontal line from the bottom of the graph to the top and watch how many points it meets at each height."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve on a grid from −4 to 4 that rises from about (−4, −1.6) through the origin, where it is vertical, to about (4, 1.6).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"curves":[{"kind":"cbrt","from":-4,"to":4,"arrows":false}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the horizontal line test to determine whether the graph above is one-to-one."
  answer="one-to-one"
  hint="Check whether any horizontal line, at any height, meets the graph at more than one point."
>}}
one-to-one
not one-to-one
{{< /multiplechoice >}}

### Find the inverse of a given function

{{< fillin
  question="For $f(x)=x^2-4,$ $x\ge0,$ find the inverse function."
  answer="\sqrt{x+4}"
  answerDisplay="$f^{-1}(x)=\sqrt{x+4}$"
  hint="Solve $y=x^2-4$ for $x,$ keeping the root allowed by $x\ge0,$ then interchange $x$ and $y.$"
>}}

{{< fillin
  question="For $f(x)=x^2-4,$ $x\ge0,$ find the domain of the inverse function. Enter the domain in interval notation."
  answer="[-4,\infty)"
  answerForm="decimal"
  answerDisplay="$[-4,\infty)$"
  hint="The domain of the inverse function is the range of $f;$ find the smallest value $x^2-4$ takes for $x\ge0.$"
>}}

{{< fillin
  question="For $f(x)=x^2-4,$ $x\ge0,$ find the range of the inverse function. Enter the range in interval notation."
  answer="[0,\infty)"
  answerForm="decimal"
  answerDisplay="$[0,\infty)$"
  hint="The range of the inverse function is the domain of $f.$"
>}}

{{< fillin
  question="For $f(x)=x^3+1,$ find the inverse function."
  answer="\sqrt[3]{x-1}"
  answerDisplay="$f^{-1}(x)=\sqrt[3]{x-1}$"
  hint="Solve $y=x^3+1$ for $x$ by taking a cube root, then interchange $x$ and $y.$"
>}}

{{< fillin
  question="For $f(x)=\sqrt{x-1},$ find the inverse function."
  answer="x^2+1"
  accept="x^2+1,x\ge0"
  answerDisplay="$f^{-1}(x)=x^2+1,$ for $x\ge0$"
  hint="Square both sides of $y=\sqrt{x-1}$ to solve for $x,$ then interchange $x$ and $y.$"
>}}

{{< fillin
  question="For $f(x)=\sqrt{x-1},$ find the range of the inverse function. Enter the range in interval notation."
  answer="[1,\infty)"
  answerForm="decimal"
  answerDisplay="$[1,\infty)$"
  hint="The range of the inverse function is the domain of $f;$ find where $x-1$ is nonnegative."
>}}

{{< fillin
  question="The velocity $V$ (in centimeters per second) of blood in an artery at a distance $x$ cm from the center of the artery can be modeled by the function $V=f(x)=500(0.04-x^2)$ for $0\le x\le0.2.$ Find $x=f^{-1}(V).$"
  answer="\sqrt{0.04-\frac{V}{500}}"
  answerDisplay="$x=f^{-1}(V)=\sqrt{0.04-\tfrac{V}{500}}$"
  hint="Divide both sides of $V=500(0.04-x^2)$ by $500,$ solve for $x^2,$ and take the root allowed by $0\le x\le0.2.$"
>}}

{{< fillin
  question="The cost to remove a toxin from a lake is modeled by the function $C(p)=75p/(85-p),$ where $C$ is the cost (in thousands of dollars) and $p$ is the amount of toxin in a small lake (measured in parts per billion [ppb]). This model is valid only when the amount of toxin is less than 85 ppb. Find the inverse function. Enter $p$ in terms of $C.$"
  answer="\frac{85C}{C+75}"
  answerDisplay="$p=\tfrac{85C}{C+75}$"
  hint="Multiply both sides of $C=\tfrac{75p}{85-p}$ by $85-p,$ collect the terms containing $p$ on one side, and factor out $p.$"
>}}

{{< fillin
  question="The cost to remove a toxin from a lake is modeled by the function $C(p)=75p/(85-p),$ where $C$ is the cost (in thousands of dollars) and $p$ is the amount of toxin in a small lake (measured in parts per billion [ppb]). This model is valid only when the amount of toxin is less than 85 ppb. Find the inverse function, and use it to determine how much of the toxin is removed for \$50,000. Enter the amount in ppb as a number."
  answer="34"
  answerForm="decimal"
  answerDisplay="$34$ ppb"
  hint="Write the cost in thousands of dollars, then substitute it for $C$ in the inverse function, $p$ in terms of $C.$"
>}}

### Draw the graph of an inverse function

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function f on a grid from −4 to 4: a straight line labeled f, rising from (−4, −1) through (−2, 0) and (0, 1) to (4, 3).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"segments":[{"from":[-4,-1],"to":[4,3]}],"texts":[{"at":[1.8,2.3],"text":"f","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the graph of $f$ above to sketch the graph of its inverse function. Which graph shows $f$ and its inverse?"
  mode="graph"
  answerIndex="1"
  hint="Swap the coordinates of two points on $f,$ such as its intercepts, and find the line through the swapped points."
>}}
{"ariaLabel":"The line f from (−4, −1) to (4, 3), and a second line rising steeply from (−3, −4) through (−1, 0) and (0, 2) to (1, 4).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"segments":[{"from":[-4,-1],"to":[4,3]},{"from":[-3,-4],"to":[1,4]}],"texts":[{"at":[3.2,2.15],"text":"f","italic":true,"anchor":"middle"}]}
===OPT===
{"ariaLabel":"The line f from (−4, −1) to (4, 3), and a second line rising steeply from (−1, −4) through (0, −2) and (1, 0) to (3, 4).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"segments":[{"from":[-4,-1],"to":[4,3]},{"from":[-1,-4],"to":[3,4]}],"texts":[{"at":[3.2,2.15],"text":"f","italic":true,"anchor":"middle"}]}
===OPT===
{"ariaLabel":"The line f from (−4, −1) to (4, 3), and a second line falling from (−4, 3) through (0, 1) and (2, 0) to (4, −1).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"segments":[{"from":[-4,-1],"to":[4,3]},{"from":[-4,3],"to":[4,-1]}],"texts":[{"at":[3.2,2.15],"text":"f","italic":true,"anchor":"middle"}]}
===OPT===
{"ariaLabel":"The line f from (−4, −1) to (4, 3), and a second line falling from (−4, 1) through (−2, 0) and (0, −1) to (4, −3).","xMin":-4,"xMax":4,"yMin":-4,"yMax":4,"unit":24,"grid":true,"tickLabels":true,"segments":[{"from":[-4,-1],"to":[4,3]},{"from":[-4,1],"to":[4,-3]}],"texts":[{"at":[3.2,2.15],"text":"f","italic":true,"anchor":"middle"}]}
{{< /multiplechoice >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function f on a grid from −8 to 8: a straight piece from (0, 1) up to (4, 6), then a less steep straight piece from (4, 6) to (8, 8).","xMin":-8,"xMax":8,"yMin":-8,"yMax":8,"unit":13,"grid":true,"tickLabels":true,"tickStep":2,"polylines":[{"through":[[0,1],[4,6],[8,8]]}],"texts":[{"at":[1.3,4.2],"text":"f","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< multiplechoice
  question="Use the graph of $f$ above to sketch the graph of its inverse function. Which graph shows $f$ and its inverse?"
  mode="graph"
  answerIndex="2"
  hint="Swap the coordinates of each corner point of $f$ and join the swapped points in the same order."
>}}
{"ariaLabel":"The graph f from (0, 1) to (4, 6) to (8, 8), and a second graph made of two straight pieces, from (0, −1) down to (4, −6) and then to (8, −8).","xMin":-8,"xMax":8,"yMin":-8,"yMax":8,"unit":13,"grid":true,"tickLabels":true,"tickStep":2,"polylines":[{"through":[[0,1],[4,6],[8,8]]},{"through":[[0,-1],[4,-6],[8,-8]]}],"texts":[{"at":[1.3,4.2],"text":"f","italic":true,"anchor":"middle"}]}
===OPT===
{"ariaLabel":"The graph f from (0, 1) to (4, 6) to (8, 8), and a second graph made of two straight pieces, from (−8, 8) down to (−4, 6) and then more steeply to (0, 1).","xMin":-8,"xMax":8,"yMin":-8,"yMax":8,"unit":13,"grid":true,"tickLabels":true,"tickStep":2,"polylines":[{"through":[[0,1],[4,6],[8,8]]},{"through":[[-8,8],[-4,6],[0,1]]}],"texts":[{"at":[1.3,4.2],"text":"f","italic":true,"anchor":"middle"}]}
===OPT===
{"ariaLabel":"The graph f from (0, 1) to (4, 6) to (8, 8), and a second graph made of two straight pieces, from (1, 0) up to (6, 4) and then more steeply to (8, 8).","xMin":-8,"xMax":8,"yMin":-8,"yMax":8,"unit":13,"grid":true,"tickLabels":true,"tickStep":2,"polylines":[{"through":[[0,1],[4,6],[8,8]]},{"through":[[1,0],[6,4],[8,8]]}],"texts":[{"at":[1.3,4.2],"text":"f","italic":true,"anchor":"middle"}]}
{{< /multiplechoice >}}

### Evaluate inverse trigonometric functions

{{< fillin
  question="Evaluate the function. Give the exact value. $\tan^{-1}\left(\tfrac{\sqrt{3}}{3}\right)$"
  answer="\frac{\pi}{6}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{6}$"
  hint="Find the angle in $\left(-\tfrac{\pi}{2},\tfrac{\pi}{2}\right)$ whose tangent is $\tfrac{\sqrt{3}}{3}.$"
>}}

{{< fillin
  question="Evaluate the function. Give the exact value. $\cot^{-1}(1)$"
  answer="\frac{\pi}{4}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$\tfrac{\pi}{4}$"
  hint="Find the angle in $(0,\pi)$ whose cotangent is $1.$"
>}}

{{< fillin
  question="Evaluate the function. Give the exact value. $\sin\left(\cos^{-1}\left(\tfrac{\sqrt{2}}{2}\right)\right)$"
  answer="\frac{\sqrt{2}}{2}"
  answerForm="evaluated-trig simplified-radical"
  answerDisplay="$\tfrac{\sqrt{2}}{2}$"
  hint="Evaluate the inner inverse cosine first, as an angle in $[0,\pi],$ then take the sine of that angle."
>}}

{{< fillin
  question="Evaluate the function. Give the exact value. $\tan^{-1}\left(\tan\left(-\tfrac{\pi}{6}\right)\right)$"
  answer="-\frac{\pi}{6}"
  answerForm="evaluated-trig radians single-term"
  answerDisplay="$-\tfrac{\pi}{6}$"
  hint="Evaluate the inner tangent, then find the angle in $\left(-\tfrac{\pi}{2},\tfrac{\pi}{2}\right)$ with that tangent."
>}}

{{< fillin
  question="An airplane’s Mach number $M$ is the ratio of its speed to the speed of sound. When a plane is flying at a constant altitude, then its Mach angle is given by $\mu=2\sin^{-1}\left(\tfrac{1}{M}\right).$ Find the Mach angle (to the nearest degree) for $M=2.8.$ Enter the angle with the degree symbol."
  answer="42^\circ"
  answerForm="degrees"
  answerDisplay="$\mu\approx42^\circ$"
  hint="With the calculator in degree mode, evaluate $\sin^{-1}\left(\tfrac{1}{M}\right),$ then double it."
>}}

{{< fillin
  question="An airplane’s Mach number $M$ is the ratio of its speed to the speed of sound. When a plane is flying at a constant altitude, then its Mach angle is given by $\mu=2\sin^{-1}\left(\tfrac{1}{M}\right).$ Find the Mach angle (to the nearest degree) for $M=4.3.$ Enter the angle with the degree symbol."
  answer="27^\circ"
  answerForm="degrees"
  answerDisplay="$\mu\approx27^\circ$"
  hint="Substitute the Mach number into $\tfrac{1}{M},$ take the inverse sine in degrees, and multiply by $2$ before rounding."
>}}

{{< fillin
  question="The average temperature (in degrees Celsius) of a city in the northern United States can be modeled by the function $T(x)=5+18\sin\left[\tfrac{\pi}{6}(x-4.6)\right],$ where $x$ is time in months and $x=1.00$ corresponds to January 1. Determine the day(s) (month and day) when the average temperature is $21^\circ\text{C}.$ Enter the values of $x$ for those days, each rounded to two decimal places, separated by commas."
  answer="6.69,8.51"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x\approx6.69,$ $8.51$ (June 21 and August 15)"
  hint="Set $T(x)=21,$ solve for the sine, and use both angles in one period that have that sine value before solving for $x.$"
>}}

{{< fillin
  question="Use a calculator to evaluate $\tan^{-1}(\tan(2.1)).$ Round to four decimal places."
  answer="-1.0416"
  answerForm="decimal"
  answerDisplay="$\tan^{-1}(\tan(2.1))\approx-1.0416$"
  hint="Set the calculator to radian mode and evaluate the inner tangent first."
>}}

{{< selfcheck question="Explain the results of each: $\tan^{-1}(\tan(2.1))$ and $\cos^{-1}(\cos(2.1)).$" hint="Compare $2.1$ with the restricted domains on which the tangent and the cosine are inverted." >}}
$\tan^{-1}(\tan(2.1))\approx-1.0416;$ the expression does not equal 2.1 since $2.1>1.57=\tfrac{\pi}{2}$—in other words, it is not in the restricted domain of $\tan x.$ $\cos^{-1}(\cos(2.1))=2.1,$ since 2.1 is in the restricted domain of $\cos x.$
===CHECKS===
the expression does not equal 2.1 since 2.1 > 1.57 = π/2
it is not in the restricted domain of tan x
cos⁻¹(cos(2.1)) = 2.1, since 2.1 is in the restricted domain of cos x
{{< /selfcheck >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 1.4: Inverse Functions](https://openstax.org/books/calculus-volume-1/pages/1-4-inverse-functions) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: The definition of a one-to-one function reads “We say $f$ is” where the source prints “We say a $f$ is.” Every source graph is recreated as an apfigure spec on the source window, drawn in one color; the generic increasing function of the figure on graphing inverses is fitted to $f(x)=2e^{0.38x}-5$ (the value $b$ marked on the $y$-axis of both graphs; its inverse drawn from $f^{-1}(x)=\tfrac{1}{0.38}\ln\tfrac{x+5}{2}$), the inverse cosecant and inverse secant are drawn from $\sin^{-1}(1/x)$ and $\cos^{-1}(1/x),$ and tick labels are added where the source prints none: both axes of the staircase graphs of the one-to-one example, of the checkpoint graph of $x^3-x,$ and of the graphs of $(x+1)^2$ (where the source numbers only $10$); the $y$-axes of the $1/x$ graphs (their $x$-axes keep the source’s unlabeled ticks); every unit of both axes of the two graphs of the sketching example (the source numbers $-2,$ $-1,$ $1,$ $2$ and $1,$ $2$); the $x$-axes of the inverse sine and inverse cosine graphs beyond $\pm1;$ and the $x$-axes of the inverse tangent, inverse cotangent, inverse cosecant, and inverse secant graphs. The graphs of $x^2$ and $x^3$ that illustrate the horizontal line test draw no $x$-axis ticks. The diagram of a function and its inverse mapping between domain and range is drawn with rounded boxes and arcs. Cross-references to numbered figures are reworded to point to them in place, and the reference to the sine graph names the section that holds it; equation numbers are dropped. The Student Project is transcribed in place, its table set as one table with an empty gutter column. Each checkpoint is an interactive component: a formula, a domain, and a range are asked as separate items, the domain and range in interval notation where the source writes set-builder notation; the checkpoint on $f(x)=1/x^2$ does not ask for its verification that $f$ is one-to-one; the checkpoint figure on $x^3-x$ stands above its question, which says “graphed above”; and the sketching checkpoint is asked as a choice among four graphs, the source’s answer graph and three a real mistake reaches. Selected end-of-section exercises are adapted into interactive practice: the domain and range of an inverse are asked in interval notation where the source writes inequalities; the sketch-the-inverse exercises are asked as a choice among graphs, the given graph of $f$ printed above each; the exercise on the cost of removing a toxin asks for the inverse function and the amount removed for \$50,000, the blood-velocity exercise for its part a only, and the Mach-angle exercise for its parts b and c only, without its diagram of the airplane; the average-temperature exercise asks for the values of $x$ its printed answer gives, not the month and day; and the calculator exercise on $\tan^{-1}(\tan(2.1))$ asks for its first value and then for the explanation as a self-check. The [T] technology marker is dropped.</small>
