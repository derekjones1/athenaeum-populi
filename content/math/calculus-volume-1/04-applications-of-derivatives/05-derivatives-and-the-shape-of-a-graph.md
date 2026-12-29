---
title: Derivatives and the Shape of a Graph
description: >-
  The first derivative test for local extrema, concavity and inflection
  points, the concavity test, and the second derivative test — adapted from
  OpenStax Calculus Volume 1, Section 4.5.
source_section: "4.5"
weight: 5
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Explain how the sign of the first derivative affects the shape of a function’s graph.
- State the first derivative test for critical points.
- Use concavity and inflection points to explain how the sign of the second derivative affects the shape of a function’s graph.
- Explain the concavity test for a function over an open interval.
- Explain the relationship between a function and its first and second derivatives.
- State the second derivative test for local extrema.
{{< /callout >}}

Earlier in this chapter we stated that if a function $f$ has a local extremum at a point $c,$ then $c$ must be a critical point of $f.$ However, a function is not guaranteed to have a local extremum at a critical point. For example, $f(x)=x^3$ has a critical point at $x=0$ since $f'(x)=3x^2$ is zero at $x=0,$ but $f$ does not have a local extremum at $x=0.$ Using the results from the previous section, we are now able to determine whether a critical point of a function actually corresponds to a local extreme value. In this section, we also see how the second derivative provides information about the shape of a graph by describing whether the graph of a function curves upward or curves downward.

## The First Derivative Test

Corollary $3$ of the Mean Value Theorem showed that if the derivative of a function is positive over an interval $I$ then the function is increasing over $I.$ On the other hand, if the derivative of the function is negative over an interval $I,$ then the function is decreasing over $I$ as shown in the following figure.

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a curve from x = a to x = b that is increasing, bending upward more and more steeply, with dashed tangent lines at two points, each labeled f prime > 0.","caption":"(a) \\mathit{f} is increasing","xMin":0,"xMax":4,"yMin":0,"yMax":4,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":0.12,"b":4.481689,"h":1,"k":0.9,"from":1,"to":3,"arrows":false}],"segments":[{"from":[1.0,0.9295],"to":[2.2,1.4608],"dashed":true},{"from":[2.15,1.0657],"to":[3.35,4.0474],"dashed":true}],"texts":[{"at":[1.75,0.75],"text":"f′ > 0","italic":true,"anchor":"start"},{"at":[3.0,2.3],"text":"f′ > 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a curve from x = a to x = b that is increasing, rising steeply at first and then leveling off, with dashed tangent lines at two points, each labeled f prime > 0.","caption":"(b) \\mathit{f} is increasing","xMin":0,"xMax":4,"yMin":0,"yMax":4,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":-2.3,"b":0.22313,"h":1,"k":3.3,"from":1,"to":3,"arrows":false}],"segments":[{"from":[0.65,0.2965],"to":[1.85,3.1419],"dashed":true},{"from":[1.7,2.6783],"to":[2.9,3.2673],"dashed":true}],"texts":[{"at":[0.2,2.05],"text":"f′ > 0","italic":true,"anchor":"start"},{"at":[1.85,3.75],"text":"f′ > 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): a curve from x = a to x = b that is decreasing, falling slowly at first and then more and more steeply, with dashed tangent lines at two points, each labeled f prime < 0.","caption":"(c) \\mathit{f} is decreasing","xMin":0,"xMax":4,"yMin":0,"yMax":4,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":-0.12,"b":4.481689,"h":1,"k":3.3,"from":1,"to":3,"arrows":false}],"segments":[{"from":[1.15,3.263],"to":[2.35,2.5977],"dashed":true},{"from":[2.15,3.1343],"to":[3.35,0.1526],"dashed":true}],"texts":[{"at":[2.0,3.65],"text":"f′ < 0","italic":true,"anchor":"start"},{"at":[3.0,2.0],"text":"f′ < 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): a curve from x = a to x = b that is decreasing, falling steeply at first and then leveling off, with dashed tangent lines at two points, each labeled f prime < 0.","caption":"(d) \\mathit{f} is decreasing","xMin":0,"xMax":4,"yMin":0,"yMax":4,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":2.3,"b":0.22313,"h":1,"k":0.9,"from":1,"to":3,"arrows":false}],"segments":[{"from":[0.65,3.9035],"to":[1.85,1.0581],"dashed":true},{"from":[1.7,1.5217],"to":[2.9,0.9327],"dashed":true}],"texts":[{"at":[0.2,2.2],"text":"f′ < 0","italic":true,"anchor":"start"},{"at":[2.0,0.55],"text":"f′ < 0","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*(a), (b) Both functions are increasing over the interval $(a,b).$ At each point $x,$ the derivative $f'(x)>0.$ (c), (d) Both functions are decreasing over the interval $(a,b).$ At each point $x,$ the derivative $f'(x)<0.$*

A continuous function $f$ has a local maximum at point $c$ if and only if $f$ switches from increasing to decreasing at point $c.$ Similarly, $f$ has a local minimum at $c$ if and only if $f$ switches from decreasing to increasing at $c.$ If $f$ is a continuous function over an interval $I$ containing $c$ and differentiable over $I,$ except possibly at $c,$ the only way $f$ can switch from increasing to decreasing (or vice versa) at point $c$ is if $f'$ changes sign as $x$ increases through $c.$ If $f$ is differentiable at $c,$ the only way that $f'$ can change sign as $x$ increases through $c$ is if $f'(c)=0.$ Therefore, for a function $f$ that is continuous over an interval $I$ containing $c$ and differentiable over $I,$ except possibly at $c,$ the only way $f$ can switch from increasing to decreasing (or vice versa) is if $f'(c)=0$ or $f'(c)$ is undefined. Consequently, to locate local extrema for a function $f,$ we look for points $c$ in the domain of $f$ such that $f'(c)=0$ or $f'(c)$ is undefined. Recall that such points are called critical points of $f.$

Note that $f$ need not have local extrema at a critical point. The critical points are candidates for local extrema only. In the figure below, we show that if a continuous function $f$ has a local extremum, it must occur at a critical point, but a function may not have a local extremum at a critical point. We show that if $f$ has a local extremum at a critical point, then the sign of $f'$ switches as $x$ increases through that point.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of a function f with four critical points a, b, c, and d marked on the x-axis, each joined to the curve by a dashed vertical line. The curve rises to a sharp corner at a, labeled f′(a) is undefined; falls to a low point at b with a horizontal dashed tangent, labeled f′(b) = 0; rises to c, where it levels off with a horizontal dashed tangent, labeled f′(c) = 0, and keeps rising; reaches a high point at d with a horizontal dashed tangent, labeled f′(d) = 0; and then falls. The regions are labeled f′ > 0 before a, f′ < 0 from a to b, f′ > 0 from b to c and from c to d, and f′ < 0 after d. Below the axis the intervals read increasing, decreasing, increasing, increasing, decreasing.","xMin":-1.9,"xMax":4.95,"yMin":-0.75,"yMax":2.9,"unit":80,"maxWidth":560,"grid":false,"tickLabels":false,"xMarks":[{"at":-0.7,"label":"a"},{"at":1.0,"label":"b"},{"at":2.56,"label":"c"},{"at":3.7,"label":"d"}],"polylines":[{"through":[[-1.75,0.5579],[-1.7325,0.5691],[-1.715,0.5803],[-1.6975,0.5916],[-1.68,0.603],[-1.6625,0.6145],[-1.645,0.626],[-1.6275,0.6377],[-1.61,0.6494],[-1.5925,0.6612],[-1.575,0.6732],[-1.5575,0.6852],[-1.54,0.6973],[-1.5225,0.7095],[-1.505,0.7218],[-1.4875,0.7342],[-1.47,0.7468],[-1.4525,0.7594],[-1.435,0.7722],[-1.4175,0.7851],[-1.4,0.7981],[-1.3825,0.8112],[-1.365,0.8245],[-1.3475,0.8379],[-1.33,0.8515],[-1.3125,0.8652],[-1.295,0.8791],[-1.2775,0.8931],[-1.26,0.9073],[-1.2425,0.9217],[-1.225,0.9363],[-1.2075,0.9511],[-1.19,0.9661],[-1.1725,0.9812],[-1.155,0.9967],[-1.1375,1.0123],[-1.12,1.0282],[-1.1025,1.0444],[-1.085,1.0609],[-1.0675,1.0777],[-1.05,1.0947],[-1.0325,1.1122],[-1.015,1.13],[-0.9975,1.1482],[-0.98,1.1668],[-0.9625,1.1859],[-0.945,1.2056],[-0.9275,1.2258],[-0.91,1.2466],[-0.8925,1.2681],[-0.875,1.2905],[-0.8575,1.3137],[-0.84,1.338],[-0.8225,1.3636],[-0.805,1.3907],[-0.7875,1.4196],[-0.77,1.451],[-0.7525,1.4857],[-0.735,1.5255],[-0.7175,1.5747],[-0.7,1.67],[-0.699,1.6411],[-0.698,1.6264],[-0.697,1.6145],[-0.696,1.6041],[-0.695,1.5949],[-0.694,1.5863],[-0.693,1.5784],[-0.692,1.5709],[-0.691,1.5638],[-0.69,1.557],[-0.689,1.5505],[-0.688,1.5443],[-0.687,1.5383],[-0.686,1.5325],[-0.685,1.5268],[-0.684,1.5213],[-0.683,1.516],[-0.682,1.5108],[-0.681,1.5058],[-0.6787,1.4948],[-0.6575,1.4095],[-0.6362,1.3431],[-0.615,1.287],[-0.5938,1.2378],[-0.5725,1.1936],[-0.5513,1.1535],[-0.53,1.1165],[-0.5088,1.0822],[-0.4875,1.0502],[-0.4662,1.0202],[-0.445,0.992],[-0.4237,0.9653],[-0.4025,0.94],[-0.3812,0.916],[-0.36,0.8932],[-0.3387,0.8714],[-0.3175,0.8507],[-0.2963,0.8308],[-0.275,0.8118],[-0.2538,0.7936],[-0.2325,0.7762],[-0.2112,0.7595],[-0.19,0.7434],[-0.1687,0.728],[-0.1475,0.7132],[-0.1262,0.6989],[-0.105,0.6852],[-0.0837,0.672],[-0.0625,0.6593],[-0.0413,0.6471],[-0.02,0.6354],[0.0013,0.6241],[0.0225,0.6132],[0.0438,0.6027],[0.065,0.5926],[0.0863,0.5829],[0.1075,0.5735],[0.1288,0.5645],[0.15,0.5559],[0.1713,0.5475],[0.1925,0.5395],[0.2137,0.5319],[0.235,0.5245],[0.2563,0.5174],[0.2775,0.5106],[0.2987,0.5041],[0.32,0.4978],[0.3413,0.4918],[0.3625,0.4861],[0.3838,0.4806],[0.405,0.4754],[0.4263,0.4704],[0.4475,0.4656],[0.4688,0.4611],[0.49,0.4568],[0.5112,0.4527],[0.5325,0.4488],[0.5537,0.4451],[0.575,0.4417],[0.5963,0.4384],[0.6175,0.4353],[0.6387,0.4325],[0.66,0.4298],[0.6813,0.4273],[0.7025,0.425],[0.7237,0.4228],[0.745,0.4209],[0.7663,0.4191],[0.7875,0.4175],[0.8088,0.416],[0.83,0.4147],[0.8513,0.4136],[0.8725,0.4126],[0.8938,0.4118],[0.915,0.4112],[0.9363,0.4106],[0.9575,0.4103],[0.9787,0.4101],[1.0,0.41],[1.0225,0.41],[1.045,0.41],[1.0675,0.41],[1.09,0.4101],[1.1125,0.4103],[1.135,0.4106],[1.1575,0.4111],[1.18,0.4119],[1.2025,0.4129],[1.225,0.4144],[1.2475,0.4162],[1.27,0.4186],[1.2925,0.4215],[1.315,0.4251],[1.3375,0.4294],[1.36,0.4344],[1.3825,0.4402],[1.405,0.4469],[1.4275,0.4545],[1.45,0.463],[1.4725,0.4726],[1.495,0.4832],[1.5175,0.4948],[1.54,0.5074],[1.5625,0.5212],[1.585,0.536],[1.6075,0.5518],[1.63,0.5687],[1.6525,0.5866],[1.675,0.6056],[1.6975,0.6254],[1.72,0.6462],[1.7425,0.6679],[1.765,0.6903],[1.7875,0.7134],[1.81,0.7372],[1.8325,0.7615],[1.855,0.7864],[1.8775,0.8116],[1.9,0.837],[1.9225,0.8627],[1.945,0.8884],[1.9675,0.9141],[1.99,0.9396],[2.0125,0.9648],[2.035,0.9897],[2.0575,1.014],[2.08,1.0377],[2.1025,1.0607],[2.125,1.0829],[2.1475,1.1041],[2.17,1.1243],[2.1925,1.1433],[2.215,1.1612],[2.2375,1.1777],[2.26,1.1929],[2.2825,1.2067],[2.305,1.2191],[2.3275,1.23],[2.35,1.2394],[2.3725,1.2475],[2.395,1.2541],[2.4175,1.2594],[2.44,1.2634],[2.4625,1.2664],[2.485,1.2683],[2.5075,1.2694],[2.53,1.2699],[2.5525,1.27],[2.575,1.27],[2.5975,1.2701],[2.62,1.2706],[2.6425,1.2715],[2.665,1.273],[2.6875,1.2752],[2.71,1.2784],[2.7325,1.2825],[2.755,1.2878],[2.7775,1.2943],[2.8,1.3021],[2.8225,1.3112],[2.845,1.3218],[2.8675,1.3339],[2.89,1.3475],[2.9125,1.3626],[2.935,1.3794],[2.9575,1.3977],[2.98,1.4177],[3.0025,1.4391],[3.025,1.4622],[3.0475,1.4867],[3.07,1.5127],[3.0925,1.5401],[3.115,1.5689],[3.1375,1.5989],[3.16,1.63],[3.1825,1.6622],[3.205,1.6954],[3.2275,1.7294],[3.25,1.764],[3.2725,1.7992],[3.295,1.8347],[3.3175,1.8705],[3.34,1.9062],[3.3625,1.9418],[3.385,1.977],[3.4075,2.0117],[3.43,2.0455],[3.4525,2.0782],[3.475,2.1097],[3.4975,2.1396],[3.52,2.1676],[3.5425,2.1936],[3.565,2.2171],[3.5875,2.238],[3.61,2.2558],[3.6325,2.2702],[3.655,2.281],[3.6775,2.2877],[3.7,2.29],[3.721,2.2892],[3.742,2.2866],[3.763,2.2825],[3.784,2.2766],[3.805,2.2691],[3.826,2.2599],[3.847,2.249],[3.868,2.2364],[3.889,2.2222],[3.91,2.2062],[3.931,2.1887],[3.952,2.1694],[3.973,2.1485],[3.994,2.1258],[4.015,2.1016],[4.036,2.0756],[4.057,2.048],[4.078,2.0186],[4.099,1.9877],[4.12,1.955],[4.141,1.9207],[4.162,1.8847],[4.183,1.847],[4.204,1.8076],[4.225,1.7666],[4.246,1.7238],[4.267,1.6795],[4.288,1.6334],[4.309,1.5857],[4.33,1.5362],[4.351,1.4852],[4.372,1.4324],[4.393,1.378],[4.414,1.3219],[4.435,1.2641],[4.456,1.2046],[4.477,1.1435],[4.498,1.0806],[4.519,1.0162],[4.54,0.95]]}],"segments":[{"from":[-0.7,0],"to":[-0.7,1.67],"dashed":true},{"from":[1.0,0],"to":[1.0,0.41],"dashed":true},{"from":[2.56,0],"to":[2.56,1.27],"dashed":true},{"from":[3.7,0],"to":[3.7,2.29],"dashed":true},{"from":[0.55,0.41],"to":[1.45,0.41],"dashed":true},{"from":[2.11,1.27],"to":[3.0100000000000002,1.27],"dashed":true},{"from":[3.25,2.29],"to":[4.15,2.29],"dashed":true}],"texts":[{"at":[-0.7,2.15],"text":"\\mathit{f}′(\\mathit{a}) is","anchor":"middle"},{"at":[-0.7,1.93],"text":"undefined","anchor":"middle"},{"at":[0.7,0.6],"text":"f′(b) = 0","italic":true,"anchor":"middle"},{"at":[2.2600000000000002,1.52],"text":"f′(c) = 0","italic":true,"anchor":"middle"},{"at":[3.7,2.46],"text":"f′(d) = 0","italic":true,"anchor":"middle"},{"at":[-1.4,0.32],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[-0.38,0.32],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[1.85,0.25],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[3.15,0.72],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[4.35,0.72],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[-1.3,-0.55],"text":"increasing","anchor":"middle"},{"at":[0.5,-0.55],"text":"decreasing","anchor":"middle"},{"at":[1.8,-0.55],"text":"increasing","anchor":"middle"},{"at":[3.1,-0.55],"text":"increasing","anchor":"middle"},{"at":[4.4,-0.55],"text":"decreasing","anchor":"middle"}]}
{{< /apfigure >}}

*The function $f$ has four critical points: $a,b,c,$ and $d.$ The function $f$ has local maxima at $a$ and $d,$ and a local minimum at $b.$ The function $f$ does not have a local extremum at $c.$ The sign of $f'$ changes at all local extrema.*

Using the figure above, we summarize the main results regarding local extrema.

- If a continuous function $f$ has a local extremum, it must occur at a critical point $c.$
- The function has a local extremum at the critical point $c$ if and only if the derivative $f'$ switches sign as $x$ increases through $c.$
- Therefore, to test whether a function has a local extremum at a critical point $c,$ we must determine the sign of $f'(x)$ to the left and right of $c.$

This result is known as the **first derivative test**.

{{< callout type="info" >}}
**First Derivative Test**

Suppose that $f$ is a continuous function over an interval $I$ containing a critical point $c.$ If $f$ is differentiable over $I,$ except possibly at point $c,$ then $f(c)$ satisfies one of the following descriptions:

i. If $f'$ changes sign from positive when $x<c$ to negative when $x>c,$ then $f(c)$ is a local maximum of $f.$

ii. If $f'$ changes sign from negative when $x<c$ to positive when $x>c,$ then $f(c)$ is a local minimum of $f.$

iii. If $f'$ has the same sign for $x<c$ and $x>c,$ then $f(c)$ is neither a local maximum nor a local minimum of $f.$
{{< /callout >}}

We can summarize the first derivative test as a strategy for locating local extrema.

{{< callout type="info" >}}
**Problem-Solving Strategy: Using the First Derivative Test**

Consider a function $f$ that is continuous over an interval $I.$

1. Find all critical points of $f$ and divide the interval $I$ into smaller intervals using the critical points as endpoints.
2. Analyze the sign of $f'$ in each of the subintervals. If $f'$ is continuous over a given subinterval (which is typically the case), then the sign of $f'$ in that subinterval does not change and, therefore, can be determined by choosing an arbitrary test point $x$ in that subinterval and by evaluating the sign of $f'$ at that test point. Use the sign analysis to determine whether $f$ is increasing or decreasing over that interval.
   *Note:* If $f'$ is not continuous throughout $I,$ then include points of discontinuity along with critical points as endpoints when dividing $I$ into subintervals.
3. Use the first derivative test and the results of step $2$ to determine whether $f$ has a local maximum, a local minimum, or neither at each of the critical points.
{{< /callout >}}

Now let’s look at how to use this strategy to locate all local extrema for particular functions.

### Example: Using the First Derivative Test to Find Local Extrema

Use the first derivative test to find the location of all local extrema for $f(x)=x^3-3x^2-9x-1.$ Use a graphing utility to confirm your results.

**Solution**

Step 1. The derivative is $f'(x)=3x^2-6x-9.$ To find the critical points, we need to find where $f'(x)=0.$ Factoring the polynomial, we conclude that the critical points must satisfy

$$3(x^2-2x-3)=3(x-3)(x+1)=0.$$

Therefore, the critical points are $x=3,-1.$ Now divide the interval $(-\infty,\infty)$ into the smaller intervals $(-\infty,-1),(-1,3)$ and $(3,\infty).$

Step 2. Since $f'$ is a continuous function, to determine the sign of $f'(x)$ over each subinterval, it suffices to choose a point over each of the intervals $(-\infty,-1),(-1,3)$ and $(3,\infty)$ and determine the sign of $f'$ at each of these points. For example, let’s choose $x=-2,$ $x=0,$ and $x=4$ as test points.

| Interval | Test Point | Sign of $f'(x)=3(x-3)(x+1)$ at Test Point | Conclusion |
| :--- | :--- | :--- | :--- |
| $(-\infty,-1)$ | $x=-2$ | $(+)(-)(-)=+$ | $f$ is increasing. |
| $(-1,3)$ | $x=0$ | $(+)(-)(+)=-$ | $f$ is decreasing. |
| $(3,\infty)$ | $x=4$ | $(+)(+)(+)=+$ | $f$ is increasing. |

Step 3. Since $f'$ switches sign from positive to negative as $x$ increases through $-1,$ $f$ has a local maximum at $x=-1.$ Since $f'$ switches sign from negative to positive as $x$ increases through $3,$ $f$ has a local minimum at $x=3.$ These analytical results agree with the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 3x² − 9x − 1 from x = −3 to about x = 5.2. The curve rises from (−3, −28) to a high point at (−1, 4), falls through (0, −1) to a low point at (3, −28), and rises steeply through the x-axis near x = 5.","xMin":-4.3,"xMax":7.4,"yMin":-29,"yMax":10.5,"xUnit":30,"yUnit":11,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"cubics":[{"a":1,"b":-3,"c":-9,"d":-1,"from":-3,"to":5.16,"arrows":false}],"texts":[{"at":[0.4,9.3],"text":"f(x) = x³ − 3x² − 9x − 1","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The function $f$ has a maximum at $x=-1$ and a minimum at $x=3$*

{{< fillin
  question="Use the first derivative test to locate all local extrema for $f(x)=-x^3+\tfrac{3}{2}x^2+18x.$ Enter the $x$-value(s) of every local minimum."
  answer="-2"
  answerForm="decimal"
  answerDisplay="$f$ has a local minimum at $-2.$"
  hint="Find all critical points of $f$ and determine the signs of $f'(x)$ over particular intervals determined by the critical points."
>}}

{{< fillin
  question="Use the first derivative test to locate all local extrema for $f(x)=-x^3+\tfrac{3}{2}x^2+18x.$ Enter the $x$-value(s) of every local maximum."
  answer="3"
  answerForm="decimal"
  answerDisplay="$f$ has a local maximum at $3.$"
  hint="Find all critical points of $f$ and determine the signs of $f'(x)$ over particular intervals determined by the critical points."
>}}

### Example: Using the First Derivative Test

Use the first derivative test to find the location of all local extrema for $f(x)=5x^{1/3}-x^{5/3}.$ Use a graphing utility to confirm your results.

**Solution**

Step 1. The derivative is

$$f'(x)=\tfrac{5}{3}x^{-2/3}-\tfrac{5}{3}x^{2/3}=\tfrac{5}{3x^{2/3}}-\tfrac{5x^{2/3}}{3}=\tfrac{5-5x^{4/3}}{3x^{2/3}}=\tfrac{5(1-x^{4/3})}{3x^{2/3}}.$$

The derivative $f'(x)=0$ when $1-x^{4/3}=0.$ Therefore, $f'(x)=0$ at $x=\pm1.$ The derivative $f'(x)$ is undefined at $x=0.$ Therefore, we have three critical points: $x=0,$ $x=1,$ and $x=-1.$ Consequently, divide the interval $(-\infty,\infty)$ into the smaller intervals $(-\infty,-1),(-1,0),(0,1),$ and $(1,\infty).$

Step 2: Since $f'$ is continuous over each subinterval, it suffices to choose a test point $x$ in each of the intervals from step $1$ and determine the sign of $f'$ at each of these points. The points $x=-2,$ $x=-\tfrac{1}{2},$ $x=\tfrac{1}{2},$ and $x=2$ are test points for these intervals.

| Interval | Test Point | Sign of $f'(x)=\tfrac{5(1-x^{4/3})}{3x^{2/3}}$ at Test Point | Conclusion |
| :--- | :--- | :--- | :--- |
| $(-\infty,-1)$ | $x=-2$ | $\tfrac{(+)(-)}{+}=-$ | $f$ is decreasing. |
| $(-1,0)$ | $x=-\tfrac{1}{2}$ | $\tfrac{(+)(+)}{+}=+$ | $f$ is increasing. |
| $(0,1)$ | $x=\tfrac{1}{2}$ | $\tfrac{(+)(+)}{+}=+$ | $f$ is increasing. |
| $(1,\infty)$ | $x=2$ | $\tfrac{(+)(-)}{+}=-$ | $f$ is decreasing. |

Step 3: Since $f$ is decreasing over the interval $(-\infty,-1)$ and increasing over the interval $(-1,0),$ $f$ has a local minimum at $x=-1.$ Since $f$ is increasing over the interval $(-1,0)$ and the interval $(0,1),$ $f$ does not have a local extremum at $x=0.$ Since $f$ is increasing over the interval $(0,1)$ and decreasing over the interval $(1,\infty),$ $f$ has a local maximum at $x=1.$ The analytical results agree with the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = 5x^(1/3) − x^(5/3) from about (−3.9, 1.8) to (4, −2.1). The curve falls through the x-axis near x = −3.3 to a low point at (−1, −4), rises with a vertical tangent through the origin to a high point at (1, 4), and falls through the x-axis near x = 3.3.","xMin":-4.4,"xMax":4.6,"yMin":-6.5,"yMax":6.5,"xUnit":30,"yUnit":15,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"polylines":[{"through":[[-3.9,1.7926],[-3.8561,1.6417],[-3.8122,1.4923],[-3.7683,1.3446],[-3.7244,1.1985],[-3.6806,1.054],[-3.6367,0.9111],[-3.5928,0.7699],[-3.5489,0.6303],[-3.505,0.4924],[-3.4611,0.3562],[-3.4172,0.2216],[-3.3733,0.0887],[-3.3294,-0.0424],[-3.2856,-0.1718],[-3.2417,-0.2995],[-3.1978,-0.4255],[-3.1539,-0.5497],[-3.11,-0.6721],[-3.0661,-0.7927],[-3.0222,-0.9115],[-2.9783,-1.0285],[-2.9344,-1.1437],[-2.8906,-1.257],[-2.8467,-1.3685],[-2.8028,-1.478],[-2.7589,-1.5857],[-2.715,-1.6914],[-2.6711,-1.7952],[-2.6272,-1.8971],[-2.5833,-1.9969],[-2.5394,-2.0948],[-2.4956,-2.1906],[-2.4517,-2.2844],[-2.4078,-2.3761],[-2.3639,-2.4658],[-2.32,-2.5533],[-2.2761,-2.6387],[-2.2322,-2.7219],[-2.1883,-2.8029],[-2.1444,-2.8817],[-2.1006,-2.9582],[-2.0567,-3.0324],[-2.0128,-3.1043],[-1.9689,-3.1738],[-1.925,-3.241],[-1.8811,-3.3057],[-1.8372,-3.3679],[-1.7933,-3.4276],[-1.7494,-3.4847],[-1.7056,-3.5392],[-1.6617,-3.5911],[-1.6178,-3.6402],[-1.5739,-3.6865],[-1.53,-3.73],[-1.4861,-3.7705],[-1.4422,-3.8081],[-1.3983,-3.8426],[-1.3544,-3.874],[-1.3106,-3.9022],[-1.2667,-3.927],[-1.2228,-3.9485],[-1.1789,-3.9664],[-1.135,-3.9806],[-1.0911,-3.991],[-1.0472,-3.9976],[-1.0033,-4.0],[-0.9594,-3.9981],[-0.9156,-3.9918],[-0.8717,-3.9809],[-0.8278,-3.9649],[-0.7839,-3.9438],[-0.74,-3.9171],[-0.6961,-3.8845],[-0.6522,-3.8456],[-0.6083,-3.7998],[-0.5644,-3.7466],[-0.5206,-3.6853],[-0.4767,-3.6149],[-0.4328,-3.5344],[-0.3889,-3.4424],[-0.345,-3.3371],[-0.3011,-3.216],[-0.2572,-3.0758],[-0.2133,-2.9114],[-0.1694,-2.7149],[-0.1256,-2.4722],[-0.0817,-2.1539],[-0.05,-1.8352],[-0.0378,-1.6735],[-0.02,-1.3557],[-0.01,-1.0768],[-0.005,-0.8548],[-0.002,-0.6299],[-0.001,-0.5],[-0.0005,-0.3968],[-0.0002,-0.2924],[-0.0001,-0.2321],[0.0,0.0],[0.0001,0.2321],[0.0002,0.2924],[0.0005,0.3968],[0.001,0.5],[0.002,0.6299],[0.005,0.8548],[0.0061,0.9139],[0.01,1.0768],[0.02,1.3557],[0.05,1.8352],[0.05,1.8352],[0.0939,2.2531],[0.1378,2.5457],[0.1817,2.7735],[0.2256,2.96],[0.2694,3.117],[0.3133,3.2515],[0.3572,3.3679],[0.4011,3.4693],[0.445,3.5579],[0.4889,3.6355],[0.5328,3.7033],[0.5767,3.7622],[0.6206,3.8133],[0.6644,3.8571],[0.7083,3.8942],[0.7522,3.9251],[0.7961,3.9502],[0.84,3.9699],[0.8839,3.9844],[0.9278,3.9941],[0.9717,3.9991],[1.0156,3.9997],[1.0594,3.9961],[1.1033,3.9885],[1.1472,3.977],[1.1911,3.9617],[1.235,3.9429],[1.2789,3.9205],[1.3228,3.8947],[1.3667,3.8656],[1.4106,3.8333],[1.4544,3.798],[1.4983,3.7595],[1.5422,3.7181],[1.5861,3.6739],[1.63,3.6268],[1.6739,3.5769],[1.7178,3.5243],[1.7617,3.4691],[1.8056,3.4112],[1.8494,3.3508],[1.8933,3.2879],[1.9372,3.2225],[1.9811,3.1547],[2.025,3.0845],[2.0689,3.012],[2.1128,2.9371],[2.1567,2.86],[2.2006,2.7806],[2.2444,2.6989],[2.2883,2.6151],[2.3322,2.5291],[2.3761,2.441],[2.42,2.3508],[2.4639,2.2585],[2.5078,2.1641],[2.5517,2.0677],[2.5956,1.9693],[2.6394,1.8689],[2.6833,1.7665],[2.7272,1.6622],[2.7711,1.5559],[2.815,1.4477],[2.8589,1.3376],[2.9028,1.2256],[2.9467,1.1118],[2.9906,0.9961],[3.0344,0.8786],[3.0783,0.7593],[3.1222,0.6382],[3.1661,0.5153],[3.21,0.3906],[3.2539,0.2642],[3.2978,0.136],[3.3417,0.0061],[3.3856,-0.1256],[3.4294,-0.2589],[3.4733,-0.3939],[3.5172,-0.5306],[3.5611,-0.669],[3.605,-0.8091],[3.6489,-0.9507],[3.6928,-1.0941],[3.7367,-1.239],[3.7806,-1.3856],[3.8244,-1.5338],[3.8683,-1.6835],[3.9122,-1.8349],[3.9561,-1.9879],[4.0,-2.1424]]}],"texts":[{"at":[1.25,4.9],"text":"f(x) = 5x^{1/3} − x^{5/3}","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The function $f$ has a local minimum at $x=-1$ and a local maximum at $x=1.$*

{{< multiplechoice
  question="Use the first derivative test to find all local extrema for $f(x)=\sqrt[3]{x-1}.$"
  answer="no local extrema"
  hint="The only critical point of $f$ is $x=1.$"
>}}
a local minimum at $x=1$
no local extrema
a local maximum at $x=1$
{{< /multiplechoice >}}

## Concavity and Points of Inflection

We now know how to determine where a function is increasing or decreasing. However, there is another issue to consider regarding the shape of the graph of a function. If the graph curves, does it curve upward or curve downward? This notion is called the **concavity** of the function.

Graph (a) of the figure below shows a function $f$ with a graph that curves upward. As $x$ increases, the slope of the tangent line increases. Thus, since the derivative increases as $x$ increases, $f'$ is an increasing function. We say this function $f$ is concave up. Graph (b) of the figure below shows a function $f$ that curves downward. As $x$ increases, the slope of the tangent line decreases. Since the derivative decreases as $x$ increases, $f'$ is a decreasing function. We say this function $f$ is concave down.

{{< callout type="info" >}}
**Definition.** Let $f$ be a function that is differentiable over an open interval $I.$ If $f'$ is increasing over $I,$ we say $f$ is **concave up** over $I.$ If $f'$ is decreasing over $I,$ we say $f$ is **concave down** over $I.$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (a): a curve from x = a to x = b that is increasing and bending upward, the slope of its dashed tangent lines growing. It is labeled f prime is increasing, f is concave up.","caption":"(a)","xMin":0,"xMax":4,"yMin":0,"yMax":4.1,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":0.12,"b":4.481689,"h":1,"k":0.9,"from":1,"to":3,"arrows":false}],"segments":[{"from":[1.0,0.9295],"to":[2.2,1.4608],"dashed":true},{"from":[2.15,1.0657],"to":[3.35,4.0474],"dashed":true}],"texts":[{"at":[0.45,3.7],"text":"\\mathit{f}′ is increasing","anchor":"start"},{"at":[0.45,3.3200000000000003],"text":"\\mathit{f} is concave up","anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (b): a curve from x = a to x = b that is increasing and bending downward, the slope of its dashed tangent lines shrinking. It is labeled f prime is decreasing, f is concave down.","caption":"(b)","xMin":0,"xMax":4,"yMin":0,"yMax":4.1,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":-2.3,"b":0.22313,"h":1,"k":3.3,"from":1,"to":3,"arrows":false}],"segments":[{"from":[0.65,0.2965],"to":[1.85,3.1419],"dashed":true},{"from":[1.7,2.6783],"to":[2.9,3.2673],"dashed":true}],"texts":[{"at":[0.45,3.85],"text":"\\mathit{f}′ is decreasing","anchor":"start"},{"at":[0.45,3.47],"text":"\\mathit{f} is concave down","anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (c): a curve from x = a to x = b that is decreasing and bending upward, its dashed tangent lines growing less steep. It is labeled f prime is increasing, f is concave up.","caption":"(c)","xMin":0,"xMax":4,"yMin":0,"yMax":4.1,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":2.3,"b":0.22313,"h":1,"k":0.9,"from":1,"to":3,"arrows":false}],"segments":[{"from":[0.65,3.9035],"to":[1.85,1.0581],"dashed":true},{"from":[1.7,1.5217],"to":[2.9,0.9327],"dashed":true}],"texts":[{"at":[1.4,3.75],"text":"\\mathit{f}′ is increasing","anchor":"start"},{"at":[1.4,3.37],"text":"\\mathit{f} is concave up","anchor":"start"}]}
{{< /apfigure >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"Panel (d): a curve from x = a to x = b that is decreasing and bending downward, its dashed tangent lines growing steeper. It is labeled f prime is decreasing, f is concave down.","caption":"(d)","xMin":0,"xMax":4,"yMin":0,"yMax":4.1,"unit":44,"grid":false,"tickLabels":false,"xMarks":[{"at":1,"label":"a"},{"at":3,"label":"b"}],"curves":[{"kind":"exp","a":-0.12,"b":4.481689,"h":1,"k":3.3,"from":1,"to":3,"arrows":false}],"segments":[{"from":[1.15,3.263],"to":[2.35,2.5977],"dashed":true},{"from":[2.15,3.1343],"to":[3.35,0.1526],"dashed":true}],"texts":[{"at":[0.2,1.55],"text":"\\mathit{f}′ is decreasing","anchor":"start"},{"at":[0.2,1.17],"text":"\\mathit{f} is concave down","anchor":"start"}]}
{{< /apfigure >}}

*(a), (c) Since $f'$ is increasing over the interval $(a,b),$ we say $f$ is concave up over $(a,b).$ (b), (d) Since $f'$ is decreasing over the interval $(a,b),$ we say $f$ is concave down over $(a,b).$*

In general, without having the graph of a function $f,$ how can we determine its concavity? By definition, a function $f$ is concave up if $f'$ is increasing. From Corollary $3,$ we know that if $f'$ is a differentiable function, then $f'$ is increasing if its derivative $f''(x)>0.$ Therefore, a function $f$ that is twice differentiable is concave up when $f''(x)>0.$ Similarly, a function $f$ is concave down if $f'$ is decreasing. We know that a differentiable function $f'$ is decreasing if its derivative $f''(x)<0.$ Therefore, a twice-differentiable function $f$ is concave down when $f''(x)<0.$ Applying this logic is known as the **concavity test**.

{{< callout type="info" >}}
**Test for Concavity**

Let $f$ be a function that is twice differentiable over an interval $I.$

i. If $f''(x)>0$ for all $x\in I,$ then $f$ is concave up over $I.$

ii. If $f''(x)<0$ for all $x\in I,$ then $f$ is concave down over $I.$
{{< /callout >}}

We conclude that we can determine the concavity of a function $f$ by looking at the second derivative of $f.$ In addition, we observe that a function $f$ can switch concavity (see the figure below). However, a continuous function can switch concavity only at a point $x$ if $f''(x)=0$ or $f''(x)$ is undefined. Consequently, to determine the intervals where a function $f$ is concave up and concave down, we look for those values of $x$ where $f''(x)=0$ or $f''(x)$ is undefined. When we have determined these points, we divide the domain of $f$ into smaller intervals and determine the sign of $f''$ over each of these smaller intervals. If $f''$ changes sign as we pass through a point $x,$ then $f$ changes concavity. It is important to remember that a function $f$ may not change concavity at a point $x$ even if $f''(x)=0$ or $f''(x)$ is undefined. If, however, $f$ does change concavity at a point $a$ and $f$ is continuous at $a,$ we say the point $(a,f(a))$ is an inflection point of $f.$

{{< callout type="info" >}}
**Definition.** If $f$ is continuous at $a$ and $f$ changes concavity at $a,$ the point $(a,f(a))$ is an **inflection point** of $f.$
{{< /callout >}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"A wave-shaped curve: it falls to a low point, rises through the point (a, f(a)), labeled inflection point by a leader line, to a high point, and falls again. Short dashed tangent lines are drawn along it, horizontal at the low and high points. Dashed vertical lines stand at the low point, at a, and at the high point. Below the axis the four intervals are labeled f′ < 0 and f″ > 0, f′ > 0 and f″ > 0, f′ > 0 and f″ < 0, f′ < 0 and f″ < 0; the two left of a are labeled slope increasing and the two right of a slope decreasing.","xMin":-0.2,"xMax":4.5,"yMin":-0.85,"yMax":2.05,"unit":95,"maxWidth":480,"grid":false,"tickLabels":false,"xMarks":[{"at":2,"label":"a"}],"polynomials":[{"coeffs":[2.750058,-9.421003,14.221076,-10.992181,4.288858,-0.640007],"from":0.25,"to":2,"arrows":false},{"coeffs":[34.702139,-70.148035,54.262748,-19.904243,3.548157,-0.249913],"from":2,"to":4.13,"arrows":false}],"segments":[{"from":[0.3084,0.8172],"to":[0.5916,0.2883],"dashed":true},{"from":[1.3839,0.2468],"to":[1.8161,0.6631],"dashed":true},{"from":[2.1991,1.3409],"to":[2.6009,1.7865],"dashed":true},{"from":[3.3922,1.8196],"to":[3.8078,1.3869],"dashed":true},{"from":[0.7,0.2068],"to":[1.3,0.2068],"dashed":true},{"from":[2.7,1.88],"to":[3.3,1.88],"dashed":true},{"from":[1,-0.5],"to":[1,0.2068],"dashed":true},{"from":[1.74,1.2],"to":[1.97,1.0364]},{"from":[2,0],"to":[2,0.9964],"dashed":true},{"from":[2,-0.27],"to":[2,-0.85],"dashed":true},{"from":[3,-0.5],"to":[3,1.88],"dashed":true}],"texts":[{"at":[1.4,1.46],"text":"inflection point","anchor":"middle"},{"at":[1.4,1.27],"text":"(a, f(a))","italic":true,"anchor":"middle"},{"at":[0.5,-0.24],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[0.5,-0.42],"text":"f″ > 0","italic":true,"anchor":"middle"},{"at":[1.5,-0.24],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[1.5,-0.42],"text":"f″ > 0","italic":true,"anchor":"middle"},{"at":[2.5,-0.24],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[2.5,-0.42],"text":"f″ < 0","italic":true,"anchor":"middle"},{"at":[3.5,-0.24],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[3.5,-0.42],"text":"f″ < 0","italic":true,"anchor":"middle"},{"at":[1.0,-0.7],"text":"Slope increasing","anchor":"middle"},{"at":[3.0,-0.7],"text":"Slope decreasing","anchor":"middle"}]}
{{< /apfigure >}}

*Since $f''(x)>0$ for $x<a,$ the function $f$ is concave up over the interval $(-\infty,a).$ Since $f''(x)<0$ for $x>a,$ the function $f$ is concave down over the interval $(a,\infty).$ The point $(a,f(a))$ is an inflection point of $f.$*

### Example: Testing for Concavity

For the function $f(x)=x^3-6x^2+9x+30,$ determine all intervals where $f$ is concave up and all intervals where $f$ is concave down. List all inflection points for $f.$ Use a graphing utility to confirm your results.

**Solution**

To determine concavity, we need to find the second derivative $f''(x).$ The first derivative is $f'(x)=3x^2-12x+9,$ so the second derivative is $f''(x)=6x-12.$ If the function changes concavity, it occurs either when $f''(x)=0$ or $f''(x)$ is undefined. Since $f''$ is defined for all real numbers $x,$ we need only find where $f''(x)=0.$ Solving the equation $6x-12=0,$ we see that $x=2$ is the only place where $f$ could change concavity. We now test points over the intervals $(-\infty,2)$ and $(2,\infty)$ to determine the concavity of $f.$ The points $x=0$ and $x=3$ are test points for these intervals.

| Interval | Test Point | Sign of $f''(x)=6x-12$ at Test Point | Conclusion |
| :--- | :--- | :--- | :--- |
| $(-\infty,2)$ | $x=0$ | $-$ | $f$ is concave down |
| $(2,\infty)$ | $x=3$ | $+$ | $f$ is concave up. |

We conclude that $f$ is concave down over the interval $(-\infty,2)$ and concave up over the interval $(2,\infty).$ Since $f$ changes concavity at $x=2,$ the point $(2,f(2))=(2,32)$ is an inflection point. The graph below confirms the analytical results.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x³ − 6x² + 9x + 30 from about (−0.95, 15) to (4.5, 40). The curve rises to a high point at (1, 34), falls through the marked point (2, 32) to a low point at (3, 30), and rises again.","xMin":-1.4,"xMax":8.4,"yMin":-6,"yMax":42,"xUnit":28,"yUnit":5.6,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":5,"cubics":[{"a":1,"b":-6,"c":9,"d":30,"from":-0.95,"to":4.5,"arrows":false}],"points":[{"at":[2,32],"label":"(2, 32)","labelSide":"ne"}],"texts":[{"at":[2.2,27],"text":"f(x) = x³ − 6x² + 9x + 30","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

*The given function has a point of inflection at $(2,32)$ where the graph changes concavity.*

{{< fillin
  question="For $f(x)=-x^3+\tfrac{3}{2}x^2+18x,$ find all intervals where $f$ is concave up. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-\infty,\frac{1}{2})"
  answerForm="decimal-or-fraction"
  answerDisplay="$f$ is concave up over the interval $(-\infty,\tfrac{1}{2}).$"
  hint="Find where $f''(x)=0.$"
>}}

{{< fillin
  question="For $f(x)=-x^3+\tfrac{3}{2}x^2+18x,$ find all intervals where $f$ is concave down. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(\frac{1}{2},\infty)"
  answerForm="decimal-or-fraction"
  answerDisplay="$f$ is concave down over the interval $(\tfrac{1}{2},\infty).$"
  hint="Find where $f''(x)=0.$"
>}}

We now summarize, in the table below, the information that the first and second derivatives of a function $f$ provide about the graph of $f,$ and illustrate this information in the figure after it.

| Sign of $f'$ | Sign of $f''$ | Is $f$ increasing or decreasing? | Concavity |
| :--- | :--- | :--- | :--- |
| Positive | Positive | Increasing | Concave up |
| Positive | Negative | Increasing | Concave down |
| Negative | Positive | Decreasing | Concave up |
| Negative | Negative | Decreasing | Concave down |

*What Derivatives Tell Us about Graphs*

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that falls to a low point, rises through an inflection point to a high point, and then falls through the x-axis. Dashed vertical lines stand at the low point, the inflection point, and the high point. Below the axis the four intervals are labeled, from left to right: f′ < 0 and f″ > 0, f is decreasing, f is concave up; f′ > 0 and f″ > 0, f is increasing, f is concave up; f′ > 0 and f″ < 0, f is increasing, f is concave down; f′ < 0 and f″ < 0, f is decreasing, f is concave down.","xMin":0,"xMax":10.4,"yMin":-1.75,"yMax":3.7,"unit":64,"maxWidth":680,"grid":false,"tickLabels":false,"polynomials":[{"coeffs":[6.290625,-4.449375,1.059375,-0.070625],"from":0.8,"to":9.9,"arrows":false}],"segments":[{"from":[3.0,-1.4],"to":[3.0,3.5],"dashed":true},{"from":[5.0,-1.4],"to":[5.0,3.5],"dashed":true},{"from":[7.0,-1.4],"to":[7.0,3.5],"dashed":true}],"texts":[{"at":[1.9,-0.3],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[1.9,-0.55],"text":"f″ > 0","italic":true,"anchor":"middle"},{"at":[1.9,-0.95],"text":"\\mathit{f} is decreasing","anchor":"middle"},{"at":[1.9,-1.2],"text":"\\mathit{f} is concave up","anchor":"middle"},{"at":[4.0,-0.3],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[4.0,-0.55],"text":"f″ > 0","italic":true,"anchor":"middle"},{"at":[4.0,-0.95],"text":"\\mathit{f} is increasing","anchor":"middle"},{"at":[4.0,-1.2],"text":"\\mathit{f} is concave up","anchor":"middle"},{"at":[6.0,-0.3],"text":"f′ > 0","italic":true,"anchor":"middle"},{"at":[6.0,-0.55],"text":"f″ < 0","italic":true,"anchor":"middle"},{"at":[6.0,-0.95],"text":"\\mathit{f} is increasing","anchor":"middle"},{"at":[6.0,-1.2],"text":"\\mathit{f} is concave down","anchor":"middle"},{"at":[8.0,-0.3],"text":"f′ < 0","italic":true,"anchor":"middle"},{"at":[8.0,-0.55],"text":"f″ < 0","italic":true,"anchor":"middle"},{"at":[8.0,-0.95],"text":"\\mathit{f} is decreasing","anchor":"middle"},{"at":[8.0,-1.2],"text":"\\mathit{f} is concave down","anchor":"middle"}]}
{{< /apfigure >}}

*Consider a twice-differentiable function $f$ over an open interval $I.$ If $f'(x)>0$ for all $x\in I,$ the function is increasing over $I.$ If $f'(x)<0$ for all $x\in I,$ the function is decreasing over $I.$ If $f''(x)>0$ for all $x\in I,$ the function is concave up. If $f''(x)<0$ for all $x\in I,$ the function is concave down on $I.$*

## The Second Derivative Test

The first derivative test provides an analytical tool for finding local extrema, but the second derivative can also be used to locate extreme values. Using the second derivative can sometimes be a simpler method than using the first derivative.

We know that if a continuous function has a local extremum, it must occur at a critical point. However, a function need not have local extrema at a critical point. Here we examine how the **second derivative test** can be used to determine whether a function has a local extremum at a critical point. Let $f$ be a twice-differentiable function such that $f'(a)=0$ and $f''$ is continuous over an open interval $I$ containing $a.$ Suppose $f''(a)<0.$ Since $f''$ is continuous over $I,$ we can choose $I$ small enough that $f''(x)<0$ for all $x\in I$ (see the figure below). Then, by Corollary $3,$ $f'$ is a decreasing function over $I.$ Since $f'(a)=0,$ we conclude that for all $x\in I,$ $f'(x)>0$ if $x<a$ and $f'(x)<0$ if $x>a.$ Therefore, by the first derivative test, $f$ has a local maximum at $x=a.$ On the other hand, suppose there exists a point $b$ such that $f'(b)=0$ but $f''(b)>0.$ Since $f''$ is continuous over an open interval $I$ containing $b,$ we can again choose $I$ small enough that $f''(x)>0$ for all $x\in I$ (see the figure below). Then, by Corollary $3,$ $f'$ is an increasing function over $I.$ Since $f'(b)=0,$ we conclude that for all $x\in I,$ $f'(x)<0$ if $x<b$ and $f'(x)>0$ if $x>b.$ Therefore, by the first derivative test, $f$ has a local minimum at $x=b.$

{{< apfigure kind="graph" >}}
{"ariaLabel":"A curve that rises to a high point above x = a, falls to a low point above x = b, and rises again. Each turning point has a horizontal dashed tangent line. The high point is labeled f′(a) = 0 and f″(a) < 0; the low point is labeled f′(b) = 0 and f″(b) > 0.","xMin":-0.3,"xMax":6.4,"yMin":-0.6,"yMax":5.2,"unit":30,"grid":false,"tickLabels":false,"xMarks":[{"at":2,"label":"a"},{"at":4,"label":"b"}],"polylines":[{"through":[[0.8,1.271],[0.8358,1.4087],[0.8717,1.5423],[0.9075,1.6719],[0.9433,1.7974],[0.9792,1.9188],[1.015,2.0361],[1.0508,2.1492],[1.0867,2.2581],[1.1225,2.3629],[1.1583,2.4634],[1.1942,2.5597],[1.23,2.6518],[1.2658,2.7396],[1.3017,2.8231],[1.3375,2.9023],[1.3733,2.9772],[1.4092,3.0478],[1.445,3.1141],[1.4808,3.176],[1.5167,3.2337],[1.5525,3.287],[1.5883,3.3361],[1.6242,3.3809],[1.66,3.4214],[1.6958,3.4577],[1.7317,3.4897],[1.7675,3.5176],[1.8033,3.5413],[1.8392,3.561],[1.875,3.5765],[1.9108,3.5881],[1.9467,3.5958],[1.9825,3.5995],[2.0183,3.5995],[2.0542,3.5957],[2.09,3.5883],[2.1258,3.5773],[2.1617,3.5628],[2.1975,3.545],[2.2333,3.5238],[2.2692,3.4995],[2.305,3.4721],[2.3408,3.4418],[2.3767,3.4086],[2.4125,3.3727],[2.4483,3.3343],[2.4842,3.2934],[2.52,3.2502],[2.5558,3.2049],[2.5917,3.1575],[2.6275,3.1083],[2.6633,3.0574],[2.6992,3.0049],[2.735,2.951],[2.7708,2.8959],[2.8067,2.8397],[2.8425,2.7826],[2.8783,2.7247],[2.9142,2.6663],[2.95,2.6075],[2.9858,2.5484],[3.0217,2.4892],[3.0575,2.4302],[3.0933,2.3714],[3.1292,2.3131],[3.165,2.2554],[3.2008,2.1985],[3.2367,2.1425],[3.2725,2.0876],[3.3083,2.034],[3.3442,1.9818],[3.38,1.9313],[3.4158,1.8824],[3.4517,1.8355],[3.4875,1.7906],[3.5233,1.7478],[3.5592,1.7075],[3.595,1.6695],[3.6308,1.6342],[3.6667,1.6016],[3.7025,1.5719],[3.7383,1.5452],[3.7742,1.5215],[3.81,1.501],[3.8458,1.4839],[3.8817,1.4701],[3.9175,1.4598],[3.9533,1.4532],[3.9892,1.4502],[4.025,1.4509],[4.0608,1.4555],[4.0967,1.464],[4.1325,1.4764],[4.1683,1.4928],[4.2042,1.5133],[4.24,1.5379],[4.2758,1.5667],[4.3117,1.5996],[4.3475,1.6367],[4.3833,1.6781],[4.4192,1.7238],[4.455,1.7738],[4.4908,1.828],[4.5267,1.8866],[4.5625,1.9494],[4.5983,2.0166],[4.6342,2.0881],[4.67,2.1639],[4.7058,2.2441],[4.7417,2.3285],[4.7775,2.4171],[4.8133,2.5101],[4.8492,2.6073],[4.885,2.7087],[4.9208,2.8143],[4.9567,2.9241],[4.9925,3.0381],[5.0283,3.1562],[5.0642,3.2785],[5.1,3.4049]]}],"segments":[{"from":[0.6,3.6],"to":[3.4,3.6],"dashed":true},{"from":[2.6,1.45],"to":[5.4,1.45],"dashed":true}],"texts":[{"at":[2.0,4.65],"text":"f′(a) = 0","italic":true,"anchor":"start"},{"at":[2.0,4.15],"text":"f″(a) < 0","italic":true,"anchor":"start"},{"at":[4.2,1.0],"text":"f′(b) = 0","italic":true,"anchor":"middle"},{"at":[4.2,0.5],"text":"f″(b) > 0","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

*Consider a twice-differentiable function $f$ such that $f''$ is continuous. Since $f'(a)=0$ and $f''(a)<0,$ there is an interval $I$ containing $a$ such that for all $x$ in $I,$ $f$ is increasing if $x<a$ and $f$ is decreasing if $x>a.$ As a result, $f$ has a local maximum at $x=a.$ Since $f'(b)=0$ and $f''(b)>0,$ there is an interval $I$ containing $b$ such that for all $x$ in $I,$ $f$ is decreasing if $x<b$ and $f$ is increasing if $x>b.$ As a result, $f$ has a local minimum at $x=b.$*

*Source note:* the source says that $f''(x)$ keeps the sign of $f''(a),$ or of $f''(b),$ over all of $I;$ continuity gives that only near the point, so $I$ is chosen small enough in the paragraph above the figure.

{{< callout type="info" >}}
**Second Derivative Test**

Suppose $f'(c)=0$ and $f''$ is continuous over an interval containing $c.$

i. If $f''(c)>0,$ then $f$ has a local minimum at $c.$

ii. If $f''(c)<0,$ then $f$ has a local maximum at $c.$

iii. If $f''(c)=0,$ then the test is inconclusive.
{{< /callout >}}

Note that for case iii. when $f''(c)=0,$ then $f$ may have a local maximum, local minimum, or neither at $c.$ For example, the functions $f(x)=x^3,$ $f(x)=x^4,$ and $f(x)=-x^4$ all have critical points at $x=0.$ In each case, the second derivative is zero at $x=0.$ However, the function $f(x)=x^4$ has a local minimum at $x=0$ whereas the function $f(x)=-x^4$ has a local maximum at $x=0,$ and the function $f(x)=x^3$ does not have a local extremum at $x=0.$

Let’s now look at how to use the second derivative test to determine whether $f$ has a local maximum or local minimum at a critical point $c$ where $f'(c)=0.$

### Example: Using the Second Derivative Test

Use the second derivative to find the location of all local extrema for $f(x)=x^5-5x^3.$

**Solution**

To apply the second derivative test, we first need to find critical points $c$ where $f'(c)=0.$ The derivative is $f'(x)=5x^4-15x^2.$ Therefore, $f'(x)=5x^4-15x^2=5x^2(x^2-3)=0$ when $x=0,\pm\sqrt{3}.$

To determine whether $f$ has local extrema at any of these points, we need to evaluate the sign of $f''$ at these points. The second derivative is

$$f''(x)=20x^3-30x=10x(2x^2-3).$$

In the following table, we evaluate the second derivative at each of the critical points and use the second derivative test to determine whether $f$ has a local maximum or local minimum at any of these points.

| $x$ | $f''(x)$ | Conclusion |
| :--- | :--- | :--- |
| $-\sqrt{3}$ | $-30\sqrt{3}$ | Local maximum |
| $0$ | $0$ | Second derivative test is inconclusive |
| $\sqrt{3}$ | $30\sqrt{3}$ | Local minimum |

By the second derivative test, we conclude that $f$ has a local maximum at $x=-\sqrt{3}$ and $f$ has a local minimum at $x=\sqrt{3}.$ The second derivative test is inconclusive at $x=0.$ To determine whether $f$ has local extrema at $x=0,$ we apply the first derivative test. To evaluate the sign of $f'(x)=5x^2(x^2-3)$ for $x\in(-\sqrt{3},0)$ and $x\in(0,\sqrt{3}),$ let $x=-1$ and $x=1$ be the two test points. Since $f'(-1)<0$ and $f'(1)<0,$ we conclude that $f$ is decreasing on both intervals and, therefore, $f$ does not have local extrema at $x=0$ as shown in the following graph.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f(x) = x⁵ − 5x³ from about (−2.42, −12) to (2.42, 12). The curve rises steeply to a high point at (−√3, 10.4), falls and flattens out at the origin, keeps falling to a low point at (√3, −10.4), and rises steeply.","xMin":-3.4,"xMax":3.4,"yMin":-13,"yMax":13,"xUnit":60,"yUnit":13.5,"grid":false,"tickLabels":"y","yTickStep":10,"xMarks":[{"at":-1.732051,"label":"−√3","italic":false},{"at":1.732051,"label":"√3","italic":false}],"polynomials":[{"coeffs":[0,0,0,-5,0,1],"from":-2.42,"to":2.42,"arrows":false}],"texts":[{"at":[2.15,11.5],"text":"f(x) = x⁵ − 5x³","italic":true,"anchor":"end"}]}
{{< /apfigure >}}

*The function $f$ has a local maximum at $x=-\sqrt{3}$ and a local minimum at $x=\sqrt{3}$*

{{< fillin
  question="Consider the function $f(x)=x^3-\left(\tfrac{3}{2}\right)x^2-18x.$ The points $c=3,-2$ satisfy $f'(c)=0.$ Use the second derivative test to determine whether $f$ has a local maximum or local minimum at those points. Enter the $x$-value(s) of every local maximum."
  answer="-2"
  answerForm="decimal"
  answerDisplay="$f$ has a local maximum at $-2.$"
  hint="$f''(x)=6x-3$"
>}}

{{< fillin
  question="Consider the function $f(x)=x^3-\left(\tfrac{3}{2}\right)x^2-18x.$ The points $c=3,-2$ satisfy $f'(c)=0.$ Use the second derivative test to determine whether $f$ has a local maximum or local minimum at those points. Enter the $x$-value(s) of every local minimum."
  answer="3"
  answerForm="decimal"
  answerDisplay="$f$ has a local minimum at $3.$"
  hint="$f''(x)=6x-3$"
>}}

We have now developed the tools we need to determine where a function is increasing and decreasing, as well as acquired an understanding of the basic shape of the graph. In the next section we discuss what happens to a function as $x\to\pm\infty.$ At that point, we have enough tools to provide accurate graphs of a large variety of functions.

## Key concepts

- If $c$ is a critical point of $f$ and $f'(x)>0$ for $x<c$ and $f'(x)<0$ for $x>c,$ then $f$ has a local maximum at $c.$
- If $c$ is a critical point of $f$ and $f'(x)<0$ for $x<c$ and $f'(x)>0$ for $x>c,$ then $f$ has a local minimum at $c.$
- If $f''(x)>0$ over an interval $I,$ then $f$ is concave up over $I.$
- If $f''(x)<0$ over an interval $I,$ then $f$ is concave down over $I.$
- If $f'(c)=0$ and $f''(c)>0,$ then $f$ has a local minimum at $c.$
- If $f'(c)=0$ and $f''(c)<0,$ then $f$ has a local maximum at $c.$
- If $f'(c)=0$ and $f''(c)=0,$ then evaluate $f'(x)$ at a test point $x$ to the left of $c$ and a test point $x$ to the right of $c,$ to determine whether $f$ has a local extremum at $c.$

## Key terms

- **concave down** — if $f$ is differentiable over an interval $I$ and $f'$ is decreasing over $I,$ then $f$ is concave down over $I$
- **concave up** — if $f$ is differentiable over an interval $I$ and $f'$ is increasing over $I,$ then $f$ is concave up over $I$
- **concavity** — the upward or downward curve of the graph of a function
- **concavity test** — suppose $f$ is twice differentiable over an interval $I;$ if $f''>0$ over $I,$ then $f$ is concave up over $I;$ if $f''<0$ over $I,$ then $f$ is concave down over $I$
- **first derivative test** — let $f$ be a continuous function over an interval $I$ containing a critical point $c$ such that $f$ is differentiable over $I$ except possibly at $c;$ if $f'$ changes sign from positive to negative as $x$ increases through $c,$ then $f$ has a local maximum at $c;$ if $f'$ changes sign from negative to positive as $x$ increases through $c,$ then $f$ has a local minimum at $c;$ if $f'$ does not change sign as $x$ increases through $c,$ then $f$ does not have a local extremum at $c$
- **inflection point** — if $f$ is continuous at $c$ and $f$ changes concavity at $c,$ the point $(c,f(c))$ is an inflection point of $f$
- **second derivative test** — suppose $f'(c)=0$ and $f''$ is continuous over an interval containing $c;$ if $f''(c)>0,$ then $f$ has a local minimum at $c;$ if $f''(c)<0,$ then $f$ has a local maximum at $c;$ if $f''(c)=0,$ then the test is inconclusive

## Practice

### Explain how the sign of the first derivative affects the shape of a function’s graph

For the following exercises, analyze the graphs of $f',$ then list all intervals where $f$ is increasing or decreasing.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f′(x), running off the bottom of the window near x = −3 and off the top near x = 2.6. The curve rises through the x-axis at x = −2 to a small high point near (−1.5, 0.9), falls through the x-axis at x = −1 and through (0, −4) to a low point near (0.9, −6.1), and rises through the x-axis at x = 2.","xMin":-5.4,"xMax":5.4,"yMin":-10.8,"yMax":10.8,"xUnit":38,"yUnit":11,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":2,"xTickSides":[{"at":-2,"side":"nw"},{"at":-1,"side":"sw"},{"at":2,"side":"se"}],"cubics":[{"a":1,"b":1,"c":-4,"d":-4,"from":-3.046,"to":2.6396,"arrows":false}],"texts":[{"at":[3.1,7.6],"text":"f′(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph of $f'$ above to list all intervals where $f$ is increasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-2,-1)\cup(2,\infty)"
  answerForm="decimal"
  answerDisplay="$(-2,-1)\cup(2,\infty)$"
  hint="Read off where the graph of $f'$ lies above the $x$-axis."
>}}

{{< fillin
  question="Use the graph of $f'$ above to list all intervals where $f$ is decreasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-\infty,-2)\cup(-1,2)"
  answerForm="decimal"
  answerDisplay="$(-\infty,-2)\cup(-1,2)$"
  hint="Read off where the graph of $f'$ lies below the $x$-axis, and remember that the curve keeps going past the edges of the window."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f′(x), running off the bottom of the window just left of x = −1 and off the top just right of x = 2. The curve passes through (−1, −2) and rises to the origin, where it comes to a point on the x-axis, dips just below the axis to about (0.5, −0.25), and rises through the x-axis at x = 1 through (2, 2).","xMin":-2.3,"xMax":2.3,"yMin":-2.3,"yMax":2.3,"unit":60,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"polynomials":[{"coeffs":[0,1,-1],"from":-1.0969,"to":0,"arrows":false},{"coeffs":[0,-1,1],"from":0,"to":2.0969,"arrows":false}],"texts":[{"at":[1.35,1.75],"text":"f′(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph of $f'$ directly above to list all intervals where $f$ is increasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(1,\infty)"
  answerForm="decimal"
  answerDisplay="$(1,\infty)$"
  hint="Read off where the graph of $f'$ lies above the $x$-axis."
>}}

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f′(x) from (−2, 0) to (2, 0). The curve falls to a low point near (−1.6, −1.5), rises through the x-axis at x = −1 to a high point near (−0.55, 0.6), comes down to a point at the origin, rises to a high point near (0.55, 0.6), falls through the x-axis at x = 1 to a low point near (1.6, −1.5), and rises back to the x-axis at x = 2.","xMin":-2.3,"xMax":2.3,"yMin":-2.2,"yMax":1.2,"unit":70,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":0.5,"xTickSides":[{"at":-1,"side":"se"},{"at":1,"side":"sw"}],"yTickSides":[{"at":0.5,"side":"nw"}],"xMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"polynomials":[{"coeffs":[0,-1.68,0,2.1,0,-0.42],"from":-2,"to":0,"arrows":false},{"coeffs":[0,1.68,0,-2.1,0,0.42],"from":0,"to":2,"arrows":false}],"texts":[{"at":[-1.3,0.55],"text":"f′(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph of $f'$ directly above to list all intervals where $f$ is decreasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-2,-1)\cup(1,2)"
  answerForm="decimal"
  answerDisplay="$(-2,-1)\cup(1,2)$"
  hint="Read off where the graph of $f'$ lies below the $x$-axis."
>}}

### State the first derivative test for critical points

{{< multiplechoice
  question="For $f(x)=x^4-4x^3,$ is the critical point $x=3$ a local extremum of $f?$"
  answer="yes"
  hint="Factor $f'(x)$ and find its sign just to the left and just to the right of $x=3.$"
>}}
yes
no
{{< /multiplechoice >}}

For the following exercises, determine intervals where $f$ is increasing or decreasing and local minima and maxima of $f,$ for $f(x)=\sin x+\sin^3x$ over $-\pi<x<\pi.$ If needed, use a calculator to graph the functions, but show your work.

{{< fillin
  question="Determine the intervals where $f$ is increasing. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\frac{\pi}{2},\frac{\pi}{2})"
  answerForm="single-term"
  answerDisplay="$\left(-\tfrac{\pi}{2},\tfrac{\pi}{2}\right)$"
  hint="Differentiate, factor out $\cos x,$ and decide the sign of each factor over $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the intervals where $f$ is decreasing. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\pi,-\frac{\pi}{2})\cup(\frac{\pi}{2},\pi)"
  answerForm="single-term"
  answerDisplay="$\left(-\pi,-\tfrac{\pi}{2}\right)\cup\left(\tfrac{\pi}{2},\pi\right)$"
  hint="The factor $1+3\sin^2x$ of $f'(x)$ is never zero, so look at where the other factor is negative over $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the local maxima of $f.$ Enter the $x$-value(s) of every local maximum. Enter the exact value(s)."
  answer="\frac{\pi}{2}"
  answerForm="single-term"
  answerDisplay="$x=\tfrac{\pi}{2}$"
  hint="Apply the first derivative test at each critical point in $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the local minima of $f.$ Enter the $x$-value(s) of every local minimum. Enter the exact value(s)."
  answer="-\frac{\pi}{2}"
  answerForm="single-term"
  answerDisplay="$x=-\tfrac{\pi}{2}$"
  hint="Apply the first derivative test at each critical point in $(-\pi,\pi).$"
>}}

### Use concavity and inflection points to explain how the sign of the second derivative affects the shape of a function’s graph

{{< multiplechoice
  question="Is it possible for a point $c$ to be both an inflection point and a local extremum of a twice differentiable function?"
  answer="no"
  hint="Ask what an inflection point at $c$ says about how $f'$ behaves near $c,$ and whether $f'$ can then change sign at $c.$"
>}}
yes
no
{{< /multiplechoice >}}

For the following exercises, analyze the graphs of $f',$ then list all inflection points and intervals where $f$ is concave up and concave down.

{{< apfigure kind="graph" >}}
{"ariaLabel":"The graph of f′(x), running off the bottom of the window near x = −1.54 and off the top near x = 1.59. The curve rises to the x-axis at x = −1, where it levels off for a moment, keeps rising to a high point at (0, 1), falls back to touch the x-axis at x = 1, and rises steeply.","xMin":-2.3,"xMax":2.3,"yMin":-2.3,"yMax":2.3,"unit":60,"grid":false,"tickLabels":true,"xTickStep":1,"yTickStep":1,"xMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"yMarks":[{"at":-1.5},{"at":-0.5},{"at":0.5},{"at":1.5}],"yTickOffset":8,"polynomials":[{"coeffs":[19.556388,155.717766,384.653778,424.34228,219.81235,43.96247],"from":-1.5418,"to":-1,"arrows":false},{"coeffs":[1,0,-2,0,1],"from":-1,"to":1.5864,"arrows":false}],"texts":[{"at":[1.15,1.9],"text":"f′(x)","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

{{< fillin
  question="Use the graph of $f'$ above to list all intervals where $f$ is concave down. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,1)"
  answerForm="decimal"
  answerDisplay="$(0,1)$"
  hint="$f$ is concave down where $f'$ is decreasing: read off where the graph of $f'$ falls."
>}}

{{< fillin
  question="Use the graph of $f'$ above to list all inflection points of $f.$ Enter the $x$-value(s) of every inflection point, separated by commas."
  answer="0,1"
  answerMode="unordered"
  answerForm="decimal"
  answerDisplay="$x=0$ and $x=1$"
  hint="An inflection point of $f$ is where $f'$ changes from increasing to decreasing or from decreasing to increasing: read each such change off the graph of $f'.$"
>}}

### Explain the concavity test for a function over an open interval

{{< multiplechoice
  question="Determine whether the following statement is true or false: $f(x)=x^4+2x^3$ is concave up over the interval $(-1,0).$"
  answer="false"
  hint="Find $f''(x)$ and check its sign at a point inside $(-1,0).$"
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="For the function $y=x^3,$ is $x=0$ both an inflection point and a local maximum/minimum?"
  answer="no"
  hint="Check whether the sign of $f'$ changes as $x$ increases through $0,$ and whether the concavity changes there."
>}}
yes
no
{{< /multiplechoice >}}

{{< multiplechoice
  question="Explain whether a concave-down function has to cross $y=0$ for some value of $x.$"
  answer="no"
  hint="Recall what the concavity test reads concavity from, and ask whether that says anything about the values of $f$ itself."
>}}
yes
no
{{< /multiplechoice >}}

For the following exercises, determine a. intervals where $f$ is concave up or concave down, and b. the inflection points of $f,$ for $f(x)=x^3-4x^2+x+2.$

{{< fillin
  question="Determine the intervals where $f$ is concave up. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(\frac{4}{3},\infty)"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{4}{3},\infty\right)$"
  hint="Find $f''(x),$ solve $f''(x)=0,$ and test the sign of $f''$ on each side."
>}}

{{< fillin
  question="Determine the intervals where $f$ is concave down. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\infty,\frac{4}{3})"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(-\infty,\tfrac{4}{3}\right)$"
  hint="Find $f''(x),$ solve $f''(x)=0,$ and test the sign of $f''$ on each side."
>}}

{{< fillin
  question="Determine the inflection points of $f.$ Enter the $x$-value(s) of every inflection point. Enter the exact value(s)."
  answer="\frac{4}{3}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=\tfrac{4}{3}$"
  hint="An inflection point is where $f''$ changes sign and $f$ is continuous."
>}}

### Explain the relationship between a function and its first and second derivatives

For the following exercises, determine a. intervals where $f$ is increasing or decreasing, b. local minima and maxima of $f,$ c. intervals where $f$ is concave up and concave down, and d. the inflection points of $f,$ for $f(x)=\sin(x)e^x$ over $x=[-\pi,\pi].$

{{< fillin
  question="Determine the intervals where $f$ is increasing. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\frac{\pi}{4},\frac{3\pi}{4})"
  answerForm="single-term"
  answerDisplay="$\left(-\tfrac{\pi}{4},\tfrac{3\pi}{4}\right)$"
  hint="Differentiate with the product rule; since $e^x>0,$ the sign of $f'$ is the sign of $\sin x+\cos x.$"
>}}

{{< fillin
  question="Determine the intervals where $f$ is decreasing. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\pi,-\frac{\pi}{4})\cup(\frac{3\pi}{4},\pi)"
  answerForm="single-term"
  answerDisplay="$\left(-\pi,-\tfrac{\pi}{4}\right)\cup\left(\tfrac{3\pi}{4},\pi\right)$"
  hint="Find where $\sin x+\cos x<0$ over $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the local minima of $f.$ Enter the $x$-value(s) of every local minimum. Enter the exact value(s)."
  answer="-\frac{\pi}{4}"
  answerForm="single-term"
  answerDisplay="$x=-\tfrac{\pi}{4}$"
  hint="Find the critical points in $(-\pi,\pi)$ and look at how the sign of $f'$ changes at each."
>}}

{{< fillin
  question="Determine the local maxima of $f.$ Enter the $x$-value(s) of every local maximum. Enter the exact value(s)."
  answer="\frac{3\pi}{4}"
  answerForm="single-term"
  answerDisplay="$x=\tfrac{3\pi}{4}$"
  hint="Find the critical points in $(-\pi,\pi)$ and look at how the sign of $f'$ changes at each."
>}}

{{< fillin
  question="Determine the intervals where $f$ is concave up. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\frac{\pi}{2},\frac{\pi}{2})"
  answerForm="single-term"
  answerDisplay="$\left(-\tfrac{\pi}{2},\tfrac{\pi}{2}\right)$"
  hint="Differentiate $f'$ with the product rule again and simplify before testing the sign of $f''$ over $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the intervals where $f$ is concave down. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(-\pi,-\frac{\pi}{2})\cup(\frac{\pi}{2},\pi)"
  answerForm="single-term"
  answerDisplay="$\left(-\pi,-\tfrac{\pi}{2}\right)\cup\left(\tfrac{\pi}{2},\pi\right)$"
  hint="Differentiate $f'$ with the product rule again and simplify before testing the sign of $f''$ over $(-\pi,\pi).$"
>}}

{{< fillin
  question="Determine the inflection points of $f.$ Enter the $x$-value(s) of every inflection point, separated by commas. Enter the exact value(s)."
  answer="-\frac{\pi}{2},\frac{\pi}{2}"
  answerMode="unordered"
  answerForm="single-term"
  answerDisplay="$x=\pm\tfrac{\pi}{2}$"
  hint="Find where $f''$ changes sign over $(-\pi,\pi).$"
>}}

For the following exercises, interpret the sentences in terms of $f,$ $f',$ and $f''.$

{{< multiplechoice
  question="The population is growing more slowly. Here $f$ is the population."
  answer="$f>0,\ f'>0,\ f''<0$"
  hint="Growing says what sign $f'$ has; more slowly says whether $f'$ itself is increasing or decreasing."
>}}
$f>0,\ f'>0,\ f''>0$
$f>0,\ f'>0,\ f''<0$
$f>0,\ f'<0,\ f''>0$
$f>0,\ f'<0,\ f''<0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="The airplane lands smoothly. Here $f$ is the plane’s altitude."
  answer="$f>0,\ f'<0,\ f''>0$"
  hint="Ask whether the altitude is rising or falling as the plane comes in, and whether its rate of descent is growing or easing off as it touches down."
>}}
$f>0,\ f'>0,\ f''>0$
$f>0,\ f'>0,\ f''<0$
$f>0,\ f'<0,\ f''>0$
$f>0,\ f'<0,\ f''<0$
{{< /multiplechoice >}}

{{< multiplechoice
  question="The economy is picking up speed. Here $f$ is a measure of the economy, such as GDP."
  answer="$f>0,\ f'>0,\ f''>0$"
  hint="Ask what sign the rate of change of the economy has, and whether that rate is growing or shrinking."
>}}
$f>0,\ f'>0,\ f''>0$
$f>0,\ f'>0,\ f''<0$
$f>0,\ f'<0,\ f''>0$
$f>0,\ f'<0,\ f''<0$
{{< /multiplechoice >}}

### State the second derivative test for local extrema

{{< multiplechoice
  question="Consider a third-degree polynomial $f(x),$ which has the properties $f'(1)=0,$ $f'(3)=0.$ Determine whether the following statement is true or false: $f''(x)=0$ for some $1\le x\le3.$"
  answer="true"
  hint="Compare $f'(1)$ with $f'(3),$ and ask what that forces on the derivative of $f'$ somewhere between them."
>}}
true
false
{{< /multiplechoice >}}

{{< multiplechoice
  question="Consider a third-degree polynomial $f(x).$ Determine whether the following statement is true or false: If $f(x)$ has three roots, then it has $1$ inflection point."
  answer="true"
  hint="Write $f''$ for a general third-degree polynomial and count where it can change sign."
>}}
true
false
{{< /multiplechoice >}}

For the following exercises, determine a. intervals where $f$ is increasing or decreasing, b. local minima and maxima of $f,$ c. intervals where $f$ is concave up and concave down, and d. the inflection points of $f.$

{{< fillin
  question="For $f(x)=x^3-6x^2,$ determine the intervals where $f$ is increasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(-\infty,0)\cup(4,\infty)"
  answerForm="decimal"
  answerDisplay="$(-\infty,0)\cup(4,\infty)$"
  hint="Factor $f'(x)$ and test its sign on each interval between its zeros."
>}}

{{< fillin
  question="For $f(x)=x^3-6x^2,$ determine the intervals where $f$ is decreasing. Enter the open interval(s) in interval notation. If there is more than one interval, join them with $\cup.$"
  answer="(0,4)"
  answerForm="decimal"
  answerDisplay="$(0,4)$"
  hint="Factor $f'(x)$ and test its sign on each interval between its zeros."
>}}

{{< fillin
  question="For $f(x)=x^3-6x^2,$ determine the local maxima of $f.$ Enter the $x$-value(s) of every local maximum."
  answer="0"
  answerForm="decimal"
  answerDisplay="$x=0$"
  hint="Evaluate $f''$ at each critical point and apply the second derivative test."
>}}

{{< fillin
  question="For $f(x)=x^3-6x^2,$ determine the local minima of $f.$ Enter the $x$-value(s) of every local minimum."
  answer="4"
  answerForm="decimal"
  answerDisplay="$x=4$"
  hint="Evaluate $f''$ at each critical point and apply the second derivative test."
>}}

{{< fillin
  question="For $f(x)=x^{11}-6x^{10},$ determine the intervals where $f$ is concave up. Enter the open interval(s) in interval notation, with exact endpoints. If there is more than one interval, join them with $\cup.$"
  answer="(\frac{54}{11},\infty)"
  answerForm="decimal-or-fraction"
  answerDisplay="$\left(\tfrac{54}{11},\infty\right)$"
  hint="Factor $f''(x)$ and test its sign on each interval between its zeros."
>}}

{{< fillin
  question="For $f(x)=x^{11}-6x^{10},$ determine the inflection points of $f.$ Enter the $x$-value(s) of every inflection point. Enter the exact value(s)."
  answer="\frac{54}{11}"
  answerForm="decimal-or-fraction"
  answerDisplay="$x=\tfrac{54}{11}$"
  hint="An inflection point is where $f''$ changes sign and $f$ is continuous."
>}}

<small>This section is adapted from [Calculus Volume 1, Section 4.5: Derivatives and the Shape of a Graph](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source graph is recreated as an apfigure spec on the source window and drawn in one color, the source's colored tangent lines and guide lines dashed; the generic curves (the four-panel increasing and decreasing figure, the four-critical-point figure, the four-panel concavity figure, the inflection-point figure, the summary figure, the second-derivative-test figure, and the graphs of $f'$ in the exercises) are fitted to formulas read off the source art, and the four-panel figures are set as four graphs under one caption. In the graphs of $f'$ the source's unnumbered half-unit ticks are drawn as bare ticks. Cross-references to numbered figures, tables, and the First Derivative Test are reworded to point to them in place. In the note after the Second Derivative Test, “has a local maximum at $x,$” reads “has a local maximum at $x=0,$” as the sentence's other two cases say. The caption of the four-panel increasing and decreasing figure names its panels; the lead-in to the Second Derivative Test chooses the interval $I$ small enough for the sign of $f''$ to hold over it (a note marks it), and in the same passage “has local extrema, it” reads “has a local extremum, it” and the test’s two hypotheses are joined with “and.” Each checkpoint is an interactive component: local extrema are asked as the $x$-values of each kind, the checkpoint with no local extrema as one multiple choice, and intervals of concavity in interval notation. Selected end-of-section exercises are adapted into interactive practice: intervals the source writes as inequalities are asked as open intervals in interval notation, within the exercise's stated domain where it has one; local extrema and inflection points are asked as $x$-values; each lettered part is asked on its own; each interpretation is one multiple choice among the four sign patterns; the yes-or-no and true-or-false exercises ask only for the verdict, not the explanation or justification (the exercise asking whether a concave-down function has to cross $y=0,$ whose printed answer is a true-or-false verdict, is asked yes or no); and the instruction's sketch is not asked. Two questions are added by the adapter: a yes-or-no question, whether the critical point $x=3$ of $f(x)=x^4-4x^3$ is a local extremum, and a true-or-false statement, that $f(x)=x^4+2x^3$ is concave up over $(-1,0).$ The third-degree-polynomial exercises print the instruction's given properties with the one that uses them, and not with the one the instruction says they do not apply to. An interval whose source key runs across a point where $f'$ or $f''$ is zero without changing sign is not asked (the decreasing interval of the second graph of $f'$ in the first set, the increasing interval of the third, the concave-up intervals of the graph of $f'$ in the second set, and the concave-down interval of $f(x)=x^{11}-6x^{10}$), so a learner who splits the interval at that point, as the strategy for the first derivative test does, is not marked wrong. Of $f(x)=x^3-6x^2$ only the intervals of increase and decrease and the local extrema are asked, and of $f(x)=x^{11}-6x^{10}$ only concavity and inflection points, since the other parts of the one repeat a worked example and the other has a critical point the second derivative test cannot decide. The graphs of $f'$ whose keys run past the drawn ends are drawn to the edge of the window, and the sketch exercises keyed “Answers will vary” are not used.</small>
