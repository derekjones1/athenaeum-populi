---
title: Related Rates
description: >-
  Setting up and solving related-rates problems: expressing changing
  quantities as derivatives, finding an equation that relates them, and
  differentiating it with the chain rule to find one rate from another —
  adapted from OpenStax Calculus Volume 1, Section 4.1.
source_section: "4.1"
weight: 1
---

{{< callout type="info" >}}
**By the end of this section, you will be able to:**

- Express changing quantities in terms of derivatives.
- Find relationships among the derivatives in a given problem.
- Use the chain rule to find the rate of change of one quantity that depends on the rate of change of other quantities.
{{< /callout >}}

We have seen that for quantities that are changing over time, the rates at which these quantities change are given by derivatives. If two related quantities are changing over time, the rates at which the quantities change are related. For example, if a balloon is being filled with air, both the radius of the balloon and the volume of the balloon are increasing. In this section, we consider several problems in which two or more related quantities are changing and we study how to determine the relationship between the rates of change of these quantities.

## Setting up Related-Rates Problems

In many real-world applications, related quantities are changing with respect to time. For example, if we consider the balloon example again, we can say that the rate of change in the volume, $V,$ is related to the rate of change in the radius, $r.$ In this case, we say that $\tfrac{dV}{dt}$ and $\tfrac{dr}{dt}$ are **related rates** because *V* is related to *r*. Here we study several examples of related quantities that are changing with respect to time and we look at how to calculate one rate of change given another rate of change.

### Example: Inflating a Balloon

A spherical balloon is being filled with air at the constant rate of $2\text{ cm}^3\text{/sec}$ (see the figure below). How fast is the radius increasing when the radius is $3\text{ cm}?$

{{< apfigure kind="figure" >}}
{"ariaLabel":"Three balloons drawn as circles of increasing size from left to right, labeled Time 1, Time 2, and Time 3, with an arrow pointing from each balloon to the next. Each circle has a dashed ellipse across its middle and an arrow from its center to its edge: the arrows are labeled r₁, r₂, and r₃, and the balloons are labeled V₁, V₂, and V₃.","unit":30,"circles":[{"at":[0,0],"r":1},{"at":[3.755,0],"r":1.245},{"at":[8.182,0],"r":1.564}],"segments":[{"from":[0,0],"to":[0.755,0.656],"arrow":true},{"from":[1,0],"to":[0.993,0.02]},{"from":[0.971,0.039],"to":[0.935,0.059]},{"from":[0.885,0.077],"to":[0.823,0.094]},{"from":[0.749,0.109],"to":[0.663,0.124]},{"from":[0.568,0.136],"to":[0.465,0.146]},{"from":[0.355,0.154],"to":[0.239,0.16]},{"from":[0.121,0.164],"to":[0,0.165]},{"from":[-0.121,0.164],"to":[-0.239,0.16]},{"from":[-0.355,0.154],"to":[-0.465,0.146]},{"from":[-0.568,0.136],"to":[-0.663,0.124]},{"from":[-0.749,0.109],"to":[-0.823,0.094]},{"from":[-0.885,0.077],"to":[-0.935,0.059]},{"from":[-0.971,0.039],"to":[-0.993,0.02]},{"from":[-1,0],"to":[-0.993,-0.02]},{"from":[-0.971,-0.039],"to":[-0.935,-0.059]},{"from":[-0.885,-0.077],"to":[-0.823,-0.094]},{"from":[-0.749,-0.109],"to":[-0.663,-0.124]},{"from":[-0.568,-0.136],"to":[-0.465,-0.146]},{"from":[-0.355,-0.154],"to":[-0.239,-0.16]},{"from":[-0.121,-0.164],"to":[0,-0.165]},{"from":[0.121,-0.164],"to":[0.239,-0.16]},{"from":[0.355,-0.154],"to":[0.465,-0.146]},{"from":[0.568,-0.136],"to":[0.663,-0.124]},{"from":[0.749,-0.109],"to":[0.823,-0.094]},{"from":[0.885,-0.077],"to":[0.935,-0.059]},{"from":[0.971,-0.039],"to":[0.993,-0.02]},{"from":[3.755,0],"to":[4.695,0.817],"arrow":true},{"from":[5,0],"to":[4.994,0.02]},{"from":[4.976,0.04],"to":[4.946,0.06]},{"from":[4.905,0.079],"to":[4.853,0.097]},{"from":[4.79,0.114],"to":[4.717,0.13]},{"from":[4.635,0.145],"to":[4.545,0.159]},{"from":[4.446,0.171],"to":[4.342,0.181]},{"from":[4.231,0.19],"to":[4.116,0.197]},{"from":[3.998,0.202],"to":[3.877,0.205]},{"from":[3.755,0.206],"to":[3.632,0.205]},{"from":[3.512,0.202],"to":[3.393,0.197]},{"from":[3.278,0.19],"to":[3.167,0.181]},{"from":[3.063,0.171],"to":[2.964,0.159]},{"from":[2.874,0.145],"to":[2.792,0.13]},{"from":[2.719,0.114],"to":[2.656,0.097]},{"from":[2.604,0.079],"to":[2.563,0.06]},{"from":[2.533,0.04],"to":[2.515,0.02]},{"from":[2.509,0],"to":[2.515,-0.02]},{"from":[2.533,-0.04],"to":[2.563,-0.06]},{"from":[2.604,-0.079],"to":[2.656,-0.097]},{"from":[2.719,-0.114],"to":[2.792,-0.13]},{"from":[2.874,-0.145],"to":[2.964,-0.159]},{"from":[3.063,-0.171],"to":[3.167,-0.181]},{"from":[3.278,-0.19],"to":[3.393,-0.197]},{"from":[3.512,-0.202],"to":[3.632,-0.205]},{"from":[3.755,-0.205],"to":[3.877,-0.205]},{"from":[3.998,-0.202],"to":[4.116,-0.197]},{"from":[4.231,-0.19],"to":[4.342,-0.181]},{"from":[4.446,-0.171],"to":[4.545,-0.159]},{"from":[4.635,-0.145],"to":[4.717,-0.13]},{"from":[4.79,-0.114],"to":[4.853,-0.097]},{"from":[4.905,-0.079],"to":[4.946,-0.06]},{"from":[4.976,-0.04],"to":[4.994,-0.02]},{"from":[8.182,0],"to":[9.362,1.026],"arrow":true},{"from":[9.745,0],"to":[9.741,0.02]},{"from":[9.727,0.039],"to":[9.704,0.059]},{"from":[9.673,0.078],"to":[9.632,0.096]},{"from":[9.583,0.114],"to":[9.526,0.132]},{"from":[9.461,0.148],"to":[9.388,0.164]},{"from":[9.308,0.179],"to":[9.222,0.193]},{"from":[9.13,0.205],"to":[9.032,0.217]},{"from":[8.929,0.227],"to":[8.821,0.235]},{"from":[8.71,0.243],"to":[8.596,0.249]},{"from":[8.48,0.253],"to":[8.361,0.256]},{"from":[8.242,0.258],"to":[8.122,0.258]},{"from":[8.002,0.256],"to":[7.884,0.253]},{"from":[7.767,0.249],"to":[7.653,0.243]},{"from":[7.542,0.235],"to":[7.435,0.227]},{"from":[7.332,0.217],"to":[7.234,0.205]},{"from":[7.141,0.193],"to":[7.055,0.179]},{"from":[6.975,0.164],"to":[6.903,0.148]},{"from":[6.838,0.132],"to":[6.781,0.114]},{"from":[6.732,0.096],"to":[6.691,0.078]},{"from":[6.659,0.059],"to":[6.637,0.039]},{"from":[6.623,0.02],"to":[6.618,0]},{"from":[6.623,-0.02],"to":[6.637,-0.039]},{"from":[6.659,-0.059],"to":[6.691,-0.078]},{"from":[6.732,-0.096],"to":[6.781,-0.114]},{"from":[6.838,-0.132],"to":[6.903,-0.148]},{"from":[6.975,-0.164],"to":[7.055,-0.179]},{"from":[7.141,-0.193],"to":[7.234,-0.205]},{"from":[7.332,-0.217],"to":[7.435,-0.227]},{"from":[7.542,-0.235],"to":[7.653,-0.243]},{"from":[7.767,-0.249],"to":[7.884,-0.253]},{"from":[8.002,-0.256],"to":[8.122,-0.258]},{"from":[8.242,-0.258],"to":[8.361,-0.256]},{"from":[8.48,-0.253],"to":[8.596,-0.249]},{"from":[8.71,-0.243],"to":[8.821,-0.235]},{"from":[8.929,-0.227],"to":[9.032,-0.217]},{"from":[9.13,-0.205],"to":[9.222,-0.193]},{"from":[9.308,-0.179],"to":[9.388,-0.164]},{"from":[9.461,-0.148],"to":[9.526,-0.132]},{"from":[9.583,-0.114],"to":[9.632,-0.096]},{"from":[9.673,-0.078],"to":[9.704,-0.059]},{"from":[9.727,-0.039],"to":[9.741,-0.02]},{"from":[1.164,0],"to":[2.045,0],"arrow":true},{"from":[5.182,0],"to":[6.164,0],"arrow":true}],"texts":[{"at":[0.16,0.5],"text":"r₁","italic":true,"anchor":"middle"},{"at":[0.7,1],"text":"V₁","italic":true,"anchor":"start"},{"at":[0,-2.35],"text":"Time 1","anchor":"middle"},{"at":[3.954,0.623],"text":"r₂","italic":true,"anchor":"middle"},{"at":[4.626,1.245],"text":"V₂","italic":true,"anchor":"start"},{"at":[3.755,-2.35],"text":"Time 2","anchor":"middle"},{"at":[8.432,0.782],"text":"r₃","italic":true,"anchor":"middle"},{"at":[9.276,1.564],"text":"V₃","italic":true,"anchor":"start"},{"at":[8.182,-2.35],"text":"Time 3","anchor":"middle"}]}
{{< /apfigure >}}

*As the balloon is being filled with air, both the radius and the volume are increasing with respect to time.*

**Solution**

The volume of a sphere of radius $r$ centimeters is

$$V=\tfrac{4}{3}\pi r^3\text{ cm}^3.$$

Since the balloon is being filled with air, both the volume and the radius are functions of time. Therefore, $t$ seconds after beginning to fill the balloon with air, the volume of air in the balloon is

$$V(t)=\tfrac{4}{3}\pi[r(t)]^3\text{ cm}^3.$$

Differentiating both sides of this equation with respect to time and applying the chain rule, we see that the rate of change in the volume is related to the rate of change in the radius by the equation

$$V'(t)=4\pi[r(t)]^2r'(t).$$

The balloon is being filled with air at the constant rate of 2 cm³/sec, so $V'(t)=2\text{ cm}^3\text{/sec}.$ Therefore,

$$2\text{ cm}^3\text{/sec}=\left(4\pi[r(t)]^2\text{ cm}^2\right)\cdot\left(r'(t)\text{ cm/s}\right),$$

which implies

$$r'(t)=\tfrac{1}{2\pi[r(t)]^2}\text{ cm/sec}.$$

When the radius $r=3\text{ cm},$

$$r'(t)=\tfrac{1}{18\pi}\text{ cm/sec}.$$

{{< fillin
  question="What is the instantaneous rate of change of the radius when $r=6\text{ cm}?$ Enter the rate of change in centimeters per second, negative if the quantity is decreasing. Enter the exact value."
  answer="\frac{1}{72\pi}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{1}{72\pi}$ cm/sec, or approximately $0.0044$ cm/sec"
  hint="$\tfrac{dr}{dt}=\tfrac{1}{2\pi r^2}$"
>}}

Before looking at other examples, let’s outline the problem-solving strategy we will be using to solve related-rates problems.

{{< callout type="info" >}}
**Problem-Solving Strategy: Solving a Related-Rates Problem**

1. Assign symbols to all variables involved in the problem. Draw a figure if applicable.
2. State, in terms of the variables, the information that is given and the rate to be determined.
3. Find an equation relating the variables introduced in step 1.
4. Using the chain rule, differentiate both sides of the equation found in step 3 with respect to the independent variable. This new equation will relate the derivatives.
5. Substitute all known values into the equation from step 4, then solve for the unknown rate of change.
{{< /callout >}}

Note that when solving a related-rates problem, it is crucial not to substitute known values too soon. For example, if the value for a changing quantity is substituted into an equation before both sides of the equation are differentiated, then that quantity will behave as a constant and its derivative will not appear in the new equation found in step 4. We examine this potential error in the following example.

## Examples of the Process

Let’s now implement the strategy just described to solve several related-rates problems. The first example involves a plane flying overhead. The relationship we are studying is between the speed of the plane and the rate at which the distance between the plane and a person on the ground is changing.

### Example: An Airplane Flying at a Constant Elevation

An airplane is flying overhead at a constant elevation of $4{,}000\text{ ft}.$ A man is viewing the plane from a position $3{,}000\text{ ft}$ from the base of a radio tower. The airplane is flying horizontally away from the man. If the plane is flying at the rate of $600\text{ ft/sec},$ at what rate is the distance between the man and the plane increasing when the plane passes over the radio tower?

**Solution**

Step 1. Draw a picture, introducing variables to represent the different quantities involved.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle. Its horizontal leg, labeled x, runs along the ground from the man on the left to the foot of the radio tower on the right, where a square marks the right angle. Its vertical leg rises from the foot of the tower to the airplane and is labeled 4,000 ft. The hypotenuse, labeled s, joins the man and the airplane, and an arrow at the airplane points horizontally to the right.","unit":34,"polygons":[{"points":[[0,0],[7.7,0],[7.7,4.17]],"rightAngles":[1],"edgeLabels":["\\mathit{x}",null,"\\mathit{s}"]}],"segments":[{"from":[7.7,4.17],"to":[8.8,4.17],"arrow":true}],"points":[{"at":[0,0]},{"at":[7.7,4.17]}],"texts":[{"at":[7.55,1.95],"text":"4,000 ft","anchor":"end"},{"at":[-0.15,-0.55],"text":"man","anchor":"middle"},{"at":[7.9,4.47],"text":"airplane","anchor":"start"},{"at":[7.9,-0.55],"text":"radio tower","anchor":"start"}]}
{{< /apfigure >}}

*An airplane is flying at a constant height of 4,000 ft. The distance between the person and the airplane and the person and the place on the ground directly below the airplane are changing. We denote those quantities with the variables $s$ and $x,$ respectively.*

As shown, $x$ denotes the distance between the man and the position on the ground directly below the airplane. The variable $s$ denotes the distance between the man and the plane. Note that both $x$ and $s$ are functions of time. We do not introduce a variable for the height of the plane because it remains at a constant elevation of $4{,}000\text{ ft}.$ Since an object’s height above the ground is measured as the shortest distance between the object and the ground, the line segment of length 4,000 ft is perpendicular to the line segment of length $x$ feet, creating a right triangle.

Step 2. Since $x$ denotes the horizontal distance between the man and the point on the ground below the plane, $dx/dt$ represents the speed of the plane. We are told the speed of the plane is 600 ft/sec. Therefore, $\tfrac{dx}{dt}=600$ ft/sec. Since we are asked to find the rate of change in the distance between the man and the plane when the plane is directly above the radio tower, we need to find $ds/dt$ when $x=3{,}000\text{ ft}.$

Step 3. From the figure, we can use the Pythagorean theorem to write an equation relating $x$ and $s:$

$$[x(t)]^2+4{,}000^2=[s(t)]^2.$$

Step 4. Differentiating this equation with respect to time and using the fact that the derivative of a constant is zero, we arrive at the equation

$$x\tfrac{dx}{dt}=s\tfrac{ds}{dt}.$$

Step 5. Find the rate at which the distance between the man and the plane is increasing when the plane is directly over the radio tower. That is, find $\tfrac{ds}{dt}$ when $x=3{,}000\text{ ft}.$ Since the speed of the plane is $600\text{ ft/sec},$ we know that $\tfrac{dx}{dt}=600\text{ ft/sec}.$ We are not given an explicit value for $s;$ however, since we are trying to find $\tfrac{ds}{dt}$ when $x=3{,}000\text{ ft},$ we can use the Pythagorean theorem to determine the distance $s$ when $x=3{,}000$ and the height is $4{,}000\text{ ft}.$ Solving the equation

$$3{,}000^2+4{,}000^2=s^2$$

for $s,$ we have $s=5{,}000\text{ ft}$ at the time of interest. Using these values, we conclude that $ds/dt$ is a solution of the equation

$$(3{,}000)(600)=(5{,}000)\cdot\tfrac{ds}{dt}.$$

Therefore,

$$\tfrac{ds}{dt}=\tfrac{3{,}000\cdot600}{5{,}000}=360\text{ ft/sec}.$$

*Note*: When solving related-rates problems, it is important not to substitute values for the variables too soon. For example, in step 3, we related the variable quantities $x(t)$ and $s(t)$ by the equation

$$[x(t)]^2+4{,}000^2=[s(t)]^2.$$

Since the plane remains at a constant height, it is not necessary to introduce a variable for the height, and we are allowed to use the constant 4,000 to denote that quantity. However, the other two quantities are changing. If we mistakenly substituted $x(t)=3{,}000$ into the equation before differentiating, our equation would have been

$$3{,}000^2+4{,}000^2=[s(t)]^2.$$

After differentiating, our equation would become

$$0=s(t)\tfrac{ds}{dt}.$$

As a result, we would incorrectly conclude that $\tfrac{ds}{dt}=0.$

{{< fillin
  question="What is the speed of the plane in the example above if the distance between the person and the plane is increasing at the rate of $300\text{ ft/sec}$ when the plane passes over the radio tower? Enter the speed in feet per second."
  answer="500"
  answerForm="decimal-or-fraction"
  answerDisplay="$500$ ft/sec"
  hint="$\tfrac{ds}{dt}=300\text{ ft/sec}$ when $x=3{,}000\text{ ft}$"
>}}

We now return to the problem involving the rocket launch from the beginning of the chapter.

### Example: Chapter Opener: A Rocket Launch

A rocket is launched so that it rises vertically. A camera is positioned $5{,}000\text{ ft}$ from the launch pad. When the rocket is $1{,}000\text{ ft}$ above the launch pad, its velocity is $600\text{ ft/sec}.$ Find the necessary rate of change of the camera’s angle as a function of time so that it stays focused on the rocket.

**Solution**

Step 1. Draw a picture introducing the variables.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A right triangle. The camera sits at its left corner, where the angle is marked θ. The horizontal leg, labeled 5,000 ft, runs from the camera to the launch pad on the right. The vertical leg, labeled h, rises from the launch pad to the rocket, and the hypotenuse joins the camera to the rocket.","unit":34,"polygons":[{"points":[[0,0],[8.2,0],[8.2,3.62]],"edgeLabels":["5,000 ft","\\mathit{h}",null]}],"circles":[{"at":[0,0],"r":1.6,"from":0,"to":23.82}],"points":[{"at":[0,0]},{"at":[8.2,3.62]}],"texts":[{"at":[1.95,0.22],"text":"θ","italic":true,"anchor":"middle"},{"at":[0,-0.6],"text":"camera","anchor":"middle"},{"at":[8.2,3.97],"text":"rocket","anchor":"middle"}]}
{{< /apfigure >}}

*A camera is positioned 5,000 ft from the launch pad of the rocket. The height of the rocket and the angle of the camera are changing with respect to time. We denote those quantities with the variables $h$ and $\theta,$ respectively.*

Let $h$ denote the height of the rocket above the launch pad and $\theta$ be the angle between the camera lens and the ground.

Step 2. We are trying to find the rate of change in the angle of the camera with respect to time when the rocket is 1,000 ft off the ground. That is, we need to find $\tfrac{d\theta}{dt}$ when $h=1{,}000\text{ ft}.$ At that time, we know the velocity of the rocket is $\tfrac{dh}{dt}=600\text{ ft/sec}.$

Step 3. Now we need to find an equation relating the two quantities that are changing with respect to time: $h$ and $\theta.$ How can we create such an equation? Using the fact that we have drawn a right triangle, it is natural to think about trigonometric functions. Recall that $\tan\theta$ is the ratio of the length of the opposite side of the triangle to the length of the adjacent side. Thus, we have

$$\tan\theta=\tfrac{h}{5{,}000}.$$

This gives us the equation

$$h=5{,}000\tan\theta.$$

Step 4. Differentiating this equation with respect to time $t,$ we obtain

$$\tfrac{dh}{dt}=5{,}000\sec^2\theta\tfrac{d\theta}{dt}.$$

Step 5. We want to find $\tfrac{d\theta}{dt}$ when $h=1{,}000\text{ ft}.$ At this time, we know that $\tfrac{dh}{dt}=600\text{ ft/sec}.$ We need to determine $\sec^2\theta.$ Recall that $\sec\theta$ is the ratio of the length of the hypotenuse to the length of the adjacent side. We know the length of the adjacent side is $5{,}000\text{ ft}.$ To determine the length of the hypotenuse, we use the Pythagorean theorem, where the length of one leg is $5{,}000\text{ ft},$ the length of the other leg is $h=1{,}000\text{ ft},$ and the length of the hypotenuse is $c$ feet as shown in the following figure.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A long, thin right triangle with the angle θ at its left corner. The horizontal leg is labeled 5,000, the vertical leg on the right is labeled 1,000, and the hypotenuse is labeled c.","unit":52,"polygons":[{"points":[[0,0],[5.8,0],[5.8,1.15]],"edgeLabels":["5,000","1,000","\\mathit{c}"]}],"circles":[{"at":[0,0],"r":1.25,"from":0,"to":11.215}],"texts":[{"at":[1.45,0.08],"text":"θ","italic":true,"anchor":"middle"}]}
{{< /apfigure >}}

We see that

$$1{,}000^2+5{,}000^2=c^2$$

and we conclude that the hypotenuse is

$$c=1{,}000\sqrt{26}\text{ ft}.$$

Therefore, when $h=1{,}000,$ we have

$$\sec^2\theta=\left(\tfrac{1{,}000\sqrt{26}}{5{,}000}\right)^2=\tfrac{26}{25}.$$

Recall from step 4 that the equation relating $\tfrac{d\theta}{dt}$ to our known values is

$$\tfrac{dh}{dt}=5{,}000\sec^2\theta\tfrac{d\theta}{dt}.$$

When $h=1{,}000\text{ ft},$ we know that $\tfrac{dh}{dt}=600\text{ ft/sec}$ and $\sec^2\theta=\tfrac{26}{25}.$ Substituting these values into the previous equation, we arrive at the equation

$$600=5{,}000\left(\tfrac{26}{25}\right)\tfrac{d\theta}{dt}.$$

Therefore, $\tfrac{d\theta}{dt}=\tfrac{3}{26}\text{ rad/sec}.$

{{< fillin
  question="What rate of change is necessary for the elevation angle of the camera if the camera is placed on the ground at a distance of $4{,}000\text{ ft}$ from the launch pad and the velocity of the rocket is 500 ft/sec when the rocket is $2{,}000\text{ ft}$ off the ground? Enter the rate of change in radians per second, negative if the quantity is decreasing."
  answer="\frac{1}{10}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{1}{10}$ rad/sec"
  hint="Find $\tfrac{d\theta}{dt}$ when $h=2{,}000\text{ ft}.$ At that time, $\tfrac{dh}{dt}=500\text{ ft/sec}.$"
>}}

In the next example, we consider water draining from a cone-shaped funnel. We compare the rate at which the level of water in the cone is decreasing with the rate at which the volume of water is decreasing.

### Example: Water Draining from a Funnel

Water is draining from the bottom of a cone-shaped funnel at the rate of $0.03\text{ ft}^3\text{/sec}.$ The height of the funnel is 2 ft and the radius at the top of the funnel is $1\text{ ft}.$ At what rate is the height of the water in the funnel changing when the height of the water is $\tfrac{1}{2}\text{ ft}?$

**Solution**

Step 1: Draw a picture introducing the variables.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A cone-shaped funnel, point down, with a short spout at the bottom and a dashed vertical axis through its center. The funnel is 2 units tall and its top has radius 1. Water fills the funnel up to height h, where the radius of the water surface is r. Arrows mark the radius 1 at the top, the radius r at the water surface, the water height h, and the funnel height 2.","unit":100,"polygons":[{"points":[[-0.03,0.06],[-0.68,1.36],[0.68,1.36],[0.03,0.06]],"fill":true}],"segments":[{"from":[-1,2],"to":[1,2]},{"from":[-1,2],"to":[-0.03,0.06]},{"from":[1,2],"to":[0.03,0.06]},{"from":[-0.03,0.06],"to":[-0.03,-0.26]},{"from":[0.03,0.06],"to":[0.03,-0.26]},{"from":[-0.03,-0.26],"to":[0.03,-0.26]},{"from":[0,2.42],"to":[0,-0.2],"dashed":true},{"from":[0,2.25],"to":[1,2.25],"arrow":"both"},{"from":[1,2],"to":[1,2.42]},{"from":[1,2],"to":[1.45,2]},{"from":[0.68,1.36],"to":[1.12,1.36]},{"from":[0.03,0],"to":[1.45,0]},{"from":[0,1.52],"to":[0.68,1.52],"arrow":"both"},{"from":[0.68,1.36],"to":[0.68,1.62]},{"from":[0.97,1.36],"to":[0.97,0],"arrow":"both"},{"from":[1.3,2],"to":[1.3,0],"arrow":"both"}],"texts":[{"at":[0.5,2.33],"text":"1","anchor":"middle"},{"at":[0.34,1.6],"text":"r","italic":true,"anchor":"middle"},{"at":[0.9,0.62],"text":"h","italic":true,"anchor":"end"},{"at":[1.37,0.95],"text":"2","anchor":"start"}]}
{{< /apfigure >}}

*Water is draining from a funnel of height 2 ft and radius 1 ft. The height of the water and the radius of water are changing over time. We denote these quantities with the variables $h$ and $r,$ respectively.*

Let $h$ denote the height of the water in the funnel, $r$ denote the radius of the water at its surface, and $V$ denote the volume of the water.

Step 2: We need to determine $\tfrac{dh}{dt}$ when $h=\tfrac{1}{2}\text{ ft}.$ We know that $\tfrac{dV}{dt}=-0.03\text{ ft}^3\text{/sec}.$

Step 3: The volume of water in the cone is

$$V=\tfrac{1}{3}\pi r^2h.$$

From the figure, we see that we have similar triangles. Therefore, the ratio of the sides in the two triangles is the same. Therefore, $\tfrac{r}{h}=\tfrac{1}{2}$ or $r=\tfrac{h}{2}.$ Using this fact, the equation for volume can be simplified to

$$V=\tfrac{1}{3}\pi\left(\tfrac{h}{2}\right)^2h=\tfrac{\pi}{12}h^3.$$

Step 4: Applying the chain rule while differentiating both sides of this equation with respect to time $t,$ we obtain

$$\tfrac{dV}{dt}=\tfrac{\pi}{4}h^2\tfrac{dh}{dt}.$$

Step 5: We want to find $\tfrac{dh}{dt}$ when $h=\tfrac{1}{2}\text{ ft}.$ Since water is leaving at the rate of $0.03\text{ ft}^3\text{/sec},$ we know that $\tfrac{dV}{dt}=-0.03\text{ ft}^3\text{/sec}.$ Therefore,

$$-0.03=\tfrac{\pi}{4}\left(\tfrac{1}{2}\right)^2\tfrac{dh}{dt},$$

which implies

$$-0.03=\tfrac{\pi}{16}\tfrac{dh}{dt}.$$

It follows that

$$\tfrac{dh}{dt}=-\tfrac{0.48}{\pi}\approx-0.153\text{ ft/sec}.$$

{{< fillin
  question="At what rate is the height of the water changing when the height of the water is $\tfrac{1}{4}\text{ ft}?$ Enter the rate of change in feet per second, negative if the quantity is decreasing. Round to 2 decimal places."
  answer="-0.61"
  answerForm="decimal"
  answerDisplay="$-0.61$ ft/sec"
  hint="We need to find $\tfrac{dh}{dt}$ when $h=\tfrac{1}{4}.$"
>}}

## Key concepts

- To solve a related rates problem, first draw a picture that illustrates the relationship between the two or more related quantities that are changing with respect to time.
- In terms of the quantities, state the information given and the rate to be found.
- Find an equation relating the quantities.
- Use differentiation, applying the chain rule as necessary, to find an equation that relates the rates.
- Be sure not to substitute a variable quantity for one of the variables until after finding an equation relating the rates.

## Key terms

- **related rates** — rates of change associated with two or more related quantities that are changing over time

## Practice

### Express changing quantities in terms of derivatives

{{< fillin
  question="Find $\tfrac{dy}{dt}$ at $x=1$ and $y=x^2+3$ if $\tfrac{dx}{dt}=4.$"
  answer="8"
  answerForm="decimal-or-fraction"
  answerDisplay="$8$"
  hint="Differentiate both sides of the equation with respect to $t,$ applying the chain rule to $x^2,$ then substitute the given values."
>}}

{{< fillin
  question="Find $\tfrac{dz}{dt}$ at $(x,y)=(1,3)$ and $z^2=x^2+y^2$ if $\tfrac{dx}{dt}=4$ and $\tfrac{dy}{dt}=3.$ Enter both values, separated by a comma. Enter the exact values."
  answer="-\frac{13}{\sqrt{10}},\frac{13}{\sqrt{10}}"
  answerForm="no-like-terms"
  answerMode="unordered"
  answerDisplay="$\pm\tfrac{13}{\sqrt{10}}$"
  hint="Differentiate both sides with respect to $t,$ then find the values $z$ can take at the given point from the equation itself."
>}}

{{< fillin
  question="The volume of a cube decreases at a rate of 10 m³/s. Find the rate at which the side of the cube changes when the side of the cube is 2 m. Enter the rate of change in meters per second, negative if the quantity is decreasing. Enter the exact value."
  answer="-\frac{5}{6}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{5}{6}$ m/sec"
  hint="Write the volume in terms of the side, differentiate with respect to time, and remember the sign of a rate at which a quantity decreases."
>}}

{{< fillin
  question="The radius of a sphere decreases at a rate of $3$ m/sec. Find the rate at which the surface area decreases when the radius is 10 m. Enter the rate in square meters per second. Enter the exact value."
  answer="240\pi"
  answerForm="no-like-terms"
  answerDisplay="$240\pi$ m²/sec"
  hint="Differentiate the surface area of a sphere, $4\pi r^2,$ with respect to time. The question asks how fast the area decreases, so give the size of the rate, without a minus sign."
>}}

{{< fillin
  question="The radius of a sphere is increasing at a rate of 9 cm/sec. Find the radius of the sphere when the volume and the radius of the sphere are increasing at the same numerical rate. Enter the radius in centimeters. Enter the exact value."
  answer="\frac{1}{2\sqrt{\pi}}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{1}{2\sqrt{\pi}}$ cm"
  hint="Differentiate the volume of a sphere with respect to time, set the rate of change of the volume equal to the rate of change of the radius, and solve for the radius."
>}}

### Find relationships among the derivatives in a given problem

{{< apfigure kind="figure" >}}
{"ariaLabel":"A ladder leans against a vertical wall, its top against the wall and its foot on the ground to the right of the wall. The ladder is labeled 10 ft.","unit":20,"polygons":[{"points":[[-1,0],[0,0],[0,8.8],[-1,8.8]],"fill":true}],"segments":[{"from":[-1.6,0],"to":[6.905,0]},{"from":[0,8.213],"to":[5.705,0],"label":"10 ft"}]}
{{< /apfigure >}}

{{< fillin
  question="A 10-ft ladder is leaning against a wall. If the top of the ladder slides down the wall at a rate of 2 ft/sec, how fast is the bottom moving along the ground when the bottom of the ladder is 5 ft from the wall? Enter the rate in feet per second. Enter the exact value."
  answer="2\sqrt{3}"
  answerForm="simplified-radical"
  answerDisplay="$2\sqrt{3}$ ft/sec"
  hint="The wall, the ground, and the ladder form a right triangle; relate the two legs with the Pythagorean theorem and differentiate with respect to time."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"Airplane A, at the upper left, flies east along a horizontal path, and airplane B, at the lower right, flies north along a vertical path; arrows on the two paths point toward the corner where they meet. A straight segment joins A and B.","unit":7,"segments":[{"from":[-30,0],"to":[-14,0],"arrow":true},{"from":[-14,0],"to":[0,0]},{"from":[0,-40],"to":[0,-18],"arrow":true},{"from":[0,-18],"to":[0,0]},{"from":[-30,0],"to":[0,-40]}],"points":[{"at":[-30,0],"r":3.5},{"at":[0,-40],"r":3.5}],"texts":[{"at":[-33,2.5],"text":"A","italic":true,"anchor":"middle"},{"at":[3,-44],"text":"B","italic":true,"anchor":"start"}]}
{{< /apfigure >}}

{{< fillin
  question="Two airplanes are flying in the air at the same height: airplane *A* is flying east at 250 mi/h and airplane *B* is flying north at $300\text{ mi/h}.$ If they are both heading to the same airport, located 30 miles east of airplane *A* and 40 miles north of airplane *B*, at what rate is the distance between the airplanes changing? Enter the rate of change in miles per hour, negative if the quantity is decreasing."
  answer="-390"
  answerForm="decimal-or-fraction"
  answerDisplay="$-390$ mi/h: the distance is decreasing at $390$ mi/h"
  hint="Measure each airplane’s distance from the airport; those distances and the distance between the airplanes form a right triangle. Differentiate the Pythagorean relation with respect to time."
>}}

{{< fillin
  question="Two buses are driving along parallel freeways that are $5\text{ mi}$ apart, one heading east and the other heading west. Assuming that each bus drives a constant $55\text{ mph},$ find the rate at which the distance between the buses is changing when they are $13\text{ mi}$ apart, heading toward each other. Enter the rate of change in miles per hour, negative if the quantity is decreasing. Enter the exact value."
  answer="-\frac{1320}{13}"
  answerForm="decimal-or-fraction"
  answerDisplay="$-\tfrac{1{,}320}{13}\approx-101.5$ mph: the distance between them shrinks at $\tfrac{1{,}320}{13}$ mph"
  hint="The distance between the freeways and the buses’ separation along them are the legs of a right triangle whose hypotenuse is the distance between the buses."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A lamppost 10 units tall stands at the left. A person 6 units tall stands 10 units to its right. A straight line runs from the top of the lamppost past the top of the person’s head down to the ground, where the tip of the shadow lies a distance x beyond the person. Under the ground, a dimension line marks the 10 between the post and the person and the x between the person and the tip of the shadow.","unit":12,"segments":[{"from":[0,0],"to":[25,0]},{"from":[0,0],"to":[0,10]},{"from":[10,0],"to":[10,6]},{"from":[0,10],"to":[25,0]},{"from":[0,-1.4],"to":[10,-1.4],"arrow":"both","gapTexts":true},{"from":[10,-1.4],"to":[25,-1.4],"arrow":"both","gapTexts":true},{"from":[0,-0.7],"to":[0,-2.1]},{"from":[10,-0.7],"to":[10,-2.1]},{"from":[25,-0.7],"to":[25,-2.1]}],"points":[{"at":[0,10]}],"texts":[{"at":[-0.6,5],"text":"10","anchor":"end","dy":5},{"at":[9.2,2.6],"text":"6","anchor":"end"},{"at":[5,-1.4],"text":"10","anchor":"middle","dy":5},{"at":[17.5,-1.4],"text":"x","italic":true,"anchor":"middle","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="A 6-ft-tall person walks away from a 10-ft lamppost at a constant rate of $3\text{ ft/sec}.$ What is the rate at which the tip of the shadow moves away from the person when the person is 10 ft from the pole? Enter the rate in feet per second."
  answer="\frac{9}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{9}{2}$ ft/sec"
  hint="Use similar triangles to relate the length of the shadow to the person’s distance from the pole, then differentiate with respect to time."
>}}

{{< fillin
  question="A spotlight is located on the ground 40 ft from a wall, and a 5-ft-tall person walks between them, casting a shadow on the wall. What is the rate at which the height of the shadow changes when the person is 10 ft from the wall, if the person is walking away from the wall at a rate of 2 ft/sec? Enter the rate of change in feet per second, negative if the quantity is decreasing. Enter the exact value."
  answer="\frac{4}{9}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{4}{9}$ ft/sec: the shadow grows"
  hint="Use similar triangles with a vertex at the spotlight to write the height of the shadow in terms of the person’s distance from the spotlight."
>}}

{{< fillin
  question="A helicopter is rising directly into the air at a rate of 25 ft/sec. You are running on the ground starting directly under the helicopter at a rate of 10 ft/sec. What is the rate at which the distance between you and the helicopter is changing when the helicopter has risen to a height of 60 ft in the air, assuming that, initially, it was 30 ft above you? Enter the rate of change in feet per second, negative if the quantity is decreasing. Enter the exact value, with a rational denominator."
  answer="\frac{135\sqrt{26}}{26}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{135\sqrt{26}}{26}$ ft/sec: the distance is increasing"
  hint="Find how long the helicopter takes to reach that height and how far you have run by then, then differentiate the Pythagorean relation for the distance between you."
>}}

{{< fillin
  question="A triangle has two constant sides of length 3 ft and 5 ft. The angle between these two sides is increasing at a rate of 0.1 rad/sec. Find the rate at which the area of the triangle is changing when the angle between the two sides is $\pi/6.$ Enter the rate of change in square feet per second, negative if the quantity is decreasing. Enter the exact value."
  answer="\frac{3\sqrt{3}}{8}"
  answerForm="simplified-radical"
  answerDisplay="$\tfrac{3\sqrt{3}}{8}$ ft²/sec: the area is increasing"
  hint="Write the area in terms of the two sides and the sine of the angle between them, then differentiate with respect to time."
>}}

### Use the chain rule to find the rate of change of one quantity that depends on the rate of change of other quantities

{{< fillin
  question="A vertical cylinder is leaking water but you are unable to determine at what rate. The cylinder has a height of 2 m and a radius of 2 m. Find the rate at which the water is leaking out of the cylinder if the rate at which the height is decreasing is 10 cm/min when the height is 1 m. Enter the rate in cubic meters per minute. Enter the exact value."
  answer="\frac{2\pi}{5}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{2\pi}{5}$ m³/min"
  hint="Write the volume of water in terms of its height, with the radius fixed, and put both rates in meters before substituting."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"An upside-down square pyramid drawn in perspective, its point at the bottom and its square top open. A dimension line beside the square top marks one side as 4, and a vertical dimension line on the left marks the height as 12. Water fills the lower part of the tank, its flat square surface drawn partway up.","unit":30,"polygons":[{"points":[[-3.634,11.542],[-0.229,12.809],[3.634,12.458],[0.229,11.191]]},{"points":[[0,0],[-2.665,8.464],[-0.168,9.393],[2.665,9.136]],"fill":true}],"segments":[{"from":[-3.634,11.542],"to":[0,0]},{"from":[-0.229,12.809],"to":[0,0]},{"from":[3.634,12.458],"to":[0,0]},{"from":[0.229,11.191],"to":[0,0]},{"from":[-2.665,8.464],"to":[0.168,8.207]},{"from":[0.168,8.207],"to":[2.665,9.136]},{"from":[-4.184,11.542],"to":[-4.184,0],"arrow":"both","gapTexts":true},{"from":[-4.484,11.542],"to":[-3.884,11.542]},{"from":[-4.484,0],"to":[-3.884,0]},{"from":[-0.175,13.407],"to":[3.688,13.056],"arrow":"both","gapTexts":true},{"from":[-0.206,13.058],"to":[-0.152,13.656]},{"from":[3.657,12.707],"to":[3.711,13.305]}],"texts":[{"at":[1.757,13.232],"text":"4","anchor":"middle","dy":5},{"at":[-4.184,6],"text":"12","anchor":"middle","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="A tank is shaped like an upside-down square pyramid, with base of 4 m by 4 m and a height of 12 m (see the figure above). How fast does the height increase when the water is 2 m deep if water is being pumped in at a rate of $\tfrac{2}{3}$ m³/sec? Enter the rate in meters per second."
  answer="\frac{3}{2}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{3}{2}$ m/sec"
  hint="Use similar triangles to write the side of the water’s square surface in terms of its depth, so the volume depends on the depth alone."
>}}

{{< fillin
  question="Gravel is being unloaded from a truck and falls into a pile shaped like a cone at a rate of 10 ft³/min. The radius of the cone base is three times the height of the cone. Find the rate at which the height of the gravel changes when the pile has a height of 5 ft. Enter the rate of change in feet per minute, negative if the quantity is decreasing. Enter the exact value."
  answer="\frac{2}{45\pi}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{2}{45\pi}$ ft/min"
  hint="Replace the radius in the volume of a cone by its expression in the height, then differentiate with respect to time."
>}}

{{< fillin
  question="You are stationary on the ground and are watching a bird fly horizontally at a rate of $10$ m/sec. The bird is located 40 m above your head. How fast does the angle of elevation change when the horizontal distance between you and the bird is 9 m? Enter the size of the rate in radians per second, as a positive number. Enter the exact value."
  answer="\frac{400}{1681}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{400}{1{,}681}$ rad/sec"
  hint="Relate the angle of elevation to the horizontal distance with a trigonometric function of the angle, then differentiate with respect to time."
>}}

{{< apfigure kind="figure" >}}
{"ariaLabel":"A lighthouse L on an island and a point P on a straight beach directly below it, 4 mi apart, joined by a vertical segment labeled 4 mi. A second segment, the beam of light, runs from L down to the beach at a point to the right of P, and the stretch of beach between P and that point is marked 2 mi.","unit":40,"segments":[{"from":[-1.2,0],"to":[3.2,0]},{"from":[0,4],"to":[0,0]},{"from":[0,4],"to":[2,0]},{"from":[0,-0.35],"to":[2,-0.35],"arrow":"both","gapTexts":true},{"from":[2,0],"to":[2,-0.55]},{"from":[0,0],"to":[0,-0.55]}],"points":[{"at":[0,4]}],"texts":[{"at":[-0.25,4.15],"text":"L","italic":true,"anchor":"end"},{"at":[-0.18,0.12],"text":"P","italic":true,"anchor":"end"},{"at":[-0.15,2],"text":"4 mi","anchor":"end"},{"at":[1,-0.35],"text":"2 mi","anchor":"middle","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="A lighthouse, *L*, is on an island 4 mi away from the closest point, *P*, on the beach (see the figure above). If the lighthouse light rotates clockwise at a constant rate of 10 revolutions/min, how fast does the beam of light move across the beach 2 mi away from the closest point on the beach? Enter the rate in miles per minute. Enter the exact value."
  answer="100\pi"
  answerForm="no-like-terms"
  answerDisplay="$100\pi$ mi/min"
  hint="Relate the beam’s distance from $P$ to the angle at $L$ with a trigonometric function, and write the rate of rotation in radians per minute."
>}}

{{< fillin
  question="You are walking to a bus stop at a right-angle corner. You move north at a rate of 2 m/sec and are 20 m south of the intersection. The bus travels west at a rate of 10 m/sec away from the intersection – you have missed the bus! What is the rate at which the angle between you and the bus is changing when you are 20 m south of the intersection and the bus is 10 m west of the intersection? Enter the size of the rate in radians per second, as a positive number."
  answer="\frac{11}{25}"
  answerForm="decimal-or-fraction"
  answerDisplay="$\tfrac{11}{25}$ rad/sec"
  hint="Your distance from the intersection and the bus’s distance from it are the legs of a right triangle; relate one of its angles to the two legs with a trigonometric function, then differentiate with respect to time."
>}}

For the following exercises, consider a right cone that is leaking water. The dimensions of the conical tank are a height of 16 ft and a radius of 5 ft.

{{< fillin
  question="How fast does the depth of the water change when the water is 10 ft high if the cone leaks water at a rate of 10 ft³/min? Enter the rate of change in feet per minute, negative if the quantity is decreasing. Enter the exact value."
  answer="-\frac{128}{125\pi}"
  answerForm="no-like-terms"
  answerDisplay="$-\tfrac{128}{125\pi}$ ft/min: the depth of the water decreases"
  hint="Use similar triangles to write the radius of the water in terms of its depth, so the volume depends on the depth alone."
>}}

{{< fillin
  question="If the water level is decreasing at a rate of 3 in/min when the depth of the water is 8 ft, determine the rate at which water is leaking out of the cone. Enter the rate in cubic feet per minute. Enter the exact value."
  answer="\frac{25\pi}{16}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{25\pi}{16}$ ft³/min: the volume is decreasing"
  hint="Write the volume in terms of the depth alone, and put the rate of the water level in feet per minute before substituting."
>}}

For the following problems, consider a pool shaped like the bottom half of a sphere, that is being filled at a rate of 25 ft³/min. The radius of the pool is 10 ft. The formula for the volume of a partial hemisphere is $V=\tfrac{\pi h}{6}(3r^2+h^2)$ where $h$ is the height of the water and $r$ is the radius of the water.

{{< fillin
  question="Find the rate at which the depth of the water is changing when the water has a depth of 1 ft. Enter the rate of change in feet per minute, negative if the quantity is decreasing. Enter the exact value."
  answer="\frac{25}{19\pi}"
  answerForm="no-like-terms"
  answerDisplay="$\tfrac{25}{19\pi}$ ft/min"
  hint="Use a cross-section of the pool and the Pythagorean theorem to write $r^2$ in terms of $h,$ so the volume depends on $h$ alone, then differentiate."
>}}

For the following exercises, refer to the figure of the baseball diamond below, which has sides of 90 ft.

{{< apfigure kind="figure" >}}
{"ariaLabel":"A baseball diamond: a square standing on one corner, with home plate at the bottom corner, first base at the right, second base at the top, and third base at the left. A dimension line beside the side from home plate to first base marks it as 90 ft.","unit":1.9,"polygons":[{"points":[[0,0],[63.64,63.64],[0,127.279],[-63.64,63.64]],"vertexLabels":[null,"1st","2nd","3rd"]}],"points":[{"at":[0,0]},{"at":[63.64,63.64]},{"at":[0,127.279]},{"at":[-63.64,63.64]}],"segments":[{"from":[9.192,-9.192],"to":[72.832,54.447],"arrow":"both","gapTexts":true},{"from":[2.828,-2.828],"to":[12.728,-12.728]},{"from":[66.468,60.811],"to":[76.368,50.912]}],"texts":[{"at":[-5,-3],"text":"Home","anchor":"end","dy":5},{"at":[50.012,13.628],"text":"90 ft","anchor":"middle","dy":5}]}
{{< /apfigure >}}

{{< fillin
  question="A batter hits a ball toward second base at 80 ft/sec and runs toward first base at a rate of 30 ft/sec. At what rate does the distance between the ball and the batter change when the runner has covered one-third of the distance to first base? Enter the rate of change in feet per second, negative if the quantity is decreasing. Round to 2 decimal places."
  answer="62.50"
  answerForm="decimal"
  answerDisplay="$62.50$ ft/sec: the distance is increasing"
  hint="Recall the law of cosines."
>}}

{{< fillin
  question="Runners start at first and second base. When the baseball is hit, the runner at first base runs at a speed of 18 ft/sec toward second base and the runner at second base runs at a speed of 20 ft/sec toward third base. How fast is the distance between runners changing 1 sec after the ball is hit? Enter the rate of change in feet per second, negative if the quantity is decreasing. Round to 2 decimal places."
  answer="-11.99"
  answerForm="decimal"
  answerDisplay="$-11.99$ ft/sec: the distance is decreasing"
  hint="Place the diamond on coordinate axes with home plate at the origin, write each runner’s position as a function of time, and differentiate the distance between them."
>}}

---

<small>This section is adapted from [Calculus Volume 1, Section 4.1: Related Rates](https://openstax.org/books/calculus-volume-1/pages/4-1-related-rates) by Gilbert Strang and Edwin “Jed” Herman, © OpenStax, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Access the original for free at [openstax.org](https://openstax.org/details/books/calculus-volume-1). Changes: Every source diagram is redrawn as a line drawing in one color. The pictures of the man, airplane, radio tower, camera, and rocket in the two right-triangle diagrams are replaced by dots and word labels; the balloons’ valves and highlights, the bricks of the wall, the airplanes in the two-airplane diagram, the lamp and the person’s silhouette, the island and beach scenery, and the infield, outfield, and base shapes of the baseball field are not drawn; the funnel is drawn to scale, radius 1 to height 2, where the source art is wider; the pyramid’s fitted projection is recorded in the source ledger. The photograph of a rocket lifting off that opens the rocket example is omitted. Four-digit numbers are written with a thousands separator, and cross-references to numbered figures are reworded to point to them in place. Each checkpoint is an interactive component; the one on the speed of the plane says when the distance is growing at the given rate, which the source leaves out though the answer depends on it, and its hint says so too. The decimal value of $-\tfrac{0.48}{\pi}$ in the funnel example is written with $\approx$ where the source has an equals sign, the stray “are” that opens the key term “related rates” is dropped, and “the figure of baseball diamond” reads “the figure of the baseball diamond below.” Selected end-of-section exercises are adapted into interactive practice: a rate asked as “how fast … changes” or “at what rate … changing” is entered as a signed rate, negative when the quantity is decreasing; a rate whose direction the question names is entered as its size; the unit is named in each question; exact values are asked for where the answer is exact; and the checkpoint and the two baseball exercises whose answers the source prints only rounded carry a rounding instruction. Three exercises that build on the one before them carry that exercise’s setup in their own question; in the shadow-on-the-wall exercise, the setup names the spotlight, the wall, and the person without the earlier exercise’s direction of walking, and the question asks for the rate at which the height of the shadow changes, the quantity the earlier exercise names, where the source says the shadow, and in the helicopter exercise it leaves out “starting on the ground,” which the question’s initial height of 30 ft replaces. The lamppost figure belongs to the exercise before the lamppost question it stands above. The bus-stop exercise asks for the size of the rate of change of the angle, since the source does not say which angle between you and the bus it means. The bird exercise asks for the size of the rate as well, since the source does not say whether the bird flies toward you or away from you. The hint of the law-of-cosines exercise becomes that item’s hint. The [T] technology marker is dropped.</small>
