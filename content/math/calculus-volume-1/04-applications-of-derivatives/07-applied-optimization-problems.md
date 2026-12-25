---
title: Applied Optimization Problems
description: >-
  Setting up and solving optimization problems: introducing variables,
  writing the quantity to be maximized or minimized as a function of one
  variable, identifying the domain of consideration, and locating the
  extreme value over a closed, bounded interval or over an open or unbounded
  one — adapted from OpenStax Calculus Volume 1, Section 4.7.
source_section: "4.7"
weight: 7
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Set up and solve optimization problems in several applied fields.
{{< /callout >}}

One common application of calculus is calculating the minimum or maximum value of a function. For example, companies often want to minimize production costs or maximize revenue. In manufacturing, it is often desirable to minimize the amount of material used to package a product with a certain volume. In this section, we show how to set up these types of minimization and maximization problems and solve them by using the tools developed in this chapter.

## Solving Optimization Problems over a Closed, Bounded Interval

The basic idea of the **optimization problems** that follow is the same. We have a particular quantity that we are interested in maximizing or minimizing. However, we also have some auxiliary condition that needs to be satisfied. For example, in the next example, we are interested in maximizing the area of a rectangular garden. Certainly, if we keep making the side lengths of the garden larger, the area will continue to become larger. However, what if we have some restriction on how much fencing we can use for the perimeter? In this case, we cannot make the garden as large as we like. Let’s look at how we can maximize the area of a rectangle subject to some constraint on the perimeter.

### Example: Maximizing the Area of a Garden

A rectangular garden is to be constructed using a rock wall as one side of the garden and wire fencing for the other three sides (see the figure below). Given $100$ ft of wire fencing, determine the dimensions that would create a garden of maximum area. What is the maximum area?

{{< apfigure kind="figure" >}}
{"ariaLabel":"A rectangular garden drawn as a rectangle. Its left and right sides, the fencing perpendicular to the wall, are each labeled x, and its top side, parallel to the wall, is labeled y. A rock wall, drawn as a shaded strip, runs along the entire bottom side.","unit":34,"polygons":[{"points":[[0,0],[0,5],[6,5],[6,0]],"edgeLabels":["\\mathit{x}","\\mathit{y}","\\mathit{x}",null]},{"points":[[0,-0.45],[0,0],[6,0],[6,-0.45]],"fill":true}],"texts":[{"at":[3,-1.0],"text":"rock wall","anchor":"middle"}]}
{{< /apfigure >}}

*We want to determine the measurements $x$ and $y$ that will create a garden with a maximum area using $100$ ft of fencing.*

**Solution**

Let $x$ denote the length of the side of the garden perpendicular to the rock wall and $y$ denote the length of the side parallel to the rock wall. Then the area of the garden is

$$A=x\cdot y.$$

We want to find the maximum possible area subject to the constraint that the total fencing is $100\text{ ft}.$ From the figure, the total amount of fencing used will be $2x+y.$ Therefore, the constraint equation is

$$2x+y=100.$$

Solving this equation for $y,$ we have $y=100-2x.$ Thus, we can write the area as

$$A(x)=x\cdot(100-2x)=100x-2x^2.$$

Before trying to maximize the area function $A(x)=100x-2x^2,$ we need to determine the domain under consideration. To construct a rectangular garden, we certainly need the lengths of both sides to be positive. Therefore, we need $x>0$ and $y>0.$ Since $y=100-2x,$ if $y>0,$ then $x<50.$ Therefore, we are trying to determine the maximum value of $A(x)$ for $x$ over the open interval $(0,50).$ We do not know that a function necessarily has a maximum value over an open interval. However, we do know that a continuous function has an absolute maximum (and absolute minimum) over a closed interval. Therefore, let’s consider the function $A(x)=100x-2x^2$ over the closed interval $[0,50].$ If the maximum value occurs at an interior point, then we have found the value $x$ in the open interval $(0,50)$ that maximizes the area of the garden. Therefore, we consider the following problem:

Maximize $A(x)=100x-2x^2$ over the interval $[0,50].$

As mentioned earlier, since $A$ is a continuous function on a closed, bounded interval, by the extreme value theorem, it has a maximum and a minimum. These extreme values occur either at endpoints or critical points. At the endpoints, $A(x)=0.$ Since the area is positive for all $x$ in the open interval $(0,50),$ the maximum must occur at a critical point. Differentiating the function $A(x),$ we obtain

$$A'(x)=100-4x.$$

Therefore, the only critical point is $x=25$ (see the figure below). We conclude that the maximum area must occur when $x=25.$ Then we have $y=100-2x=100-2(25)=50.$ To maximize the area of the garden, let $x=25$ ft and $y=50\text{ ft}.$ The area of this garden is $1{,}250\text{ ft}^2.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of A(x) = 100x − 2x² from x = 0 to x = 50: a downward-opening parabola rising from (0, 0) to its highest point at (25, 1,250) and falling back to (50, 0). A dashed horizontal line at height 1,250 and a dashed vertical line at x = 25 meet at the highest point, beside the text “Maximum area is 1,250 square feet when x = 25 feet.” The x-axis is numbered from −10 to 55 by fives and the y-axis from −200 to 1,400 by two hundreds.","xMin":-10,"xMax":57,"yMin":-200,"yMax":1500,"xUnit":5.8,"yUnit":0.16,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":200,"quadratics":[{"a":-2,"b":100,"c":0,"from":0,"to":50,"arrows":false}],"segments":[{"from":[0,1250],"to":[56,1250],"dashed":true},{"from":[25,0],"to":[25,1250],"dashed":true}],"texts":[{"at":[28,1440],"text":"Maximum area is 1,250 square feet","anchor":"middle"},{"at":[28,1330],"text":"when \\mathit{x} = 25 feet","anchor":"middle"},{"at":[38,1050],"text":"A(x) = 100x − 2x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*To maximize the area of the garden, we need to find the maximum value of the function $A(x)=100x-2x^2.$*

{{< fillin
  question="Determine the maximum area if we want to make the same rectangular garden as in the figure above, but we have $200$ ft of fencing. Enter the area in square feet."
  answer="5000"
  answerForm="decimal-or-fraction"
  answerDisplay="$5{,}000\text{ ft}^2$"
  hint="We need to maximize the function $A(x)=200x-2x^2$ over the interval $[0,100].$"
>}}

Now let’s look at a general strategy for solving optimization problems similar to the garden example above.

{{< callout type="info" >}}
**Problem-Solving Strategy: Solving Optimization Problems**

1. Introduce all variables. If applicable, draw a figure and label all variables.
2. Determine which quantity is to be maximized or minimized, and for what range of values of the other variables (if this can be determined at this time).
3. Write a formula for the quantity to be maximized or minimized in terms of the variables. This formula may involve more than one variable.
4. Write any equations relating the independent variables in the formula from step $3.$ Use these equations to write the quantity to be maximized or minimized as a function of one variable.
5. Identify the domain of consideration for the function in step $4$ based on the physical problem to be solved.
6. Locate the maximum or minimum value of the function from step $4.$ This step typically involves looking for critical points and evaluating a function at endpoints.
{{< /callout >}}

Now let’s apply this strategy to maximize the volume of an open-top box given a constraint on the amount of material to be used.

### Example: Maximizing the Volume of a Box

An open-top box is to be made from a $24$ in. by $36$ in. piece of cardboard by removing a square from each corner of the cardboard and folding up the flaps on each side. What size square should be cut out of each corner to get a box with the maximum volume?

**Solution**

Step 1: Let $x$ be the side length of the square to be removed from each corner (see the figure below). Then, the remaining four flaps can be folded up to form an open-top box. Let $V$ be the volume of the resulting box.

{{< apfigure kind="figure" >}}
{"ariaLabel":"Left: a rectangle 24 in wide and 36 in tall, with dimension lines marking each side, and a small dashed square at each corner; the two sides of the upper-left square are labeled x. Right: an open-top box drawn in perspective, its edges hidden from view dashed. The front edge of its base is labeled 24 − 2x in, the edge running back from it is labeled 36 − 2x in, and its height is labeled x.","unit":5.2,"polygons":[{"points":[[0,0],[24,0],[24,36],[0,36]]},{"points":[[39.0,2.7],[55.0,2.7],[55.0,6.7],[39.0,6.7]]}],"segments":[{"from":[2.2,36],"to":[2.2,33.8],"dashed":true},{"from":[0,33.8],"to":[2.2,33.8],"dashed":true},{"from":[21.8,36],"to":[21.8,33.8],"dashed":true},{"from":[24,33.8],"to":[21.8,33.8],"dashed":true},{"from":[2.2,0],"to":[2.2,2.2],"dashed":true},{"from":[0,2.2],"to":[2.2,2.2],"dashed":true},{"from":[21.8,0],"to":[21.8,2.2],"dashed":true},{"from":[24,2.2],"to":[21.8,2.2],"dashed":true},{"from":[0,38.2],"to":[24,38.2],"arrow":"both","gapTexts":true},{"from":[0,37],"to":[0,39.2]},{"from":[24,37],"to":[24,39.2]},{"from":[29.5,0],"to":[29.5,36],"arrow":"both","gapTexts":true},{"from":[25.5,0],"to":[30.6,0]},{"from":[25.5,36],"to":[30.6,36]},{"from":[55.0,2.7],"to":[65.204,16.745]},{"from":[55.0,6.7],"to":[65.204,20.745]},{"from":[65.204,16.745],"to":[65.204,20.745]},{"from":[39.0,6.7],"to":[49.204,20.745]},{"from":[49.204,20.745],"to":[65.204,20.745]},{"from":[39.0,2.7],"to":[49.204,16.745],"dashed":true},{"from":[49.204,16.745],"to":[65.204,16.745],"dashed":true},{"from":[49.204,16.745],"to":[49.204,20.745],"dashed":true}],"texts":[{"at":[12,38.2],"text":"24 in","anchor":"middle","dy":5},{"at":[29.5,18],"text":"36 in","anchor":"middle","dy":5},{"at":[2.9,34.2],"text":"x","italic":true,"anchor":"start"},{"at":[1.1,31.6],"text":"x","italic":true,"anchor":"middle"},{"at":[47.0,0.10000000000000009],"text":"24 − 2\\mathit{x} in","anchor":"middle"},{"at":[53.8,4.1],"text":"x","italic":true,"anchor":"middle"},{"at":[62.302,9.722],"text":"36 − 2\\mathit{x} in","anchor":"start"}]}
{{< /apfigure >}}

*A square with side length $x$ inches is removed from each corner of the piece of cardboard. The remaining flaps are folded to form an open-top box.*

Step 2: We are trying to maximize the volume of a box. Therefore, the problem is to maximize $V.$

Step 3: As mentioned in step $2,$ we are trying to maximize the volume of a box. The volume of a box is $V=L\cdot W\cdot H,$ where $L,W,\text{ and }H$ are the length, width, and height, respectively.

Step 4: From the figure, we see that the height of the box is $x$ inches, the length is $36-2x$ inches, and the width is $24-2x$ inches. Therefore, the volume of the box is

$$V(x)=(36-2x)(24-2x)x=4x^3-120x^2+864x.$$

Step 5: To determine the domain of consideration, let’s examine the figure. Certainly, we need $x>0.$ Furthermore, the side length of the square cannot be greater than or equal to half the length of the shorter side, $24$ in.; otherwise, one of the flaps would be completely cut off. Therefore, we are trying to determine whether there is a maximum volume of the box for $x$ over the open interval $(0,12).$ Since $V$ is a continuous function over the closed interval $[0,12],$ we know $V$ will have an absolute maximum over the closed interval. Therefore, we consider $V$ over the closed interval $[0,12]$ and check whether the absolute maximum occurs at an interior point.

Step 6: Since $V(x)$ is a continuous function over the closed, bounded interval $[0,12],$ $V$ must have an absolute maximum (and an absolute minimum). Since $V(x)=0$ at the endpoints and $V(x)>0$ for $0<x<12,$ the maximum must occur at a critical point. The derivative is

$$V'(x)=12x^2-240x+864.$$

To find the critical points, we need to solve the equation

$$12x^2-240x+864=0.$$

Dividing both sides of this equation by $12,$ the problem simplifies to solving the equation

$$x^2-20x+72=0.$$

Using the quadratic formula, we find that the critical points are

$$x=\tfrac{20\pm\sqrt{(-20)^2-4(1)(72)}}{2}=\tfrac{20\pm\sqrt{112}}{2}=\tfrac{20\pm4\sqrt{7}}{2}=10\pm2\sqrt{7}.$$

Since $10+2\sqrt{7}$ is not in the domain of consideration, the only critical point we need to consider is $10-2\sqrt{7}.$ Therefore, the volume is maximized if we let $x=10-2\sqrt{7}\text{ in}.$ The maximum volume is $V(10-2\sqrt{7})=640+448\sqrt{7}\approx1{,}825\text{ in.}^3$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of V(x) = 4x³ − 120x² + 864x from x = 0 to x = 12: the curve rises from (0, 0) to its highest point, near (4.7, 1,825), then falls back to (12, 0). A dashed horizontal line at height about 1,825 and a dashed vertical line at x ≈ 4.7 meet at the highest point, beside the text “Maximum volume is approximately 1,825 cubic inches when x ≈ 4.7 inches.” The x-axis is numbered from −2 to 16 by ones and the y-axis from −250 to 2,000 by 250s.","xMin":-2,"xMax":16,"yMin":-250,"yMax":2240,"xUnit":22,"yUnit":0.115,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":250,"yLabel":"V(x)","cubics":[{"a":4,"b":-120,"c":864,"d":0,"from":0,"to":12,"arrows":false}],"segments":[{"from":[0,1825.3],"to":[15.5,1825.3],"dashed":true},{"from":[4.7085,0],"to":[4.7085,1825.3],"dashed":true}],"texts":[{"at":[7.6,2170],"text":"Maximum volume is approximately","anchor":"middle"},{"at":[7.6,2010],"text":"1,825 cubic inches when \\mathit{x} ≈ 4.7 inches","anchor":"middle"},{"at":[8,1400],"text":"V(x) = 4x³ − 120x² + 864x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*Maximizing the volume of the box leads to finding the maximum value of a cubic polynomial.*

Watch a [video](http://www.openstax.org/l/20_boxvolume) about optimizing the volume of a box.

{{< fillin
  question="Suppose the dimensions of the cardboard in the example above are 20 in. by 30 in. Let $x$ be the side length of each square and write the volume of the open-top box as a function of $x.$ Enter the volume $V(x),$ in cubic inches."
  answer="x(20-2x)(30-2x)"
  answerDisplay="$V(x)=x(20-2x)(30-2x)$"
  hint="The volume of the box is $L\cdot W\cdot H.$"
>}}

{{< fillin
  question="For the same 20 in. by 30 in. piece of cardboard, with $x$ the side length of each square, determine the domain of consideration for $x.$ Enter the domain as a closed interval."
  answer="[0,10]"
  answerForm="decimal"
  answerDisplay="$[0,10]$"
  hint="Find the values of $x$ for which no side length of the box is negative, endpoints included, as in the example above."
>}}

### Example: Minimizing Travel Time

An island is $2\text{ mi}$ due north of its closest point along a straight shoreline. A visitor is staying at a cabin on the shore that is $6\text{ mi}$ west of that point. The visitor is planning to go from the cabin to the island. Suppose the visitor runs at a rate of $8\text{ mph}$ and swims at a rate of $3\text{ mph}.$ How far should the visitor run before swimming to minimize the time it takes to reach the island?

**Solution**

Step 1: Let $x$ be the distance running and let $y$ be the distance swimming (see the figure below). Let $T$ be the time it takes to get from the cabin to the island.

{{< apfigure kind="figure" >}}
{"ariaLabel":"The cabin, a dot at the left, and a straight shoreline running from it to the right. A second dot on the shore marks where the visitor stops running, and a third dot on the shore lies directly below the island, which is a dot 2 miles above it. The running path from the cabin to the stopping point is marked x miles, the swimming path from the stopping point straight to the island is marked y miles, the stretch of shore from the stopping point to the point below the island is marked 6 − x miles, the whole stretch from the cabin to the point below the island is marked 6 miles, and the distance from the shore up to the island is marked 2 miles.","unit":44,"points":[{"at":[0,0]},{"at":[4,0]},{"at":[6,0]},{"at":[6,2]}],"segments":[{"from":[0,0],"to":[6,0]},{"from":[4,0],"to":[6,2]},{"from":[6,0],"to":[6,2]},{"from":[0,-0.35],"to":[4,-0.35],"arrow":"both","gapTexts":true},{"from":[4,-0.35],"to":[6,-0.35],"arrow":"both","gapTexts":true},{"from":[0,-0.85],"to":[6,-0.85],"arrow":"both","gapTexts":true},{"from":[0,-0.15],"to":[0,-1.0]},{"from":[4,-0.15],"to":[4,-0.5]},{"from":[6,-0.15],"to":[6,-1.0]},{"from":[6.4,0],"to":[6.4,2],"arrow":"both"},{"from":[6.15,0],"to":[6.6,0]},{"from":[6.15,2],"to":[6.6,2]},{"from":[3.6,0.4],"to":[5.6,2.4],"arrow":"both","gapTexts":true}],"texts":[{"at":[2,-0.35],"text":"\\mathit{x} miles","anchor":"middle","dy":5},{"at":[5,-0.35],"text":"6 − \\mathit{x} miles","anchor":"middle","dy":5},{"at":[3,-0.85],"text":"6 miles","anchor":"middle","dy":5},{"at":[6.55,1],"text":"2 miles","anchor":"start","dy":5},{"at":[4.6,1.4],"text":"\\mathit{y} miles","anchor":"middle","dy":5},{"at":[-0.2,0.35],"text":"cabin","anchor":"middle"},{"at":[6.2,2.3],"text":"island","anchor":"start"}]}
{{< /apfigure >}}

*How can we choose $x$ and $y$ to minimize the travel time from the cabin to the island?*

Step 2: The problem is to minimize $T.$

Step 3: To find the time spent traveling from the cabin to the island, add the time spent running and the time spent swimming. Since Distance $=$ Rate $\times$ Time $(D=R\times T),$ the time spent running is

$$T_{\text{running}}=\tfrac{D_{\text{running}}}{R_{\text{running}}}=\tfrac{x}{8},$$

and the time spent swimming is

$$T_{\text{swimming}}=\tfrac{D_{\text{swimming}}}{R_{\text{swimming}}}=\tfrac{y}{3}.$$

Therefore, the total time spent traveling is

$$T=\tfrac{x}{8}+\tfrac{y}{3}.$$

Step 4: From the figure, the line segment of $y$ miles forms the hypotenuse of a right triangle with legs of length $2\text{ mi}$ and $6-x\text{ mi}.$ Therefore, by the Pythagorean theorem, $2^2+(6-x)^2=y^2,$ and we obtain $y=\sqrt{(6-x)^2+4}.$ Thus, the total time spent traveling is given by the function

$$T(x)=\tfrac{x}{8}+\tfrac{\sqrt{(6-x)^2+4}}{3}.$$

Step 5: From the figure, we see that $0\le x\le6.$ Therefore, $[0,6]$ is the domain of consideration.

Step 6: Since $T(x)$ is a continuous function over a closed, bounded interval, it has a maximum and a minimum. Let’s begin by looking for any critical points of $T$ over the interval $[0,6].$ The derivative is

$$T'(x)=\tfrac{1}{8}-\tfrac{1}{2}\tfrac{[(6-x)^2+4]^{-1/2}}{3}\cdot2(6-x)=\tfrac{1}{8}-\tfrac{(6-x)}{3\sqrt{(6-x)^2+4}}.$$

If $T'(x)=0,$ then

$$\tfrac{1}{8}=\tfrac{6-x}{3\sqrt{(6-x)^2+4}}.$$

Therefore,

$$3\sqrt{(6-x)^2+4}=8(6-x).$$

Squaring both sides of this equation, we see that if $x$ satisfies this equation, then $x$ must satisfy

$$9[(6-x)^2+4]=64(6-x)^2,$$

which implies

$$55(6-x)^2=36.$$

We conclude that if $x$ is a critical point, then $x$ satisfies

$$(x-6)^2=\tfrac{36}{55}.$$

Therefore, the possibilities for critical points are

$$x=6\pm\tfrac{6}{\sqrt{55}}.$$

Since $x=6+6/\sqrt{55}$ is not in the domain, it is not a possibility for a critical point. On the other hand, $x=6-6/\sqrt{55}$ is in the domain. Since we squared both sides of the equation $3\sqrt{(6-x)^2+4}=8(6-x)$ to arrive at the possible critical points, it remains to verify that $x=6-6/\sqrt{55}$ satisfies that equation. Since $x=6-6/\sqrt{55}$ does satisfy that equation, we conclude that $x=6-6/\sqrt{55}$ is a critical point, and it is the only one. To justify that the time is minimized for this value of $x,$ we just need to check the values of $T(x)$ at the endpoints $x=0$ and $x=6,$ and compare them with the value of $T(x)$ at the critical point $x=6-6/\sqrt{55}.$ We find that $T(0)\approx2.108\text{ h}$ and $T(6)\approx1.417\text{ h},$ whereas $T(6-6/\sqrt{55})\approx1.368\text{ h}.$ Therefore, we conclude that $T$ has an absolute minimum at $x\approx5.19$ mi.

*Source note:* the source says “a local minimum” here; comparing the value at the critical point with the values at both endpoints shows an absolute minimum over $[0,6].$

{{< fillin
  question="Suppose the island is $1$ mi from shore, and the distance from the cabin to the point on the shore closest to the island is $15\text{ mi}.$ Suppose a visitor swims at the rate of $2.5\text{ mph}$ and runs at a rate of $6\text{ mph}.$ Let $x$ denote the distance the visitor will run before swimming, and find a function for the time it takes the visitor to get from the cabin to the island. Enter the time $T(x),$ in hours, as a function of $x.$"
  answer="\frac{x}{6}+\frac{\sqrt{(15-x)^{2}+1}}{2.5}"
  answerDisplay="$T(x)=\tfrac{x}{6}+\tfrac{\sqrt{(15-x)^2+1}}{2.5}$"
  hint="The time $T=T_{\text{running}}+T_{\text{swimming}}.$"
>}}

In business, companies are interested in maximizing revenue. In the following example, we consider a scenario in which a company has collected data on how many cars it is able to lease, depending on the price it charges its customers to rent a car. Let’s use these data to determine the price the company should charge to maximize the amount of money it brings in.

### Example: Maximizing Revenue

Owners of a car rental company have determined that if they charge customers $p$ dollars per day to rent a car, where $50\le p\le200,$ the number of cars $n$ they rent per day can be modeled by the linear function $n(p)=1000-5p.$ If they charge \$50 per day or less, they will rent all their cars. If they charge \$200 per day or more, they will not rent any cars. Assuming the owners plan to charge customers between \$50 per day and \$200 per day to rent a car, how much should they charge to maximize their revenue?

**Solution**

Step 1: Let $p$ be the price charged per car per day and let $n$ be the number of cars rented per day. Let $R$ be the revenue per day.

Step 2: The problem is to maximize $R.$

Step 3: The revenue (per day) is equal to the number of cars rented per day times the price charged per car per day—that is, $R=n\times p.$

Step 4: Since the number of cars rented per day is modeled by the linear function $n(p)=1000-5p,$ the revenue $R$ can be represented by the function

$$R(p)=n\times p=(1000-5p)p=-5p^2+1000p.$$

Step 5: Since the owners plan to charge between \$50 per car per day and \$200 per car per day, the problem is to find the maximum revenue $R(p)$ for $p$ in the closed interval $[50,200].$

Step 6: Since $R$ is a continuous function over the closed, bounded interval $[50,200],$ it has an absolute maximum (and an absolute minimum) in that interval. To find the maximum value, look for critical points. The derivative is $R'(p)=-10p+1000.$ Therefore, the critical point is $p=100.$ When $p=100,$ $R(100)=\text{\textdollar}50{,}000.$ When $p=50,$ $R(p)=\text{\textdollar}37{,}500.$ When $p=200,$ $R(p)=\text{\textdollar}0.$ Therefore, the absolute maximum occurs at $p=\text{\textdollar}100.$ The car rental company should charge \$100 per day per car to maximize revenue as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of R(p) = −5p² + 1000p from p = 50 to p = 200: the curve starts at a solid dot at (50, 37,500), rises to its highest point at (100, 50,000), and falls to (200, 0). A dashed horizontal line at height 50,000 and a dashed vertical line at p = 100 meet at the highest point, beneath the text “Maximum revenue is 50,000 dollars per day when the price charged per car is 100 dollars per day.” The p-axis is numbered from 20 to 220 by twenties and the vertical axis from 10,000 to 50,000 by ten thousands.","xMin":0,"xMax":232,"yMin":0,"yMax":59000,"xUnit":1.7,"yUnit":0.0042,"grid":false,"tickLabels":true,"xTickStep":20,"yTickStep":10000,"xLabel":"p","yLabel":"R(p)","quadratics":[{"a":-5,"b":1000,"c":0,"from":50,"to":200,"arrows":false}],"points":[{"at":[50,37500]}],"segments":[{"from":[0,50000],"to":[230,50000],"dashed":true},{"from":[100,0],"to":[100,50000],"dashed":true}],"texts":[{"at":[134,57200],"text":"Maximum revenue is 50,000 dollars per day when the","anchor":"middle"},{"at":[134,53300],"text":"price charged per car is 100 dollars per day","anchor":"middle"}]}
{{< /apfigure >}}

*To maximize revenue, a car rental company has to balance the price of a rental against the number of cars people will rent at that price.*

{{< fillin
  question="A car rental company charges its customers $p$ dollars per day, where $60\le p\le150.$ It has found that the number of cars rented per day can be modeled by the linear function $n(p)=750-5p.$ How much should the company charge each customer to maximize revenue? Enter the price in dollars per car per day."
  answer="75"
  answerForm="decimal-or-fraction"
  answerDisplay="\$75 per car per day"
  hint="$R(p)=n\times p,$ where $n$ is the number of cars rented and $p$ is the price charged per car."
>}}

### Example: Maximizing the Area of an Inscribed Rectangle

A rectangle is to be inscribed in the ellipse

$$\tfrac{x^2}{4}+y^2=1.$$

What should the dimensions of the rectangle be to maximize its area? What is the maximum area?

**Solution**

Step 1: For a rectangle to be inscribed in the ellipse, the sides of the rectangle must be parallel to the axes. Let $L$ be the length of the rectangle and $W$ be its width. Let $A$ be the area of the rectangle.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The ellipse x²/4 + y² = 1, crossing the x-axis at −2 and 2 and the y-axis at −1 and 1. A rectangle with sides parallel to the axes is inscribed in it, its four corners on the ellipse; the corner in the first quadrant is a dot labeled (x, y). The top side of the rectangle is labeled L and its right side W.","xMin":-2.5,"xMax":2.6,"yMin":-1.5,"yMax":1.5,"unit":82,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xTickSides":[{"at":2,"side":"se"},{"at":-2,"side":"sw"}],"yTickSides":[{"at":1,"side":"nw"},{"at":-1,"side":"sw"}],"xMarks":[{"at":-2.3333},{"at":-1.6667},{"at":-1.3333},{"at":-0.6667},{"at":-0.3333},{"at":0.3333},{"at":0.6667},{"at":1.3333},{"at":1.6667},{"at":2.3333}],"yMarks":[{"at":-1.3333},{"at":-0.6667},{"at":-0.3333},{"at":0.3333},{"at":0.6667},{"at":1.3333}],"circles":[{"at":[0,0],"rx":2,"ry":1}],"polylines":[{"through":[[1.5,0.6614],[-1.5,0.6614],[-1.5,-0.6614],[1.5,-0.6614],[1.5,0.6614]]}],"points":[{"at":[1.5,0.6614],"label":"(\\mathit{x}, \\mathit{y})","labelSide":"ne"}],"texts":[{"at":[-0.2,0.7614],"text":"L","italic":true,"anchor":"end"},{"at":[1.38,0.33],"text":"W","italic":true,"anchor":"end"},{"at":[0.55,1.2],"text":"x²/4 + y² = 1","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*We want to maximize the area of a rectangle inscribed in an ellipse.*

Step 2: The problem is to maximize $A.$

Step 3: The area of the rectangle is $A=LW.$

Step 4: Let $(x,y)$ be the corner of the rectangle that lies in the first quadrant, as shown in the figure. We can write length $L=2x$ and width $W=2y.$ Since $\tfrac{x^2}{4}+y^2=1$ and $y>0,$ we have $y=\sqrt{1-\tfrac{x^2}{4}}.$ Therefore, the area is

$$A=LW=(2x)(2y)=4x\sqrt{1-\tfrac{x^2}{4}}=2x\sqrt{4-x^2}.$$

Step 5: From the figure, we see that to inscribe a rectangle in the ellipse, the $x$-coordinate of the corner in the first quadrant must satisfy $0<x<2.$ Therefore, the problem reduces to looking for the maximum value of $A(x)$ over the open interval $(0,2).$ Since $A(x)$ will have an absolute maximum (and absolute minimum) over the closed interval $[0,2],$ we consider $A(x)=2x\sqrt{4-x^2}$ over the interval $[0,2].$ If the absolute maximum occurs at an interior point, then we have found an absolute maximum in the open interval.

Step 6: As mentioned earlier, $A(x)$ is a continuous function over the closed, bounded interval $[0,2].$ Therefore, it has an absolute maximum (and absolute minimum). At the endpoints $x=0$ and $x=2,$ $A(x)=0.$ For $0<x<2,$ $A(x)>0.$ Therefore, the maximum must occur at a critical point. Taking the derivative of $A(x),$ we obtain

$$
\begin{aligned}
A'(x)&=2\sqrt{4-x^2}+2x\cdot\tfrac{1}{2\sqrt{4-x^2}}(-2x)\\[4pt]
&=2\sqrt{4-x^2}-\tfrac{2x^2}{\sqrt{4-x^2}}\\[4pt]
&=\tfrac{8-4x^2}{\sqrt{4-x^2}}.
\end{aligned}
$$

To find critical points, we need to find where $A'(x)=0.$ We can see that if $x$ is a solution of

$$\tfrac{8-4x^2}{\sqrt{4-x^2}}=0,$$

then $x$ must satisfy

$$8-4x^2=0.$$

Therefore, $x^2=2.$ Thus, $x=\pm\sqrt{2}$ are the possible solutions of the equation $\tfrac{8-4x^2}{\sqrt{4-x^2}}=0.$ Since we are considering $x$ over the interval $[0,2],$ $x=\sqrt{2}$ is a possibility for a critical point, but $x=-\sqrt{2}$ is not. Therefore, we check whether $\sqrt{2}$ is a solution of that equation. Since $x=\sqrt{2}$ is a solution of that equation, we conclude that $\sqrt{2}$ is the only critical point of $A(x)$ in the interval $[0,2].$ Therefore, $A(x)$ must have an absolute maximum at the critical point $x=\sqrt{2}.$ To determine the dimensions of the rectangle, we need to find the length $L$ and the width $W.$ If $x=\sqrt{2}$ then

$$y=\sqrt{1-\tfrac{(\sqrt{2})^2}{4}}=\sqrt{1-\tfrac{1}{2}}=\tfrac{1}{\sqrt{2}}.$$

Therefore, the dimensions of the rectangle are $L=2x=2\sqrt{2}$ and $W=2y=\tfrac{2}{\sqrt{2}}=\sqrt{2}.$ The area of this rectangle is $A=LW=(2\sqrt{2})(\sqrt{2})=4.$

{{< fillin
  question="Modify the area function $A$ if the rectangle is to be inscribed in the unit circle $x^2+y^2=1.$ Enter $A(x),$ where $(x,y)$ is the corner of the rectangle that lies in the first quadrant."
  answer="4x\sqrt{1-x^{2}}"
  answerDisplay="$A(x)=4x\sqrt{1-x^2}$"
  hint="If $(x,y)$ is the vertex of the rectangle that lies in the first quadrant, then the area of the rectangle is $A=(2x)(2y)=4xy.$"
>}}

{{< fillin
  question="For a rectangle inscribed in the unit circle $x^2+y^2=1,$ with $(x,y)$ the corner that lies in the first quadrant, what is the domain of consideration? Enter the domain as a closed interval."
  answer="[0,1]"
  answerForm="decimal"
  answerDisplay="$[0,1]$"
  hint="Find the $x$-coordinates a first-quadrant corner on the circle can have, endpoints included, as in the example above."
>}}

*Source note:* the source’s hint to the checkpoint above calls the inscribed figure “the square” twice; the figure is a rectangle, and the hint says so here.

## Solving Optimization Problems when the Interval Is Not Closed or Is Unbounded

In the previous examples, we considered functions on closed, bounded domains. Consequently, by the extreme value theorem, we were guaranteed that the functions had absolute extrema. Let’s now consider functions for which the domain is neither closed nor bounded.

Many functions still have at least one absolute extremum, even if the domain is not closed or the domain is unbounded. For example, the function $f(x)=x^2+4$ over $(-\infty,\infty)$ has an absolute minimum of $4$ at $x=0.$ Therefore, we can still consider functions over unbounded domains or open intervals and determine whether they have any absolute extrema. In the next example, we try to minimize a function over an unbounded domain. We will see that, although the domain of consideration is $(0,\infty),$ the function has an absolute minimum.

In the following example, we look at constructing a box of least surface area with a prescribed volume. It is not difficult to show that for a closed-top box, by symmetry, among all boxes with a specified volume, a cube will have the smallest surface area. Consequently, we consider the modified problem of determining which open-topped box with a specified volume has the smallest surface area.

### Example: Minimizing Surface Area

A rectangular box with a square base, an open top, and a volume of $216\text{ in.}^3$ is to be constructed. What should the dimensions of the box be to minimize the surface area of the box? What is the minimum surface area?

**Solution**

Step 1: Draw a rectangular box and introduce the variable $x$ to represent the length of each side of the square base; let $y$ represent the height of the box. Let $S$ denote the surface area of the open-top box.

{{< apfigure kind="figure" >}}
{"ariaLabel":"An open-top box with a square base, drawn in perspective with its open top shaded. The height of the front face is labeled y, the front edge of the base is labeled x, and the edge of the base running back on the right is labeled x.","unit":110,"polygons":[{"points":[[0,0],[1,0],[1,1],[0,1]]},{"points":[[1,0],[1.425,0.287],[1.425,1.287],[1,1]]},{"points":[[0,1],[1,1],[1.425,1.287],[0.425,1.287]],"fill":true}],"texts":[{"at":[-0.12,0.45],"text":"y","italic":true,"anchor":"end"},{"at":[0.5,-0.17],"text":"x","italic":true,"anchor":"middle"},{"at":[1.27,0.07],"text":"x","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*We want to minimize the surface area of a square-based box with a given volume.*

Step 2: We need to minimize the surface area. Therefore, we need to minimize $S.$

Step 3: Since the box has an open top, we need only determine the area of the four vertical sides and the base. The area of each of the four vertical sides is $x\cdot y.$ The area of the base is $x^2.$ Therefore, the surface area of the box is

$$S=4xy+x^2.$$

Step 4: Since the volume of this box is $x^2y$ and the volume is given as $216\text{ in.}^3,$ the constraint equation is

$$x^2y=216.$$

Solving the constraint equation for $y,$ we have $y=\tfrac{216}{x^2}.$ Therefore, we can write the surface area as a function of $x$ only:

$$S(x)=4x\left(\tfrac{216}{x^2}\right)+x^2.$$

Therefore, $S(x)=\tfrac{864}{x}+x^2.$

Step 5: Since we are requiring that $x^2y=216,$ we cannot have $x=0.$ Therefore, we need $x>0.$ On the other hand, $x$ is allowed to have any positive value. Note that as $x$ becomes large, the height of the box $y$ becomes correspondingly small so that $x^2y=216.$ Similarly, as $x$ becomes small, the height of the box becomes correspondingly large. We conclude that the domain is the open, unbounded interval $(0,\infty).$ Note that, unlike the previous examples, we cannot reduce our problem to looking for an absolute maximum or absolute minimum over a closed, bounded interval. However, in the next step, we discover why this function must have an absolute minimum over the interval $(0,\infty).$

Step 6: Note that as $x\to0^+,$ $S(x)\to\infty.$ Also, as $x\to\infty,$ $S(x)\to\infty.$ Since $S$ is a continuous function that approaches infinity at the ends, it must have an absolute minimum at some $x\in(0,\infty).$ This minimum must occur at a critical point of $S.$ The derivative is

$$S'(x)=-\tfrac{864}{x^2}+2x.$$

Therefore, $S'(x)=0$ when $2x=\tfrac{864}{x^2}.$ Solving this equation for $x,$ we obtain $x^3=432,$ so $x=\sqrt[3]{432}=6\sqrt[3]{2}.$ Since this is the only critical point of $S,$ the absolute minimum must occur at $x=6\sqrt[3]{2}$ (see the figure below). When $x=6\sqrt[3]{2},$ $y=\tfrac{216}{(6\sqrt[3]{2})^2}=3\sqrt[3]{2}\text{ in}.$ Therefore, the dimensions of the box should be $x=6\sqrt[3]{2}\text{ in}.$ and $y=3\sqrt[3]{2}\text{ in}.$ With these dimensions, the surface area is

$$S(6\sqrt[3]{2})=\tfrac{864}{6\sqrt[3]{2}}+(6\sqrt[3]{2})^2=108\sqrt[3]{4}\text{ in.}^2$$

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of S(x) = 864/x + x² for x > 0: the curve falls steeply from a height of about 600 near x = 1.45 to its lowest point near (7.6, 171), then rises to a height of about 600 near x = 23.7. A dashed horizontal line runs at the height of the lowest point, above the text “Minimum surface area of 108 times the cube root of 4 square inches when x = 6 times the cube root of 2 inches.” The x-axis is numbered from 5 to 25 by fives and the vertical axis from 100 to 600 by hundreds.","xMin":0,"xMax":28,"yMin":0,"yMax":620,"xUnit":13,"yUnit":0.32,"grid":false,"tickLabels":true,"xTickStep":5,"yTickStep":100,"yLabel":"S(x)","rationals":[{"num":[864,0,0,1],"den":[0,1],"from":1.448,"to":23.74,"arrows":false}],"segments":[{"from":[0,171.44],"to":[28,171.44],"dashed":true}],"texts":[{"at":[13.5,120],"text":"Minimum surface area of 108 ∛4 square inches","anchor":"middle"},{"at":[13.5,60],"text":"when \\mathit{x} = 6 ∛2 inches","anchor":"middle"},{"at":[12,560],"text":"S(x) = 864/x + x²","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*We can use a graph to determine the dimensions of a box of the given volume and the minimum surface area.*

*Source note:* the source’s caption reads “a box of given the volume”; it reads “a box of the given volume” here.

{{< fillin
  question="Consider the same open-top box, which is to have volume $216\text{ in.}^3.$ Suppose the cost of the material for the base is $20$¢/in.² and the cost of the material for the sides is $30$¢/in.² and we are trying to minimize the cost of this box. Write the cost as a function of the side lengths of the base. (Let $x$ be the side length of the base and $y$ be the height of the box.) Enter the cost $c(x),$ in dollars, as a function of $x.$"
  answer="\frac{259.2}{x}+0.2x^{2}"
  answerDisplay="$c(x)=\tfrac{259.2}{x}+0.2x^2$ dollars"
  hint="If the cost of one of the sides is $30$¢/in.², the cost of that side is $0.30xy.$"
>}}

## Key concepts

- To solve an optimization problem, begin by drawing a picture and introducing variables.
- Find an equation relating the variables.
- Find a function of one variable to describe the quantity that is to be minimized or maximized.
- Look for critical points to locate local extrema.

## Key terms

- **optimization problems** — problems that are solved by finding the maximum or minimum value of a function

## Practice

### Set up and solve optimization problems in several applied fields

{{< selfcheck question="When you find the maximum for an optimization problem, why do you need to check the sign of the derivative around the critical points?" hint="Recall the first derivative test." >}}
The critical points can be the minima, maxima, or neither.
===CHECKS===
the critical points can be the minima, maxima, or neither
{{< /selfcheck >}}

{{< multiplechoice
  question="True or False. For every continuous nonlinear function, you can find the value $x$ that maximizes the function."
  answer="false"
  hint="Recall what the extreme value theorem requires of a function and of its domain, and ask whether the statement makes those requirements."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="To carry a suitcase on an airplane, the length $+$ width $+$ height of the box must be less than or equal to $62\text{ in}.$ Assuming the base of the suitcase is square, show that the volume is $V=h\left(31-\left(\tfrac{1}{2}\right)h\right)^2.$ What height allows you to have the largest volume? Enter the height in inches. Enter the exact value."
  answer="\frac{62}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$h=\tfrac{62}{3}$ in."
  hint="Differentiate $V$ with respect to $h,$ find the critical points, and keep the one that leaves the base a positive size."
>}}

{{< fillin
  question="Find the positive integer that minimizes the sum of the number and its reciprocal."
  answer="1"
  answerForm="decimal-or-fraction"
  answerDisplay="$1$"
  hint="Write the sum as a function of the number, find its critical points for positive values, and compare with the neighboring integers."
>}}

{{< fillin
  question="You have $400\text{ ft}$ of fencing to construct a rectangular pen for cattle. What are the dimensions of the pen that maximize the area? Enter the two dimensions in feet, separated by a comma."
  answer="100,100"
  answerForm="decimal"
  answerMode="unordered"
  answerDisplay="$100$ ft by $100$ ft"
  hint="Use the fixed perimeter to write the area in terms of one side, then maximize it over the closed interval of possible side lengths."
>}}

{{< fillin
  question="You need to construct a fence around an area of $1{,}600\text{ ft}^2.$ What are the dimensions of the rectangular pen to minimize the amount of material needed? Enter the two dimensions in feet, separated by a comma."
  answer="40,40"
  answerForm="decimal"
  answerMode="unordered"
  answerDisplay="$40$ ft by $40$ ft"
  hint="Write the perimeter in terms of one side, using the fixed area to eliminate the other, then minimize it over $(0,\infty).$"
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A hallway corner seen from above. A hallway 8 wide runs up the page and turns right into a hallway 6 wide. The outer walls are the left wall and the top wall; the inner corner is where the right wall of the first hallway meets the bottom wall of the second. A straight segment labeled L runs from the left wall through the inner corner to the top wall. A line under the first hallway marks its width, 8, and a line at the right of the second hallway marks its width, 6.","unit":15,"segments":[{"from":[0,-5],"to":[0,14]},{"from":[0,14],"to":[19,14]},{"from":[8,-5],"to":[8,8]},{"from":[8,8],"to":[19,8]},{"from":[0,0],"to":[14,14]},{"from":[0,-3],"to":[8,-3]},{"from":[17,8],"to":[17,14]}],"texts":[{"at":[7.2,9.0],"text":"L","italic":true,"anchor":"end"},{"at":[4,-4.3],"text":"8","anchor":"middle"},{"at":[17.6,11],"text":"6","anchor":"start","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="You are moving into a new apartment and notice there is a corner where the hallway narrows from 8 ft to 6 ft (see the figure above). What is the length of the longest item that can be carried horizontally around the corner? Enter the length in feet. Round to 2 decimal places."
  answer="19.73"
  answerForm="decimal"
  answerDisplay="$19.73$ ft"
  hint="Write the length of a segment that touches the inner corner and both outer walls in terms of its angle with a wall; the longest item that fits is the minimum of that length."
>}}

{{< fillin
  question="A patient’s pulse measures 70 bpm, 80 bpm, then 120 bpm. To determine an accurate measurement of pulse, the doctor wants to know what value minimizes the expression $(x-70)^2+(x-80)^2+(x-120)^2.$ Assume the patient was nervous during the third measurement, so we only weight that value half as much as the others. What is the value that minimizes $(x-70)^2+(x-80)^2+\tfrac{1}{2}(x-120)^2?$ Enter the value in beats per minute."
  answer="84"
  answerForm="decimal-or-fraction"
  answerDisplay="$84$ bpm"
  hint="Set the derivative of the expression equal to zero and solve for $x.$"
>}}

{{< multiplechoice
  question="True or False. The function $C(x)=2x+\tfrac{50}{x}$ has an absolute minimum over the interval $(0,\infty).$"
  answer="true"
  hint="Look at what $C(x)$ does as $x\to0^+$ and as $x\to\infty,$ and find its critical points."
>}}
true
false
{{< /multiplechoice >}}

{{< fillin
  question="A truck uses gas as $g(v)=av+\tfrac{b}{v},$ where $v$ represents the speed of the truck and $g$ represents the gallons of fuel per mile. Assuming $a$ and $b$ are positive, at what speed is fuel consumption minimized? Enter the speed in terms of $a$ and $b.$"
  answer="\sqrt{\frac{b}{a}}"
  accept="\frac{\sqrt{ab}}{a}"
  answerDisplay="$v=\sqrt{\tfrac{b}{a}}$"
  hint="Set $g'(v)=0$ and solve for the positive speed $v.$"
>}}

{{< fillin
  question="Consider a limousine that gets $m(v)=\tfrac{(120-2v)}{5}$ mi/gal at speed $v,$ the chauffeur costs \$15/h, and gas is \$3.5/gal. Find the cheapest driving speed. Enter the speed in miles per hour. Round to the nearest whole number."
  answer="34"
  answerForm="decimal"
  answerDisplay="approximately $34$ mph"
  hint="Write the cost per mile at speed $v$ as the chauffeur’s cost per mile plus the cost of gas per mile, then find where its derivative is zero."
>}}

{{< fillin
  question="Consider a pizzeria that sells pizzas for a revenue of $R(x)=ax$ and costs $C(x)=b+cx+dx^2,$ where $x$ represents the number of pizzas; $a>c.$ Assume that $R(x)=10x$ and $C(x)=2x+x^2.$ How many pizzas sold maximizes the profit?"
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$4$"
  hint="Profit is revenue minus cost; find where the derivative of the profit is zero."
>}}

{{< fillin
  question="Consider a wire $4\text{ ft}$ long cut into two pieces. One piece forms a circle with radius $r$ and the other forms a square of side $x.$ Choose $x$ to maximize the sum of their areas. Enter the side $x$ in feet."
  answer="0"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=0$"
  hint="Use the length of the wire to write $r$ in terms of $x,$ write the total area as a function of $x$ on a closed interval, and compare its values at the critical point and at the endpoints."
>}}

For the following exercises, draw the given optimization problem and solve.

{{< fillin
  question="Find the volume of the largest right circular cylinder that fits in a sphere of radius $1.$ Enter the exact value."
  answer="\frac{4\pi}{3\sqrt{3}}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{4\pi}{3\sqrt{3}}$"
  hint="Let the cylinder have radius $r$ and height $h;$ in a cross-section through its axis, the Pythagorean theorem relates $r,$ half of $h,$ and the radius of the sphere."
>}}

{{< fillin
  question="Find the area of the largest rectangle that fits into the triangle with sides $x=0,$ $y=0$ and $\tfrac{x}{4}+\tfrac{y}{6}=1.$"
  answer="6"
  answerForm="decimal-or-fraction"
  answerDisplay="$6$"
  hint="Put one corner of the rectangle at the origin and the opposite corner on the line; write the area in terms of that corner’s $x$-coordinate."
>}}

{{< fillin
  question="Find the dimensions of the closed cylinder of volume $V=16\pi$ that has the least amount of surface area. Enter the radius $r.$"
  answer="2"
  answerForm="decimal-or-fraction"
  answerDisplay="$r=2$"
  hint="Use the volume to write $h$ in terms of $r,$ then minimize the surface area, two circular ends plus the side, over $(0,\infty).$"
>}}

{{< fillin
  question="Find the dimensions of the closed cylinder of volume $V=16\pi$ that has the least amount of surface area. Enter the height $h.$"
  answer="4"
  answerForm="decimal-or-fraction"
  answerDisplay="$h=4$"
  hint="Find the radius that minimizes the surface area first, then use the volume to find the height."
>}}

For the following exercises, consider the points on the given graphs. Use a calculator to graph the functions.

{{< fillin
  question="Where is the line $y=5-2x$ closest to the origin? Enter the point as an ordered pair."
  answer="(2,1)"
  answerForm="decimal"
  answerDisplay="$(2,1)$"
  hint="Minimize the square of the distance from the origin to the point $(x,5-2x).$"
>}}

{{< fillin
  question="Where is the parabola $y=x^2$ closest to point $(2,0)?$ Enter the point as an ordered pair. Round each coordinate to 4 decimal places."
  answer="(0.8351,0.6974)"
  answerForm="decimal"
  answerDisplay="$(0.8351,0.6974)$"
  hint="Minimize the square of the distance from $(2,0)$ to the point $(x,x^2);$ the critical point solves a cubic equation, which a calculator can solve."
>}}

For the following exercises, write a function that models each optimization situation. Do not solve.

{{< fillin
  question="You are constructing a box for your cat to sleep in. The plush material for the square bottom of the box costs \$5/ft² and the material for the sides costs \$2/ft². You need a box with volume $4\text{ ft}^3.$ Find the dimensions of the box that minimize cost. Use $x$ to represent the length of the side of the box. Enter the cost $C(x),$ in dollars, as a function of $x.$"
  answer="5x^{2}+\frac{32}{x}"
  answerDisplay="$C(x)=5x^2+\tfrac{32}{x}$"
  hint="Use the volume to write the height in terms of $x,$ then add the cost of the bottom and the cost of the four sides."
>}}

{{< fillin
  question="You are the manager of an apartment complex with $50$ units. When you set rent at \$800/month, all apartments are rented. As you increase rent by \$25/month, one fewer apartment is rented. Maintenance costs run \$50/month for each occupied unit. What is the rent that maximizes the total amount of profit? Let $x$ be the number of \$25 increases in rent, and enter the monthly profit $P(x),$ in dollars, as a function of $x.$"
  answer="(50-x)(800+25x-50)"
  answerDisplay="$P(x)=(50-x)(800+25x-50)$"
  hint="Multiply the number of apartments rented by the profit each one brings: its rent minus its maintenance cost."
>}}

*Source note:* the source’s instruction for the two exercises above asks for an equation that models each “related-rates situation”; both are optimization problems, and each asks for a function.

For the following exercises, consider two nonnegative numbers $x$ and $y$ such that $x+y=10.$ Maximize and minimize the quantities.

{{< multiplechoice
  question="$xy$"
  answer="maximal at $x=5,$ $y=5;$ minimal at $x=0,$ $y=10$ and at $x=10,$ $y=0$"
  hint="Write the quantity in terms of $x$ alone, find its critical points, and examine what it does at each end of the values $x$ may take."
>}}
minimal at $x=5,$ $y=5;$ no maximum
maximal at $x=5,$ $y=5;$ minimal at $x=0,$ $y=10$ and at $x=10,$ $y=0$
maximal at $x=5,$ $y=5;$ no minimum
minimal at $x=5,$ $y=5;$ maximal at $x=0,$ $y=10$ and at $x=10,$ $y=0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="$y-\tfrac{1}{x}$"
  answer="maximal at $x=1,$ $y=9;$ no minimum"
  hint="Write the quantity in terms of $x$ alone, find its critical points, and examine what it does at each end of the values $x$ may take."
>}}
maximal at $x=1,$ $y=9;$ minimal at $x=10,$ $y=0$
minimal at $x=1,$ $y=9;$ no maximum
maximal at $x=1,$ $y=9;$ no minimum
minimal at $x=1,$ $y=9;$ maximal at $x=10,$ $y=0$
{{< /multiplechoice >}}

For the following problems, consider a lifeguard at a circular pool with diameter $40\text{ m}.$ He must reach someone who is drowning on the exact opposite side of the pool, at position $C.$ The lifeguard swims with a speed $v$ and runs around the pool at speed $w=3v.$

{{< apfigure kind="figure" >}}
{"ariaLabel":"A circular pool. A and C are the ends of a horizontal diameter, A on the left and C on the right. B is a point on the upper part of the circle. A segment runs from A to B, and the angle between it and the diameter at A is marked θ.","unit":40,"circles":[{"at":[2,0],"r":2},{"at":[0,0],"r":0.98,"from":0,"to":31.25}],"segments":[{"from":[0,0],"to":[4,0]},{"from":[0,0],"to":[2.9235,1.774]}],"texts":[{"at":[-0.22,0],"text":"A","italic":true,"anchor":"end","dy":5},{"at":[4.2,0],"text":"C","italic":true,"anchor":"start","dy":5},{"at":[3.0235000000000003,1.994],"text":"B","italic":true,"anchor":"start"},{"at":[1.13,0.3],"text":"θ","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Find a function that measures the total amount of time it takes to reach the drowning person as a function of the swim angle, $\theta.$ Enter $T(\theta)$ in terms of $\theta$ and $v.$"
  answer="\frac{40\theta}{3v}+\frac{40\cos\theta}{v}"
  answerDisplay="$T(\theta)=\tfrac{40\theta}{3v}+\tfrac{40\cos\theta}{v}$"
  hint="The swim from $A$ to $B$ runs along a chord of the circle and the run from $B$ to $C$ along an arc; write each length in terms of $\theta$ and divide it by its speed."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.7: Applied Optimization Problems](https://openstax.org/books/calculus-volume-1/pages/4-7-applied-optimization-problems) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph and diagram is redrawn in one color, graphs on the source window. The garden is drawn as a rectangle with the rock wall as a shaded strip, its plants and stones not drawn; the cabin, the island, and the beach are drawn as dots, segments, and word labels, the scenery not drawn; the shading of the pool in the lifeguard exercises is not drawn, and the hallway is drawn to scale. The box folded from the cardboard is drawn to scale for a square of side 4 in., and the open-top box with a square base is drawn with its open top shaded. Four-digit numbers are written with a thousands separator, in the figures too, and the revenue graph’s text writes its amounts in dollars as words. Cross-references to numbered examples, figures, and equations are reworded to point to them in place, and equation numbers are dropped. A period missing after “the critical point is $p=100$” is supplied; the hint of the checkpoint on the rectangle inscribed in the unit circle says rectangle where the source says square; and the caption of the surface-area graph reads “a box of the given volume” where the source has “a box of given the volume.” The visitor’s travel time is said to have an absolute minimum where the source says local, and the instruction for the cat-box and apartment exercises asks for a function that models an optimization situation where the source asks for an equation that models a related-rates situation, each with a note at the place; the squares are cut from the corners of the cardboard, not of the box, and small slips of grammar are corrected. Each checkpoint is an interactive component, the unit named in its question; the two checkpoints that ask for a function and its domain of consideration ask for each separately, the domain as a closed interval. Selected end-of-section exercises are adapted into interactive practice, and the [T] technology marker is dropped: the explanation exercise is a self-check; the suitcase exercise grades the height, not the show-that step; each pen’s dimensions are entered as two numbers, and the cylinder’s radius and height as two answers; the second pulse exercise carries the setup of the exercise before it in its own question; the maxima and minima of $xy$ and $y-\tfrac{1}{x}$ are asked as one choice among complete descriptions; one true-or-false item, on $C(x)=2x+\tfrac{50}{x},$ is written for this page; the limousine, pizzeria, and wire exercises carry their set’s data in their own questions; the hallway, limousine, and closest-point exercises carry rounding instructions; the set on two nonnegative numbers with $x+y=10$ (two exercises) and the lifeguard set (one exercise with its figure) stand, in that order, after the other exercises, and the truck exercise, printed after the lifeguard set but using none of its data, stands in source order before the limousine exercise; the drawings asked for in the cylinder and rectangle exercises are not graded; the cat-box exercise asks for the cost function the source answers with; and the apartment exercise asks for the profit function the source answers with, naming its variable $x$ as the number of \$25 increases in rent.</small>
