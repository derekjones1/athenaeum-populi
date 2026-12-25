---
title: Implicit Differentiation
description: >-
  Finding derivatives and tangent lines when y is defined implicitly by an
  equation — adapted from OpenStax Calculus Volume 1, Section 3.8.
source_section: "3.8"
weight: 8
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Find the derivative of a complicated function by using implicit differentiation.
- Use implicit differentiation to determine the equation of a tangent line.
{{< /callout >}}

We have already studied how to find equations of tangent lines to functions and the rate of change of a function at a specific point. In all these cases we had the explicit equation for the function and differentiated these functions explicitly. Suppose instead that we want to determine the equation of a tangent line to an arbitrary curve or the rate of change of an arbitrary curve at a point. In this section, we solve these problems by finding the derivatives of functions that define $y$ implicitly in terms of $x.$

## Implicit Differentiation

In most discussions of math, if the dependent variable $y$ is a function of the independent variable $x,$ we express $y$ in terms of $x.$ If this is the case, we say that $y$ is an explicit function of $x.$ For example, when we write the equation $y=x^2+1,$ we are defining $y$ explicitly in terms of $x.$ On the other hand, if the relationship between the function $y$ and the variable $x$ is expressed by an equation where $y$ is not expressed entirely in terms of $x,$ we say that the equation defines $y$ implicitly in terms of $x.$ For example, the equation $y-x^2=1$ defines the function $y=x^2+1$ implicitly.

Implicit differentiation allows us to find slopes of tangents to curves that are clearly not functions (they fail the vertical line test). We are using the idea that portions of $y$ are functions that satisfy the given equation, but that $y$ is not actually a function of $x.$

In general, an equation defines a function implicitly if the function satisfies that equation. An equation may define many different functions implicitly. For example, the functions

$$y=\sqrt{25-x^2},\quad y=-\sqrt{25-x^2},\quad\text{and}\quad y=\begin{cases}\sqrt{25-x^2}&\text{if }{-5}<x<0\\-\sqrt{25-x^2}&\text{if }0<x<5\end{cases},$$

which are illustrated in the figure below, are just three of the many functions defined implicitly by the equation $x^2+y^2=25.$

{{< apfigure kind="graph" >}}
{"xMin":-5.8,"xMax":5.8,"yMin":-5.8,"yMax":5.8,"unit":16,"grid":false,"tickLabels":true,"tickStep":5,"ariaLabel":"The circle of radius 5 centered at the origin, drawn whole: it passes through (5, 0), (0, 5), (−5, 0), and (0, −5).","caption":"\\mathit{x}² + \\mathit{y}² = 25","circles":[{"at":[0,0],"r":5}],"xTickSides":[{"at":5,"side":"se"},{"at":-5,"side":"sw"}],"yTickSides":[{"at":5,"side":"nw"},{"at":-5,"side":"sw"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-5.8,"xMax":5.8,"yMin":-5.8,"yMax":5.8,"unit":16,"grid":false,"tickLabels":true,"tickStep":5,"ariaLabel":"The upper half of the circle of radius 5 centered at the origin: it starts at (−5, 0), rises to (0, 5), and falls to (5, 0).","caption":"\\mathit{y} = √(25 − \\mathit{x}²)","circles":[{"at":[0,0],"r":5,"from":0,"to":180}],"xTickSides":[{"at":5,"side":"se"},{"at":-5,"side":"sw"}],"yTickSides":[{"at":5,"side":"nw"},{"at":-5,"side":"sw"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-5.8,"xMax":5.8,"yMin":-5.8,"yMax":5.8,"unit":16,"grid":false,"tickLabels":true,"tickStep":5,"ariaLabel":"The lower half of the circle of radius 5 centered at the origin: it starts at (−5, 0), falls to (0, −5), and rises to (5, 0).","caption":"\\mathit{y} = −√(25 − \\mathit{x}²)","circles":[{"at":[0,0],"r":5,"from":180,"to":360}],"xTickSides":[{"at":5,"side":"se"},{"at":-5,"side":"sw"}],"yTickSides":[{"at":5,"side":"nw"},{"at":-5,"side":"sw"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"xMin":-5.8,"xMax":5.8,"yMin":-5.8,"yMax":5.8,"unit":16,"grid":false,"tickLabels":true,"tickStep":5,"ariaLabel":"Two quarters of the circle of radius 5 centered at the origin: the quarter in the second quadrant, from (−5, 0) up to (0, 5), and the quarter in the fourth quadrant, from (0, −5) up to (5, 0). Open circles at all four ends show that the ends do not belong to the graph.","caption":"\\mathit{y} = √(25 − \\mathit{x}²) if −5 < \\mathit{x} < 0, \\mathit{y} = −√(25 − \\mathit{x}²) if 0 < \\mathit{x} < 5","circles":[{"at":[0,0],"r":5,"from":90,"to":180},{"at":[0,0],"r":5,"from":270,"to":360}],"xTickSides":[{"at":5,"side":"se"},{"at":-5,"side":"sw"}],"yTickSides":[{"at":5,"side":"nw"},{"at":-5,"side":"sw"}],"points":[{"at":[-5,0],"open":true},{"at":[0,5],"open":true},{"at":[0,-5],"open":true},{"at":[5,0],"open":true}]}
{{< /apfigure >}}

*The equation $x^2+y^2=25$ defines many functions implicitly.*

*Source note:* the source prints the second condition of the piecewise function as $0<x<25;$ the function $-\sqrt{25-x^2}$ is defined only for $-5\le x\le5,$ and the source's own figure labels this piece $0<x<5,$ so $0<x<5$ is written here.

If we want to find the slope of the line tangent to the graph of $x^2+y^2=25$ at the point $(3,4),$ we could evaluate the derivative of the function $y=\sqrt{25-x^2}$ at $x=3.$ On the other hand, if we want the slope of the tangent line at the point $(3,-4),$ we could use the derivative of $y=-\sqrt{25-x^2}.$ However, it is not always easy to solve for a function defined implicitly by an equation. Fortunately, the technique of **implicit differentiation** allows us to find the derivative of an implicitly defined function without ever solving for the function explicitly. The process of finding $\tfrac{dy}{dx}$ using implicit differentiation is described in the following problem-solving strategy.

{{< callout type="info" >}}
**Problem-Solving Strategy: Implicit Differentiation**

To perform implicit differentiation on an equation that defines a function $y$ implicitly in terms of a variable $x,$ use the following steps:

1. Take the derivative of both sides of the equation. Keep in mind that $y$ is a function of $x.$ Consequently, whereas $\tfrac{d}{dx}(\sin x)=\cos x,$ $\tfrac{d}{dx}(\sin y)=\cos y\tfrac{dy}{dx}$ because we must use the chain rule to differentiate $\sin y$ with respect to $x.$
2. Rewrite the equation so that all terms containing $\tfrac{dy}{dx}$ are on the left and all terms that do not contain $\tfrac{dy}{dx}$ are on the right.
3. Factor out $\tfrac{dy}{dx}$ on the left.
4. Solve for $\tfrac{dy}{dx}$ by dividing both sides of the equation by an appropriate algebraic expression.
{{< /callout >}}

### Example: Using Implicit Differentiation

Assuming that $y$ is defined implicitly by the equation $x^2+y^2=25,$ find $\tfrac{dy}{dx}.$

**Solution**

Follow the steps in the problem-solving strategy.

$$\begin{array}{rcll}\tfrac{d}{dx}(x^2+y^2)&=&\tfrac{d}{dx}(25)&\quad\text{Step 1. Differentiate both sides of the equation.}\\[8pt] \tfrac{d}{dx}(x^2)+\tfrac{d}{dx}(y^2)&=&0&\quad\begin{array}{l}\text{Step 1.1. Use the sum rule on the left.}\\[2pt] \text{On the right }\tfrac{d}{dx}(25)=0.\end{array}\\[12pt] 2x+2y\tfrac{dy}{dx}&=&0&\quad\begin{array}{l}\text{Step 1.2. Take the derivatives, so }\tfrac{d}{dx}(x^2)=2x\\[2pt] \text{and }\tfrac{d}{dx}(y^2)=2y\tfrac{dy}{dx}.\end{array}\\[12pt] 2y\tfrac{dy}{dx}&=&-2x&\quad\begin{array}{l}\text{Step 2. Keep the terms with }\tfrac{dy}{dx}\text{ on the left.}\\[2pt] \text{Move the remaining terms to the right.}\end{array}\\[12pt] \tfrac{dy}{dx}&=&-\tfrac{x}{y}&\quad\begin{array}{l}\text{Step 4. Divide both sides of the equation by}\\[2pt] 2y.\ \text{(Step 3 does not apply in this case.)}\end{array}\end{array}$$

**Analysis**

Note that the resulting expression for $\tfrac{dy}{dx}$ is in terms of both the independent variable $x$ and the dependent variable $y.$ Although in some cases it may be possible to express $\tfrac{dy}{dx}$ in terms of $x$ only, it is generally not possible to do so.

### Example: Using Implicit Differentiation and the Product Rule

Assuming that $y$ is defined implicitly by the equation $x^3\sin y+y=4x+3,$ find $\tfrac{dy}{dx}.$

**Solution**

$$\begin{array}{rcll}\tfrac{d}{dx}(x^3\sin y+y)&=&\tfrac{d}{dx}(4x+3)&\enspace\kern-5pt\begin{array}{l}\text{Step 1: Differentiate}\\[2pt] \text{both sides of the}\\[2pt] \text{equation.}\\[7pt]\end{array}\\[12pt] \tfrac{d}{dx}(x^3\sin y)+\tfrac{d}{dx}(y)&=&4&\enspace\kern-5pt\begin{array}{l}\text{Step 1.1: Apply the}\\[2pt] \text{sum rule on the left.}\\[2pt] \text{On the right,}\\[2pt] \tfrac{d}{dx}(4x+3)=4.\\[7pt]\end{array}\\[12pt] \left(\tfrac{d}{dx}(x^3)\cdot\sin y+\tfrac{d}{dx}(\sin y)\cdot x^3\right)+\tfrac{dy}{dx}&=&4&\enspace\kern-5pt\begin{array}{l}\text{Step 1.2: Use the}\\[2pt] \text{product rule to find}\\[2pt] \tfrac{d}{dx}(x^3\sin y).\\[2pt] \text{Observe that}\\[2pt] \tfrac{d}{dx}(y)=\tfrac{dy}{dx}.\\[7pt]\end{array}\\[12pt] 3x^2\sin y+\left(\cos y\tfrac{dy}{dx}\right)\cdot x^3+\tfrac{dy}{dx}&=&4&\enspace\kern-5pt\begin{array}{l}\text{Step 1.3: We know}\\[2pt] \tfrac{d}{dx}(x^3)=3x^2.\ \text{Use the}\\[2pt] \text{chain rule to obtain}\\[2pt] \tfrac{d}{dx}(\sin y)=\cos y\tfrac{dy}{dx}.\\[7pt]\end{array}\\[12pt] x^3\cos y\tfrac{dy}{dx}+\tfrac{dy}{dx}&=&4-3x^2\sin y&\enspace\kern-5pt\begin{array}{l}\text{Step 2: Keep all}\\[2pt] \text{terms containing }\tfrac{dy}{dx}\\[2pt] \text{on the left. Move all}\\[2pt] \text{other terms to the right.}\\[7pt]\end{array}\\[12pt] \tfrac{dy}{dx}(x^3\cos y+1)&=&4-3x^2\sin y&\enspace\kern-5pt\begin{array}{l}\text{Step 3: Factor out}\\[2pt] \tfrac{dy}{dx}\text{ on the left.}\\[7pt]\end{array}\\[12pt] \tfrac{dy}{dx}&=&\tfrac{4-3x^2\sin y}{x^3\cos y+1}&\enspace\kern-5pt\begin{array}{l}\text{Step 4: Solve for }\tfrac{dy}{dx}\\[2pt] \text{by dividing both sides}\\[2pt] \text{of the equation by}\\[2pt] x^3\cos y+1.\end{array}\end{array}$$

### Example: Using Implicit Differentiation to Find a Second Derivative

Find $\tfrac{d^2y}{dx^2}$ if $x^2+y^2=25.$

**Solution**

In the first example of this section, we showed that $\tfrac{dy}{dx}=-\tfrac{x}{y}.$ We can take the derivative of both sides of this equation to find $\tfrac{d^2y}{dx^2}.$

$$\begin{array}{rcll}\tfrac{d^2y}{dx^2}&=&\tfrac{d}{dx}\left(-\tfrac{x}{y}\right)&\quad\text{Differentiate both sides of }\tfrac{dy}{dx}=-\tfrac{x}{y}.\\[8pt] &=&-\tfrac{\left(1\cdot y-x\tfrac{dy}{dx}\right)}{y^2}&\quad\text{Use the quotient rule to find }\tfrac{d}{dx}\left(-\tfrac{x}{y}\right).\\[8pt] &=&\tfrac{-y+x\tfrac{dy}{dx}}{y^2}&\quad\text{Simplify.}\\[8pt] &=&\tfrac{-y+x\left(-\tfrac{x}{y}\right)}{y^2}&\quad\text{Substitute }\tfrac{dy}{dx}=-\tfrac{x}{y}.\\[8pt] &=&\tfrac{-y^2-x^2}{y^3}&\quad\text{Simplify.}\end{array}$$

At this point we have found an expression for $\tfrac{d^2y}{dx^2}.$ If we choose, we can simplify the expression further by recalling that $x^2+y^2=25$ and making this substitution in the numerator to obtain $\tfrac{d^2y}{dx^2}=-\tfrac{25}{y^3}.$

{{< fillin
  question="Find $\tfrac{dy}{dx}$ for $y$ defined implicitly by the equation $4x^5+\tan y=y^2+5x.$"
  answer="\frac{5-20x^{4}}{\sec^{2}y-2y}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{5-20x^4}{\sec^2y-2y}$"
  hint="Follow the problem-solving strategy, remembering to apply the chain rule to differentiate $\tan y$ and $y^2.$"
>}}

## Finding Tangent Lines Implicitly

Now that we have seen the technique of implicit differentiation, we can apply it to the problem of finding equations of tangent lines to curves described by equations.

### Example: Finding a Tangent Line to a Circle

Find an equation of the line tangent to the curve $x^2+y^2=25$ at the point $(3,-4).$

**Solution**

Although we could find this equation without using implicit differentiation, using that method makes it much easier. In the first example of this section, we found $\tfrac{dy}{dx}=-\tfrac{x}{y}.$

The slope of the tangent line is found by substituting $(3,-4)$ into this expression. Consequently, the slope of the tangent line is $\left.\tfrac{dy}{dx}\right|_{(3,-4)}=-\tfrac{3}{-4}=\tfrac{3}{4}.$

Using the point $(3,-4)$ and the slope $\tfrac{3}{4}$ in the point-slope equation of the line, we obtain the equation $y=\tfrac{3}{4}x-\tfrac{25}{4}$ (see the figure below).

{{< apfigure kind="graph" >}}
{"ariaLabel":"The circle x² + y² = 25, of radius 5 centered at the origin, and the line y = 3x/4 − 25/4, which touches the circle at the marked point (3, −4) and runs from (−5, −10) up to the right past the x-axis near x = 8.3.","xMin":-6.8,"xMax":10.8,"yMin":-10.8,"yMax":6.8,"unit":14,"grid":false,"tickLabels":true,"tickStep":2,"circles":[{"at":[0,0],"r":5}],"segments":[{"from":[-5,-10],"to":[9.6,0.95]}],"points":[{"at":[3,-4],"label":"(3, −4)","labelSide":"se"}],"texts":[{"at":[3.6,5.2],"text":"x² + y² = 25","italic":true,"anchor":"start"},{"at":[0.6,-7.2],"text":"y = 3x/4 − 25/4","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The line $y=\tfrac{3}{4}x-\tfrac{25}{4}$ is tangent to $x^2+y^2=25$ at the point $(3,-4).$*

### Example: Finding the Equation of the Tangent Line to a Curve

Find an equation of the line tangent to the graph of $y^3+x^3-3xy=0$ at the point $\left(\tfrac{3}{2},\tfrac{3}{2}\right)$ (see the figure below). This curve is known as the folium (or leaf) of Descartes.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The folium of Descartes, y³ + x³ − 3xy = 0, on a grid from −5 to 5. One branch comes down from the upper left, near (−5, 4), to the origin; the curve forms a loop in the first quadrant from the origin out to about (1.6, 1.6) and back; and a second branch leaves the origin down to the lower right, near (4, −5). The line y = −x + 3 touches the loop at the marked point (3/2, 3/2), running from (−2, 5) down to (5, −2).","xMin":-5.6,"xMax":5.6,"yMin":-5.6,"yMax":5.6,"unit":26,"grid":false,"tickLabels":true,"tickStep":1,"polylines":[{"through":[[-5.0,4.0158],[-4.8712,3.8879],[-4.7484,3.7661],[-4.6314,3.65],[-4.5196,3.5392],[-4.4127,3.4334],[-4.3105,3.3322],[-4.2125,3.2353],[-4.1185,3.1424],[-4.0283,3.0534],[-3.9416,2.9679],[-3.8582,2.8857],[-3.7779,2.8067],[-3.7006,2.7307],[-3.6261,2.6575],[-3.5542,2.587],[-3.4847,2.5189],[-3.4176,2.4532],[-3.3527,2.3898],[-3.2899,2.3285],[-3.2291,2.2693],[-3.1702,2.212],[-3.113,2.1565],[-3.0576,2.1028],[-3.0038,2.0507],[-2.9516,2.0002],[-2.9008,1.9512],[-2.8514,1.9037],[-2.8034,1.8576],[-2.7567,1.8128],[-2.7111,1.7692],[-2.6668,1.7269],[-2.6235,1.6857],[-2.5814,1.6457],[-2.5402,1.6067],[-2.5001,1.5687],[-2.4608,1.5318],[-2.4225,1.4957],[-2.3851,1.4606],[-2.3484,1.4264],[-2.3126,1.393],[-2.2775,1.3605],[-2.2432,1.3287],[-2.2096,1.2977],[-2.1766,1.2674],[-2.1443,1.2379],[-2.1127,1.209],[-2.0816,1.1808],[-2.0512,1.1532],[-2.0212,1.1262],[-1.9919,1.0999],[-1.963,1.0741],[-1.9347,1.0489],[-1.9068,1.0242],[-1.8794,1.0],[-1.8525,0.9764],[-1.826,0.9533],[-1.7999,0.9306],[-1.7742,0.9084],[-1.7489,0.8867],[-1.724,0.8654],[-1.6995,0.8446],[-1.6753,0.8241],[-1.6514,0.8041],[-1.6279,0.7845],[-1.6047,0.7652],[-1.5818,0.7464],[-1.5592,0.7279],[-1.5368,0.7097],[-1.5148,0.692],[-1.493,0.6745],[-1.4715,0.6574],[-1.4502,0.6406],[-1.4292,0.6242],[-1.4084,0.608],[-1.3879,0.5922],[-1.3675,0.5766],[-1.3474,0.5614],[-1.3274,0.5464],[-1.3077,0.5317],[-1.2882,0.5173],[-1.2688,0.5032],[-1.2496,0.4893],[-1.2306,0.4757],[-1.2118,0.4623],[-1.1931,0.4492],[-1.1746,0.4363],[-1.1562,0.4237],[-1.138,0.4113],[-1.1199,0.3991],[-1.102,0.3872],[-1.0841,0.3755],[-1.0665,0.364],[-1.0489,0.3528],[-1.0314,0.3417],[-1.0141,0.3309],[-0.9969,0.3203],[-0.9797,0.3098],[-0.9627,0.2996],[-0.9458,0.2896],[-0.9289,0.2798],[-0.9122,0.2702],[-0.8955,0.2607],[-0.879,0.2515],[-0.8625,0.2425],[-0.8461,0.2336],[-0.8297,0.2249],[-0.8135,0.2164],[-0.7973,0.2081],[-0.7811,0.2],[-0.7651,0.192],[-0.7491,0.1842],[-0.7331,0.1766],[-0.7172,0.1692],[-0.7014,0.162],[-0.6856,0.1549],[-0.6698,0.1479],[-0.6541,0.1412],[-0.6385,0.1346],[-0.6229,0.1282],[-0.6073,0.1219],[-0.5918,0.1158],[-0.5763,0.1099],[-0.5608,0.1042],[-0.5454,0.0986],[-0.53,0.0931],[-0.5146,0.0878],[-0.4992,0.0827],[-0.4839,0.0777],[-0.4686,0.0729],[-0.4533,0.0683],[-0.4381,0.0638],[-0.4228,0.0594],[-0.4076,0.0552],[-0.3924,0.0512],[-0.3772,0.0473],[-0.3621,0.0436],[-0.3469,0.0401],[-0.3318,0.0366],[-0.3166,0.0334],[-0.3015,0.0303],[-0.2864,0.0273],[-0.2713,0.0245],[-0.2562,0.0219],[-0.2411,0.0194],[-0.226,0.017],[-0.2109,0.0148],[-0.1958,0.0128],[-0.1808,0.0109],[-0.1657,0.0091],[-0.1506,0.0076],[-0.1355,0.0061],[-0.1205,0.0048],[-0.1054,0.0037],[-0.0904,0.0027],[-0.0753,0.0019],[-0.0602,0.0012],[-0.0452,0.0007],[-0.0301,0.0003],[-0.0151,0.0001],[0.0,0.0]]},{"through":[[0.0,0.0],[0.025,0.0002],[0.05,0.0008],[0.075,0.0019],[0.1,0.0033],[0.125,0.0052],[0.15,0.0075],[0.175,0.0102],[0.1999,0.0133],[0.2249,0.0169],[0.2499,0.0208],[0.2748,0.0252],[0.2997,0.03],[0.3246,0.0352],[0.3494,0.0408],[0.3743,0.0468],[0.3991,0.0532],[0.4238,0.06],[0.4485,0.0673],[0.4731,0.0749],[0.4977,0.0829],[0.5222,0.0914],[0.5466,0.1002],[0.571,0.1094],[0.5952,0.119],[0.6194,0.129],[0.6435,0.1394],[0.6674,0.1502],[0.6912,0.1613],[0.7149,0.1728],[0.7385,0.1846],[0.7619,0.1968],[0.7851,0.2094],[0.8082,0.2223],[0.8311,0.2355],[0.8538,0.249],[0.8763,0.2629],[0.8987,0.2771],[0.9208,0.2916],[0.9426,0.3064],[0.9643,0.3214],[0.9857,0.3368],[1.0068,0.3524],[1.0277,0.3683],[1.0483,0.3844],[1.0686,0.4007],[1.0887,0.4173],[1.1084,0.4341],[1.1278,0.4511],[1.1469,0.4683],[1.1657,0.4857],[1.1841,0.5032],[1.2022,0.5209],[1.2199,0.5388],[1.2373,0.5568],[1.2542,0.5749],[1.2708,0.5931],[1.2871,0.6114],[1.3029,0.6297],[1.3183,0.6482],[1.3333,0.6667],[1.3479,0.6852],[1.3621,0.7038],[1.3759,0.7223],[1.3892,0.7409],[1.4022,0.7595],[1.4146,0.7781],[1.4267,0.7966],[1.4383,0.815],[1.4494,0.8334],[1.4602,0.8518],[1.4704,0.87],[1.4803,0.8882],[1.4896,0.9062],[1.4986,0.9241],[1.5071,0.9419],[1.5151,0.9596],[1.5227,0.9771],[1.5299,0.9944],[1.5366,1.0116],[1.5429,1.0286],[1.5487,1.0454],[1.5541,1.062],[1.5591,1.0784],[1.5637,1.0946],[1.5678,1.1105],[1.5715,1.1263],[1.5749,1.1418],[1.5778,1.157],[1.5803,1.172],[1.5824,1.1868],[1.5842,1.2013],[1.5855,1.2156],[1.5865,1.2295],[1.5871,1.2433],[1.5874,1.2567],[1.5873,1.2698],[1.5869,1.2827],[1.5861,1.2953],[1.585,1.3076],[1.5836,1.3196],[1.5818,1.3314],[1.5798,1.3428],[1.5775,1.354],[1.5748,1.3649],[1.5719,1.3754],[1.5687,1.3857],[1.5653,1.3957],[1.5616,1.4054],[1.5576,1.4149],[1.5534,1.424],[1.549,1.4328],[1.5444,1.4414],[1.5395,1.4497],[1.5344,1.4577],[1.5291,1.4654],[1.5237,1.4729],[1.518,1.4801],[1.5122,1.487],[1.5062,1.4936],[1.5,1.5],[1.4936,1.5062],[1.487,1.5122],[1.4801,1.518],[1.4729,1.5237],[1.4654,1.5291],[1.4577,1.5344],[1.4497,1.5395],[1.4414,1.5444],[1.4328,1.549],[1.424,1.5534],[1.4149,1.5576],[1.4054,1.5616],[1.3957,1.5653],[1.3857,1.5687],[1.3754,1.5719],[1.3649,1.5748],[1.354,1.5775],[1.3428,1.5798],[1.3314,1.5818],[1.3196,1.5836],[1.3076,1.585],[1.2953,1.5861],[1.2827,1.5869],[1.2698,1.5873],[1.2567,1.5874],[1.2433,1.5871],[1.2295,1.5865],[1.2156,1.5855],[1.2013,1.5842],[1.1868,1.5824],[1.172,1.5803],[1.157,1.5778],[1.1418,1.5749],[1.1263,1.5715],[1.1105,1.5678],[1.0946,1.5637],[1.0784,1.5591],[1.062,1.5541],[1.0454,1.5487],[1.0286,1.5429],[1.0116,1.5366],[0.9944,1.5299],[0.9771,1.5227],[0.9596,1.5151],[0.9419,1.5071],[0.9241,1.4986],[0.9062,1.4896],[0.8882,1.4803],[0.87,1.4704],[0.8518,1.4602],[0.8334,1.4494],[0.815,1.4383],[0.7966,1.4267],[0.7781,1.4146],[0.7595,1.4022],[0.7409,1.3892],[0.7223,1.3759],[0.7038,1.3621],[0.6852,1.3479],[0.6667,1.3333],[0.6482,1.3183],[0.6297,1.3029],[0.6114,1.2871],[0.5931,1.2708],[0.5749,1.2542],[0.5568,1.2373],[0.5388,1.2199],[0.5209,1.2022],[0.5032,1.1841],[0.4857,1.1657],[0.4683,1.1469],[0.4511,1.1278],[0.4341,1.1084],[0.4173,1.0887],[0.4007,1.0686],[0.3844,1.0483],[0.3683,1.0277],[0.3524,1.0068],[0.3368,0.9857],[0.3214,0.9643],[0.3064,0.9426],[0.2916,0.9208],[0.2771,0.8987],[0.2629,0.8763],[0.249,0.8538],[0.2355,0.8311],[0.2223,0.8082],[0.2094,0.7851],[0.1968,0.7619],[0.1846,0.7385],[0.1728,0.7149],[0.1613,0.6912],[0.1502,0.6674],[0.1394,0.6435],[0.129,0.6194],[0.119,0.5952],[0.1094,0.571],[0.1002,0.5466],[0.0914,0.5222],[0.0829,0.4977],[0.0749,0.4731],[0.0673,0.4485],[0.06,0.4238],[0.0532,0.3991],[0.0468,0.3743],[0.0408,0.3494],[0.0352,0.3246],[0.03,0.2997],[0.0252,0.2748],[0.0208,0.2499],[0.0169,0.2249],[0.0133,0.1999],[0.0102,0.175],[0.0075,0.15],[0.0052,0.125],[0.0033,0.1],[0.0019,0.075],[0.0008,0.05],[0.0002,0.025],[0.0,0.0]]},{"through":[[0.0,0.0],[0.0001,-0.0151],[0.0003,-0.0301],[0.0007,-0.0452],[0.0012,-0.0602],[0.0019,-0.0753],[0.0027,-0.0904],[0.0037,-0.1054],[0.0048,-0.1205],[0.0061,-0.1355],[0.0076,-0.1506],[0.0091,-0.1657],[0.0109,-0.1808],[0.0128,-0.1958],[0.0148,-0.2109],[0.017,-0.226],[0.0194,-0.2411],[0.0219,-0.2562],[0.0245,-0.2713],[0.0273,-0.2864],[0.0303,-0.3015],[0.0334,-0.3166],[0.0366,-0.3318],[0.0401,-0.3469],[0.0436,-0.3621],[0.0473,-0.3772],[0.0512,-0.3924],[0.0552,-0.4076],[0.0594,-0.4228],[0.0638,-0.4381],[0.0683,-0.4533],[0.0729,-0.4686],[0.0777,-0.4839],[0.0827,-0.4992],[0.0878,-0.5146],[0.0931,-0.53],[0.0986,-0.5454],[0.1042,-0.5608],[0.1099,-0.5763],[0.1158,-0.5918],[0.1219,-0.6073],[0.1282,-0.6229],[0.1346,-0.6385],[0.1412,-0.6541],[0.1479,-0.6698],[0.1549,-0.6856],[0.162,-0.7014],[0.1692,-0.7172],[0.1766,-0.7331],[0.1842,-0.7491],[0.192,-0.7651],[0.2,-0.7811],[0.2081,-0.7973],[0.2164,-0.8135],[0.2249,-0.8297],[0.2336,-0.8461],[0.2425,-0.8625],[0.2515,-0.879],[0.2607,-0.8955],[0.2702,-0.9122],[0.2798,-0.9289],[0.2896,-0.9458],[0.2996,-0.9627],[0.3098,-0.9797],[0.3203,-0.9969],[0.3309,-1.0141],[0.3417,-1.0314],[0.3528,-1.0489],[0.364,-1.0665],[0.3755,-1.0841],[0.3872,-1.102],[0.3991,-1.1199],[0.4113,-1.138],[0.4237,-1.1562],[0.4363,-1.1746],[0.4492,-1.1931],[0.4623,-1.2118],[0.4757,-1.2306],[0.4893,-1.2496],[0.5032,-1.2688],[0.5173,-1.2882],[0.5317,-1.3077],[0.5464,-1.3274],[0.5614,-1.3474],[0.5766,-1.3675],[0.5922,-1.3879],[0.608,-1.4084],[0.6242,-1.4292],[0.6406,-1.4502],[0.6574,-1.4715],[0.6745,-1.493],[0.692,-1.5148],[0.7097,-1.5368],[0.7279,-1.5592],[0.7464,-1.5818],[0.7652,-1.6047],[0.7845,-1.6279],[0.8041,-1.6514],[0.8241,-1.6753],[0.8446,-1.6995],[0.8654,-1.724],[0.8867,-1.7489],[0.9084,-1.7742],[0.9306,-1.7999],[0.9533,-1.826],[0.9764,-1.8525],[1.0,-1.8794],[1.0242,-1.9068],[1.0489,-1.9347],[1.0741,-1.963],[1.0999,-1.9919],[1.1262,-2.0212],[1.1532,-2.0512],[1.1808,-2.0816],[1.209,-2.1127],[1.2379,-2.1443],[1.2674,-2.1766],[1.2977,-2.2096],[1.3287,-2.2432],[1.3605,-2.2775],[1.393,-2.3126],[1.4264,-2.3484],[1.4606,-2.3851],[1.4957,-2.4225],[1.5318,-2.4608],[1.5687,-2.5001],[1.6067,-2.5402],[1.6457,-2.5814],[1.6857,-2.6235],[1.7269,-2.6668],[1.7692,-2.7111],[1.8128,-2.7567],[1.8576,-2.8034],[1.9037,-2.8514],[1.9512,-2.9008],[2.0002,-2.9516],[2.0507,-3.0038],[2.1028,-3.0576],[2.1565,-3.113],[2.212,-3.1702],[2.2693,-3.2291],[2.3285,-3.2899],[2.3898,-3.3527],[2.4532,-3.4176],[2.5189,-3.4847],[2.587,-3.5542],[2.6575,-3.6261],[2.7307,-3.7006],[2.8067,-3.7779],[2.8857,-3.8582],[2.9679,-3.9416],[3.0534,-4.0283],[3.1424,-4.1185],[3.2353,-4.2125],[3.3322,-4.3105],[3.4334,-4.4127],[3.5392,-4.5196],[3.65,-4.6314],[3.7661,-4.7484],[3.8879,-4.8712],[4.0158,-5.0]]}],"segments":[{"from":[-2,5],"to":[5,-2]}],"texts":[{"at":[2.8,-3.0],"text":"y³ + x³ − 3xy = 0","italic":true,"anchor":"start"}],"points":[{"at":[1.5,1.5],"label":"(3/2, 3/2)","labelSide":"ne"}]}
{{< /apfigure >}}

*Finding the tangent line to the **folium of Descartes** at $\left(\tfrac{3}{2},\tfrac{3}{2}\right).$*

**Solution**

Begin by finding $\tfrac{dy}{dx}.$

$$\begin{array}{rcl}\tfrac{d}{dx}(y^3+x^3-3xy)&=&\tfrac{d}{dx}(0)\\[8pt] 3y^2\tfrac{dy}{dx}+3x^2-\left(3y+\tfrac{dy}{dx}3x\right)&=&0\\[8pt] \tfrac{dy}{dx}&=&\tfrac{3y-3x^2}{3y^2-3x}.\end{array}$$

Next, substitute $\left(\tfrac{3}{2},\tfrac{3}{2}\right)$ into $\tfrac{dy}{dx}=\tfrac{3y-3x^2}{3y^2-3x}$ to find the slope of the tangent line:

$$\left.\tfrac{dy}{dx}\right|_{\left(\tfrac{3}{2},\tfrac{3}{2}\right)}=-1.$$

Finally, substitute into the point-slope equation of the line to obtain

$$y=-x+3.$$

### Example: Applying Implicit Differentiation

In a simple video game, a rocket travels in an elliptical orbit whose path is described by the equation $4x^2+25y^2=100.$ The rocket can fire missiles along lines tangent to its path. The object of the game is to destroy an incoming asteroid traveling along the positive $x$-axis toward $(0,0).$ If the rocket fires a missile when it is located at $\left(3,\tfrac{8}{5}\right),$ where will it intersect the $x$-axis?

**Solution**

To solve this problem, we must determine where the line tangent to the graph of $4x^2+25y^2=100$ at $\left(3,\tfrac{8}{5}\right)$ intersects the $x$-axis. Begin by finding $\tfrac{dy}{dx}$ implicitly.

Differentiating, we have

$$8x+50y\tfrac{dy}{dx}=0.$$

Solving for $\tfrac{dy}{dx},$ we have

$$\tfrac{dy}{dx}=-\tfrac{4x}{25y}.$$

The slope of the tangent line is $\left.\tfrac{dy}{dx}\right|_{\left(3,\tfrac{8}{5}\right)}=-\tfrac{3}{10}.$ The equation of the tangent line is $y=-\tfrac{3}{10}x+\tfrac{5}{2}.$ To determine where the line intersects the $x$-axis, solve $0=-\tfrac{3}{10}x+\tfrac{5}{2}.$ The solution is $x=\tfrac{25}{3}.$ The missile intersects the $x$-axis at the point $\left(\tfrac{25}{3},0\right).$

{{< fillin
  question="Find an equation of the line tangent to the hyperbola $x^2-y^2=16$ at the point $(5,3).$ Enter the equation in the form $y=mx+b.$"
  answer="y=\frac{5}{3}x-\frac{16}{3}"
  answerForm="slope-intercept-form"
  answerDisplay="$y=\tfrac{5}{3}x-\tfrac{16}{3}$"
  hint="$\tfrac{dy}{dx}=\tfrac{x}{y}$"
>}}

## Key concepts

- We use implicit differentiation to find derivatives of implicitly defined functions (functions defined by equations).
- By using implicit differentiation, we can find the equation of a tangent line to the graph of a curve.

## Key terms

- **implicit differentiation** — is a technique for computing $\tfrac{dy}{dx}$ for a function defined by an equation, accomplished by differentiating both sides of the equation (remembering to treat the variable $y$ as a function) and solving for $\tfrac{dy}{dx}$

## Practice

### Find the derivative of a complicated function by using implicit differentiation

{{< fillin
  question="Use implicit differentiation to find $\tfrac{dy}{dx}$ for $6x^2+3y^2=12.$ Differentiate both sides as written."
  answer="\frac{-2x}{y}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{-2x}{y}$"
  hint="Differentiate each term with respect to $x,$ using the chain rule on $3y^2,$ then solve for $\tfrac{dy}{dx}.$"
>}}

{{< fillin
  question="Use implicit differentiation to find $\tfrac{dy}{dx}$ for $3x^3+9xy^2=5x^3.$ Differentiate both sides as written."
  answer="\frac{x}{3y}-\frac{y}{2x}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{x}{3y}-\tfrac{y}{2x}$"
  hint="Differentiate each term with respect to $x,$ using the product rule and the chain rule on $9xy^2,$ then solve for $\tfrac{dy}{dx}.$"
>}}

{{< fillin
  question="Use implicit differentiation to find $\tfrac{dy}{dx}$ for $y\sqrt{x+4}=xy+8.$ Differentiate both sides as written."
  answer="\frac{y-\frac{y}{2\sqrt{x+4}}}{\sqrt{x+4}-x}"
  answerDisplay="$\tfrac{dy}{dx}=\cfrac{y-\tfrac{y}{2\sqrt{x+4}}}{\sqrt{x+4}-x}$"
  hint="Differentiate each term with respect to $x,$ using the product rule on $y\sqrt{x+4}$ and on $xy,$ then collect the terms in $\tfrac{dy}{dx}$ and solve."
>}}

{{< fillin
  question="Use implicit differentiation to find $\tfrac{dy}{dx}$ for $y\sin(xy)=y^2-2.$ Differentiate both sides as written."
  answer="\frac{y^{2}\cos(xy)}{2y-\sin(xy)-xy\cos(xy)}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{y^2\cos(xy)}{2y-\sin(xy)-xy\cos(xy)}$"
  hint="Differentiate each term with respect to $x,$ using the product rule on $y\sin(xy)$ and the chain rule on $\sin(xy),$ then collect the terms in $\tfrac{dy}{dx}$ and solve."
>}}

{{< fillin
  question="Use implicit differentiation to find $\tfrac{dy}{dx}$ for $x^3y+xy^3=-8.$ Differentiate both sides as written."
  answer="\frac{-3x^{2}y-y^{3}}{x^{3}+3xy^{2}}"
  answerDisplay="$\tfrac{dy}{dx}=\tfrac{-3x^2y-y^3}{x^3+3xy^2}$"
  hint="Differentiate each term with respect to $x,$ using the product rule on $x^3y$ and on $xy^3,$ then collect the terms in $\tfrac{dy}{dx}$ and solve."
>}}

{{< fillin
  question="The volume of a right circular cone of radius $x$ and height $y$ is given by $V=\tfrac{1}{3}\pi x^2y.$ Suppose that the volume of the cone is a constant. Find $\tfrac{dy}{dx}$ when $x=4$ and $y=16.$"
  answer="-8"
  answerForm="decimal"
  answerDisplay="$\tfrac{dy}{dx}=-8$"
  hint="Differentiate both sides with respect to $x,$ treating $V$ as a constant and $y$ as a function of $x,$ then solve for $\tfrac{dy}{dx}$ and substitute."
>}}

{{< fillin
  question="Consider a closed rectangular box with a square base with side $x$ and height $y.$ If the surface area of the rectangular box is 78 square feet, find $\tfrac{dy}{dx}$ when $x=3$ feet and $y=5$ feet. Round to $2$ decimal places."
  answer="-2.67"
  answerForm="decimal"
  answerDisplay="$\tfrac{dy}{dx}\approx-2.67$"
  hint="Write the surface area as the sum of the areas of the six faces, set it equal to the given area, and differentiate both sides with respect to $x.$"
>}}

{{< fillin
  question="Use implicit differentiation to determine $y'$ for $x=\cos y.$ Enter the answer in terms of $x.$"
  answer="-\frac{1}{\sqrt{1-x^{2}}}"
  answerDisplay="$y'=-\tfrac{1}{\sqrt{1-x^2}}$"
  hint="Differentiate both sides with respect to $x,$ solve for $y',$ and use $\sin^2y+\cos^2y=1$ to write $\sin y$ in terms of $x.$"
>}}

The number of cell phones produced when $x$ dollars is spent on labor and $y$ dollars is spent on capital invested by a manufacturer can be modeled by the equation $60x^{3/4}y^{1/4}=3240.$

{{< fillin
  question="Find $\tfrac{dy}{dx}$ and evaluate at the point $(81,16).$ Round to $4$ decimal places."
  answer="-0.5926"
  answerForm="decimal"
  answerDisplay="$\tfrac{dy}{dx}\approx-0.5926$"
  hint="Differentiate both sides with respect to $x,$ using the product rule on the left, solve for $\tfrac{dy}{dx},$ and substitute $x=81$ and $y=16.$"
>}}

{{< multiplechoice
  question="Interpret the value of $\tfrac{dy}{dx}$ at the point $(81,16).$"
  answer="When \$81 is spent on labor and \$16 is spent on capital, the amount spent on capital is decreasing by $\lvert\tfrac{dy}{dx}\rvert$ dollars per \$1 spent on labor."
  hint="Read $\tfrac{dy}{dx}$ as the change in $y$ for each additional dollar of $x,$ and let its sign tell the direction of that change."
>}}
When \$81 is spent on labor and \$16 is spent on capital, the amount spent on capital is increasing by $\lvert\tfrac{dy}{dx}\rvert$ dollars per \$1 spent on labor.
When \$81 is spent on labor and \$16 is spent on capital, the amount spent on capital is decreasing by $\lvert\tfrac{dy}{dx}\rvert$ dollars per \$1 spent on labor.
When \$81 is spent on labor and \$16 is spent on capital, the amount spent on labor is decreasing by $\lvert\tfrac{dy}{dx}\rvert$ dollars per \$1 spent on capital.
When \$81 is spent on labor and \$16 is spent on capital, the number of cell phones produced is decreasing by $\lvert\tfrac{dy}{dx}\rvert$ per \$1 spent on labor.
{{< /multiplechoice >}}

### Use implicit differentiation to determine the equation of a tangent line

{{< fillin
  question="Find an equation of the tangent line to the graph of $x^2y^2+5xy=14$ at the point $(2,1).$ Enter the equation in the form $y=mx+b.$"
  answer="y=\frac{-1}{2}x+2"
  answerForm="slope-intercept-form"
  answerDisplay="$y=\tfrac{-1}{2}x+2$"
  hint="Differentiate implicitly, substitute the point to find the slope, and use the point-slope equation of the line."
>}}

{{< fillin
  question="Find an equation of the tangent line to the graph of $xy^2+\sin(\pi y)-2x^2=10$ at the point $(2,-3).$ Enter the equation in the form $y=mx+b.$"
  answer="y=\frac{1}{\pi+12}x-\frac{3\pi+38}{\pi+12}"
  answerForm="solved:y"
  answerDisplay="$y=\tfrac{1}{\pi+12}x-\tfrac{3\pi+38}{\pi+12}$"
  hint="Differentiate implicitly, using the chain rule on $\sin(\pi y),$ substitute the point to find the slope, and use the point-slope equation of the line."
>}}

{{< fillin
  question="Find an equation of the tangent line to the graph of $xy+\sin(x)=1$ at the point $\left(\tfrac{\pi}{2},0\right).$ Enter the equation in the form $y=mx+b.$"
  answer="y=0"
  answerForm="slope-intercept-form"
  answerDisplay="$y=0$"
  hint="Differentiate implicitly, using the product rule on $xy,$ substitute the point to find the slope, and use the point-slope equation of the line."
>}}

{{< fillin
  question="Find an equation of the tangent line to the graph of the equation $\tan^{-1}(x+y)=x^2+\tfrac{\pi}{4}$ at the point $(0,1).$ Enter the equation in the form $y=mx+b.$"
  answer="y=-x+1"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-x+1$"
  hint="Differentiate both sides, using the chain rule on $\tan^{-1}(x+y),$ substitute the point to find the slope, and use the point-slope equation of the line."
>}}

For the equation $x^2+2xy-3y^2=0:$

{{< fillin
  question="Find an equation of the normal to the tangent line at the point $(1,1).$ Enter the equation in the form $y=mx+b.$"
  answer="y=-x+2"
  answerForm="slope-intercept-form"
  answerDisplay="$y=-x+2$"
  hint="Find the slope of the tangent line at $(1,1)$ implicitly; the normal line is perpendicular to the tangent line, so its slope is the negative reciprocal."
>}}

{{< fillin
  question="At what other point does the normal line to the tangent line at the point $(1,1)$ intersect the graph of the equation? Enter the point as an ordered pair."
  answer="(3,-1)"
  answerForm="decimal"
  answerDisplay="$(3,-1)$"
  hint="Substitute the equation of the normal line, solved for $y,$ into $x^2+2xy-3y^2=0$ and solve for $x.$"
>}}

For the equation $x^2+xy+y^2=7:$

{{< fillin
  question="Find the $x$-intercept(s). Enter the points as ordered pairs, separated by commas."
  answer="(-\sqrt{7},0),(\sqrt{7},0)"
  answerForm="simplified-radical"
  answerMode="unordered"
  answerDisplay="$\left(\pm\sqrt{7},0\right)$"
  hint="An $x$-intercept has $y=0:$ substitute and solve for $x.$"
>}}

{{< fillin
  question="Find the slope of the tangent line(s) at the $x$-intercept(s). Enter the slope at each $x$-intercept, separated by commas."
  answer="-2,-2"
  answerForm="decimal"
  answerMode="unordered"
  answerDisplay="$-2$ at each intercept"
  hint="Find $\tfrac{dy}{dx}$ implicitly and evaluate it at each point where $y=0.$"
>}}

{{< multiplechoice
  question="What do the slopes of the tangent lines at the $x$-intercepts indicate about those tangent lines?"
  answer="They are parallel since the slope is the same at both intercepts."
  hint="Compare the slopes at the two intercepts, and recall what equal, opposite, or negative-reciprocal slopes say about two lines."
>}}
They are perpendicular since the slopes are negative reciprocals of each other.
They meet on the $y$-axis since the slopes are opposites of each other.
They are parallel since the slope is the same at both intercepts.
They are the same line since the slope is the same at both intercepts.
{{< /multiplechoice >}}

---

<small>This section is adapted from [Calculus Volume 1, Section 3.8: Implicit Differentiation](https://openstax.org/books/calculus-volume-1/pages/3-8-implicit-differentiation) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window: the four graphs of functions defined by $x^2+y^2=25$ are drawn as exact circular arcs and stacked one under another, the circle with its tangent line and the folium of Descartes with its tangent line are drawn in one color, the folium sampled from its parametric equations and its point of tangency marked with a dot the source does not draw; open circles, which the source does not draw, stand at the ends of the graph defined in two pieces; cross-references to numbered figures and examples are reworded to point to them in place. The second condition of the piecewise function in the opening paragraphs is corrected from $0<x<25$ to $0<x<5$ (see the source note there), and the quotient-rule step of the second-derivative example names $\tfrac{d}{dx}$ where the source prints $\tfrac{d}{dy}.$ The hint of the first checkpoint names $\tan y$ where the source prints $\tan$ alone, with “problem-solving” hyphenated. Each checkpoint is an interactive component, and the tangent-line checkpoint asks for the equation in the form $y=mx+b.$ Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the implicit-derivative exercises add “Differentiate both sides as written.”, since a learner who first solves for $y$ or divides out a factor reaches an expression equal to the key only on the curve; the tangent-line exercises ask for the equation of the tangent line and not the calculator graph; the cell-phone exercise asks for the value of $\tfrac{dy}{dx}$ rounded to $4$ decimal places and then its interpretation as a choice among descriptions that name the rate rather than its value; the box exercise carries the set’s description of the box and asks for the value rounded to $2$ decimal places; the exercise on $x=\cos y$ asks for $y'$ in terms of $x$ and does not ask whether it agrees with the earlier formula, and in the $x$-intercept exercise the slopes at the two $x$-intercepts are entered one for each intercept, and what they indicate is asked as a choice among descriptions.</small>
